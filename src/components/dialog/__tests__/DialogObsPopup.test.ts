import type * as ObsHelpers from 'src/helpers/obs';

import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useObsStateStore } from 'stores/obs-state';
import { useRecordingStore } from 'stores/recording-state';
import { afterEach, describe, expect, it, vi } from 'vitest';

import DialogObsPopup from '../DialogObsPopup.vue';

const { callMock, errorCatcherMock, fakeObsWebSocket } = vi.hoisted(() => {
  const call = vi.fn();
  return {
    callMock: call,
    errorCatcherMock: vi.fn(),
    fakeObsWebSocket: { call, off: vi.fn(), on: vi.fn() },
  };
});

const obsGetRecordingStateMock = vi.hoisted(() =>
  vi.fn<() => Promise<boolean>>(async () => false),
);

const obsGetRecordingDirectoryMock = vi.hoisted(() =>
  vi.fn<() => Promise<null | string>>(async () => null),
);

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

vi.mock('src/helpers/obs', async (importOriginal) => ({
  isTransientObsError: (await importOriginal<typeof ObsHelpers>())
    .isTransientObsError,
  obsConnect: vi.fn(),
  obsGetRecordingDirectory: obsGetRecordingDirectoryMock,
  obsGetRecordingState: obsGetRecordingStateMock,
  obsStartRecording: vi.fn(),
  obsStopRecording: vi.fn(),
}));

vi.mock('src/utils/obs', () => ({
  initObsWebSocket: vi.fn(async () => undefined),
  obsWebSocketInfo: {
    obsWebSocket: fakeObsWebSocket,
  },
}));

installQuasarPlugin();
// createTestingPinia stubs actions by default (they become no-op spies) -
// sceneExists (an action) needs to actually run for the scene-switch tests.
installPinia({ stubActions: false });

// Unmount every popup after its test: a still-mounted QMenu's transition
// timer could otherwise fire after this file's DOM is torn down and fail
// the run with "document is not defined" (seen once in CI).
enableAutoUnmount(afterEach);

afterEach(() => {
  document.body.innerHTML = '';
  vi.clearAllMocks();
  obsGetRecordingDirectoryMock.mockResolvedValue(null);
  obsGetRecordingStateMock.mockResolvedValue(false);
});

const CONGREGATION_ID = 'test-cong';

// Only the scene-highlighting logic under test reads these settings; the
// rest of the object just needs to satisfy SettingsValues.
const setupObsSettings = (overrides: Partial<typeof defaultSettings> = {}) => {
  const congregationSettingsStore = useCongregationSettingsStore();
  congregationSettingsStore.congregations = {
    [CONGREGATION_ID]: {
      ...defaultSettings,
      obsCameraScene: 'Camera',
      obsEnable: true,
      obsImageScene: null,
      obsMediaScene: 'Media',
      obsSwitchSceneAfterMedia: false,
      ...overrides,
    },
  };

  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONGREGATION_ID;

  return useObsStateStore();
};

/** Finds the scene q-btn whose label matches `text` and reports whether it's
 * rendered as the active (filled, non-outline) button. QMenu teleports its
 * content straight to document.body, outside the mounted wrapper's tree, so
 * this queries the DOM directly rather than going through `wrapper.find`. */
const isActiveSceneButton = (text: string) => {
  // The button's icon is rendered as an <i> sibling whose own text content
  // is the (non-visible) icon ligature name, so matching on the button's
  // full textContent would also have to account for that. The scene label
  // itself always lives in its own `.ellipsis` div, so match on that instead.
  const label = Array.from(document.querySelectorAll('button .ellipsis')).find(
    (el) => el.textContent?.trim() === text,
  );
  const button = label?.closest('button');
  if (!button) throw new Error(`No scene button found with text "${text}"`);
  return !button.classList.contains('q-btn--outline');
};

describe('DialogObsPopup - active scene highlighting', () => {
  it('follows the live OBS scene when "switch scene after media" is off', async () => {
    const obsState = setupObsSettings({ obsSwitchSceneAfterMedia: false });
    // Simulate OBS having switched to the media scene (e.g. because the
    // user clicked the "Media only" button, which changes OBS's actual
    // program scene via the websocket).
    obsState.currentScene = 'Media';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await Promise.resolve();

    expect(isActiveSceneButton('Media only')).toBe(true);
    expect(isActiveSceneButton('Stage')).toBe(false);
  });

  it('moves the highlight back to Stage once OBS reports the camera scene again', async () => {
    const obsState = setupObsSettings({ obsSwitchSceneAfterMedia: false });
    obsState.currentScene = 'Camera';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await Promise.resolve();

    expect(isActiveSceneButton('Stage')).toBe(true);
    expect(isActiveSceneButton('Media only')).toBe(false);
  });
});

/** Clicks the scene q-btn whose label matches `text` (see isActiveSceneButton
 * for why this queries the DOM directly rather than going through
 * `wrapper.find`). */
