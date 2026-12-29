# Live Zoom test

`yarn test:zoom-live` checks the Zoom Meeting Manager against the real Zoom
desktop app on your computer:

- `zoom.live.test.ts` runs every action M³ performs (join/leave computer
  audio, host microphone and video on/off, mute everyone with and without
  self-unmute, ask everyone to unmute, both meeting sequences, sharing the
  media window) and verifies each one from the host's Zoom window and from
  the test participants' side.
- `zoom-startup.live.test.ts` runs the check M³ makes when it starts: it
  answers the question M³ asks before testing Zoom, as a user would, opens
  the meeting if needed and tests everything with the host alone, and only
  looks (pressing nothing anyone would notice) once others are in.
- `zoom-edge.live.test.ts` covers what real computers throw at it: Zoom's
  auto-hidden toolbar, a minimized Zoom window, every connected monitor,
  actions with nothing to do, a share picker so crowded that the media
  window is out of sight in it and partly covered by an always-on-top
  window (decoy windows, checking that the media window, and nothing else,
  gets shared), and side effects the helper must
  not have (moving the mouse at all, keeping focus, changing a Zoom
  setting).
- `zoom-share.live.test.ts` covers only the share part: how long the helper
  takes to answer once Zoom has started sharing (the "Sharing started"
  notification waits for that answer), whether Zoom really shares the media
  window and nothing else, and starting and stopping again.
- `zoom-mac.live.test.ts` is the macOS counterpart of the two above: sharing
  again and again, out of sight in the picker, from a minimized Zoom window,
  the microphone and the participants while sharing, and side effects.
- `zoom-hand.live.test.ts` covers raised hands: learning how Zoom marks one
  (with reactions on, and through Zoom's plain "Raise hand" button where
  they're turned off), learning again with the names M³ remembered, noticing
  a test participant's raised hand, and the ask-to-unmute and
  mute-and-lower-hand actions on that participant. Unlike the others, a
  failing step doesn't stop it: everything it saw is written to a report (see
  below), so a report from another Zoom language can be reproduced by
  switching this computer's Zoom to that language.

