# Graphics Modes

Detail file for [`AGENTS.md`](../AGENTS.md). Read it before changing
`graphicsMode`, `hw-accel-disabled.json`, the GPU crash fallback, or the
graphics status UI.

## The setting

`graphicsMode` is **machine-wide**, not per congregation: a GPU and its driver
do not change when the operator switches profiles, and Chromium applies the
mode before any profile is loaded. It lives in the persisted `app-settings`
store (`src/stores/app-settings.ts`) and is edited from
**Settings → Advanced → Graphics acceleration**
(`src/components/settings/GraphicsModeSetting.vue`).

The main process owns the launch decision and the stored file; the renderer
only asks it to change the requested mode through the `set-graphics-mode` IPC
channel. `get-graphics-status` returns the requested, active and next-launch
modes plus the GPU feature status.

## Modes

| Mode           | What it does                                                                                                                            | Cost                                                                                                                                                                                                                                      |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `full`         | No switches. Everything is drawn and decoded by the GPU.                                                                                | None                                                                                                                                                                                                                                      |
| `software-ui`  | `disable-accelerated-2d-canvas`, `disable-gpu-rasterization`, `disable-oop-rasterization`, plus `disable-direct-composition` on Windows | Interface raster and canvas move to the CPU; the compositor and video decode stay on the GPU. On Windows, windows are presented without DirectComposition, so nothing goes on hardware overlay planes and Windows copies each video frame |
| `all-software` | `app.disableHardwareAcceleration()`, plus `disable-gpu-sandbox` on Linux                                                                | Slowest; no GPU use at all                                                                                                                                                                                                                |

Measurements used to choose the middle stop: two 1080p60 players plus the UI
and window capture kept 59 fps and 0 dropped frames with `full`, stayed near
the decode rate with `software-ui`, and fell to roughly 52 fps with ~110
dropped frames with `all-software` (or with the compositor disabled). The
`software-ui` figures, and the preview costs in `getMediaPreviewPlan`
(`src/utils/media.ts`), predate `disable-direct-composition`: re-measure them
on Windows, Intel graphics first.

### Why `software-ui` disables DirectComposition on Windows

Field report (Windows 11 26H2, Intel UHD 630 with a 2021 driver, Zoom with
many participants' videos): in `software-ui`, the taskbar, menus and window
frames vanished, window contents glitched without their frames and the
pointer stopped redrawing, with nothing logged (no driver reset, no `dwm.exe`
crash). The next two meetings, in `all-software`, had no glitch. The likely
mechanism is the desktop compositor's layer stalling while hardware overlay
(MPO) planes keep showing app content: through DirectComposition, Chromium can
put M³'s videos on overlay planes alongside Zoom's.

Without DirectComposition, Chromium presents through ANGLE's copy-based
(`DXGI_SWAP_EFFECT_SEQUENTIAL`) swap chain, so M³ never takes an overlay
plane, while GPU compositing and hardware video decode (and the
`video_decode` feature status the preview plan reads) stay as they are. Cost:
Windows copies each frame (more GPU bandwidth, about one frame of latency).
Chromium only reads the switch on Windows, so it is only added there. A
narrower GPU workaround, `disable_direct_composition_video_overlays`, keeps
DirectComposition but only takes videos off the overlays; it is the fallback
if `software-ui` turns out measurably slower.

## Stored file

`hw-accel-disabled.json` in `app.getPath('userData')`:

```json
{
  "disabled": false,
  "forced": "software-ui",
  "mode": "full",
  "temporary": true
}
```

- `mode` is the user's requested mode.
- `forced` (optional) is a mode chosen by the crash fallback for the next
  launch only; it is cleared when that launch starts.
- `disabled` is written for older builds that only understand the boolean.
- `temporary` mirrors `forced` and is also read from legacy files.

Legacy mapping:

- `{ "disabled": true }` → requested `all-software`.
- `{ "disabled": true, "temporary": true }` → one forced `all-software` launch,
  then back to `full` (the old "temporary crash fallback" meaning).
- A missing or invalid value → `full`.

The file is read before `app.ready`, so `SOFTWARE_UI_SWITCHES` and
`isGraphicsMode` must stay declared **above** the `if (gotTheLock)` startup
block: a `const` declared after it is still in its temporal dead zone when the
mode is read.

## Fallback ladder

A GPU or renderer crash moves the **next** launch one step down the ladder:

`full` → `software-ui` → `all-software`

The fallback starts from whichever of the active and next-launch modes is
already the safer one, so a crash during a forced launch can never queue a
_more_ accelerated mode. At the bottom, it keeps forcing `all-software` for the
next launch rather than stepping back up. A crash loop (3+ startup crashes)
forces `all-software` for one launch. The forced mode is stored separately
from the requested mode, so the user's own choice is not lost and the next
launch after the fallback uses it again.

The second GPU crash in a session relaunches M³ right away, so the safer mode
applies before Chromium gives up on the GPU process and ends the app. It only
does so when the next launch runs a safer mode than this one: in
`all-software`, a relaunch would change nothing, and a GPU process that can't
start at all would have M³ relaunch itself without end (MMM-V2-3Q9).

A GPU process Windows won't start without elevation (`launch-failed` with
`systemErrorCode` 740) isn't a graphics problem and never reaches the ladder.
`src-electron/main/elevation-required.ts` handles it, for every kind of child
process: Windows' **Run this program as an administrator** compatibility
setting is on for M³'s `.exe`. With M³ open, it sets the `RunAsInvoker`
compatibility layer, which lets the GPU, sound and other service processes
start again. Chromium doesn't pass that variable to pages, so a launch with
the setting on can't show anything: M³ says which setting to turn off, and
quits.

