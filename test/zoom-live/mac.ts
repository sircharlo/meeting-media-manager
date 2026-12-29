import { type ChildProcess, execFileSync, spawn } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Small macOS controls for the live tests: the counterpart of windows.ts.

const SOURCE = join(process.cwd(), 'scripts/zoom-live/mac-tool.swift');
const FOLDER = join(process.cwd(), 'build/zoom-live');
const TOOL = join(FOLDER, 'mac-tool');

/** The tool, compiled on first use. */
const macTool = () => {
  const built = statSync(TOOL, { throwIfNoEntry: false });
  if (!built || built.mtimeMs < statSync(SOURCE).mtimeMs) {
    mkdirSync(FOLDER, { recursive: true });
    execFileSync('xcrun', ['swiftc', SOURCE, '-o', TOOL]);
  }
  return TOOL;
};

const run = (command: string) =>
  execFileSync(macTool(), [command], { encoding: 'utf8' }).trim();

/** The process in front. */
export const getFrontApp = () => Number(run('front'));
/** Where the mouse is, as "x,y". */
export const getCursor = () => run('cursor');
export const minimizeZoom = () => run('minimize');
export const restoreZoom = () => run('restore');
export const isZoomMinimized = () => run('minimized') === 'true';
/** Opens or closes Zoom's participants list. */
export const toggleZoomParticipants = () => run('participants');

/** The stand-in media window, or with a title, decoys to crowd the picker. */
export const openMacWindow = (options?: {
  count?: number;
  title: string;
  topMost?: boolean;
  x: number;
  y: number;
}): ChildProcess => {
  const args = ['window'];
  if (options) {
    args.push(
      '--title',
      options.title,
      '--x',
      String(options.x),
      '--y',
      String(options.y),
      '--count',
      String(options.count ?? 1),
    );
  }
  if (options?.topMost) args.push('--top-most');
  return spawn(macTool(), args);
};
