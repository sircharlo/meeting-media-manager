# Architecture and Code Map

Detail file for [`AGENTS.md`](../AGENTS.md). Read it before touching media,
download, JW-data, settings, store, Zoom or remote-view code, or when you don't
know where something lives.

## Feature Surface

- **Media calendar** (`MediaCalendarPage`): fetches the JW.org meeting schedule
  for the congregation's language, builds per-day media sections (midweek and
  weekend meeting parts, songs, videos, images, PDFs), downloads media to a
  local cache, and lets users add their own media or playlists to sections.
  Includes custom sections, hidden items, notes, undo and media conversion.
- **Media display**: an always-on-top fullscreen (or windowed) display window on
  a second screen presents media: video/audio playback, image slideshows,
  subtitles, zoom/pan, looping, playback speed. Controlled from the main window
  through `mediaPlaying` in the `current-state` store. Includes preview
  quality plans, audio-output recovery and unopenable-media handling.
- **Timer page + timer window**: per-part timers (countdown/count-up), meeting
  countdown, overtime indicators, timer part counts, reports; displayed on a
  second screen.
- **Remote view (beta)**: a small read-only web page served over the local
  network for a tablet/phone at the lectern. It shows the meeting countdown,
  timer, overtime, Zoom raised hands and optionally the media on screen. Devices
  pair with a rotating 6-digit code or QR key; only paired devices get data and
  per-item media, over SSE. Controls from the remote view are not implemented
  yet (`remote-view-controls-plan.md`, local only).
- **Zoom integration**: Zoom Meeting Manager (helper automation: on Windows,
  meeting start, roles, audio settings, raised hands, post-meeting actions; on
  macOS, everything but window layout),
  setup assistant, display-setup helper, self-test, meeting-missing/lost checks
  and shortcuts. Main logic in `src-electron/main/zoom-*.ts`; renderer helpers,
  stores and dialogs use the same `zoom-*` naming.
- **Present a website**: a second window showing a JW.org page (optionally
  mirroring/streaming content) with zoom and back/forward navigation.
- **OBS integration** (`src/utils/obs.ts`, `src/helpers/obs.ts`): connects to
  OBS Studio over obs-websocket to switch scenes, start/stop recordings, and
  control the media window presentation.
- **Download manager** (`src-electron/main/downloads.ts`): queued downloads with
  priorities (normal vs low/background), pause/resume, cancel-all, and
  temp-folder fallback when the cache directory is unusable. Each file is
  transferred by `src-electron/main/download-transfer.ts` (Electron
  `net.fetch`), with HTTP range-resume, progress throttling and stall timeout.
- **Background music**: plays music before/after the meeting, stopping N seconds
  before start time; configurable volume and folders.
- **Before/After Meeting Quick Actions**: big-button panel with live countdown,
  one-tap music start/stop, recording start/stop, and per-congregation
  checklists editable in Settings.
- **Watched folder**: chokidar watches a local folder and auto-imports dropped
  media into the right calendar day. A queue handles burst events.
- **Settings & setup**: per-congregation profiles, setup wizard, quick-start
  tour, two-pane Settings page with search/deep links, shared ("All profiles")
  settings, and an optional hashed settings PIN gate.
- **Integrations**: keyboard shortcuts (global, Electron `globalShortcut`),
  Zoom, OBS, custom events, meeting recording controls, media auto-export incl.
  FFmpeg conversion, cache auto-clear, updates (electron-updater, GitHub
  releases, store-aware behavior), Sentry crash reporting, Snap confinement
  checks, and demo mode for automated screenshots.
- **Yeartext & fonts**: annual yeartext with dynamically discovered fonts from
  WOL's CSS (`updateYeartextFontUrls` in the jw store,
  `getYeartextFontUrlsFromCss` in `src/shared/vanilla.ts`).

## Tech Stack

- **UI**: Quasar 2 (Vue 3 `<script setup lang="ts">` only), Vue Router (hash
  mode), Pinia 4 + `pinia-plugin-persistedstate` where a store sets `persist`.
- **Electron 45+** with @quasar/app-vite 3; main/preload in `src-electron/`.
- **Build/test**: TypeScript 6, Vite 8, Vitest 5 (projects `quasar`, `electron`,
  `docs`), Playwright only for demo-mode screenshots.
- **i18n**: Vue I18n; English source in `src/i18n/en.json`, other locales are
  Crowdin-generated (do not edit).
