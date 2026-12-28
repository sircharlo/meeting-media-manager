import { isWafChallengeResponse } from 'src/utils/api';

// Sends the requests of the code under test, one at a time and spaced out,
// and keeps the answers: M³'s own functions turn a failed request into null,
// which doesn't tell a site that's down from an API that changed.

/**
 * - answered: something to compare with what's expected
 * - blocked: the site turns this computer away (rate limit, bot protection)
 * - gone: the site answers, but not at this address or not to this query
 * - unreachable: no usable answer (network, server error, a web page instead
 *   of data)
 */
export type AnswerKind = 'answered' | 'blocked' | 'gone' | 'unreachable';

export interface Exchange {
  body: Uint8Array<ArrayBuffer>;
  /** What happened, such as "HTTP 404". */
  detail: string;
  headers: Pick<Headers, 'get'>;
  kind: AnswerKind;
  /** Without the query, which can hold an ID. */
  url: string;
}

export interface RecorderOptions {
  /** Sends a request, with a time limit of its own. */
  fetch: (url: string, init?: RequestInit) => Promise<Response>;
  /** Between two requests to the same host. */
  gapMs?: number;
  /** Before each new try of a request that got no usable answer. */
  retryDelaysMs?: number[];
  sleep?: (ms: number) => Promise<void>;
}

const BLOCKED_STATUSES = new Set([401, 403, 407, 429, 451]);

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const withoutQuery = (url: string) => {
  const parsed = URL.parse(url);
  return parsed ? `${parsed.origin}${parsed.pathname}` : url;
};

export const classifyStatus = (response: Response): AnswerKind => {
  if (isWafChallengeResponse(response)) return 'blocked';
  if (response.ok) return 'answered';
  if (BLOCKED_STATUSES.has(response.status)) return 'blocked';
  if (response.status >= 500 || response.status === 408) return 'unreachable';
  return 'gone';
};

const describeError = (error: unknown) => {
  if (!(error instanceof Error)) return 'No answer';
  const { cause, name } = error;
  const code = (cause as undefined | { code?: unknown })?.code;
  return `No answer (${typeof code === 'string' ? code : name})`;
};

export const createRecorder = ({
  fetch: send,
  gapMs = 1000,
  retryDelaysMs = [5000, 20_000],
  sleep = wait,
}: RecorderOptions) => {
  let exchanges: Exchange[] = [];
  let queue: Promise<unknown> = Promise.resolve();
  const lastSent = new Map<string, number>();

  const sendOnce = async (
    url: string,
    init?: RequestInit,
  ): Promise<{ exchange: Exchange; response?: Response }> => {
    const host = URL.parse(url)?.host ?? '';
    const sinceLast = Date.now() - (lastSent.get(host) ?? 0);
    if (sinceLast < gapMs) await sleep(gapMs - sinceLast);
    lastSent.set(host, Date.now());
    try {
      // The caller's own time limit would count the waits here too.
      const response = await send(url, { ...init, signal: undefined });
      const body = new Uint8Array(await response.arrayBuffer());
      const { headers, status } = response;
      const waf = isWafChallengeResponse(response) ? ', a bot challenge' : '';
      return {
        exchange: {
          body,
          detail: `HTTP ${status}${waf}`,
          headers,
          kind: classifyStatus(response),
          url: withoutQuery(url),
        },
        response,
      };
    } catch (error) {
      return {
        exchange: {
          body: new Uint8Array(),
          detail: describeError(error),
          headers: new Headers(),
          kind: 'unreachable',
          url: withoutQuery(url),
        },
      };
    }
  };

  const sendWithRetries = async (url: string, init?: RequestInit) => {
    let answer = await sendOnce(url, init);
    for (const delay of retryDelaysMs) {
      if (answer.exchange.kind !== 'unreachable') break;
      await sleep(delay);
      answer = await sendOnce(url, init);
    }
    exchanges.push(answer.exchange);
    if (!answer.response) {
      throw new TypeError('fetch failed', { cause: { code: 'ECONNRESET' } });
    }
    // A bot challenge is a 202, which M³ would ask for again and again.
    if (answer.exchange.kind === 'blocked') {
      return new Response(null, { status: 403 });
    }
    const { headers, status, statusText } = answer.response;
    const hasBody = ![204, 205, 304].includes(status);
    return new Response(hasBody ? answer.exchange.body : null, {
      headers: [...headers],
      status,
      statusText,
    });
  };

  const recordedFetch = (
    input: Request | string | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    const url = input instanceof Request ? input.url : String(input);
    const answer = queue.then(() => sendWithRetries(url, init));
    queue = answer.catch(() => undefined);
    return answer;
  };

  return {
    fetch: recordedFetch,
    /** The answers since the last time this was called. */
    takeExchanges: () => {
      const taken = exchanges;
      exchanges = [];
      return taken;
    },
  };
};

export type Recorder = ReturnType<typeof createRecorder>;
