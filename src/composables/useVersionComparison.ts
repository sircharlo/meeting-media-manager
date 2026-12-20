import type { MediaVersionKind, MediaVersions } from 'src/types';

import {
  COMPARED_MOMENTS,
  SAME_PICTURE_SIMILARITY,
} from 'src/constants/media-versions';
import {
  takeVideoPictures,
  type VideoPicture,
} from 'src/helpers/video-pictures';
import { log } from 'src/shared/vanilla';
import {
  getPictureSimilarity,
  getPictureVerdict,
} from 'src/utils/picture-similarity';
import {
  computed,
  type MaybeRefOrGetter,
  onScopeDispose,
  shallowRef,
  toValue,
} from 'vue';

/** A moment of a video, as both versions show it. */
export interface ComparedMoment {
  local: ComparedPicture;
  /** Whether both pictures are the same, null when that can't be told. */
  matches: boolean | null;
  standard: ComparedPicture;
  /** In seconds from the start. */
  time: number;
}

export type ComparedPicture =
  /** The version is over by then. */
  'ended' | 'failed' | 'loading' | VideoPicture;

const KINDS = ['standard', 'local'] as const satisfies MediaVersionKind[];

const isPicture = (picture: ComparedPicture): picture is VideoPicture =>
  typeof picture === 'object';

/**
 * The moments to compare: evenly spread over the longer version, so that the
 * rest of a longer one shows too.
 */
export const getComparedTimes = (duration: number) =>
  Array.from(
    { length: COMPARED_MOMENTS },
    (_, index) => ((index + 0.5) * duration) / COMPARED_MOMENTS,
  );

const compareMoment = ({ local, standard }: ComparedMoment) => {
  if (!isPicture(local) || !isPicture(standard)) return null;
  const similarity = getPictureSimilarity(
    local.brightness,
    standard.brightness,
  );
  return similarity === null ? null : similarity >= SAME_PICTURE_SIMILARITY;
};

/**
 * Compares the pictures of a video's two versions, at the same moments.
 * @param versions The video's versions
 */
export const useVersionComparison = (
  versions: MaybeRefOrGetter<MediaVersions>,
) => {
  const moments = shallowRef<ComparedMoment[]>([]);
  const comparing = shallowRef(false);
  let running: AbortController | undefined;

  const setPictures = (
    kind: MediaVersionKind,
    getPicture: (current: ComparedPicture, index: number) => ComparedPicture,
  ) => {
    moments.value = moments.value.map((moment, index) => {
      const updated = { ...moment, [kind]: getPicture(moment[kind], index) };
      return { ...updated, matches: compareMoment(updated) };
    });
  };

  const takePicturesOf = async (
    kind: MediaVersionKind,
    { signal }: AbortController,
  ) => {
    const { duration, previewUrl } = toValue(versions)[kind];
    const times = moments.value
      .map(({ time }) => time)
      .filter((time) => time < duration);
    try {
      await takeVideoPictures(
        previewUrl,
        times,
        (index, picture) =>
          setPictures(kind, (current, i) => (i === index ? picture : current)),
        signal,
      );
    } catch (error) {
      if (signal.aborted) return;
      // Offline, most of the time
      log(
        '[useVersionComparison] Could not read the pictures',
        'mediaProcessing',
        'warn',
        { error, previewUrl },
      );
      setPictures(kind, (current) =>
        current === 'loading' ? 'failed' : current,
      );
    }
  };

  const stop = () => {
    running?.abort();
    running = undefined;
    comparing.value = false;
  };

  const start = async () => {
    stop();
    const run = new AbortController();
    running = run;
    comparing.value = true;
    const { local, standard } = toValue(versions);
    moments.value = getComparedTimes(
      Math.max(local.duration, standard.duration),
    ).map((time) => ({
      local: time < local.duration ? 'loading' : 'ended',
      matches: null,
      standard: time < standard.duration ? 'loading' : 'ended',
      time,
    }));
    await Promise.all(KINDS.map((kind) => takePicturesOf(kind, run)));
    if (running === run) comparing.value = false;
  };

  onScopeDispose(stop);

  return {
    comparing,
    moments,
    start,
    stop,
    /** How the pictures compare, once they're all there. */
    verdict: computed(() =>
      comparing.value
        ? 'unknown'
        : getPictureVerdict(moments.value.map(({ matches }) => matches)),
    ),
  };
};