- **Docs**: VitePress site in `docs/` with per-language folders.
- **Package manager**: Yarn 4 (see `packageManager` in `package.json`), Node
  `^24.14.0`. Never use npm/pnpm.

## Repository Structure (annotated)

```
src/                         Renderer (Vue 3 + Quasar). Must NOT import src-electron.
  boot/                      Quasar boot files: globals (window.electronApi),
                             i18n, sentry, fonts, demo-mode, notify-types.
  components/                dialog/ (BaseDialog, ConfirmDialog, pickers,
                             RemoteViewPopup, Zoom dialogs, timer/music/OBS
                             popups), media/ (MediaList, MediaItem, MediaGroup,
                             MediaPreview, DownloadStatus, quick-action panels,
                             RemoteViewButton, TimerDockPanel), form-inputs/,
                             header/ (HeaderBase/Calendar/Settings/Website,
                             WeekCalendar), settings/ (GraphicsModeSetting,
                             SettingsPinCard/Gate, SharedSettingBadge),
                             ui/ (ActionIsland, NavDrawer, banners, tours,
                             dialogs helpers), dev/ (Dev actions, tooling.md).
  composables/               use* functions: media section/repeat/dividers/
                             drag-and-drop/undo, dialog state, timer, clock
                             correction, download batch, screen layout/claim,
                             graphics status, locale, motion mode, dev actions.
  constants/                 locales.ts, settings.ts, jw.ts, media.ts, date.ts,
                             general.ts, graphics.ts, notices.ts, jw-icons.ts,
                             mepslangs.ts, feature-nudges.ts, snap.ts, zoom.ts,
                             media-versions.ts.
  helpers/                   Feature logic: jw-media.ts, media-sections.ts,
                             mediaPlayback.ts, media-conversion.ts,
                             media-versions.ts, media-version-switch.ts,
                             media-undo.ts, media-item-notes.ts,
                             video-pictures.ts, language-variants.ts,
                             remote-view.ts, remote-view-data.ts, zoom*.ts,
                             meeting-quick-actions.ts, meeting-parts.ts,
                             meeting-program.ts (the parts and article color,
                             read from the EPUB), part-repeats.ts (media
                             cited by several parts), day-extras.ts (what's
                             added to a day can't fail it),
                             congregation-schedule.ts, background-music.ts,
                             export-media.ts, cleanup.ts, fs.ts, fs-retry.ts,
                             fonts.ts, error-catcher.ts, notifications.ts,
                             feature-nudges.ts, hidden-media.ts,
                             keyboardShortcuts.ts (register/dispatch),
                             keyboard-shortcuts.ts (raw robotjs sender),
                             obs.ts, audio-output-recovery.ts,
                             electron-api-manager.ts (renderer bootstrap),
                             cache-clear-lock.ts, unopenable-media.ts,
                             dev-state.ts, dev-bus.ts, demo-mode.ts, usage.ts,
                             date.ts, dates/reminders/yeartext/zoom helpers.
  i18n/                      Locale JSON. ONLY en.json is hand-edited.
  layouts/                   MainLayout, MediaPlayerLayout, TimerLayout,
                             RouteHelper.
  migrations/                Store-data migrations (MIGRATION_REGISTRY map).
  pages/                     MediaCalendarPage, MediaPlayerPage, TimerPage,
                             SettingsPage, SetupWizard, PresentWebsite,
                             ErrorNotFound.
  router/                    Vue Router routes (hash mode).
  shared/                    Code safe for BOTH renderer and Electron main:
                             vanilla.ts (log, uuid, sanitizeFilename,
                             scrubUserPaths, font/URL extractors),
                             filesystem-errors.ts, network-errors.ts,
                             zoom-layout.ts. Keep it renderer/main-neutral.
  stores/                    Pinia stores. Persisted (set `persist`): app-settings,
                             congregation-settings, current-state, jw.
                             Session-only: attention, demo-mode, dialog-state,
                             hand-alert, media-conversion,
                             meeting-quick-actions, music, obs-state,
                             recording-state, zoom-display-setup, zoom-state.
                             sentry-state.ts redacts store state for Sentry
                             reports; sentry-pinia.ts is the custom Sentry
                             Pinia plugin.
  types/                     Shared TS types, barrel-exported via index.d.ts:
                             electron.d.ts (ElectronApi + IPC unions),
                             settings.d.ts, media.d.ts, jw/, obs.d.ts,
                             timer.d.ts, zoom.d.ts, fs.d.ts, general.d.ts,
                             search.d.ts, dates.d.ts, notices.d.ts,
                             feature-nudges.d.ts, media-conversion.d.ts,
                             congregation-lookups.d.ts, github.d.ts,
                             meeting-quick-actions.d.ts, video-duration.d.ts.
  utils/                     Logic: api.ts (fetchRaw/fetchJson + cache + retry +
                             damaged-cache reload), fs.ts (cache path resolution,
                             publication dirs), jw.ts, jw-images.ts,
                             jw-playlist.ts, sqlite.ts (executeQuery via
                             preload), settings.ts, media.ts, converters.ts,
                             queue.ts, fetch-retry.ts, website*.ts, obs*.ts,
                             remote-view-settings.ts, zoom.ts, bible-verses.ts,
                             clock.ts, correct-time.ts, date.ts, modal/dialog
                             plugin, migrations.ts, profile-settings.ts,
                             clone-settings.ts, debounced-storage.ts,
                             download-progress.ts, settings-pin.ts,
                             language-variants.ts, picture-similarity.ts,
                             timer-report.ts, general.ts, time.ts, icon-map.ts,
                             liquid-motion.ts.

src-electron/                Electron main + preload. May import only src/types,
                             src/constants, src/shared from src/.
  constants.ts               Env-derived constants, JW/trusted domains, store IDs.
  electron-main.ts           App entry: Sentry init, single-instance lock,
                             crash-loop handling, GPU diagnostics, menu,
                             process-crash handling, window creation.
  electron-preload.ts        contextBridge exposure — builds window.electronApi.
  main/                      Main-process modules:
    ipc.ts                   Nearly all ipcMain handlers (one exception in
                             electron.md).
    downloads.ts             Download queue, priorities, pause/resume, retries.
    download-transfer.ts     One file's HTTP transfer (net.fetch, .part resume).
    remote-jwpub.ts          Fetch/extract remote JWPUB helpers.
    remote-view*.ts          Local HTTP server, SSE page/assets, pairing, paired
                             devices, media sharing, addresses.
    zoom-*.ts                Zoom helper manager/process (PowerShell helper on
                             Windows, a Swift program on macOS),
                             layout, version detection, test participants.
    session.ts               CSP, trusted-domain/CORS headers, user agent.
    fs.ts, open-folder.ts    File dialogs, watch folders, zip/unzip, paths.
    sqlite.ts                executeQuery + connection lifecycle.
    ffmpeg.ts, playback-    Video conversion and playback-conversion planning.
    conversion.ts
    heic.ts, image-size.ts,  Utility-process workers (HEIC→JPEG, image size,
    pdf.ts                   PDF).
    screen.ts,               Screen listeners, display-bounds helpers.
    screen-utils.ts
    disk-space.ts, clock.ts  Low-disk detection, clock helpers.
    secrets.ts               OS-keychain encrypt/decrypt.
    security.ts              Permission handlers, trusted domains, preload
                             error reporting, capture guards.
    shortcuts.ts             globalShortcut registration from settings.
    updater.ts,              electron-updater, pending-update state, store
    pending-update.ts, msix  awareness/startup tasks.
    snap.ts,                 Snap confinement checks, Windows elevation check.
    elevation-required.ts
    utils.ts                 captureElectronError, isSelf/isTrustedDomain,
                             fetchJsonFromMainProcess, path scrubbing.
    resilient-storage.ts     JSON read/write with temp fallback + cache.
    crash-loop.ts            Crash-loop detection (clean-exit flag).
    dev-menu.ts, dev-faults.ts  Dev-only Demo menu, devEmit, faked faults.
    waf-challenge.ts         Cloudflare/WAF challenge handling.
    os-support.ts            Unsupported OS warnings.
    sentry-tags.ts           Tags added to Sentry events.
    timer-remote-firewall.ts Firewall helpers for the remote view.
    window/                  window-base/main/media/timer/website/bounds/state.
  preload/                   ipc.ts (invoke/send/listen/sendSync), fs.ts,
                             sqlite.ts, robot.ts (robotjs), screen.ts,
                             website.ts, zoom.ts, close.ts, log.ts,
                             converters.ts.

docs/                        VitePress docs. Hand-edit only docs/src/en/** and
                             docs/locales/en.json; other locales are Crowdin PRs.
test/                        test/vitest (setup/, mocks/, helpers/), test/
                             playwright (screenshot tests, yarn screenshot:refresh),
                             test/zoom-live (live Zoom tests, local env only).
scripts/                     Maintenance/CI scripts: update-langs.py,
                             update-release-notes.py, close-released-issues.py,
                             release-commits.py, sentry-triage.mjs,
                             fetch-ffmpeg.mjs, build-startup-task-helper.mjs,
                             fix-i18n-locales.mjs, cleanup-crowdin.mjs,
                             zoom-ci/, zoom-live/, i18n-quality/ pipeline.
build/                       Icon font sources (svg2font), logos, packaging assets
                             (installer.nsh, entitlements, splash, flatpak).
```

