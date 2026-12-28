import { fetchJson } from 'src/utils/api';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { type ExternalCheck, runCheck } from '../check';
import { createRecorder } from '../http';
import { object, text } from '../shape';

const URL_WITH_ID = 'https://example.com/api/things?id=secret';

const check: ExternalCheck = {
  endpoint: 'https://example.com/api/things?id={id}',
  id: 'things',
  readBy: ['src/things.ts'],
  run: async (context) => {
    const { data } = await context.askJson(() => fetchJson(URL_WITH_ID));
    context.compare(data, object<{ name: string }>({ name: text }));
  },
  title: 'Things',
};

/** Runs the check against these answers, the last of which repeats. */
const runAgainst = async (...answers: (() => Response)[]) => {
  const send = vi.fn(async () => {
    const answer = answers.length > 1 ? answers.shift() : answers[0];
    if (!answer) throw new Error('No answer');
    return answer();
  });
  const recorder = createRecorder({
    fetch: send,
    sleep: async () => undefined,
  });
  vi.stubGlobal('fetch', recorder.fetch);
  const result = await runCheck(check, recorder, async () => undefined);
  return { result, send };
};

const json = (value: unknown) => () => Response.json(value);
const status = (code: number, headers?: Record<string, string>) => () =>
  new Response('', { headers, status: code });
const offline = () => {
  throw new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } });
};

describe('runCheck', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('passes when M³ can read the answer', async () => {
    const { result, send } = await runAgainst(json({ name: 'a' }));
    expect(result).toMatchObject({ notes: [], problems: [], status: 'ok' });
    expect(send).toHaveBeenCalledOnce();
  });

  it('reports a changed answer once it came twice', async () => {
    const { result, send } = await runAgainst(json({ title: 'a' }));
    expect(result.status).toBe('changed');
    expect(result.problems[0]?.path).toBe('name');
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('passes when only the first answer was wrong', async () => {
    const { result } = await runAgainst(json({}), json({ name: 'a' }));
    expect(result.status).toBe('ok');
    expect(result.notes).toHaveLength(1);
  });

  it('reports an address that is gone, without the query', async () => {
    const { result } = await runAgainst(status(404));
    expect(result).toMatchObject({
      reason: 'HTTP 404 from https://example.com/api/things',
      status: 'changed',
    });
  });

  it.each([
    ['a network failure', offline, 'ENOTFOUND'],
    ['a server error', status(503), 'HTTP 503'],
    ['a web page', () => new Response('<html></html>'), 'A web page'],
  ])('tells %s from a change', async (_, answer, reason) => {
    const { result } = await runAgainst(answer);
    expect(result.status).toBe('unreachable');
    expect(result.reason).toContain(reason);
  });

  it('tries again after a network failure', async () => {
    const { result } = await runAgainst(offline, json({ name: 'a' }));
    expect(result.status).toBe('ok');
  });

  it.each([
    ['a refusal', status(403)],
    ['a rate limit', status(429)],
    ['a bot challenge', status(202, { 'x-amzn-waf-action': 'challenge' })],
  ])('tells %s from a change', async (_, answer) => {
    const { result, send } = await runAgainst(answer);
    expect(result.status).toBe('blocked');
    expect(send).toHaveBeenCalledOnce();
  });
});
