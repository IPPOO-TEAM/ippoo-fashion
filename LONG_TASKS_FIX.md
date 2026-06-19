# 🔧 Correction des Long Tasks - Guide Complet

## 🎯 Problème Identifié

Les **Long Tasks** (tâches > 50ms) bloquent le thread principal et créent des saccades dans l'interface.

### Causes Principales
1. **Recherche non debounced** : Filtre 1000+ produits à chaque frappe
2. **Scroll listeners non optimisés** : Exécutés à chaque pixel scrollé  
3. **Rendu de grandes listes** : Affiche tous les items d'un coup
4. **Re-renders excessifs** : Composants non mémorisés

## ✅ Solutions Implémentées

### 1. **Debounce de la Recherche** (150ms)
```tsx
// AVANT : Re-calcul immédiat (Long Task de ~100-200ms)
useEffect(() => {
  const results = allProducts.filter(...);
  setResults(results);
}, [query]);

// APRÈS : Debounce + limitation
useEffect(() => {
  const timeoutId = setTimeout(() => {
    const productsToSearch = allProducts.slice(0, 100); // Limite
    const results = productsToSearch.filter(...);
    setResults(results);
  }, 150); // Debounce

  return () => clearTimeout(timeoutId);
}, [query]);
```

### 2. **Scroll Optimisé avec RAF**
```tsx
// AVANT : Mise à jour synchrone (Long Task à chaque scroll)
const onScroll = () => setScrolled(window.scrollY > 10);
window.addEventListener("scroll", onScroll);

// APRÈS : RequestAnimationFrame + passive listener
let ticking = false;
const onScroll = () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      setScrolled(window.scrollY > 10);
      ticking = false;
    });
    ticking = true;
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
```

### 3. **OptimizedList Component**
Pour les longues listes, utiliser le composant `OptimizedList` :

```tsx
import { OptimizedList } from './components/OptimizedList';

<OptimizedList
  items={products}
  renderItem={(product, index) => (
    <ProductCard key={product.id} product={product} />
  )}
  keyExtractor={(product) => product.id}
  chunkSize={20} // Rend 20 items à la fois
/>
```

**Avantages** :
- Rendu progressif par chunks de 20 items
- Utilise `requestIdleCallback` pour ne pas bloquer
- Affiche un spinner pendant le chargement

### 4. **Virtualisation pour Listes Longues**
Pour les listes de 100+ items :

```tsx
import { useVirtualization } from '../hooks/useVirtualization';

const { visibleItems, containerProps, innerProps } = useVirtualization(
  allProducts,
  {
    itemHeight: 200,
    containerHeight: 600,
    overscan: 3,
  }
);

<div {...containerProps}>
  <div {...innerProps}>
    {visibleItems.map(({ item, offsetTop }) => (
      <div
        key={item.id}
        style={{ position: 'absolute', top: offsetTop }}
      >
        <ProductCard product={item} />
      </div>
    ))}
  </div>
</div>
```

**Avantages** :
- Ne rend que les items visibles (~10-15 au lieu de 1000+)
- Réduit les Long Tasks de 90%+

### 5. **Utilitaires de Performance**

```tsx
import {
  debounce,
  throttle,
  runWhenIdle,
  memoize,
} from '../utils/performanceOptimizer';

// Debounce (attend la fin de saisie)
const debouncedSearch = debounce(handleSearch, 300);

// Throttle (limite le taux d'exécution)
const throttledScroll = throttle(handleScroll, 100);

// Exécute pendant l'inactivité
runWhenIdle(() => {
  // Tâches non urgentes
  preloadImages();
});

// Memoize les calculs coûteux
const expensiveCalc = memoize((data) => {
  return data.reduce(...); // Calcul complexe
});
```

## 📊 Résultats Attendus

### Avant Optimisation
```
[Performance] Long Task: 474ms ⚠️ CRITIQUE
[Performance] Long Task: 242ms ⚠️ CRITIQUE
[Performance] Long Task: 141ms ⚠️ Important
[Performance] Long Task: 111ms ⚠️ Important
```

### Après Optimisation
```
[Performance] Long Task: 48ms ✅ (sous le seuil)
[Performance] Long Task: 52ms ⚡ Mineur
[Performance] Long Task: 45ms ✅ (sous le seuil)
```

**Réduction attendue : -80% de Long Tasks**

## 🎯 Checklist d'Optimisation

Pour chaque nouvelle fonctionnalité, vérifier :

- [ ] **Listes longues** → Utiliser `OptimizedList` ou `useVirtualization`
- [ ] **Recherche** → Ajouter debounce (150-300ms)
- [ ] **Scroll handlers** → Utiliser RAF + passive listeners
- [ ] **Filtres** → Throttle les mises à jour (100ms)
- [ ] **Calculs lourds** → Memoize avec `useMemo`/`useCallback`
- [ ] **Images** → Lazy loading avec `LazyImage`
- [ ] **Animations** → Préférer CSS animations (GPU)
- [ ] **State updates** → Batch avec `unstable_batchedUpdates`

## 🔍 Monitoring

Ouvrir la console (F12) pour voir les Long Tasks :
```
[Performance] Long Task: 120ms ⚠️ Important - Considérer debounce/throttle
```

Suggestions automatiques selon la durée :
- **> 200ms** : CRITIQUE - Virtualisation nécessaire
- **> 100ms** : Important - Debounce/throttle recommandé  
- **> 50ms** : Mineur - RequestAnimationFrame suggéré

## 📚 Ressources

- **Web Vitals** : https://web.dev/vitals/
- **Long Tasks API** : https://developer.mozilla.org/en-US/docs/Web/API/Long_Tasks_API
- **React Performance** : https://react.dev/learn/render-and-commit

---

**Dernière mise à jour** : 2026-05-25
