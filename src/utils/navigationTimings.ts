/** Navigation timings in milliseconds relative to navigation start.
 * A zero event end means the browser has not recorded that event yet.
 */
export function getNavigationTimings(
  entry: Pick<PerformanceNavigationTiming, 'startTime' | 'loadEventEnd' | 'domContentLoadedEventEnd'>
) {
  const elapsed = (end: number) =>
    Number.isFinite(end) && end > entry.startTime ? end - entry.startTime : undefined;
  return {
    loadTime: elapsed(entry.loadEventEnd),
    domContentLoaded: elapsed(entry.domContentLoadedEventEnd),
  };
}
