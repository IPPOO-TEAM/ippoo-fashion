/**
 * Utilitaires d'optimisation pour réduire les Long Tasks
 */

/**
 * Débounce - Retarde l'exécution d'une fonction jusqu'à ce que le délai soit écoulé
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle - Limite le nombre d'exécutions d'une fonction par intervalle
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * RequestIdleCallback polyfill - Exécute une fonction pendant les moments d'inactivité
 */
export function runWhenIdle(callback: () => void, options?: { timeout?: number }) {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(callback, options);
  } else {
    // Fallback pour les navigateurs qui ne supportent pas requestIdleCallback
    setTimeout(callback, 1);
  }
}

/**
 * Découpe une tâche longue en petits morceaux pour éviter de bloquer le thread
 */
export async function breakLongTask<T>(
  items: T[],
  processItem: (item: T) => void,
  chunkSize = 50
): Promise<void> {
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);

    // Traite le chunk
    chunk.forEach(processItem);

    // Donne du temps au navigateur pour respirer
    if (i + chunkSize < items.length) {
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }
}

/**
 * Memoize - Met en cache les résultats d'une fonction coûteuse
 */
export function memoize<T extends (...args: any[]) => any>(
  fn: T,
  getCacheKey?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, ReturnType<T>>();

  return ((...args: Parameters<T>) => {
    const key = getCacheKey ? getCacheKey(...args) : JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);
    return result;
  }) as T;
}

/**
 * Lazy Load avec timeout - Charge un composant après un délai
 */
export function lazyWithDelay<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  delay = 0
): React.LazyExoticComponent<T> {
  return React.lazy(() =>
    delay > 0
      ? Promise.all([factory(), new Promise(resolve => setTimeout(resolve, delay))]).then(
          ([moduleExports]) => moduleExports
        )
      : factory()
  );
}

/**
 * Optimise le scroll en utilisant passive event listeners
 */
export function addOptimizedScrollListener(
  element: HTMLElement | Window,
  handler: (e: Event) => void,
  throttleMs = 16 // ~60fps
): () => void {
  const throttledHandler = throttle(handler, throttleMs);

  element.addEventListener('scroll', throttledHandler, { passive: true });

  return () => element.removeEventListener('scroll', throttledHandler);
}

/**
 * Batch les updates React pour éviter les re-renders multiples
 */
export function batchUpdates(callback: () => void) {
  // React 18+ batch automatiquement, mais on peut forcer avec unstable_batchedUpdates
  if ('unstable_batchedUpdates' in React) {
    (React as any).unstable_batchedUpdates(callback);
  } else {
    callback();
  }
}

import React from 'react';
