import { useEffect } from 'react';
import { getNavigationTimings } from '../utils/navigationTimings';

export function usePerformanceMonitor() {
  useEffect(() => {
    if (!import.meta.env.DEV || typeof PerformanceObserver === 'undefined') return;

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          console.debug('Navigation timings (ms):', getNavigationTimings(entry as PerformanceNavigationTiming));
        } else if (entry.entryType === 'paint' || entry.entryType === 'largest-contentful-paint') {
          console.debug(`${entry.name || entry.entryType} (ms):`, entry.startTime);
        }
      }
    });

    // Subscribe independently: unsupported entry types must not disable others.
    for (const type of ['navigation', 'paint', 'largest-contentful-paint']) {
      if (PerformanceObserver.supportedEntryTypes?.includes(type) === false) continue;
      try {
        observer.observe({ type, buffered: true });
      } catch {
        // Older browsers may not support this measurement.
      }
    }

    return () => observer.disconnect();
  }, []);
}

// Measures time mounted, not React render duration. Use the React Profiler
// when investigating render cost.
export function useComponentPerformance(componentName: string) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const startTime = performance.now();
    return () => {
      console.debug(`${componentName} mounted for ${(performance.now() - startTime).toFixed(2)}ms`);
    };
  }, [componentName]);
}
