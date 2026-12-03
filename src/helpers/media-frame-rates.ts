// The frame rate of each video played in the Prepare view (see
// MediaPrepareDialog), by URL, for the session: opened again, it steps one
// frame at a time right away, without being played first.
const measuredFrameRates = new Map<string, number>();

export const getMeasuredFrameRate = (url: string) =>
  measuredFrameRates.get(url);

export const rememberFrameRate = (url: string, frameRate: number) => {
  if (!url || !Number.isFinite(frameRate) || frameRate <= 0) return;
  measuredFrameRates.set(url, frameRate);
};
