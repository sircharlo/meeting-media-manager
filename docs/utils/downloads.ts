/** What M³'s downloads are made for, or a phone, which can't run it. */
export type System =
  'linux' | 'linuxArm64' | 'mac' | 'phone' | 'win32' | 'win64';

interface BrowserInfo {
  maxTouchPoints?: number;
  userAgent: string;
  userAgentData?: {
    getHighEntropyValues: (
      hints: string[],
    ) => Promise<{ architecture?: string; bitness?: string }>;
  };
}

// Firefox names the processor in its user agent ("Linux aarch64"), but
// Chromium browsers say "Linux x86_64" on every Linux computer, and tell only
// through their client hints.
const isArm64 = async ({ userAgent, userAgentData }: BrowserInfo) => {
  if (/aarch64|arm64/i.test(userAgent)) return true;
  try {
    const hints = await userAgentData?.getHighEntropyValues([
      'architecture',
      'bitness',
    ]);
    return hints?.architecture === 'arm' && hints.bitness === '64';
  } catch {
    return false;
  }
};

/**
 * The system of a visitor's computer, to suggest its download.
 * @param browser The browser's navigator.
 * @returns The system, or undefined when the browser doesn't tell.
 */
export const detectSystem = async (
  browser: BrowserInfo,
): Promise<System | undefined> => {
  const { maxTouchPoints = 0, userAgent } = browser;
  if (/Android|iPhone|iPad|iPod/i.test(userAgent)) return 'phone';
  if (/Windows/i.test(userAgent)) {
    // A 64-bit Windows says so, whatever the browser's own architecture.
    return /Win64|x64|WOW64|ARM64/i.test(userAgent) ? 'win64' : 'win32';
  }
  // An iPad asks for desktop pages as a Mac does, but no Mac has a
  // touchscreen.
  if (/Macintosh/i.test(userAgent)) return maxTouchPoints > 1 ? 'phone' : 'mac';
  if (/Linux/i.test(userAgent)) {
    return (await isArm64(browser)) ? 'linuxArm64' : 'linux';
  }
  return undefined;
};

/**
 * How many days ago a release came out.
 * @param publishedAt Its date.
 * @returns The whole days, or undefined for a missing or future date.
 */
export const getDaysSince = (publishedAt: string) => {
  const days = Math.floor((Date.now() - Date.parse(publishedAt)) / 86_400_000);
  return days >= 0 ? days : undefined;
};
