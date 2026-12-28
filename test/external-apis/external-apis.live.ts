import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

import type { NodeNetwork } from './environment';

import { type CheckResult, runCheck } from './check';
import { checks } from './checks';
import { createRecorder } from './http';

// Writes what it found to the JSON file named by EXTERNAL_APIS_REPORT, for
// scripts/external-apis/report.mjs. A check that found a problem fails here
// too, but not one that got no answer.

const CONFIRM_AFTER_MS = 30_000;
const TIMEOUT_MS = 30_000;

const { nodeNetwork } = globalThis as unknown as { nodeNetwork: NodeNetwork };
const recorder = createRecorder({
  fetch: (url, init) =>
    nodeNetwork.fetch(url, {
      ...init,
      signal: nodeNetwork.AbortSignal.timeout(TIMEOUT_MS),
    }),
});
vi.stubGlobal('fetch', recorder.fetch);

const confirm = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, CONFIRM_AFTER_MS);
  });

describe('External APIs', () => {
  const results: CheckResult[] = [];

  afterAll(() => {
    const file = process.env.EXTERNAL_APIS_REPORT;
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    const report = { checkedAt: new Date().toISOString(), checks: results };
    writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
  });

  it.each(checks)('$title', async (check) => {
    const result = await runCheck(check, recorder, confirm);
    results.push(result);

    const details = [
      result.reason,
      ...result.problems.map(
        ({ expected, found, path }) =>
          `${path}: expected ${expected}, found ${found}`,
      ),
      ...result.notes.map((note) => `(note) ${note}`),
    ].filter(Boolean);
    process.stdout.write(
      `${[`[${result.status}] ${check.title}`, ...details].join('\n    ')}\n`,
    );
    expect(result.status, details.join('\n')).not.toBe('changed');
    expect(result.status, details.join('\n')).not.toBe('error');
  });
});
