import React from "react";

interface OptimizedListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string | number;
  chunkSize?: number;
  className?: string;
}

/**
 * Liste optimisée qui rend les items par chunks pour éviter les Long Tasks
 * Utilise requestIdleCallback pour rendre pendant les moments d'inactivité
 */
export function OptimizedList<T>({
  items,
  renderItem,
  keyExtractor,
  chunkSize = 20,
  className = "",
}: OptimizedListProps<T>) {
  const [renderedCount, setRenderedCount] = React.useState(chunkSize);

  React.useEffect(() => {
    if (renderedCount >= items.length) return;

    // Utilise requestIdleCallback pour rendre progressivement
    const scheduleRender = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(
          () => {
            setRenderedCount(prev => Math.min(prev + chunkSize, items.length));
          },
          { timeout: 1000 }
        );
      } else {
        // Fallback pour navigateurs sans requestIdleCallback
        setTimeout(() => {
          setRenderedCount(prev => Math.min(prev + chunkSize, items.length));
        }, 0);
      }
    };

    scheduleRender();
  }, [renderedCount, items.length, chunkSize]);

  const visibleItems = React.useMemo(
    () => items.slice(0, renderedCount),
    [items, renderedCount]
  );

  return (
    <div className={className}>
      {visibleItems.map((item, index) => (
        <React.Fragment key={keyExtractor(item, index)}>
          {renderItem(item, index)}
        </React.Fragment>
      ))}
      {renderedCount < items.length && (
        <div className="text-center py-4">
          <div className="inline-block w-6 h-6 border-2 border-[#D4523A] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
