# Commands, Generated Assets and Releases

Detail file for [`AGENTS.md`](../AGENTS.md). Read it when you need a command
beyond `dev`/`lint`/`test:unit`/`format`, regenerate assets, change language
availability, or work on tests' setup or the release flow.

## Commands

- `yarn install` installs dependencies (Yarn 4, `--immutable` in CI).
- `yarn electron-rebuild` rebuilds native Electron modules (robotjs).
- `yarn generate:icons` regenerates the custom `mmm-*` icon font from
  `build/icons` (svg2font).
- `yarn generate:logos` regenerates logo assets.
- `yarn generate:jw-icons-fallbacks` / `yarn refresh:jw-icons-fallbacks`
  maintain the JW icon-font fallback map (backs
  `.github/workflows/refresh-jw-icons-fallbacks.yml`).
- `yarn refresh:mepslangs` adds the website's new languages to the built-in
  list (`src/constants/mepslangs.ts`), with the numbers read from its JWPUB
  files. `refresh-mepslangs.yml` runs it monthly and opens a pull request.
- `yarn dev` starts the Electron app in development mode (runs `fix:i18n` first).
- `yarn build` / `yarn build:debug` / `yarn build:unpacked` build the app
  (packaged / debug / skip packaging). They run `fix:i18n`,
  `scripts/fetch-ffmpeg.mjs` and `scripts/build-startup-task-helper.mjs` first.
- `yarn lint` runs ESLint and `vue-tsc` type checks for app and Electron code.
- `yarn test:unit` runs renderer + Electron unit tests (runs `fix:i18n` first).
  Focused: `yarn vitest run --project quasar <file>` or
  `yarn vitest run --project electron <file>`.
- `yarn test:zoom-hand`, `yarn test:zoom-live`, `yarn test:zoom-share` run the
  live Zoom tests in `test/zoom-live/` (need local `.env.zoom-test` and a real
  Zoom install; not part of `test:unit`).
- `yarn test:external-apis` asks the external APIs M³ depends on, for real, and
  compares their answers with what M³ reads (`test/external-apis/checks.ts`).
  `external-apis.yml` runs it weekly and keeps an `external-api` issue up to
  date. When M³ starts to read another API or another field, add it there.
- `yeartext-check.yml` compares, monthly, the yeartext in M³'s media window with
  JW Library's at 1280x720, in the languages of
  `scripts/yeartext-check/languages.json`, and keeps a `yeartext` issue up to
  date. It only runs on GitHub: run the workflow by hand, or open a PR that
  changes it. Its pictures are encrypted, and must not be made public:
  `7z x yeartext-private.7z -p<ZOOM_CI_ARTIFACT_KEY>`.
- `yarn depcheck` checks for unused/missing dependencies.
- `yarn format` runs Prettier over everything; check with
  `yarn prettier --check <files>`.
- `yarn docs:dev` / `yarn docs:build` / `yarn docs:preview` / `yarn docs:lint`
  / `yarn docs:test` work on the docs site.
- `yarn docs:check-links` (part of `docs:build`) checks the built site's links:
  pages, anchors, and that a page's text stays in its language. Link to
  another docs page as `/page#anchor`: the build adds the language.
- `yarn docs:demos:screenshots` (part of `docs:build` and `docs:dev`) takes the
  docs' pictures of the app from `docs/demos`, in every language and both
  themes (`<AppScreenshot name="…">`). They aren't committed.
- The docs' look is `docs/.vitepress/theme/`; its components' text, the home
  page's included, is in `docs/locales/en.json`, not in the Markdown.
- To name a button or another text of the app in a docs page, write its
  `src/i18n/en.json` key as `` `app:extra-media` ``: readers get the label M³
  shows, in their language, and the build fails if the key is gone.
- The settings guide has no text of its own to update: the build writes it from
  `src/constants/settings.ts` and the app's i18n
  (`docs/utils/settings-reference.ts`). A setting drawn by hand in
  `SettingsPage.vue` must be added to `HAND_DRAWN` there.
- `yarn screenshot:refresh` re-runs Playwright screenshots (demo mode).
- `yarn fix:i18n` / `yarn fix:docs` normalize locale JSON and docs markdown
  respectively. `fix:i18n` also runs in self-healing (write) mode at the start
  of `dev`/`build*`/`test:unit`, so a bad Crowdin export is repaired in place
  instead of failing the pipeline; it still exits non-zero on messages it cannot
  auto-repair. `fix:docs` runs in `--check` mode inside docs commands.
- Env flags that change behavior: `M3_DEMO_MODE=1` (demo/screenshot mode —
  network fetches fail intentionally), `TEST_VERSION=true` (test build identity),
  `M3_ENABLE_GPU_DIAGNOSTICS` (Chromium GPU logging).

## Worktrees and Fresh Checkouts

- On a fresh checkout or new worktree, run `yarn install` (or link the main
  checkout's `node_modules` and `src-electron/node_modules` with directory
  junctions, plus copy `.quasar` and generated `src/css/mmm-icons.*`). Run
  `npx quasar prepare` before Vitest if `.quasar` was not generated yet.
- Remove junctions with `cmd /c rmdir <junction>` before
  `git worktree remove --force`; never recursively delete a worktree that still
  contains junctions.

## Dev Actions (dev builds only)

