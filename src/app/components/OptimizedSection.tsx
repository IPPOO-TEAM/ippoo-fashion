import React from "react";

interface OptimizedSectionProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Charge le contenu uniquement quand visible (Intersection Observer)
   */
  lazyRender?: boolean;
  /**
   * Hauteur du skeleton pendant le chargement (en px)
   */
  skeletonHeight?: number;
}

/**
 * Section optimisée qui rend son contenu de manière progressive
 * Réduit les Long Tasks en différant le rendu des sections below-the-fold
 */
export const OptimizedSection = React.memo(({
  children,
  className = "",
  lazyRender = false,
  skeletonHeight = 400
}: OptimizedSectionProps) => {
  const [shouldRender, setShouldRender] = React.useState(!lazyRender);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!lazyRender || shouldRender) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
        }
      },
      {
        // Commencer à charger 300px avant d'entrer dans la viewport
        rootMargin: "300px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [lazyRender, shouldRender]);

  return (
    <div ref={sectionRef} className={className}>
      {shouldRender ? (
        children
      ) : (
        <div
          className="animate-pulse bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100"
          style={{ height: `${skeletonHeight}px` }}
        />
      )}
    </div>
  );
});

OptimizedSection.displayName = "OptimizedSection";
