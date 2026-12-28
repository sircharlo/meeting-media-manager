import type { DateInfo } from 'src/types';

import { applyDayExtra } from 'src/helpers/day-extras';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { errorCatcherMock } = vi.hoisted(() => ({ errorCatcherMock: vi.fn() }));
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

const createDay = () =>
  ({
    date: new Date(2026, 9, 13),
    mediaSections: [
      { config: { uniqueId: 'lac' }, items: [{ uniqueId: 'a' }] },
    ],
    status: 'complete',
  }) as unknown as DateInfo;

describe('applyDayExtra', () => {
  beforeEach(() => {
    errorCatcherMock.mockClear();
  });

  it('keeps what an extra does', () => {
    const day = createDay();
    expect(
      applyDayExtra(day, 'title', ({ mediaSections: [section] }) => {
        if (section) section.config.documentTitle = 'An Article';
      }),
    ).toBe(true);
    expect(day.mediaSections[0]?.config.documentTitle).toBe('An Article');
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('undoes an extra that fails halfway, and reports it', () => {
    const day = createDay();
    const restored = vi.fn();
    globalThis.addEventListener(MEDIA_LIST_RESTORED_EVENT, restored);

    expect(
      applyDayExtra(day, 'broken', (dayForExtras) => {
        dayForExtras.mediaSections[0]?.items?.splice(0);
        (dayForExtras as DateInfo).status = 'error';
        throw new Error('Broken');
      }),
    ).toBe(false);

    globalThis.removeEventListener(MEDIA_LIST_RESTORED_EVENT, restored);
    expect(day).toEqual(createDay());
    expect(restored).toHaveBeenCalledOnce();
    expect(errorCatcherMock.mock.calls[0]?.[1]).toMatchObject({
      contexts: { fn: { extra: 'broken' } },
    });
  });
});
