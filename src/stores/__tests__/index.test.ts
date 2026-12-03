import { describe, expect, it } from 'vitest';

import { piniaBreadcrumbActionTransformer } from '../index';

describe('piniaBreadcrumbActionTransformer', () => {
  it.each([
    // Read-only queries.
    'isSettingInvalid',
    'areDependenciesSatisfied',
    'invalidSettings',
    // The Zoom Meeting Manager's bookkeeping and polling.
    'beginRun',
    'endRun',
    'setRunStep',
    'setMeeting',
    'setRaisedHands',
    // The music store's clock formatter: every second while music plays
    // (MMM-V2-3MW).
    'formatClockTime',
    // Each media item's conversion lookups, on every re-render
    // (MMM-V2-3EY, MMM-V2-3P9).
    'jobForItem',
    'problemFor',
  ])('drops breadcrumbs for frequent actions: %s', (action) => {
    expect(piniaBreadcrumbActionTransformer(action)).toBeNull();
  });

  it.each([
    'addToAdditionMediaMap',
    'requestCancel',
    'abortRun',
    'pauseAutomations',
    // The media conversion store's own changes.
    'updateJob',
    'dismissJob',
  ])('keeps breadcrumbs for actions that change something: %s', (action) => {
    expect(piniaBreadcrumbActionTransformer(action)).toBe(action);
  });
});
