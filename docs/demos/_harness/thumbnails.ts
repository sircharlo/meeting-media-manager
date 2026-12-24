// The demos' media thumbnails: small, generic illustrations drawn here (SVG
// data: URLs), so a demo needs no file and shows no real publication's
// pictures. One scene per kind of media, tinted by a hue.

export type ThumbnailScene =
  'book' | 'city' | 'family' | 'hills' | 'house' | 'song' | 'talk';

// A person: a head, and shoulders just under it.
const figure = (x: number, y: number, size: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${size * 0.55}" fill="${fill}"/>` +
  `<path d="M${x - size} 90V${y + size * 1.7}a${size} ${size} 0 0 1 ${size * 2} 0V90z" fill="${fill}"/>`;

const SCENES: Record<ThumbnailScene, (hue: number) => string> = {
  // An open book on a table.
  book: (hue) =>
    `<rect y="64" width="160" height="26" fill="hsl(${hue + 20},30%,42%)"/>` +
    `<path d="M80 34q-20-8-42-4v38q22-4 42 6z" fill="#fff"/>` +
    `<path d="M80 34q20-8 42-4v38q-22-4-42 6z" fill="#f1ede4"/>` +
    `<path d="M46 40h26M46 47h26M46 54h20M88 40h26M88 47h26M88 54h18" stroke="hsl(${hue},20%,70%)" stroke-width="2"/>`,
  // An ancient city's gate.
  city: (hue) =>
    `<rect y="72" width="160" height="18" fill="hsl(${hue + 10},25%,58%)"/>` +
    `<path d="M34 72V40h92v32H96V58a16 16 0 0 0-32 0v14z" fill="hsl(${hue + 10},28%,70%)"/>` +
    `<path d="M26 72V28h20v44zM114 72V28h20v44z" fill="hsl(${hue + 10},25%,62%)"/>` +
    `<path d="M26 28h4v-4h4v4h4v-4h4v4h4M114 28h4v-4h4v4h4v-4h4v4h4" stroke="hsl(${hue + 10},25%,62%)" stroke-width="3" fill="none"/>`,
  // A family of three.
  family: (hue) =>
    figure(52, 40, 13, `hsl(${hue + 180},30%,32%)`) +
    figure(84, 46, 11, `hsl(${hue + 200},35%,40%)`) +
    figure(110, 58, 8, `hsl(${hue + 160},35%,46%)`),
  // Hills under the sun.
  hills: (hue) =>
    `<circle cx="120" cy="26" r="11" fill="hsl(45,95%,72%)"/>` +
    `<path d="M0 66q40-30 80-6t80-4v34H0z" fill="hsl(${hue + 60},32%,48%)"/>` +
    `<path d="M0 76q50-20 100-4t60 0v18H0z" fill="hsl(${hue + 60},38%,36%)"/>`,
  // A house, and someone at its door.
  house: (hue) =>
    `<rect y="76" width="160" height="14" fill="hsl(${hue + 90},30%,45%)"/>` +
    `<path d="M40 76V44l30-22 30 22v32z" fill="hsl(${hue + 20},35%,82%)"/>` +
    `<path d="M34 46l36-27 36 27" stroke="hsl(${hue + 10},40%,40%)" stroke-width="6" fill="none"/>` +
    `<rect x="62" y="54" width="16" height="22" fill="hsl(${hue + 10},40%,40%)"/>` +
    figure(118, 50, 9, `hsl(${hue + 200},30%,32%)`),
  // A music note.
  song: (hue) =>
    `<circle cx="66" cy="60" r="11" fill="hsl(${hue},40%,98%)"/>` +
    `<circle cx="100" cy="54" r="11" fill="hsl(${hue},40%,98%)"/>` +
    `<path d="M73 60V24l38-7v37" stroke="hsl(${hue},40%,98%)" stroke-width="6" fill="none"/>`,
  // Two people talking.
  talk: (hue) =>
    figure(58, 44, 12, `hsl(${hue + 180},30%,30%)`) +
    figure(104, 46, 11, `hsl(${hue + 150},30%,38%)`) +
    `<path d="M70 12h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H86l-7 6v-6h-9a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" fill="#fff" opacity=".9"/>`,
};

/** A thumbnail for the demos' media: a generic illustration. */
export const demoThumbnail = (scene: ThumbnailScene, hue: number) => {
  const sky =
    scene === 'song'
      ? [`hsl(${hue},45%,48%)`, `hsl(${hue + 30},50%,38%)`]
      : [`hsl(${hue},55%,78%)`, `hsl(${hue},45%,90%)`];
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" width="320" height="180">` +
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/>` +
    `</linearGradient></defs>` +
    `<rect width="160" height="90" fill="url(#sky)"/>${SCENES[scene](hue)}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
