import type {
  Reporter,
  SerializedError,
  TestCase,
  TestModule,
  TestRunEndReason,
} from 'vitest/node';

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';

// Writes what a live Zoom test run found to the JSON file named by
// ZOOM_CI_REPORT, for the daily Zoom compatibility check
// (.github/workflows/zoom-compat.yml, scripts/zoom-ci/summarize.mjs). Unlike
// Vitest's JSON reporter, it keeps the errors of beforeAll and afterAll hooks
// and the mark of a test whose participants Zoom turned away. Without
// ZOOM_CI_REPORT it writes nothing.

// Escape sequences colour Vitest's diffs.
// eslint-disable-next-line no-control-regex
const ANSI = /\u001B\[[0-9;]*m/g;

const describeError = (error: SerializedError) =>
  [error.message, error.diff].filter(Boolean).join('\n\n').replaceAll(ANSI, '');

const describeTest = (test: TestCase) => {
  const result = test.result();
  return {
    durationMs: Math.round(test.diagnostic()?.duration ?? 0),
    errors: (result.errors ?? []).map(describeError),
    name: test.fullName,
    note: result.state === 'skipped' ? (result.note ?? null) : null,
    state: result.state,
    turnedAway: !!test.meta().zoomTurnedAway,
  };
};

const describeModule = (module: TestModule) => ({
  errors: module.errors().map(describeError),
  file: relative(process.cwd(), module.moduleId).replaceAll('\\', '/'),
  state: module.state(),
  // A suite's own errors are its beforeAll and afterAll hooks'.
  suites: [...module.children.allSuites()]
    .map((suite) => ({
      errors: suite.errors().map(describeError),
      name: suite.fullName,
    }))
    .filter((suite) => suite.errors.length > 0),
  tests: [...module.children.allTests()].map(describeTest),
});

export default class ZoomCiReporter implements Reporter {
  onTestRunEnd(
    testModules: readonly TestModule[],
    unhandledErrors: readonly SerializedError[],
    reason: TestRunEndReason,
  ) {
    const file = process.env.ZOOM_CI_REPORT;
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    const report = {
      modules: testModules.map(describeModule),
      reason,
      unhandledErrors: unhandledErrors.map(describeError),
    };
    writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
  }
}
