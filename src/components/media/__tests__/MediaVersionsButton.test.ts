import type { MediaItem, MediaVersions } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import {
  createDifferentFilms,
  createMediaVersions,
  LANGUAGES_WITH_VARIANT,
} from 'app/test/vitest/mocks/media-versions';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { COMPARED_MOMENTS } from 'src/constants/media-versions';
import { rememberMediaVersion } from 'src/helpers/media-versions';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MediaVersionsButton from '../MediaVersionsButton.vue';

installQuasarPlugin();
installPinia({ stubActions: false });

const { switchMediaVersion, takeVideoPictures } = vi.hoisted(() => ({
  switchMediaVersion: vi.fn(),
  takeVideoPictures: vi.fn(),
}));
vi.mock('src/helpers/media-version-switch', () => ({ switchMediaVersion }));
vi.mock('src/helpers/video-pictures', () => ({ takeVideoPictures }));
vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: vi.fn() }));

// The Quasar dialog itself isn't under test: what the view shows and does is.
const BaseDialogStub = {
  name: 'BaseDialog',
  props: ['modelValue'],
  template: '<div v-if="modelValue" class="base-dialog-stub"><slot /></div>',
};

type TakePictures = (
  url: string,
  times: number[],
  onPicture: (index: number, picture: unknown) => void,
) => Promise<void>;

const ramp = Array.from({ length: 64 }, (_, i) => i * 3);
const checkered = Array.from({ length: 64 }, (_, i) => (i % 2 ? 200 : 20));

/** Gives every picture of each version. */
const showPictures = (standard: number[], local: number[]) => {
  takeVideoPictures.mockImplementation((async (url, times, onPicture) => {
    const isLocal = url.includes('_FCA_');
    times.forEach((_, index) =>
      onPicture(index, {
        brightness: isLocal ? local : standard,
        url: `data:image/jpeg,${isLocal ? 'local' : 'standard'}-${index}`,
      }),
    );
  }) as TakePictures);
};

let wrapper: undefined | VueWrapper;

beforeEach(() => {
  useJwStore().$reset();
  useJwStore().jwLanguages = {
    list: LANGUAGES_WITH_VARIANT,
    updated: new Date(),
  };
  showPictures(ramp, ramp);
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  switchMediaVersion.mockReset();
  vi.restoreAllMocks();
});

const mountButton = async (
  versions: MediaVersions,
  props: Record<string, unknown> = {},
) => {
  const media = { title: 'A video', type: 'media', uniqueId: '1', versions };
  const mounted: VueWrapper = mount(MediaVersionsButton, {
    global: { stubs: { BaseDialog: BaseDialogStub } },
    props: {
      media: media as MediaItem,
      modelValue: false,
      'onUpdate:modelValue': (modelValue: boolean) =>
        mounted.setProps({ modelValue }),
      title: 'A video',
      versions,
      ...props,
    },
  });
  wrapper = mounted;
  await flushPromises();
  return mounted;
};

const openDialog = async (
  versions: MediaVersions,
  props: Record<string, unknown> = {},
) => {
  const mounted = await mountButton(versions, props);
  await mounted.get('button').trigger('click');
  await flushPromises();
  return mounted;
};

const film = (mounted: VueWrapper, kind: 'local' | 'standard') =>
  mounted.get(`[data-version="${kind}"]`);

describe('the button of a video with two versions', () => {
  it('stands out for two different films, until a version is picked', async () => {
    const versions = createDifferentFilms();
    const mounted = await mountButton(versions);
    expect(mounted.get('button').classes()).toContain('text-notice-warning');

    rememberMediaVersion(versions, 'standard');
    await flushPromises();

    expect(mounted.get('button').classes()).toContain('text-primary');
  });

  it("doesn't for the same film", async () => {
    const mounted = await mountButton(createMediaVersions());
    expect(mounted.get('button').classes()).toContain('text-primary');
  });

  it('is off while the video plays', async () => {
    const mounted = await mountButton(createMediaVersions(), { locked: true });
    expect(mounted.get('button').attributes('disabled')).toBeDefined();
  });
});

describe('the comparison of two versions', () => {
  it('says the same film has another soundtrack', async () => {
    const mounted = await openDialog(createMediaVersions());

    expect(mounted.text()).toContain('Same film, different soundtrack');
    expect(mounted.text()).toContain(
      `${COMPARED_MOMENTS} of ${COMPARED_MOMENTS} pictures are the same`,
    );
    expect(film(mounted, 'standard').text()).toContain('Français');
    expect(film(mounted, 'local').text()).toContain('Français (Canada)');
    expect(film(mounted, 'local').text()).toContain('In use');
  });

  it('tells two films apart, and how much longer one is', async () => {
    showPictures(ramp, checkered);
    const mounted = await openDialog(createDifferentFilms());

    expect(mounted.text()).toContain('These are two different films');
    expect(film(mounted, 'local').text()).toContain('02:25');
    expect(film(mounted, 'local').text()).toContain('00:40 longer');
    expect(film(mounted, 'standard').text()).not.toContain('longer');
    // The longer film goes on where the other one is over
    const moments = mounted.findAll('.media-versions__moment');
    expect(moments).toHaveLength(COMPARED_MOMENTS);
    expect(moments[0]?.findAll('img')).toHaveLength(2);
    expect(moments.at(-1)?.findAll('img')).toHaveLength(1);
    expect(mounted.text()).toContain('0 of 6 pictures are the same');
  });

  it("warns when the pictures differ though they're as long", async () => {
    showPictures(ramp, checkered);
    const mounted = await openDialog(createMediaVersions());

    expect(mounted.text()).toContain('Same length, but the pictures differ');
  });

  it('describes the version actually in use when the user picked the other one', async () => {
    const sameStandard = await openDialog(
      createMediaVersions({ using: 'standard' }),
    );
    expect(sameStandard.text()).toContain(
      'Both are the same length, and you chose Français.',
    );

    wrapper?.unmount();
    const differentLocal = await openDialog(
      createDifferentFilms({ using: 'local' }),
    );
    expect(differentLocal.text()).toContain(
      'Français (Canada) may be an older or newer edition of the video, and you chose Français (Canada).',
    );
  });

  it('still lets a version be picked when the pictures cannot be read', async () => {
    takeVideoPictures.mockRejectedValue(new Error('offline'));
    const changes = { duration: 145 };
    switchMediaVersion.mockResolvedValue(changes);
    const mounted = await openDialog(createDifferentFilms());
    expect(mounted.text()).toContain("The pictures couldn't be compared");

    await film(mounted, 'local').get('button').trigger('click');
    await flushPromises();

    expect(switchMediaVersion).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ uniqueId: '1' }),
      'local',
    );
    expect(mounted.emitted('relink')).toEqual([[changes]]);
  });

  it('shows the same moment of both, up to the end of the shorter one', async () => {
    const mounted = await openDialog(createDifferentFilms());

    await mounted.findAll('.media-versions__moment').at(-1)?.trigger('click');

    const time = (kind: 'local' | 'standard') =>
      (film(mounted, kind).get('video').element as HTMLVideoElement)
        .currentTime;
    expect(time('standard')).toBe(105);
    expect(time('local')).toBeCloseTo((145 * 15) / 16);
    expect(film(mounted, 'standard').text()).toContain('This version is over');
    expect(film(mounted, 'local').text()).not.toContain('is over');
  });

  it('never makes a sound', async () => {
    const mounted = await openDialog(createMediaVersions());

    for (const video of mounted.findAll('video')) {
      expect((video.element as HTMLVideoElement).muted).toBe(true);
    }
  });
});
