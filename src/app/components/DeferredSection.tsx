import React from "react";

interface DeferredSectionProps {
  children: React.ReactNode;
  delay?: number;
  fallback?: React.ReactNode;
}

/**
 * Composant qui diffère le rendu de son contenu
 * Évite de bloquer le thread principal au chargement initial
 */
export function DeferredSection({
  children,
  delay = 100,
  fallback = null
}: DeferredSectionProps) {
  const [shouldRender, setShouldRender] = React.useState(false);

  React.useEffect(() => {
    const ric = (window as any).requestIdleCallback;

    if (typeof ric === 'function') {
      const handle = ric(() => setShouldRender(true), { timeout: delay });
      return () => window.cancelIdleCallback(handle);
    } else {
      const timer = setTimeout(() => setShouldRender(true), delay);
      return () => clearTimeout(timer);
    }
  }, [delay]);

  if (!shouldRender) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
