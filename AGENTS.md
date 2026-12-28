# Agent Guide

This repository is Meeting Media Manager (M³), a cross-platform Electron desktop
app for downloading and presenting meeting media for congregations of Jehovah's
Witnesses. It is an Electron app, not a web app: nearly every feature crosses
the renderer ⇄ main-process boundary.

This file holds the rules most tasks need. It complements `CONTRIBUTING.md`; it
does not replace it. To keep context small, read only the detail file that
matches the task.

If `AGENTS.local.md` exists in this repo root, it holds personal/local workflow
notes (not committed): git setup, Sentry/Sonar access, release practice and
current project state. Read only the sections that match the task. Never commit
it.

## Detail Files

- [`agent-docs/architecture.md`](agent-docs/architecture.md): feature surface,
  annotated repo map, import aliases, domain model and data flow (profiles,
  media sections, `MediaItem`, cache layout, downloads, remote view), and a
  where-to-look cheat-sheet. Read before touching media, download, JW-data,
  settings, store, Zoom or remote-view code, or when you don't know where
  something lives.
- [`agent-docs/electron.md`](agent-docs/electron.md): IPC channels and the
  checklist for adding or changing an Electron API, main-process modules and
  security rules, Sentry PII scrubbing and grouping, utility processes and
  packaging. Read before changing `src-electron/` or `window.electronApi`.
- [`agent-docs/graphics-modes.md`](agent-docs/graphics-modes.md): the three
  graphics modes, the requested/forced state file, the crash-fallback ladder,
  diagnostics and the manual QA matrix. Read before changing graphics startup,
  crash handling or the graphics setting.
- [`agent-docs/tooling.md`](agent-docs/tooling.md): every `yarn` command and
  env flag, generated assets, enabling a language, release/CI flow, and test
  setup details.

## Stack and Commands

- Quasar 2 (Vue 3, `<script setup lang="ts">` only), TypeScript 6, Electron 45+,
  Pinia 4 (a few stores persisted with `pinia-plugin-persistedstate`), Vue I18n,
  Vite 8, VitePress, Vitest 5, Playwright (screenshots only). Yarn 4.19 and Node
  `^24.14.0`; never use npm/pnpm.
- `yarn dev` runs the app; `yarn lint` runs ESLint + `vue-tsc` (both must
  pass); `yarn test:unit` runs renderer + Electron unit tests; `yarn format`
  writes Prettier (`yarn prettier --check <files>` checks it).
- Focused test: `yarn vitest run --project quasar src/path/to/file.test.ts`
  (use `--project electron` for `src-electron/` tests). Run the smallest useful
  check first; run the full suite or `yarn lint` when the change warrants it.
- Full command list and flags: [`agent-docs/tooling.md`](agent-docs/tooling.md).

## Process Boundaries

- Renderer code in `src/` must not import from `src-electron/`. Electron
  main/preload may import only `src/types`, `src/constants` and `src/shared`
  from `src/`, and main and preload must not import each other. ESLint and an
  Electron unit test (`src-electron/main/__tests__/architecture.test.ts`)
  enforce this.
- The renderer reaches Electron only through the typed `window.electronApi`
  (`ElectronApi` in `src/types/electron.d.ts`). To add or change an Electron
  API, follow the checklist in `agent-docs/electron.md`.
- Build paths with `upath` (`join`, `dirname`, `basename`), never `node:path`.

## Error Handling and Logging

- Never use `console.*` in app code (`no-console` is an ESLint error).
- **Renderer**: `errorCatcher(error, { contexts: { fn: { name: 'fnName', ... } } })`
  from `src/helpers/error-catcher.ts`. Always pass `contexts.fn.name` so Sentry
  can group, and add ids/paths that identify what failed.
- **Electron main/preload**: `captureElectronError(error, { contexts })` from
  `src-electron/main/utils.ts`, plus `addElectronBreadcrumb` for breadcrumbs.
- **Logging**: `log(message, prefix, type, ...details)` from
  `src/shared/vanilla.ts`; `prefix` must be a `LogPrefix` key (e.g. `'jw'`,
  `'electronDownloads'`, `'mediaPlayback'`). Renderer log prefixes may contain
  emojis; **log() message strings in Electron main/preload must not contain
  emojis** (ESLint).
- **A feature must never fail a meeting day.** `day.status = 'error'` means the
  meeting's own media couldn't be fetched, and only
  `updateFetchedMeetingDayStatus` (`src/helpers/jw-media.ts`) sets it (ESLint).
  Anything else done to a day (titles, headings, order, colors…) runs after the
  status is known, through `applyDayExtra` (`src/helpers/day-extras.ts`), which
  undoes and reports a failure; asynchronous extras catch their own errors and
  leave the day as it was. Add a test that makes the extra throw.
- Classify network errors with `isFetchNetworkError`
  (`src/shared/network-errors.ts`) and filesystem errors with
  `src/shared/filesystem-errors.ts` before deciding whether to report.

## Vue/UI and Code Style

