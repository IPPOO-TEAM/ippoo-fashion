/**
 * Lazy loading des produits friperie pour éviter les Long Tasks
 * Charge les produits par chunks au lieu de tout charger d'un coup
 */

import type { FriperieProduct } from "./friperieProducts";

let allProductsCache: FriperieProduct[] | null = null;
let loadingPromise: Promise<FriperieProduct[]> | null = null;

/**
 * Charge tous les produits de manière asynchrone
 */
export async function loadAllProducts(): Promise<FriperieProduct[]> {
  if (allProductsCache) {
    return allProductsCache;
  }

  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = import("./friperieProducts").then((module) => {
    allProductsCache = module.allFriperieProducts;
    loadingPromise = null;
    return allProductsCache;
  });

  return loadingPromise;
}

/**
 * Charge un chunk de produits (pour pagination)
 */
export async function loadProductChunk(
  start: number,
  count: number
): Promise<FriperieProduct[]> {
  const allProducts = await loadAllProducts();
  return allProducts.slice(start, start + count);
}

/**
 * Recherche dans les produits de manière optimisée
 */
export async function searchProducts(
  query: string,
  limit = 10
): Promise<FriperieProduct[]> {
  const allProducts = await loadAllProducts();
  const searchTerm = query.toLowerCase().trim();

  // Recherche optimisée avec early exit
  const results: FriperieProduct[] = [];

  for (let i = 0; i < allProducts.length && results.length < limit; i++) {
    const product = allProducts[i];

    if (
      product.name.toLowerCase().includes(searchTerm) ||
      (product.brand && product.brand.toLowerCase().includes(searchTerm)) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
    ) {
      results.push(product);
    }
  }

  return results;
}

/**
 * Filtre par catégorie de manière optimisée
 */
export async function getProductsByCategory(
  category: string
): Promise<FriperieProduct[]> {
  const allProducts = await loadAllProducts();
  return allProducts.filter((p) => p.category === category);
}

/**
 * Obtient le nombre total de produits sans charger toutes les données
 */
export function getProductCount(): number {
  return allProductsCache?.length || 0;
}

/**
 * Précharge les produits en arrière-plan avec délai pour ne pas bloquer le chargement initial
 */
export function preloadProducts(): void {
  if (typeof window !== 'undefined') {
    // Attend que la page soit complètement chargée avant de précharger
    if (document.readyState === 'complete') {
      schedulePreload();
    } else {
      window.addEventListener('load', schedulePreload, { once: true });
    }
  }
}

function schedulePreload() {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(
      () => {
        loadAllProducts().catch(console.error);
      },
      { timeout: 3000 }
    );
  } else {
    setTimeout(() => {
      loadAllProducts().catch(console.error);
    }, 2000);
  }
}
