import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import {
  collectDebugPackageData,
  collectPrivateValues,
} from 'src/helpers/debug-package';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const SCENE_ID = '6f1d2c3b-1a2b-4c3d-8e9f-0a1b2c3d4e5f';

const piniaState = () => ({
  'app-settings': { cacheFolders: 'kept' },
  'congregation-settings': {
    congregations: {
      abc: {
        ...defaultSettings,
        baseUrl: 'https://mirror.example.org/',
        cacheFolder: String.raw`D:\Smithtown media`,
        congregationName: 'Smithtown English',
        meetingQuickActionsChecklistBefore: [{ id: '1', label: 'Call Jane' }],
        obsCameraScene: 'Smithtown camera',
        obsImageScene: SCENE_ID,
        obsMediaScene: 'Smithtown camera',
        obsPassword: 'hunter2',
        settingsPin: '1234',
        zoomMeetingManagerMeetingId: '123 456 7890',
      },
    },
  },
  'current-state': {
    remoteViewDevices: [{ id: 'd1', name: "Jane's tablet" }],
    selectedDateObject: {
      mediaSections: {
        custom: {
          config: { label: 'Visiting speaker' },
          items: [
            { source: 'additional', title: 'Family photo', type: 'media' },
            { source: 'dynamic', title: 'Song 1', type: 'media' },
            { note: 'Show at the end', source: 'dynamic', title: 'x' },
            { source: 'dynamic', title: 'Part 2', type: 'divider' },
          ],
        },
      },
    },
  },
  'hand-alert': { raisedHands: ['John Smith'] },
  'obs-state': {
    currentScene: 'Smithtown camera',
    previousScene: 'Stage',
    scenes: [
      { sceneName: 'Stage', sceneUuid: SCENE_ID },
      { sceneName: 'Smithtown camera', sceneUuid: 'other' },
    ],
  },
});

describe('collectPrivateValues', () => {
  it('finds names, secrets and what the user wrote, not built-in titles', () => {
    const values = collectPrivateValues(piniaState());

    expect(values).toEqual(
      expect.arrayContaining([
        'Smithtown English',
        'hunter2',
        '1234',
        '123 456 7890',
        'https://mirror.example.org/',
        'mirror.example.org',
        "Jane's tablet",
        'John Smith',
        'Call Jane',
        'Visiting speaker',
        'Family photo',
        'Show at the end',
        'Part 2',
      ]),
    );
    expect(values).not.toContain('Song 1');
    // Renamed instead (see collectDebugPackageData).
    expect(values).not.toContain('Smithtown camera');
  });

  it("leaves the default website's address", () => {
    const state = piniaState();
    state['congregation-settings'].congregations.abc.baseUrl =
      defaultSettings.baseUrl;

    expect(collectPrivateValues(state)).not.toContain(defaultSettings.baseUrl);
  });
});

describe('collectDebugPackageData', () => {
  beforeEach(() => {
    const pinia = createPinia();
    setActivePinia(pinia);
    pinia.state.value = piniaState() as unknown as typeof pinia.state.value;
    vi.stubGlobal('electronApi', {
      getGraphicsStatus: async () => ({ mode: 'full' }),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('splits settings from state, redacted as for Sentry', async () => {
    const data = await collectDebugPackageData();
    const settings = JSON.parse(data.settings) as Record<string, unknown>;
    const state = JSON.parse(data.state) as Record<string, unknown>;

    expect(Object.keys(settings).sort()).toEqual([
      'app-settings',
      'congregation-settings',
    ]);
    expect(state).not.toHaveProperty('congregation-settings');
    expect(data.settings).not.toContain('hunter2');
    expect(data.settings).not.toContain('Smithtown English');
    expect(data.settings).toContain(String.raw`"cacheFolder":"D:\\…"`);
    expect(data.state).toContain('"raisedHands":"FILTERED (length: 1)"');
    expect(data.privateValues).toContain('Smithtown English');
    expect(data.system).toMatchObject({ graphics: { mode: 'full' } });
  });

  it('names each OBS scene the same way in the settings and in the OBS list', async () => {
    const data = await collectDebugPackageData();
    const profile = (
      JSON.parse(data.settings) as {
        'congregation-settings': { congregations: Record<string, unknown> };
      }
    )['congregation-settings'].congregations.abc;
    const obs = (JSON.parse(data.state) as Record<string, unknown>)[
      'obs-state'
    ];

    expect(profile).toMatchObject({
      obsCameraScene: 'scene 1',
      obsImageScene: SCENE_ID,
      obsMediaScene: 'scene 1',
    });
    expect(obs).toEqual({
      currentScene: 'scene 1',
      previousScene: 'scene 2',
      scenes: [
        { sceneName: 'scene 2', sceneUuid: SCENE_ID },
        { sceneName: 'scene 1', sceneUuid: 'other' },
      ],
    });
  });
});
