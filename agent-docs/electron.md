# Electron Main Process and IPC

Detail file for [`AGENTS.md`](../AGENTS.md). Read it before changing
`src-electron/` or `window.electronApi`. The import-boundary rules live in
`AGENTS.md`.

## IPC Handlers and Channels

- The renderer talks to Electron exclusively through the typed
  `window.electronApi` object (interface `ElectronApi` in
  `src/types/electron.d.ts`), exposed by `src-electron/electron-preload.ts`.
- Nearly all `ipcMain` handlers are registered in `src-electron/main/ipc.ts` —
  the exceptions are `set-graphics-mode` and `get-graphics-status`, registered
  directly in `electron-main.ts` because they are tied to that file's own
  pre-`app.whenReady()` hardware-acceleration/crash-loop state. Channels are
  typed as unions: `ElectronIpcInvokeKey` (invoke/handle), `ElectronIpcSendKey`
  (send/on), `ElectronIpcSendSyncKey` (sendSync), `ElectronIpcListenKey`
  (webContents.send → renderer `on*` listeners).
- IPC inputs must be serializable; filesystem/network-sensitive values are
  validated in the main process (e.g. `openFolder` refuses non-directories,
  `setElectronUrlVariables` ignores malformed domains, sender URL is checked via
  `isSelf`).
- Main modules are grouped in `agent-docs/architecture.md`: downloads
  (`downloads.ts`, `download-transfer.ts`), SQLite (`sqlite.ts`), filesystem/zip
  (`fs.ts`, `open-folder.ts`), media workers (`heic.ts`, `image-size.ts`,
  `pdf.ts`, `ffmpeg.ts`, `playback-conversion.ts`), remote view
  (`remote-view*.ts`), Zoom (`zoom-*.ts`), windows (`window/`), storage
  (`resilient-storage.ts`), security (`security.ts`, `session.ts`, `secrets.ts`),
  updates/stores (`updater.ts`, `pending-update.ts`, `msix.ts`, `snap.ts`),
  startup/crash handling (`crash-loop.ts`, `elevation-required.ts`), and
  dev-only tools (`dev-menu.ts`, `dev-faults.ts`).

## Electron IPC Checklist

When adding or changing an Electron API:

- Update the channel unions and `ElectronApi` type in `src/types/electron.d.ts`.
- Add or update the main-process handler in `src-electron/main/ipc.ts` (or the
  module it delegates to) when the action needs main-process privileges.
- Add or update the preload exposure in `src-electron/electron-preload.ts`
  (module helpers live in `src-electron/preload/`: `ipc.ts`, `fs.ts`,
  `sqlite.ts`, `robot.ts`, `screen.ts`, `website.ts`, `zoom.ts`, `close.ts`,
  `log.ts`, `converters.ts`).
- Update `test/vitest/mocks/electronApi.ts` so renderer tests see the API.
- Keep IPC inputs serializable and validate untrusted or filesystem-sensitive
  values in the main process.
- Run the Electron project tests plus `yarn lint`.

## Preload Failures and Security

- If the preload throws before `contextBridge.exposeInMainWorld`, renderer code
  sees `globalThis.electronApi` as undefined and the app can't start. Since
  2026-11-17 `security.ts` listens for preload errors and reports them with
  `fn.name: 'preload-error'`, `preloadPath`, `url` and `window`; check that
  Sentry issue first when this appears.
- `security.ts` also owns permission handlers, trusted-domain checks and capture
  guards; `session.ts` sets CSP, CORS/header rewriting and the user agent.
- `handleIpcSendSync` supports async listeners by setting `e.returnValue` after
  the await, so synchronous renderer APIs (e.g. secret encrypt/decrypt) keep
  working.

## Sentry PII and Grouping

- Sentry is initialized in both processes with data collection limited
  (`cookies: false`, no HTTP bodies, no user info) so IP addresses/private
  values stay out of events. `scrubUserPaths` / `scrubUserPathsDeep` redact
  home-directory usernames before anything reaches Sentry (used in main-process
  `beforeSend`).
- The renderer uses a custom Pinia plugin (`src/stores/sentry-pinia.ts`): it
  adds an action breadcrumb per store action (frequent actions are filtered in
  `QUIET_ACTIONS` in `src/stores/index.ts`) and attaches redacted store state at
  event time (`redactStateForSentry` in `src/stores/sentry-state.ts`). Don't
  revert to `@sentry/vue`'s plugin: it sent private state and ran on every
  action.
- Filesystem errors are fingerprinted by code+syscall+function so one recurring
  failure doesn't fragment into one Sentry issue per path. Main-process events
  carry `contexts.fn` details and `sentry-tags.ts` adds environment tags.
- Renderer `errorCatcher` reports to Sentry in production and logs in dev.
  Always pass `contexts.fn.name` and useful ids/paths.
- `gpu-diagnostics.json` and Sentry GPU crash context include the graphics mode
  (see `graphics-modes.md`).

## Runtime Dependencies and Packaging

- Electron production dependencies are filtered in `quasar.config.ts` from
  `src-electron/package.json`; if main/preload code needs a runtime dependency,
  add it there (not just the root `package.json`). Dependabot does not watch
  `src-electron/`, so bump both copies and both lockfiles yourself when needed
  (see `AGENTS.local.md`).
- Packaging config (targets, entitlements, NSIS/portable, MSIX, snap, Sentry
  sourcemaps) lives in `quasar.config.ts` and `build/`.
- Store builds: `msix.ts` handles Windows package identity/startup task via
  `resources/startup-task-helper/StartupTaskHelper.exe` (built by
  `scripts/build-startup-task-helper.mjs`); `snap.ts` checks snap interfaces;
  `updater.ts` is store-aware. Do not hand-edit generated output.
