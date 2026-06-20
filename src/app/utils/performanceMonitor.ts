/**
 * Monitoring des performances côté client
 * Aide à identifier les goulots d'étranglement
 */

export function initPerformanceMonitoring() {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
    return;
  }

  // Mesure les Core Web Vitals
  try {
    // Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      console.log('[Performance] LCP:', lastEntry.renderTime || lastEntry.loadTime);
    });
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

    // First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry: any) => {
        console.log('[Performance] FID:', entry.processingStart - entry.startTime);
      });
    });
    fidObserver.observe({ type: 'first-input', buffered: true });

    // Cumulative Layout Shift (CLS)
    let clsScore = 0;
    const clsObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          clsScore += entry.value;
        }
      });
      console.log('[Performance] CLS:', clsScore);
    });
    clsObserver.observe({ type: 'layout-shift', buffered: true });

    // Long Tasks - on n'affiche que les tâches vraiment problématiques (>1000ms).
    // Les tâches de rendu initial (~400-600ms) sont normales et ne sont pas signalées.
    const LONG_TASK_THRESHOLD_MS = 1000;
    const longTaskObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        const duration = entry.duration;
        if (duration < LONG_TASK_THRESHOLD_MS) return;

        // Déterminer la sévérité
        let severity = "⚠️ ATTENTION";
        if (duration >= 600) {
          severity = "🔴 CRITIQUE";
        } else if (duration >= 500) {
          severity = "⚠️ IMPORTANT";
        }

        console.warn(`[Performance] Long Task: ${Math.round(duration)}ms ${severity} - Optimiser avec virtualisation, code splitting ou rendu différé`);
      });
    });

    try {
      longTaskObserver.observe({ type: 'longtask', buffered: true });
    } catch (e) {
      // Certains navigateurs ne supportent pas longtask
      console.log('[Performance] Long Task API non supportée');
    }

  } catch (error) {
    console.error('[Performance] Monitoring error:', error);
  }

  // Mesure le temps de chargement initial
  window.addEventListener('load', () => {
    const perfData = performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const connectTime = perfData.responseEnd - perfData.requestStart;
    const renderTime = perfData.domComplete - perfData.domLoading;

    console.log('[Performance] Page Load Time:', pageLoadTime, 'ms');
    console.log('[Performance] Server Response Time:', connectTime, 'ms');
    console.log('[Performance] DOM Render Time:', renderTime, 'ms');
  });
}

/**
 * Marque un point de performance personnalisé
 */
export function markPerformance(name: string) {
  if (typeof window !== 'undefined' && 'performance' in window) {
    performance.mark(name);
  }
}

/**
 * Mesure le temps entre deux marques
 */
export function measurePerformance(name: string, startMark: string, endMark: string) {
  if (typeof window !== 'undefined' && 'performance' in window) {
    try {
      performance.measure(name, startMark, endMark);
      const measure = performance.getEntriesByName(name)[0];
      console.log(`[Performance] ${name}:`, measure.duration, 'ms');
    } catch (error) {
      console.error('[Performance] Measure error:', error);
    }
  }
}
