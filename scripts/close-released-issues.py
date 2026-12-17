#!/usr/bin/env python3
"""Close the issues whose fix is in a published stable release.

An issue whose fix is on master gets the `awaiting-release` label and stays
open. Once a stable release contains the fix, this says so on the issue, swaps
the label for `released` and closes it. Issues whose fix came after the
release was built keep waiting for the next one: a release is published by
hand, often days after the commit it was built from.

An issue's fixes are the commits on master that its timeline leads to: merged
pull requests and commits that mention it, and commits a maintainer gave in a
comment. All of them have to be in the release, since an issue can take more
than one. Without any, the issue is released if it got its label before the
release's commit.

Needs the gh CLI, and a clone with the whole history and the tags.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from datetime import datetime

WAITING_LABEL = "awaiting-release"
RELEASED_LABEL = "released"
MAINTAINERS = {"COLLABORATOR", "MEMBER", "OWNER"}
MASTER = "origin/master"
REPO_PATTERN = re.compile(r"^[\w.-]+/[\w.-]+$", flags=re.ASCII)
COMMIT_PATTERN = re.compile(r"\b[0-9a-f]{40}\b", flags=re.ASCII)
STABLE_TAG_PATTERN = re.compile(r"^v\d+\.\d+\.\d+$", flags=re.ASCII)


def gh_api(path: str, *options: str) -> str:
    result = subprocess.run(
        ["gh", "api", path, *options],
        capture_output=True,
        check=True,
        encoding="utf-8",
    )
    return result.stdout


def gh_list(path: str) -> list[dict]:
    pages = json.loads(gh_api(path, "--paginate", "--slurp"))
    return [item for page in pages for item in page]


def is_in(commit: str, ref: str) -> bool:
    """Whether a commit is part of a ref (an unknown commit isn't)."""
    result = subprocess.run(
        ["git", "merge-base", "--is-ancestor", commit, ref],
        capture_output=True,
        check=False,
    )
    return result.returncode == 0


def commit_date(ref: str) -> datetime:
    result = subprocess.run(
        ["git", "log", "-1", "--format=%cI", ref],
        capture_output=True,
        check=True,
        encoding="utf-8",
    )
    return datetime.fromisoformat(result.stdout.strip())


def event_commits(repo: str, event: dict) -> set[str]:
    """The commits one event of an issue's timeline leads to."""
    kind = event.get("event")
    if kind == "referenced":
        return {event["commit_id"]} if event.get("commit_id") else set()
    if kind == "commented":
        if event.get("author_association") not in MAINTAINERS:
            return set()
        return set(COMMIT_PATTERN.findall(event.get("body") or ""))
    if kind == "cross-referenced":
        source = event.get("source", {}).get("issue", {})
        merged = (source.get("pull_request") or {}).get("merged_at")
        if merged and source.get("repository", {}).get("full_name") == repo:
            pull = json.loads(gh_api(f"repos/{repo}/pulls/{source['number']}"))
            return {pull["merge_commit_sha"]}
    return set()


def labelled_at(timeline: list[dict]) -> datetime | None:
    """When the issue last got the waiting label."""
    dates = [
        event["created_at"]
        for event in timeline
        if event.get("event") == "labeled"
        and event["label"]["name"] == WAITING_LABEL
    ]
    return datetime.fromisoformat(max(dates)) if dates else None


def check_issue(repo: str, tag: str, timeline: list[dict]) -> tuple[bool, str]:
    """Whether the issue's fix is in the release, and what that's based on."""
    found: set[str] = set()
    for event in timeline:
        found |= event_commits(repo, event)
    fixes = sorted(commit for commit in found if is_in(commit, MASTER))

    if fixes:
        missing = [commit[:9] for commit in fixes if not is_in(commit, tag)]
        if missing:
            return False, f"{', '.join(missing)} came after {tag}"
        return True, f"fixed by {', '.join(commit[:9] for commit in fixes)}"

    labelled = labelled_at(timeline)
    if labelled and labelled <= commit_date(tag):
        return True, f"no commit found, labelled before {tag} was built"
    return False, f"no commit found, labelled after {tag} was built"


def close_issue(repo: str, tag: str, issue: dict, timeline: list[dict]) -> None:
    path = f"repos/{repo}/issues/{issue['number']}"
    comment = (
        f"Released in [{tag}](https://github.com/{repo}/releases/tag/{tag})."
    )
    # The label goes last: if a step fails, a re-run picks the issue up again,
    # without a second comment.
    if not any(event.get("body") == comment for event in timeline):
        gh_api(f"{path}/comments", "--method", "POST", "-f", f"body={comment}")
    if issue["state"] == "open":
        gh_api(
            path,
            "--method",
            "PATCH",
            "-f",
            "state=closed",
            "-f",
            "state_reason=completed",
        )
    gh_api(
        f"{path}/labels",
        "--method",
        "POST",
        "-f",
        f"labels[]={RELEASED_LABEL}",
    )
    gh_api(f"{path}/labels/{WAITING_LABEL}", "--method", "DELETE")


def write_summary(lines: list[str]) -> None:
    text = "\n".join(lines) + "\n"
    print(text)
    path = os.environ.get("GITHUB_STEP_SUMMARY")
    if path:
        with open(path, "a", encoding="utf-8", newline="\n") as summary:
            summary.write(text)


def process(repo: str, tag: str, dry_run: bool) -> bool:
    """Go through the waiting issues. Returns whether all of them worked."""
    closed: list[str] = []
    waiting: list[str] = []
    failed: list[str] = []
    issues = gh_list(
        f"repos/{repo}/issues?labels={WAITING_LABEL}&state=all&per_page=100"
    )
    for issue in issues:
        if "pull_request" in issue:
            continue
        name = f"#{issue['number']}"
        try:
            timeline = gh_list(
                f"repos/{repo}/issues/{issue['number']}/timeline?per_page=100"
            )
            released, reason = check_issue(repo, tag, timeline)
            if released and not dry_run:
                close_issue(repo, tag, issue, timeline)
        except subprocess.CalledProcessError as error:
            detail = (error.stderr or "").strip() or f"exit {error.returncode}"
            failed.append(f"- {name}: {detail}")
            continue
        (closed if released else waiting).append(f"- {name}: {reason}")

    verb = "Would close" if dry_run else "Closed"
    lines = [f"## Issues released in {tag}", ""]
    if dry_run:
        lines += ["**Dry run:** nothing was changed.", ""]
    for title, entries in (
        (verb, closed),
        ("Still waiting", waiting),
        ("Failed", failed),
    ):
        lines += [f"### {title} ({len(entries)})", "", *entries, ""]
    write_summary(lines)
    return not failed


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True)
    parser.add_argument("--tag", required=True)
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    if not REPO_PATTERN.fullmatch(args.repo):
        raise SystemExit("error: --repo has to look like owner/name.")
    if not STABLE_TAG_PATTERN.fullmatch(args.tag):
        raise SystemExit("error: --tag has to be a stable one, like v26.12.4.")

    # A draft has no tag yet, so asking for it by its tag fails.
    try:
        release = json.loads(
            gh_api(f"repos/{args.repo}/releases/tags/{args.tag}")
        )
    except subprocess.CalledProcessError as error:
        raise SystemExit(
            f"error: {args.tag} isn't a published release: "
            f"{(error.stderr or '').strip()}"
        ) from error
    if release["draft"] or release["prerelease"]:
        raise SystemExit(f"error: {args.tag} is a draft or a prerelease.")

    if not process(args.repo, args.tag, args.dry_run):
        sys.exit(1)


if __name__ == "__main__":
    main()
