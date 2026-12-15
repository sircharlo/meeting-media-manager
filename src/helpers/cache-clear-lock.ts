// Keeps clearing the cache and fetching meeting media apart. A fetch reads
// publications' databases and checks their pictures as it goes, so deleting
// them in the middle of it left that publication's media out of the meetings
// (MMM-V2-3JJ). cleanup.ts waits for a fetch to finish before it deletes, and
// a fetch that starts meanwhile waits here.

let ongoingCacheClear: Promise<unknown> | undefined;

/**
 * Runs a cache clear that fetches wait for, after any other one still running.
 * @param clear Deletes the cache files
 * @returns What `clear` returned
 */
export const runCacheClear = async <T>(clear: () => Promise<T>): Promise<T> => {
  const previous = ongoingCacheClear;
  const current = (async () => {
    await previous?.catch(() => undefined); // reported by its own caller
    return clear();
  })();
  ongoingCacheClear = current;
  try {
    return await current;
  } finally {
    if (ongoingCacheClear === current) ongoingCacheClear = undefined;
  }
};

/** Whether a cache clear is deleting files. */
export const isClearingCache = () => ongoingCacheClear !== undefined;

/** Resolves once no cache clear is deleting files. */
export const waitForCacheClear = async () => {
  while (isClearingCache()) {
    await ongoingCacheClear?.catch(() => undefined); // NOSONAR: sequential - another clear can start meanwhile; reported by its own caller
  }
};