It never runs in `yarn test:unit` or the regular CI. A daily GitHub workflow
runs it against each new Zoom version (see
[Daily check on GitHub](#daily-check-on-github)). The same checks are
available in development builds from the Zoom popup ("Test Zoom
integration").

> Use a test meeting you host, never a real congregation meeting: the test
> mutes everyone, admits people from the waiting room, and shares a window.

## Requirements

- Windows, with the Zoom desktop app signed in as the host of the test
  meeting.
- Google Chrome (the test participants run in it, through Playwright).

## Setup

Create `.env.zoom-test` at the repo root (it's gitignored):

```ini
ZOOM_TEST_MEETING_ID=1234567890
ZOOM_TEST_PASSCODE=1234
# 0-5 browser participants joining through Zoom's web client
ZOOM_TEST_PARTICIPANTS=3
# Names of Zoom's controls in YOUR Zoom language (what M³'s Settings
# capture). The microphone and video steps are skipped without their two
# names.
ZOOM_TEST_MIC_ON_TITLE=Mute
ZOOM_TEST_MIC_OFF_TITLE=Unmute
ZOOM_TEST_VIDEO_ON_TITLE=Stop Video
ZOOM_TEST_VIDEO_OFF_TITLE=Start Video
ZOOM_TEST_SHARE_BUTTON_TITLE=Share
# Only for zoom-hand.live.test.ts: the entry that raises a hand in YOUR Zoom
# language, as the setup assistant lists it (Portuguese "Levantar mão"). It is
# pressed once, as the user would pick it. Without it, that part is skipped:
# the test never guesses an entry, since the same list holds Record and
# Breakout rooms.
ZOOM_TEST_HAND_ENTRY=Raise hand
```

## Running

```sh
yarn test:zoom-live
```

Don't use the mouse or keyboard while it runs (about 3-5 minutes): one test
checks that the mouse never moves, admitting someone from the waiting room
takes a key press, and focus changes close Zoom's menus. The test starts the
meeting if it isn't open, opens a stand-in "Media Player - M³" window to
share, and the participants leave at the end.

## Reports

`zoom-hand.live.test.ts` writes what it saw to `reports/zoom-live/`
(gitignored, because it names this computer's Zoom controls and test
participants):

- `hand-<timestamp>.json`: every probe, in order, with what it was trying to
  find out (`wants`), whether it worked, how long it took, and Zoom's raw
  answer. `zoom` holds the other findings: M³'s Zoom names before and after
  learning (`settings.*`), the toolbar and "More" menu buttons (`entries`),
  Zoom's own wording for each participant (`rows`) and every control of a
  raised-hand row with its "More" menu (`inspect`). `verdicts` sums it up.
- `hand-<timestamp>.ndjson`: the same probes, one JSON object per line, for
  `jq` (for example `jq -r '.id + " " + .ok'`), plus the same one-line
  summary printed as it runs.

To compare with a report from another Zoom language, run it there and diff
the two files: the `phrase`, `handButtonTitle`, `reactButtonTitle` and
`lowerHandTitle` values are Zoom's own words, and a probe that failed carries
Zoom's `snapshot` (its toolbar names, the row's buttons and any dialog in the
way). Nothing is sent anywhere.

Pieces you can also run on their own:

- `yarn test:zoom-share` runs only the share part (a minute or so, provided
  Zoom isn't sharing already), for checking a change to how M³ notices that
  a share has started.
- `node scripts/zoom-live/participants.mjs [count]` keeps test participants
  in the meeting until you stop it (Ctrl+C). While it runs, the tests and the
  in-app developer tool reuse those participants instead of joining new
  ones, which keeps Zoom from turning them away as a bot. The startup
  check's test with the host alone is skipped then.
- `powershell -ExecutionPolicy Bypass -File scripts/zoom-live/fake-media-window.ps1`
  opens the stand-in media window.

## Daily check on GitHub

`.github/workflows/zoom-compat.yml` runs these tests on a GitHub-hosted
Windows runner whenever Zoom has shipped a Windows version that hasn't passed
yet (it asks Zoom for its latest version once a day):

1. It prepares the runner (1920x1080 screen, a virtual sound card and
   camera, microphone access), installs that Zoom version (checking Zoom's
   signature) and starts M³'s Zoom helper.
2. Zoom joins the test meeting as a guest, "M3 CI Host" (the runner never
   signs in), and claims host with the host key.
3. It runs `zoom-share`, `zoom-edge`, `zoom-startup`, `zoom` and `zoom-hand`
   in turn, in English, with one test participant
   (`scripts/zoom-live/participants.mjs`), then ends the meeting for
   everyone, so that nobody stays behind, holding host, for the next run.
4. A result other than a pass starts the check once more, on a fresh runner.
   If that one fails too, it opens an issue labelled `zoom-compat` with what
   failed, or comments on the open one if what fails has changed. When the
   latest Zoom passes, it closes that issue and remembers the version, so it
   isn't tested again.

If Zoom's web client turns the test participant away on both runners, the
run fails without an issue: everything else passed, and the next day's run
tries again.

A pull request that changes the check, these tests or the Zoom code they load
(the helper, `src/helpers/zoom.ts` and the few others in the workflow's `paths`)
runs it too, but never opens issues. A helper the tests start to use goes in
that list. It tests more than the latest Zoom: the newest release of each of
the latest four minor versions (`ZOOM_MINOR_VERSIONS` in the workflow), such
as 7.3.0, 7.2.5, 7.1.8 and 7.0.5, one after the other, as congregations don't
all update Zoom at once. Zoom only says which version is the latest: the
older ones come from the winget package index (`microsoft/winget-pkgs`),
which has a folder for each Zoom that was the latest. It misses the rare
release Zoom puts out beside a newer one (7.1.9.48550, next to 7.2.1.48556).

The pull requests Mergify opens to test a batch in its merge queue don't run
it: the merge doesn't wait for this check, and each batch would take the one
test meeting for every version again.

To check a version now, run the workflow from the Actions tab: leave
"Zoom version" empty for the latest, and tick "force" to test a version
that already passed. Tick "all minors" instead to test the same versions as
a pull request.

The scripts in `scripts/zoom-ci/` do what a developer's computer takes for
granted: `zoom-act.ps1` starts Zoom, joins and claims host, `probe.ps1`
records the runner and Zoom's windows, `helper-requests.ps1` sends requests
to the helper, and `summarize.mjs` and `report.mjs` turn the suites' reports
(written by `ci-reporter.ts`) into the job summary and the issue.

### On macOS

`.github/workflows/zoom-compat-macos.yml` does the same on a Mac, for Zoom's
Mac app, with an issue label of its own (`zoom-compat-macos`). What differs:

- It runs `zoom-mac` (in place of `zoom-share` and `zoom-edge`, which work
  Windows' own windows), then `zoom-startup`, `zoom` and `zoom-hand`.
- The Mac has no camera, so the tests only pretend to switch it
  (`ZOOM_TEST_NO_CAMERA`, `pretend-camera.ts`).
- The microphone's and the camera's names are those in Zoom's menu bar
  ("Mute audio"), not its toolbar's.
- Its older versions come from Homebrew's history of the Zoom cask.
- It runs on GitHub's Macs, and on Groundbox's only for the versions those
  couldn't run: when no Mac picks the job up within 15 minutes, its runner dies,
  or Zoom can't be set up on it. Tests that ran and failed aren't run again
  there. The tests themselves are in `.github/workflows/zoom-live-macos.yml`.
- A pull request only runs it when it changes the Mac helper or the check, as
  Mac runners are few: run it by hand, with "all minors", for a change to what
  both systems share.
- `scripts/zoom-live/mac-tool.swift` is its stand-in media window and its hands
  (`mac.ts`), and `scripts/zoom-ci/zoom-act-mac.sh` starts Zoom, joins and
  claims host.
- What each suite printed is only in the encrypted artifact:

```sh
openssl enc -d -aes-256-cbc -pbkdf2 -pass env:ZOOM_CI_ARTIFACT_KEY -in zoom-compat-macos-private.tgz.enc | tar xz
```

To run the tests on your own Mac, build the helper first
(`node scripts/build-zoom-helper-mac.mjs`) and let the terminal control the
computer (System Settings, Privacy & Security, Accessibility).

### What the check can't cover

- Dual window and anything else that needs a second monitor (skipped).
- Zoom in other languages, and Zoom signed in as the host.
- Waiting rooms: the test meeting has none, so admitting participants only
  runs locally.

### The test account

The check uses a free Zoom account of its own, never a real congregation
meeting. In its settings:

- Meetings: "Allow participants to join before host" on, "Waiting Room"
  off, a passcode on, joining from the browser allowed, and email
  notifications off.
- Its Personal Room: the same join-before-host and waiting room settings
  (they are set per meeting too).
- Profile: the host key.

The repository secrets `ZOOM_TEST_MEETING_ID` (the Personal Meeting ID),
`ZOOM_TEST_PASSCODE` and `ZOOM_TEST_HOST_KEY` hold that meeting.
`ZOOM_CI_ARTIFACT_KEY` is the password of the `zoom-compat-private-<version>`
artifact each tested version leaves: screenshots every 15 seconds, the helper's replies, Zoom's UI
Automation tree and the suites' reports, which show the meeting and so are
never uploaded in the clear. To open one:

```sh
7z x zoom-compat-private.7z -p<ZOOM_CI_ARTIFACT_KEY>
```

## Troubleshooting

- **"Zoom turned every test participant away"**: Zoom's web client sometimes
  rejects automated browsers, more often after many joins in a short time.
  The participants retry a few times. If they are all turned away, the
  checks that need them are skipped (not failed) once the host side has
  passed. Wait a while and run it again, and keep a participants session
  running between runs (see above).
- **The meeting ends after 40 minutes**: a free Zoom account limits meetings
  with three or more people. Rerun the test; it starts a new meeting.
- **A step fails after a Zoom update**: Zoom's window classes or the order of
  its controls may have changed. `src-electron/zoom-helper/ZoomHelper.cs`
  explains what each action relies on.
