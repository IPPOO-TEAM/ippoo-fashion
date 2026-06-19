/**
 * Précharge les routes critiques pour améliorer les performances
 * À appeler au démarrage de l'application
 */
export function preloadCriticalRoutes() {
  const criticalRoutes = [
    '/marketplace',
    '/catalogue',
    '/friperie',
    '/boutiques',
    '/tendances',
  ];

  // Précharge après que la page initiale soit chargée
  if (typeof window !== 'undefined') {
    window.addEventListener('load', () => {
      setTimeout(() => {
        criticalRoutes.forEach((route) => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = route;
          document.head.appendChild(link);
        });
      }, 2000); // Après 2 secondes pour ne pas bloquer le chargement initial
    });
  }
}

/**
 * Optimise les performances en préchargeant les ressources critiques
 */
export function initPerformanceOptimizations() {
  if (typeof window === 'undefined') return;

  // DNS prefetch pour les domaines externes
  const externalDomains = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
  ];

  externalDomains.forEach((domain) => {
    const link = document.createElement('link');
    link.rel = 'dns-prefetch';
    link.href = domain;
    document.head.appendChild(link);
  });

  // Préconnexion pour les ressources critiques
  const preconnectDomains = [
    'https://fonts.googleapis.com',
  ];

  preconnectDomains.forEach((domain) => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = domain;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });

  // Active le préchargement des routes critiques
  preloadCriticalRoutes();
}