Import aliases available everywhere: `src/`, `src-electron/`, `stores/`,
`components/`, `pages/`, `layouts/`, `boot/`, `assets/`, `main/` (electron main),
`preload/` (electron preload), `app/` (repo root, e.g. `app/package.json`), and
`#q-app` (Quasar runtime). Vitest mirrors these aliases in `vitest.config.mts`.

Two keyboard-shortcut helpers have similar names:
`src/helpers/keyboardShortcuts.ts` (register/dispatch configured shortcuts) and
`src/helpers/keyboard-shortcuts.ts` (sends a raw shortcut via robotjs). Don't
confuse them.

## Domain Model & Data Flow

- **Congregation profiles**: `congregation-settings` store keeps
  `congregations: Record<uuid, SettingsValues>`. `current-state.currentCongregation`
  is the active profile id. Settings are defined once in
  `src/constants/settings.ts` (`settingsDefinitions` + `defaultSettings`) and
  typed in `src/types/settings.d.ts`; the settings UI, validation and missing-key
  backfill derive from those definitions. Groups: `app`,
  `congregationMeetings`, `mediaRetrievalPlayback`, `meetingTimer`, `remoteView`,
  `integrations`, `interfaceShortcuts`, `advanced`.
- **Shared (all-profile) settings**: few settings are stored once for every
  profile: in the `app-settings` store (`graphicsMode`, etc.), in marker/JSON
  files (auto-update, beta updates, paired remote-view devices) or in a
  main-process file. `SHARED_SETTINGS` in `src/constants/settings.ts` lists the
  ones the settings page shows, with their group: they get an "All profiles"
  badge (`SharedSettingBadge.vue`) and deep links resolve from it. A hashed
  `settingsPin` protects Settings access (`SettingsPinGate.vue`).