- Components use `<script setup lang="ts">` only; Vue attributes are
  alphabetized; place watchers (`watch`, `watchEffect`, `watchImmediate`,
  `whenever`, VueUse watcher helpers) after all `const` declarations they read
  (directly or transitively; `local/no-watch-before-const` only catches direct
  references).
- Follow existing Quasar patterns and local components before adding new UI
  abstractions; prefer existing `mmm-*` icons (run `yarn generate:icons` if icon
  assets change).
- New user-facing copy uses i18n keys in `src/i18n/en.json`, never hardcoded
  visible strings in templates or TS.
- Keep logic SonarQube-friendly (see `sonar-project.properties`): no nested
  ternaries; prefer early returns, small helpers and named variables; don't
  copy existing anti-patterns.
- ESLint `perfectionist` enforces the order of imports, object keys and more:
  don't hand-order, let `yarn lint` / lint-staged fix it. Prettier: 2 spaces,
  LF, UTF-8, final newline.

## Testing

- Vitest projects: `quasar` (`src/**/*.test.ts`, happy-dom), `electron`
  (`src-electron/**/*.test.ts`, node), `docs`. Run the smallest useful command
  first (one file), then `yarn test:unit` / `yarn lint` when warranted.
- Reuse mocks in `test/vitest/mocks/` (`electronApi.ts` must track
  `ElectronApi`; tests mock fetch via the msw handlers in `http.ts`; pinned
  mocks exist for JW data, GitHub, Pinia and media versions).
- Bug fixes get a focused regression test near the affected code; UI tests
  assert behavior and rendered state, not implementation details.
- Never pair a bare `createPinia()` with `pinia.use()` in tests (the plugin
  silently no-ops); use `createPersistedPinia()` from
  `app/test/vitest/mocks/pinia` or `createTestingPinia()`
  (`local/no-bare-pinia-use` enforces this).

## Localization and Crowdin

- Do not translate strings manually. Only populate or edit English source content:
  - `src/i18n/en.json`
  - `release-notes/en.md`
  - `docs/src/en/**`
  - `docs/locales/en.json`
- Other language files come from Crowdin PRs (`crowdin.yml`). Don't edit them
  unless the task is specifically about Crowdin configuration or output.
- Don't edit sections marked `This file will be updated by the update-langs
script` (in `src/i18n/index.ts`, `docs/locales/index.ts`,
  `src/constants/locales.ts`) unless intentionally changing language
  availability (steps in `agent-docs/tooling.md`).

## Generated Files

- Don't hand-edit `dist/`, `.quasar/` or generated docs output. For icons and
  logos, edit the sources in `build/icons` / `build/logos` and run the
  generator.
- If main/preload code needs a runtime dependency, add it to
  `src-electron/package.json`, not just the root `package.json`.

## Common Changes

- **Add/change a setting**: `src/constants/settings.ts` (`settingsDefinitions`,
  `defaultSettings`) + `src/types/settings.d.ts` + `src/i18n/en.json` keys. A
  setting every profile shares (not stored per profile) also goes in
  `SHARED_SETTINGS`, so the settings page marks it "All profiles".
- **Persisted store shape change**: edit the store and add a migration to
  `src/migrations/`.
- **New feature**: if it's a good candidate (off by default, useful to many
  congregations, a safe toggle or with its own setup path), add it to
  `FEATURE_NUDGES` in `src/constants/feature-nudges.ts` with friendly
  `feature-nudge-<id>-title` / `-body` strings in `src/i18n/en.json` (details
  in `agent-docs/architecture.md`).

## Commits, Releases and Changelog

- Conventional Commits: branch `type/description`, commit
  `type(scope?): description`; PRs are squash-merged using the PR title. Write
  detailed, context-rich commit messages, matching recent history.
- Link issues with `Refs #123`, never `Fixes`/`Closes #123`: those close the
  issue at merge, and an issue stays open, labelled `awaiting-release`, until a
  stable (non-beta) release has its fix. Publishing that release closes it
  (`close-released-issues.yml`).
- Never bump versions, touch release metadata, or hand-craft a
  `chore: bump version to ...` commit unless the task explicitly requires it;
  the `Manual Release` workflow does that.
- **Changelog**: every user-facing change (new feature, bug fix, tweak, or
  notable chore) also gets a line in the `## UPCOMING VERSION` section at the
  top of `CHANGELOG.md`, in the existing curated, categorized style
  (✨ New Features / 🛠️ Improvements and Tweaks / 🐞 Bug Fixes / 🔧 Chores).
  Create the section if it's missing (e.g. right after a release). It is synced
  into `release-notes/en.md` so translators get upcoming changes early, and the
  release script renames it to the real version.

## PR Hygiene

- Keep changes scoped to the requested behavior; avoid opportunistic refactors.
- Do not change translated files, generated artifacts, or release metadata
  unless the task explicitly requires it.
- Before finishing, summarize what changed and mention any tests/checks run
  (and why any were skipped).
