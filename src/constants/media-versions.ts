/**
 * Two versions of a video whose runtimes are at most this many seconds apart
 * are the same film, with its own soundtrack: those on the website are within
 * about a second of each other, and the different films over four apart.
 */
export const SAME_FILM_TOLERANCE_SECONDS = 2;

/** How many moments of a video the comparison shows, evenly spread. */
export const COMPARED_MOMENTS = 8;

/** The size, in pixels, pictures are shrunk to before they're compared. */
export const COMPARED_PICTURE = { height: 36, width: 64 } as const;

/**
 * How alike two pictures have to be, from -1 to 1, to count as the same. A
 * logo, a caption or the compression only lower it a little.
 */
export const SAME_PICTURE_SIMILARITY = 0.85;