- **JW cached data** (`jw` store): `lookupPeriod[congregationId]` is an array of
  `DateInfo` days, each with `mediaSections` (array of sections, each with
  `items: MediaItem[]`). Fetching is: `src/utils/api.ts` (fetchJson/fetchRaw,
  caching, retry, offline tolerance) → helpers (`jw-media.ts`,
  `congregation-schedule.ts`) → store actions. The store is persisted, so dates
  rehydrate from strings in `persist.afterHydrate`.
- **MediaItem** (`src/types/media.d.ts`): `uniqueId`, `pubMediaId`, `fileUrl`,
  `source` ('dynamic' from JW.org / 'additional' user-added), `tag`
  (song/video/image/...), `children`, `hidden`, `sortOrderOriginal`,
  `duration`, notes and version fields. Helper functions
  `addUniqueByIdAt`, `deduplicateById`, `replaceMissingMediaByPubMediaId` live
  in `src/stores/jw.ts`. Media versions/switching, undo and conversion live in
  the matching `src/helpers/media-*.ts` and `media-conversion` store.
- **Files/cache layout**: cache root resolved by `src/utils/fs.ts`
  (`getCachedUserDataPath`, custom `cacheFolder` setting, machine-wide fallback,
  `registerCachePathProvider`), with `Publications/`, `Fonts/`,
  `Additional Media/` and a `Temp/` that bypasses the custom folder. Paths use
  `upath`, never `node:path`.
- **Downloads**: renderer calls `electronApi.downloadFile(url, saveDir, ...)`;
  the main process queues it and emits `downloadProgress/downloadCompleted/...`
  events back to the renderer, tracked in `current-state` `downloadProgress` and
  rendered via `DownloadStatus.vue` / `MediaItemDownloadOverlay.vue`.
