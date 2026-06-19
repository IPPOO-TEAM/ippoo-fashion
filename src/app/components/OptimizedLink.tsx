import React from "react";
import { Link, LinkProps } from "react-router";

interface OptimizedLinkProps extends Omit<LinkProps, 'prefetch'> {
  prefetch?: boolean;
}

/**
 * Composant Link optimisé avec préchargement au survol
 * Améliore les performances en préchargeant les pages avant le clic
 */
export function OptimizedLink({
  to,
  children,
  prefetch = true,
  ...props
}: OptimizedLinkProps) {
  const [isPrefetched, setIsPrefetched] = React.useState(false);

  const handleMouseEnter = React.useCallback(() => {
    if (!prefetch || isPrefetched) return;

    // Précharge la route au survol
    const path = typeof to === 'string' ? to : to.pathname;
    if (path && path.startsWith('/')) {
      setIsPrefetched(true);

      // Préchargement de la page
      const linkElement = document.createElement('link');
      linkElement.rel = 'prefetch';
      linkElement.href = path;
      document.head.appendChild(linkElement);
    }
  }, [to, prefetch, isPrefetched]);

  return (
    <Link
      to={to}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleMouseEnter}
      {...props}
    >
      {children}
    </Link>
  );
}
