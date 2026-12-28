// Compiles the Zoom Meeting Manager's macOS helper
// (src-electron/zoom-helper-mac/ZoomHelper.swift) into
// build/zoom-helper-mac/zoom-helper, which electron-builder puts in the app's
// resources (see quasar.config.ts) and signs with it. Run by `yarn dev` and
// `yarn build`; does nothing on other systems.
//
// One universal binary, as FFmpeg's, which @electron/universal leaves as it
// is. swiftc comes with Xcode's command line tools (xcode-select --install).

import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(
  ROOT,
  'src-electron',
  'zoom-helper-mac',
  'ZoomHelper.swift',
);
const OUT_DIR = join(ROOT, 'build', 'zoom-helper-mac');
const OUTPUT = join(OUT_DIR, 'zoom-helper');
// The oldest macOS M³ runs on (minimumSystemVersion in quasar.config.ts).
const MIN_MACOS = '13.0';
const ARCHS = ['arm64', 'x86_64'];

const run = (command, args) => {
  const { error, status } = spawnSync(command, args, { stdio: 'inherit' });
  if (error) throw error;
  if (status !== 0) throw new Error(`${command} exit code ${status}`);
};

const isUpToDate = () => {
  const output = statSync(OUTPUT, { throwIfNoEntry: false });
  return !!output && output.mtimeMs > statSync(SOURCE).mtimeMs;
};

const build = () => {
  mkdirSync(OUT_DIR, { recursive: true });
  const parts = ARCHS.map((arch) => join(OUT_DIR, `zoom-helper-${arch}`));
  ARCHS.forEach((arch, index) => {
    run('xcrun', [
      'swiftc',
      '-O',
      '-parse-as-library',
      '-target',
      `${arch}-apple-macos${MIN_MACOS}`,
      SOURCE,
      '-o',
      parts[index],
    ]);
  });
  run('lipo', ['-create', '-output', OUTPUT, ...parts]);
  for (const part of parts) rmSync(part);
};

if (process.platform === 'darwin') {
  if (isUpToDate()) {
    console.log(`Zoom helper: ${OUTPUT} is up to date`);
  } else {
    build();
    console.log(`Zoom helper: ${OUTPUT} ready`);
  }
}