- **Remote view**: `src-electron/main/remote-view.ts` owns the HTTP server on
  the LAN, pairing and SSE; `remote-view-addresses/devices/media/page/pairing.ts`
  split concerns; renderer enables/stops it and pushes updates via
  `src/helpers/remote-view.ts` + `remote-view-data.ts`. Widgets/buttons in
  `components/media/RemoteView*.vue` and `dialog/DialogRemoteViewPopup.vue`.
- **Zoom**: main-process helper process/manager (`zoom-helper-manager.ts`,
  `zoom-helper-process.ts`, `zoom-layout.ts`, `zoom-version.ts`) talks to the
  PowerShell helper in `src-electron/zoom-helper/`, or on macOS to the Swift one
  in `src-electron/zoom-helper-mac/` (same JSON protocol, compiled by
  `scripts/build-zoom-helper-mac.mjs`, finds Zoom's controls by identifier). A
  setting's `platforms` says whether macOS has it: gate Zoom features with
  `src/helpers/zoom-support.ts`. Renderer orchestration lives
  in `src/helpers/zoom*.ts` and `src/stores/zoom-state.ts`,
  `zoom-display-setup.ts`, `hand-alert.ts`.
- **Sentry state**: custom Pinia plugin (`src/stores/sentry-pinia.ts`) adds
  action breadcrumbs (quiet actions filtered in `src/stores/index.ts`) and reads
  redacted store state at event time (`src/stores/sentry-state.ts`).

## Common Task Cheat-Sheet

- **Add/change a setting**: `src/constants/settings.ts` (`settingsDefinitions`,
  `defaultSettings`) + `src/types/settings.d.ts` + `src/i18n/en.json` keys. A
  setting shared by every profile also goes in `SHARED_SETTINGS`, so the
  settings page marks it "All profiles".
- **New feature? Suggest it**: if it's a good candidate (off by default, useful
  to many congregations, a safe toggle or with its own setup path), add it to
  `FEATURE_NUDGES` in `src/constants/feature-nudges.ts` (order = priority, an
  eligibility rule, a Settings deep link or an event), with friendly
  `feature-nudge-<id>-title` / `-body` strings in `src/i18n/en.json` naming what
  it does and why it helps. `DialogFeatureNudge.vue` shows it once per profile;
  pick/snooze/timing logic is in `src/helpers/feature-nudges.ts`.
- **New Electron API**: follow the IPC checklist in `electron.md` (4–5 files).
- **Bug in downloads**: `src-electron/main/download-transfer.ts` (one file's
  transfer) → `downloads.ts` (queue) → IPC events → `src/stores/current-state.ts`
  `downloadProgress` → `DownloadStatus.vue`.
- **Bug in media display**: `src-electron/main/window/window-media.ts` +
  `src/helpers/mediaPlayback.ts` + `MediaPlayerPage.vue` + `mediaPlaying` state.
- **JW data not fetching / wrong items**: `src/utils/api.ts` → `jw` store actions
  → `src/helpers/jw-media.ts` / `congregation-schedule.ts`. Offline/network
  errors: `src/shared/network-errors.ts`, `src/utils/fetch-retry.ts`.
- **Media versions / language variants**: `src/helpers/media-versions.ts`,
  `media-version-switch.ts`, `language-variants.ts`, `video-pictures.ts`,
  `src/utils/jw-images.ts`, `picture-similarity.ts`, and `MediaVersions*.vue`.
  Check the branch/working tree: these may be newer than `master`.
- **Remote view**: server/pairing in `src-electron/main/remote-view*.ts`,
  renderer side in `src/helpers/remote-view*.ts`, UI in
  `components/media/RemoteView*.vue` and `DialogRemoteViewPopup.vue`.
- **Zoom**: `src-electron/main/zoom-*.ts` + `zoom-helper/` (Windows) and
  `zoom-helper-mac/` for automation;
  renderer helpers/stores/dialogs named `zoom*` / `DialogZoom*`.
- **OBS behavior**: `src/utils/obs.ts` (connection), `src/helpers/obs.ts`
  (actions), `src/stores/obs-state.ts`, `ObsStatus.vue`.
- **Persisted store shape changes**: edit the store + add a migration to
  `src/migrations/` (see `app-settings` store's `ensureMigrations`).
- **Filesystem edge cases (cloud drives, permissions)**: `src/shared/filesystem-errors.ts`
  and `src/utils/fs.ts` / `fs-retry` helpers — many fixes live here.
- **Screenshots/visual regression**: `test/playwright` + `M3_DEMO_MODE`.

```

```
