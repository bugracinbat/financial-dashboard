import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getNavigationTimings } from '../../src/utils/navigationTimings.ts';

test('navigation durations measure time from start, not event-handler execution', () => {
  assert.deepEqual(getNavigationTimings({ startTime: 0, domContentLoadedEventEnd: 170, loadEventEnd: 300 }), {domContentLoaded:170,loadTime:300});
});
test('unrecorded events are not reported as instantaneous loads', () => {
  assert.deepEqual(getNavigationTimings({ startTime: 0, domContentLoadedEventEnd: 100, loadEventEnd: 0 }), {domContentLoaded:100,loadTime:undefined});
});
test('invalid or earlier-than-start metrics are omitted', () => {
  assert.deepEqual(getNavigationTimings({ startTime: 20, domContentLoadedEventEnd: NaN, loadEventEnd: 10 }), {domContentLoaded:undefined,loadTime:undefined});
});