const clickSceneButton = (text: string) => {
  const label = Array.from(document.querySelectorAll('button .ellipsis')).find(
    (el) => el.textContent?.trim() === text,
  );
  const button = label?.closest('button');
  if (!button) throw new Error(`No scene button found with text "${text}"`);
  (button as HTMLButtonElement).click();
};

describe('DialogObsPopup - scene switch error handling', () => {
  it('reports a rejected SetCurrentProgramScene call instead of letting it become an unhandled rejection', async () => {
    const obsState = setupObsSettings({ obsSwitchSceneAfterMedia: false });
    obsState.obsConnectionState = 'connected';
    obsState.scenes = [{ sceneName: 'Camera' }, { sceneName: 'Media' }];

    const rejection = new Error('No source was found by the name of `Camera`.');
    callMock.mockRejectedValueOnce(rejection);

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await Promise.resolve();

    clickSceneButton('Stage');
    await flushPromises();

    expect(callMock).toHaveBeenCalledWith('SetCurrentProgramScene', {
      sceneName: 'Camera',
    });
    // Regression check: setObsScene's call to obsWebSocket.call(...) must be
    // awaited so its own try/catch can route a rejection through
    // errorCatcher, rather than it escaping as an unhandled promise
    // rejection (MMM-V2-3G0).
    expect(errorCatcherMock).toHaveBeenCalledWith(
      rejection,
      expect.objectContaining({
        contexts: {
          fn: expect.objectContaining({
            desiredScene: 'Camera',
            name: 'setObsScene',
          }),
        },
      }),
    );
  });

  // MMM-V2-3HB: OBS answers "not ready" while it loads or switches its
  // scene collection, and the socket can drop mid-request.
  it.each(['OBS is not ready to perform the request.', 'Not connected'])(
    'does not report a transient "%s" failure',
    async (message) => {
      const obsState = setupObsSettings({ obsSwitchSceneAfterMedia: false });
      obsState.obsConnectionState = 'connected';
      obsState.scenes = [{ sceneName: 'Camera' }, { sceneName: 'Media' }];

      callMock.mockRejectedValueOnce(new Error(message));

      mount(DialogObsPopup, {
        props: { modelValue: true },
      });
      await Promise.resolve();

      clickSceneButton('Stage');
      await flushPromises();

      expect(callMock).toHaveBeenCalledWith('SetCurrentProgramScene', {
        sceneName: 'Camera',
      });
      expect(errorCatcherMock).not.toHaveBeenCalled();
    },
  );
});

// MMM-V2-3HB: the remembered scene keeps the form (name or UUID) of the
// congregation selected when OBS last switched scenes, so after switching
// between a congregation with scene names and one with UUIDs, it's in the
// other form. The SetCurrentProgramScene key must follow the value itself.
describe('DialogObsPopup - scene key follows the scene value', () => {
  const CAMERA_UUID = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const MEDIA_UUID = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  const STAGE_UUID = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
  const obsScenes = [
    { sceneName: 'Camera', sceneUuid: CAMERA_UUID },
    { sceneName: 'Media', sceneUuid: MEDIA_UUID },
    { sceneName: 'Stage', sceneUuid: STAGE_UUID },
  ];

  const switchToCamera = async () => {
    mount(DialogObsPopup, { props: { modelValue: true } });
    await Promise.resolve();
    globalThis.dispatchEvent(
      new CustomEvent('obsSceneEvent', { detail: { scene: 'camera' } }),
    );
    await flushPromises();
  };

  it('sends a remembered scene name as sceneName when the settings are UUIDs', async () => {
    const obsState = setupObsSettings({
      obsCameraScene: CAMERA_UUID,
      obsMediaScene: MEDIA_UUID,
      obsRememberPreviouslyUsedScene: true,
      obsSwitchSceneAfterMedia: true,
    });
    obsState.obsConnectionState = 'connected';
    obsState.scenes = obsScenes;
    obsState.previousScene = 'Stage';

    await switchToCamera();

    expect(callMock).toHaveBeenCalledWith('SetCurrentProgramScene', {
      sceneName: 'Stage',
    });
    expect(callMock).not.toHaveBeenCalledWith('SetCurrentProgramScene', {
      sceneUuid: 'Stage',
    });
  });

  it('sends a remembered scene UUID as sceneUuid when the settings are names', async () => {
    const obsState = setupObsSettings({
      obsRememberPreviouslyUsedScene: true,
      obsSwitchSceneAfterMedia: true,
    });
    obsState.obsConnectionState = 'connected';
    obsState.scenes = obsScenes;
    obsState.previousScene = STAGE_UUID;

    await switchToCamera();

    expect(callMock).toHaveBeenCalledWith('SetCurrentProgramScene', {
      sceneUuid: STAGE_UUID,
    });
  });
});

