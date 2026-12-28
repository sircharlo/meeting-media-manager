import { clearFetchCache } from 'src/utils/api';

import type { Exchange, Recorder } from './http';

import { describe, type Findings, noFindings, type Shape } from './shape';

export interface CheckResult extends Findings {
  endpoint: string;
  id: string;
  readBy: string[];
  /** Why there's nothing to compare, when that's the case. */
  reason: string;
  status: CheckStatus;
  title: string;
}

/**
 * - ok: M³ can read the answer
 * - changed: it can't, or the address is gone: M³ needs a change
 * - unreachable: no usable answer, maybe only for now
 * - blocked: the site turned this computer away, which says nothing about
 *   its answers
 * - skipped: it needs the answer of another check, which got none
 * - error: the check itself failed
 */
export type CheckStatus =
  'blocked' | 'changed' | 'error' | 'ok' | 'skipped' | 'unreachable';

export interface ExternalCheck {
  /** Shown in the issue, with placeholders for IDs. */
  endpoint: string;
  id: string;
  /** The source files that read the answer. */
  readBy: string[];
  run: (context: CheckContext) => Promise<void>;
  title: string;
}

/** Ends a check that has nothing to compare. */
export class CheckStop extends Error {
  constructor(
    readonly status: 'blocked' | 'changed' | 'skipped' | 'unreachable',
    message: string,
  ) {
    super(message);
  }
}

const decode = (exchange: Exchange) => new TextDecoder().decode(exchange.body);

const stopUnlessAnswered = ({ detail, kind, url }: Exchange) => {
  if (kind === 'answered') return;
  throw new CheckStop(
    kind === 'gone' ? 'changed' : kind,
    `${detail} from ${url}`,
  );
};

export class CheckContext {
  readonly findings: Findings = noFindings();

  constructor(private readonly recorder: Recorder) {}

  /**
   * Runs some of M³'s code that asks for data.
   * @param run The code.
   * @returns What it returned, and the JSON it got (from its last request).
   */
  async askJson<T>(run: () => Promise<T>) {
    const { exchange, value } = await this.load(run);
    const body = decode(exchange).trim();
    if (!body || body.startsWith('<')) {
      throw new CheckStop(
        'unreachable',
        `${body ? 'A web page' : 'An empty answer'} instead of data (${exchange.detail}) from ${exchange.url}`,
      );
    }
    try {
      return { data: JSON.parse(body) as unknown, value };
    } catch {
      throw new CheckStop(
        'changed',
        `Not JSON (${exchange.headers.get('content-type') ?? 'no content type'}) from ${exchange.url}`,
      );
    }
  }

  compare(value: unknown, shape: Shape, path = '') {
    shape(value, path, this.findings);
  }

  /** Notes a problem unless something is true. */
  expect(isTrue: boolean, path: string, expected: string, found: unknown) {
    if (isTrue) return;
    this.findings.problems.push({
      expected,
      found: typeof found === 'string' ? found : describe(found),
      path,
    });
  }

  /** Same as askJson, for an answer that isn't JSON. */
  async load<T>(run: () => Promise<T>) {
    const { exchanges, value } = await this.watch(run);
    const exchange = exchanges.at(-1);
    if (!exchange) throw new Error('No request was sent');
    stopUnlessAnswered(exchange);
    return { exchange, value };
  }

  note(note: string) {
    this.findings.notes.push(note);
  }

  /** Stops if one of the requests got no answer, for code that sends several. */
  stopIfUnanswered(exchanges: Exchange[]) {
    for (const exchange of exchanges) stopUnlessAnswered(exchange);
  }

  /** Runs some code and gives every answer it got, usable or not. */
  async watch<T>(run: () => Promise<T>) {
    this.recorder.takeExchanges();
    try {
      const value = await run();
      return { exchanges: this.recorder.takeExchanges(), value };
    } catch (error) {
      // The code may let the failure of its request through.
      this.stopIfUnanswered(this.recorder.takeExchanges().slice(-1));
      throw error;
    }
  }
}

const runOnce = async (
  { endpoint, id, readBy, run, title }: ExternalCheck,
  recorder: Recorder,
): Promise<CheckResult> => {
  clearFetchCache();
  const context = new CheckContext(recorder);
  let status: CheckStatus = 'ok';
  let reason = '';
  try {
    await run(context);
  } catch (error) {
    status = error instanceof CheckStop ? error.status : 'error';
    reason = error instanceof Error ? error.message : 'Unknown error';
  }
  const { notes, problems } = context.findings;
  // What was wrong before the check stopped still is.
  if (problems.length) status = 'changed';
  return { endpoint, id, notes, problems, readBy, reason, status, title };
};

/**
 * Runs a check. An answer that isn't as expected is asked for a second time
 * later: a server being updated can give a wrong one for a moment.
 */
export const runCheck = async (
  check: ExternalCheck,
  recorder: Recorder,
  confirm: () => Promise<void>,
): Promise<CheckResult> => {
  const first = await runOnce(check, recorder);
  if (first.status !== 'changed') return first;
  await confirm();
  const second = await runOnce(check, recorder);
  if (second.status === 'ok') {
    second.notes.push("The first answer wasn't as expected, the second was");
  }
  return second;
};