`yarn dev` adds a tools button at the end of the action island. Its popup
(`src/components/dev/DialogDevActionsPopup.vue`) shows on demand what users
only see at a given moment, on a failure or once: the run-up to a meeting and
its end, background music starting and stopping by itself, download failures,
every updater toast, crash notices, the yeartext offer, Zoom prompts, feature
suggestions, tours and reminders, plus the Demo menu's commands. It turns orange
while it fakes something. "Stop faking everything" undoes it all.

- The actions live in `src/composables/useDevActions.ts`, in hardcoded English
  (never user-facing), like the Demo menu.
- What they fake lives in `src/helpers/dev-state.ts` (today's meeting time,
  failed requests). Each check that reads it is behind `import.meta.env.DEV`, so
  production never fakes anything. The button and popup are async components that
  production builds leave out.
- State only a component's own code shows goes through `useDevBus()`
  (`src/helpers/dev-bus.ts`), which that component listens to in dev builds.
- Main-process events go through `electronApi.devEmit` (an allowlist in
  `src-electron/main/dev-menu.ts`) to their real renderer handlers. Faked
  main-process failures (failed downloads, low disk space) go through
  `electronApi.setDevFault` (`src-electron/main/dev-faults.ts`). Both are only
  handled in dev builds.

## Generated and Build Assets

- Do not hand-edit generated build output such as `dist/`, `.quasar/`, or
  generated docs output.
- `src/i18n/index.ts`, `docs/locales/index.ts`, and `src/constants/locales.ts`
  contain script-managed sections — treat the `update-langs` comments seriously.
- Build assets under `build/icons` and `build/logos` feed generation scripts
  (`yarn generate:icons`, `yarn generate:logos`); edit source assets, then run
  the generator. `scripts/update-jw-icons-fallbacks.mjs` /
  `refresh-jw-icons-fallbacks.mjs` maintain WOL icon fallbacks.

## Enabling or Disabling a Language

- To enable/disable a language, update both `src/constants/locales.ts`
  (`LanguageValue` union + `enabled` array) and the generated import in
  `src/i18n/index.ts` as described in `CONTRIBUTING.md`. Docs language imports in
  `docs/locales/index.ts` follow the same generated-language pattern.

## Releases & CI

- Releases are triggered by running the `Manual Release` workflow
  (`workflow_dispatch`; beta releases also run nightly via `Release Beta
Version`) — not by hand-editing `package.json`. The workflow bumps the version
  and commits `chore: bump version to vX.Y.Z [skip ci]` (see `CONTRIBUTING.md`),
  then builds assets into a **draft** GitHub release. Publish the draft by hand;
  publishing triggers `store-release.yml` (Snap stable, Microsoft Store, Flathub
  files/PR when enabled). After a re-run, regenerate draft notes from the
  CHANGELOG section if it changed.
- Mergify + `chore:` commits drive the changelog. Dependabot PRs skip the build
  in `ci.yml`, and Mergify only auto-merges same-major bumps; see
  `AGENTS.local.md` for the requeue and major-bump procedure.
- Publishing a stable release runs `Close Released Issues`: each issue labelled
  `awaiting-release` whose fix is in the release gets a "Released in vX.Y.Z"
  comment and the `released` label instead, and is closed. Fixes merged after the
  release was built keep waiting. Run by hand, it previews by default.
- Flathub submission is on hold (its policy restricts AI-generated manifests/PRs
  and requires disclosure); do not submit without checking with the user.

## Test Setup Details

- Vitest projects are defined in `vitest.config.mts`, which mirrors the import
  aliases. Setup files: `test/vitest/setup/setup.quasar.ts`,
  `setup.electron.ts`, `setup.docs.ts`.
- Mocks in `test/vitest/mocks/`: `electronApi.ts` (must be updated when
  `ElectronApi` changes), `http.ts` (msw handlers for JW.org API), `jw.ts`,
  `store.ts`, `pinia.ts`, `github.ts`, `media-versions.ts`. Shared helpers live
  in `test/vitest/helpers/`.
- `import.meta.env.VITEST` is set under test; `fetchRaw` skips some logging and
  demo-mode network blocking is real, so tests mock fetch via msw. msw 3
  intercepts below `fetch`; happy-dom would send CORS preflights, so the quasar
  project disables the same-origin policy in test settings.
- In Pinia v4, plugins registered via `pinia.use()` only take effect once the
  pinia is installed into an app (`app.use(pinia)`). A bare `createPinia()` +
  `pinia.use()` in a test silently no-ops the plugin. Use
  `createPersistedPinia()` from `app/test/vitest/mocks/pinia` (registers
  `pinia-plugin-persistedstate` _and_ installs the pinia) or
  `createTestingPinia()`. The `local/no-bare-pinia-use` ESLint rule enforces
  this in test files.
- ESLint has project-local rules (`local/no-bare-pinia-use`,
  `local/no-watch-before-const`, import boundary rules); `yarn lint` is the
  source of truth. Keep tests deterministic: use `enableAutoUnmount(afterEach)`
  for components with timers to avoid "Unhandled Errors" in CI.
- Playwright screenshot tests live in `test/playwright` and run with
  `yarn screenshot:refresh` (demo mode). Live Zoom tests live in `test/zoom-live`
  and use a local env file; they are separate from the unit suite.
