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
 * Hook pour monter le contenu par phases successives, une par cycle idle.
 * Au lieu de rendre un gros bloc d'un seul coup (une Long Task de ~1s),
 * on incrémente une phase à chaque cycle idle/timeout : chaque groupe de
 * sections est rendu dans sa propre tâche, gardant chacune sous le seuil
 * de Long Task (~400ms).
 */
export function useProgressivePhases(maxPhase: number): number {
  const [phase, setPhase] = React.useState(0);

  React.useEffect(() => {
    if (phase >= maxPhase) return;

    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    }).requestIdleCallback;

    const bump = () => setPhase((p) => Math.min(p + 1, maxPhase));

    if (typeof ric === "function") {
      const id = ric(bump, { timeout: 200 });
      return () => {
        const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (typeof cic === "function") cic(id);
      };
    }

    const id = setTimeout(bump, 16);
    return () => clearTimeout(id);
  }, [phase, maxPhase]);

  return phase;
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
