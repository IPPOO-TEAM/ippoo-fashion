import React from "react";

/**
 * Hook pour différer le rendu de composants non critiques
 * Améliore le temps de chargement initial
 */
export function useDeferredRender(delay = 0): boolean {
  const [shouldRender, setShouldRender] = React.useState(delay === 0);

  React.useEffect(() => {
    if (delay === 0) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    if ('requestIdleCallback' in window) {
      const idleCallbackId = window.requestIdleCallback(
        () => {
          setShouldRender(true);
        },
        { timeout: delay }
      );

      return () => window.cancelIdleCallback(idleCallbackId);
    } else {
      timeoutId = setTimeout(() => {
        setShouldRender(true);
      }, delay);

      return () => clearTimeout(timeoutId);
    }
  }, [delay]);

  return shouldRender;
}

/**
 * Hook pour rendre progressivement des éléments
 * Évite les Long Tasks en étalant le rendu dans le temps
 */
export function useProgressiveRender<T>(
  items: T[],
  initialCount = 10,
  incrementSize = 10,
  incrementDelay = 50
): T[] {
  const [visibleCount, setVisibleCount] = React.useState(initialCount);

  React.useEffect(() => {
    if (visibleCount >= items.length) return;

    const timeoutId = setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + incrementSize, items.length));
    }, incrementDelay);

    return () => clearTimeout(timeoutId);
  }, [visibleCount, items.length, incrementSize, incrementDelay]);

  return React.useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount]
  );
}