// FE-15 (full-audit-2026-09-05.md): isRecording was only ever reconciled
// against OBS's actual state once, on the first successful connection - a
// later disconnect/reconnect cycle (e.g. OBS crashing mid-meeting, then
// FE-6's auto-reconnect succeeding) never re-queried the real state, so a
// stale isRecording could keep showing "recording" (or not) after OBS came
// back with a different actual state.
describe('DialogObsPopup - recording-state resync on reconnect', () => {
  it('re-queries the real recording state on every transition to connected, not just the first', async () => {
    // The watcher's object-literal getter source makes Vue re-run its
    // callback on every dependency re-evaluation (a new object reference
    // each time), not just on a genuine value change - so obsGetRecordingState
    // can legitimately be called more than once per transition. Rather than
    // asserting an exact call count, have every call consistently reflect
    // the current "real OBS" truth via a plain closure variable, so the
    // assertion holds regardless of how many times it fires.
    let obsIsActuallyRecording = false;
    obsGetRecordingStateMock.mockImplementation(
      async () => obsIsActuallyRecording,
    );

    const obsState = setupObsSettings({ obsEnableRecordingControls: true });
    obsState.obsConnectionState = 'connected';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await flushPromises();

    const recording = useRecordingStore();
    expect(recording.isRecording).toBe(false);

    // OBS crashes/closes, then FE-6's auto-reconnect succeeds - this time
    // OBS itself was actually recording (e.g. started from a different
    // control surface while M³ was disconnected).
    obsState.obsConnectionState = 'disconnected';
    await flushPromises();
    obsIsActuallyRecording = true;
    obsState.obsConnectionState = 'connected';
    await flushPromises();

    expect(recording.isRecording).toBe(true);
  });
});

describe('DialogObsPopup - status line', () => {
  it('says OBS is connected', async () => {
    const obsState = setupObsSettings();
    obsState.obsConnectionState = 'connected';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await flushPromises();

    const status = document.querySelector('.action-popup__status');
    expect(status?.textContent).toContain('OBS Studio: Connected');
    expect(status?.querySelector('.text-notice-positive')).not.toBeNull();
  });

  it('warns when the scene list could not be loaded', async () => {
    const obsState = setupObsSettings();
    obsState.obsConnectionState = 'connected';
    obsState.obsSceneListError = true;

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await flushPromises();

    const status = document.querySelector('.action-popup__status');
    expect(status?.textContent).toContain("OBS Studio: Couldn't load scenes");
    expect(status?.querySelector('.text-notice-warning')).not.toBeNull();
  });
});

describe('DialogObsPopup - recording footer', () => {
  it('has no footer when recording controls are off', async () => {
    const obsState = setupObsSettings({ obsEnableRecordingControls: false });
    obsState.obsConnectionState = 'connected';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await flushPromises();

    expect(document.querySelector('.action-popup__footer')).toBeNull();
  });

  it('puts start/stop recording first and the recording folder under it', async () => {
    obsGetRecordingDirectoryMock.mockResolvedValue('C:/Recordings');
    const openFolderSpy = vi
      .spyOn(globalThis.electronApi, 'openFolder')
      .mockResolvedValue('');
    const obsState = setupObsSettings({ obsEnableRecordingControls: true });
    obsState.obsConnectionState = 'connected';

    mount(DialogObsPopup, {
      props: { modelValue: true },
    });
    await flushPromises();

    const footer = document.querySelector('.action-popup__footer');
    expect(footer?.firstElementChild?.textContent).toContain('Start Recording');

    const folderButton = footer?.querySelector<HTMLButtonElement>(
      '.action-popup__footer-row button',
    );
    expect(folderButton?.textContent).toContain('Open recording folder');
    folderButton?.click();
    expect(openFolderSpy).toHaveBeenCalledWith('C:/Recordings');

    openFolderSpy.mockRestore();
  });
});

// Like in Settings (obsImageScene depends on obsMediaScene), the image scene
// only applies along with a media scene: clearing the media scene (e.g. to
// let Zoom share the media instead) must stop OBS Studio showing images too.
describe('DialogObsPopup - image scene', () => {
  const showImage = async () => {
    useCurrentStateStore().mediaPlaying.url = 'file:///media/picture.jpg';
    globalThis.dispatchEvent(
      new CustomEvent('obsSceneEvent', { detail: { scene: 'media' } }),
    );
    await flushPromises();
  };

  const setupConnected = (overrides: Partial<typeof defaultSettings>) => {
    const obsState = setupObsSettings(overrides);
    obsState.obsConnectionState = 'connected';
    obsState.scenes = [
      { sceneName: 'Camera' },
      { sceneName: 'Media' },
      { sceneName: 'Images' },
    ];
    mount(DialogObsPopup, { props: { modelValue: true } });
  };

  it('switches to the image scene for an image when a media scene is set', async () => {
    setupConnected({ obsImageScene: 'Images', obsMediaScene: 'Media' });
    await showImage();

    expect(callMock).toHaveBeenCalledWith('SetCurrentProgramScene', {
      sceneName: 'Images',
    });
  });

  it("doesn't switch to the image scene without a media scene", async () => {
    setupConnected({ obsImageScene: 'Images', obsMediaScene: null });
    await showImage();

    expect(callMock).not.toHaveBeenCalledWith(
      'SetCurrentProgramScene',
      expect.anything(),
    );
  });
});
