import type { DebugPackageRendererData } from 'src/types';

import { getActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { redactStateForSentry } from 'stores/sentry-state';
import { ref } from 'vue';

/*
 * What the main window adds to a debug package (see src-electron/main/
 * debug-package.ts): the settings and the stores' state, redacted as for
 * Sentry (stores/sentry-state.ts), and what the user wrote or named, which
 * must then not appear anywhere in the package, its logs included.
 */

type State = Record<string, unknown>;

const SETTINGS_STORES = new Set(['app-settings', 'congregation-settings']);
const OBS_SCENE_SETTINGS = [
  'obsCameraScene',
  'obsImageScene',
  'obsMediaScene',
] as const;
// Settings whose value is private wherever it appears. Not OBS scenes,
// often a common word ("Camera"), which get another name instead.
const PRIVATE_SETTINGS = [
  'congregationName',
  'obsPassword',
  'settingsPin',
  'zoomMeetingManagerMeetingId',
] as const;
const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
// Media the user added: their titles are their files' names.
const USER_MEDIA_SOURCES = new Set(['additional', 'watched']);

const isRecord = (value: unknown): value is State =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const addText = (found: Set<string>, value: unknown) => {
  if (typeof value === 'string' && value.trim()) found.add(value);
};

/**
 * What the user wrote anywhere in the state: notes, labels (custom
 * sections, checklists), the names of their own parts on Zoom, the titles of their own media and of dividers.
 */
const collectUserText = (value: unknown, found: Set<string>) => {
  if (Array.isArray(value)) {
    for (const item of value) collectUserText(item, found);
    return;
  }
  if (!isRecord(value)) return;
  addText(found, value.label);
  addText(found, value.note);
  addText(found, value.partName);
  if (
    value.type === 'divider' ||
    USER_MEDIA_SOURCES.has(String(value.source))
  ) {
    addText(found, value.title);
  }
  for (const child of Object.values(value)) collectUserText(child, found);
};

const getProfiles = (state: State): State[] => {
  const store = state['congregation-settings'];
  if (!isRecord(store) || !isRecord(store.congregations)) return [];
  return Object.values(store.congregations).filter(isRecord);
};

const addProfileValues = (profile: State, found: Set<string>) => {
  for (const key of PRIVATE_SETTINGS) addText(found, profile[key]);
  const { baseUrl } = profile;
  if (typeof baseUrl === 'string' && baseUrl !== defaultSettings.baseUrl) {
    addText(found, baseUrl);
    addText(found, baseUrl.replace(/^\w+:\/\//, '').split('/')[0]);
  }
};

const addNamedLists = (state: State, found: Set<string>) => {
  const currentState = state['current-state'];
  if (isRecord(currentState) && Array.isArray(currentState.remoteViewDevices)) {
    for (const device of currentState.remoteViewDevices) {
      if (isRecord(device)) addText(found, device.name);
    }
  }
  const handAlert = state['hand-alert'];
  if (isRecord(handAlert) && Array.isArray(handAlert.raisedHands)) {
    for (const name of handAlert.raisedHands) addText(found, name);
  }
};

/**
 * Everything private the state holds, to hide wherever it appears.
 * @param state Every store's state, by store ID.
 * @returns The values: names, numbers, the user's own text.
 */
export const collectPrivateValues = (state: State): string[] => {
  const found = new Set<string>();
  for (const profile of getProfiles(state)) addProfileValues(profile, found);
  addNamedLists(state, found);
  collectUserText(state, found);
  return [...found];
};

type SceneNamer = (scene: unknown) => unknown;

/**
 * Names OBS scenes "scene 1", "scene 2"…, the same scene the same way in
 * the settings and in OBS's list: a name can be the congregation's, but
 * which setting uses which scene often explains a problem. A scene's ID
 * stays as it is.
 */
const createSceneNamer = (): SceneNamer => {
  const names = new Map<string, string>();
  return (scene) => {
    if (typeof scene !== 'string' || !scene || UUID.test(scene)) return scene;
    if (!names.has(scene)) names.set(scene, `scene ${names.size + 1}`);
    return names.get(scene);
  };
};

const describeProfileScenes = (profile: unknown, nameScene: SceneNamer) => {
  if (!isRecord(profile)) return profile;
  const described: State = { ...profile };
  for (const key of OBS_SCENE_SETTINGS) {
    if (key in profile) described[key] = nameScene(profile[key]);
  }
  return described;
};

const describeSettings = (store: unknown, nameScene: SceneNamer) => {
  if (!isRecord(store) || !isRecord(store.congregations)) return store;
  return {
    ...store,
    congregations: Object.fromEntries(
      Object.entries(store.congregations).map(([id, profile]) => [
        id,
        describeProfileScenes(profile, nameScene),
      ]),
    ),
  };
};

const describeObsState = (store: unknown, nameScene: SceneNamer) => {
  if (!isRecord(store)) return store;
  return {
    ...store,
    currentScene: nameScene(store.currentScene),
    previousScene: nameScene(store.previousScene),
    scenes: Array.isArray(store.scenes)
      ? store.scenes.map((scene) =>
          isRecord(scene)
            ? { ...scene, sceneName: nameScene(scene.sceneName) }
            : nameScene(scene),
        )
      : store.scenes,
  };
};

const getMemoryUse = () => {
  const memory = Reflect.get(performance, 'memory') as
    undefined | { jsHeapSizeLimit: number; usedJSHeapSize: number };
  if (!memory) return undefined;
  const toMB = (bytes: number) => Math.round(bytes / 1024 / 1024);
  return {
    limitMB: toMB(memory.jsHeapSizeLimit),
    usedMB: toMB(memory.usedJSHeapSize),
  };
};

const getWindowInfo = async () => ({
  graphics: await globalThis.electronApi.getGraphicsStatus().catch(() => null),
  language: navigator.language,
  memory: getMemoryUse(),
  online: navigator.onLine,
  page: globalThis.location.hash,
  screen: {
    height: globalThis.screen.height,
    pixelRatio: globalThis.devicePixelRatio,
    width: globalThis.screen.width,
  },
});

/**
 * What the main window adds to a debug package.
 * @returns The settings, the state, what must stay private, and what this
 * window knows of the system.
 */
export const collectDebugPackageData =
  async (): Promise<DebugPackageRendererData> => {
    // The live state, as Sentry's Pinia plugin reads it: nothing here
    // changes it, and it's all written out before the first await.
    const raw = (getActivePinia()?.state.value ?? {}) as State;
    const redacted = redactStateForSentry(raw);
    const nameScene = createSceneNamer();
    const settings: State = {};
    const state: State = {};
    for (const [id, store] of Object.entries(redacted)) {
      if (SETTINGS_STORES.has(id)) settings[id] = store;
      else state[id] = store;
    }
    settings['congregation-settings'] = describeSettings(
      settings['congregation-settings'],
      nameScene,
    );
    state['obs-state'] = describeObsState(state['obs-state'], nameScene);
    return {
      privateValues: collectPrivateValues(raw),
      settings: JSON.stringify(settings),
      state: JSON.stringify(state),
      system: await getWindowInfo(),
    };
  };

/**
 * The code of the package sent this session, which "Report a problem" then
 * fills in for the user.
 */
export const sentDebugPackageCode = ref<string>();

let debugPackageSuggested = false;

/**
 * Whether "Report a problem" should first suggest sending a debug package:
 * once a session, and not once one was sent.
 * @returns true the first time only.
 */
export const shouldSuggestDebugPackage = () => {
  if (debugPackageSuggested || sentDebugPackageCode.value) return false;
  debugPackageSuggested = true;
  return true;
};