When a fallback launch starts, the renderer receives
`hardware-acceleration-temporary-disabled`, shows the safe-mode notice, and can
keep the forced mode, try `software-ui` (when the forced mode is
`all-software`), or open the setting.

## Diagnostics

`getGraphicsStatus()` (main process) reports:

- `requested`: the setting.
- `applied`: what this launch is running.
- `nextLaunch`: what a restart would apply (`forced` if one is pending).
- `forcedThisLaunch`: whether a crash chose this launch's mode.
- `hardwareAccelerationEnabled`: `app.isHardwareAccelerationEnabled()`.
- `featureStatus`: `app.getGPUFeatureStatus()`.

The same mode block is added to every `gpu-diagnostics.json` snapshot and
Sentry GPU crash context (the mode is also a Sentry tag on the crash), and the
GPU feature status is logged once per launch. **Settings → Advanced →
Graphics acceleration → Show graphics status** exposes it to the user, with a
copy button.

The settings card shows the **next launch** mode when a crash has queued a
fallback, so it never looks active while a safer mode is waiting. The
`/settings/graphicsMode` deep link opens Advanced and scrolls to the card; the
test-side `useGraphicsStatus` composable owns loading and labels so the card
and the dialog cannot drift apart.

The renderer does not write the mode on plain hydration: migrations may not
have run yet, and writing the profile default would overwrite the legacy
acceleration choice before the migration can read it. It writes after the
migration key `26.12.1 graphicsMode` exists or after a real user change, and
it suppresses the generic reminder/restart prompt during the migration change
so only the migration notice offers the restart. Until the migration key
exists, the settings card shows the mode from `getGraphicsStatus().requested`
so it matches what is running, without writing the store.

The GPU-crash notice offers **Try software UI**, which selects the first
fallback before opening the card, so the radio never stays on the mode that
just crashed. The card reloads the status after a crash or safe-mode launch.
If a forced safe-mode launch starts, the card refresh does not show the
generic restart prompt back into the mode that crashed; the safe-mode notice
already offers the restart. A `video_decode` warning is shown in the status
dialog if video decode is not hardware accelerated in `software-ui`.

## Driver detection

The app does not inspect GPU vendor or driver names. Detection is limited to
the `softwareCompositing` hint in the settings card (the compositor reports
software rasterization while `full` is active) and to the `video_decode`
warning logged when `software-ui` starts. A machine-wide nudge outside
Settings is deliberately deferred until there is a reliable driver signal to
base it on, so we do not prompt the wrong users.

## QA matrix

Run each check under all three modes on each platform. The affected machine
for the original black-screen report was Windows; Linux and macOS are here
because the switch set and the compositor differ.

| Platform           | Full                              | Software UI                                     | All software                            |
| ------------------ | --------------------------------- | ----------------------------------------------- | --------------------------------------- |
| Windows 11, NVIDIA | media window, capture, Zoom share | media window, capture, Zoom share, status panel | media window, capture, safe-mode notice |
| Windows 11, Intel  | media window, capture             | media window, capture                           | media window                            |
| Windows 10, AMD    | media window, capture             | media window, capture                           | media window                            |
| Linux, Wayland     | media window, capture             | media window, capture                           | media window; GPU sandbox note          |
| Linux, X11         | media window, capture             | media window, capture                           | media window                            |
| macOS              | media window, capture             | media window, capture                           | media window                            |

Per mode, verify:

1. The setting persists across a restart and the status panel shows the same
   mode as active.
2. Two 1080p60 videos play without dropped frames under `full` and
   `software-ui`; `all-software` is visibly slower but stable.
3. Window capture and Zoom screen share show the media window, not a black
   frame.
4. The remote view stays in step with the media window.
5. Multi-monitor and 59.94/60 Hz outputs keep correct timing.
6. Changing the setting shows the restart prompt only when the active mode
   differs.
7. A forced fallback (`forced` in the file) applies for exactly one launch,
   shows the safe-mode notice, and restores the requested mode next time.
8. A GPU crash steps down one mode rather than straight to `all-software`.
