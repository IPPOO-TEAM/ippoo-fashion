# 🎁 Promotions, Jeux & Cadeaux - IPPOO FASHION

## Vue d'ensemble

Ce module regroupe toutes les fonctionnalités liées aux promotions, jeux-concours, cartes cadeaux et événements spéciaux de la plateforme IPPOO FASHION.

---

## 📋 Pages disponibles

### 1. **Promotions** (`/promotions`)

Page dédiée à l'affichage de toutes les promotions en cours.

#### Fonctionnalités
- **Grille de promotions** : Affichage en cartes avec images et informations
- **Filtres par type** :
  - Toutes les promotions
  - Ventes Flash (⚡)
  - Pourcentages (📉)
  - Cadeaux (🎁)
  - Offres Spéciales (⭐)
- **Informations affichées** :
  - Badge de réduction (%, cadeau, etc.)
  - Image d'illustration
  - Titre et description
  - Nombre de produits concernés
  - Dates de début et fin
  - Compte à rebours du temps restant
  - Statut (Actif/Inactif)
- **CTA** : Bouton "Voir les produits" redirigeant vers la marketplace
- **Newsletter** : Section d'inscription pour recevoir les offres en avant-première

#### Design
- Hero avec gradient terracotta/or
- Animations Motion sur les cartes (hover, apparition)
- Badges colorés selon le type de promotion
- Timer dynamique affichant le temps restant

---

### 2. **Jeux** (`/jeux`)

Page interactive avec roue de la fortune et concours.

#### Fonctionnalités

##### Roue de la Fortune
- **Roue interactive** avec 8 segments :
  - 5% OFF
  - 10% OFF
  - 15% OFF
  - 20% OFF
  - Cadeau surprise
  - Ticket cadeau 5000 FCFA
  - Points bonus x2
  - **JACKPOT** : 50 000 FCFA
- **Mécanique** :
  - 3 tentatives par utilisateur
  - Animation de rotation (5 tours + angle cible)
  - Durée : 4 secondes
  - Résultat aléatoire
- **Modal de résultat** :
  - Affichage du gain
  - Bouton "Réclamer mon gain"
  - Animation d'apparition festive
- **Instructions** : Guide étape par étape

##### Concours en cours
- **3 concours actifs** :
  1. **Concours Photo #MyIPPOOStyle**
     - Partage sur Instagram
     - Prix : 100 000 FCFA
     - 1247 participants
  2. **Quiz Mode Africaine**
     - Test de connaissances
     - 3 ensembles complets à gagner
     - 856 participants
  3. **Défilé Virtuel**
     - Création de défilé
     - Relooking complet offert
     - 423 participants
- **Informations** :
  - Titre et description
  - Image d'illustration
  - Prix à gagner
  - Nombre de participants
  - Date de fin
  - Badge de statut (Nouveau/En cours)

#### Design
- Hero gradient purple/pink/orange
- Roue de la fortune en conic-gradient avec 8 couleurs
- Animation de rotation avec easing
- Cartes de concours avec hover effect

---

### 3. **Cartes Cadeaux** (`/cartes-cadeaux`)

Créateur de cartes cadeaux personnalisées.

#### Fonctionnalités

##### Étape 1 : Montant
- **Montants prédéfinis** : 5K, 10K, 25K, 50K, 100K FCFA
- **Montant personnalisé** : Champ de saisie libre
- Sélection visuelle avec boutons

##### Étape 2 : Design
- **6 designs disponibles** :
  1. **Élégance** - Classique gris/noir
  2. **Amour** - Romantique rose/rouge
  3. **Fête** - Célébration violet/indigo
  4. **Nature** - Naturel vert/teal
  5. **Luxe** - Premium jaune/orange
  6. **Africain** - Afrique orange/rouge
- Chaque design avec :
  - Image d'ambiance
  - Gradient de couleur
  - Nom de thème

##### Étape 3 : Destinataire
- **Informations requises** :
  - Nom du destinataire
  - Email
  - Date d'envoi (optionnelle)
  - Message personnalisé (optionnel)

##### Aperçu en temps réel
- **Carte virtuelle** avec :
  - Design sélectionné
  - Montant affiché
  - Nom du destinataire
  - Logo IPPOO
- **Résumé** :
  - Montant
  - Design choisi
  - Destinataire
  - Total à payer

##### Avantages
- Cadeau parfait pour toutes occasions
- Validité 1 an
- Utilisable en boutique et en ligne
- Envoi instantané par email/SMS

#### Design
- Hero gradient terracotta/or/rose
- Formulaire en 3 étapes progressives
- Aperçu sticky sur desktop
- Cartes de design avec overlay gradient

---

### 4. **Jour de Marché** (`/jour-de-marche`)

Événement spécial avec promotions flash toute la journée.

#### Fonctionnalités

##### Compte à rebours
- **Timer dynamique** :
  - Heures, Minutes, Secondes
  - Mise à jour en temps réel
  - Animation d'apparition
- Affichage du temps restant avant la fin

##### Planning de la journée
- **4 événements** programmés :
  1. **09h-11h** : Vente Flash Mode (-50%)
  2. **11h-13h** : Happy Hour Beauté (-30%)
  3. **13h-15h** : Boîte Surprise (jusqu'à -70%)
  4. **17h-19h** : Fin de Journée Choc (-60%)
- **Indicateur** : Badge "EN COURS" sur l'événement actif
- Informations : Horaire, titre, description, nombre de produits

##### Offres Flash
- **4 deals rotatifs** :
  - Produit avec image
  - Prix normal barré
  - Prix promo (réduction 40-50%)
  - Badge de réduction
  - Horaire de disponibilité
  - Stock restant / Déjà vendus
  - Barre de progression du stock
  - Statut Actif/Bientôt
- **Animation** :
  - Progression du stock en temps réel
  - Hover effect sur les cartes
  - Désactivation des offres non actives

##### Avantages
- Réductions exceptionnelles jusqu'à -70%
- Nouvelles offres toutes les 2 heures
- Cadeaux bonus pour certains achats

#### Design
- Hero gradient rouge/orange/jaune (effet feu)
- Compte à rebours avec cartes glassmorphism
- Barre de progression animée pour le stock
- Timeline des événements de la journée

---

## 🎨 Design System

### Couleurs principales
- **Primary** : #D4523A (Terracotta)
- **Secondary** : #E8A830 (Or)
- **Accent Promotions** :
  - Flash : Rouge (#EF4444)
  - Pourcentage : Bleu (#3B82F6)
  - Cadeau : Orange (#F59E0B)
  - Spécial : Vert (#10B981)

### Gradients
```css
/* Promotions */
from-[#D4523A] via-[#E8A830] to-[#D4523A]

/* Jeux */
from-purple-600 via-pink-500 to-orange-500

/* Cartes Cadeaux */
from-[#D4523A] via-[#E8A830] to-pink-500

/* Jour de Marché */
from-red-600 via-orange-500 to-yellow-500
```

### Animations Motion
- **Apparition** : fade + translate Y
- **Hover** : scale + shadow
- **Roue** : rotation avec easing
- **Compte à rebours** : scale avec délai
- **Barre de progression** : width animée

---

## 📱 Responsive

Toutes les pages sont entièrement responsives :

### Mobile (< 768px)
- Grilles : 1 colonne
- Navigation : Hamburger menu
- Cartes : Full width
- Roue : Taille réduite (320px)

### Tablet (768px - 1024px)
- Grilles : 2 colonnes
- Formulaires : Layout adapté

### Desktop (> 1024px)
- Grilles : 3-4 colonnes
- Sidebar sticky (cartes cadeaux)
- Aperçu en temps réel

---

## 🔧 Composants Techniques

### Roue de la Fortune
```tsx
// Gradient conique avec 8 segments
background: conic-gradient(
  #EF4444 0deg 45deg,     // Rouge
  #F59E0B 45deg 90deg,    // Orange
  #10B981 90deg 135deg,   // Vert
  #3B82F6 135deg 180deg,  // Bleu
  #8B5CF6 180deg 225deg,  // Violet
  #D4523A 225deg 270deg,  // Terracotta
  #EC4899 270deg 315deg,  // Rose
  #14B8A6 315deg 360deg   // Teal
)

// Animation de rotation
animate={{ rotate: rotation }}
transition={{ duration: 4, ease: "easeOut" }}
```

### Compte à rebours
```tsx
const [timeLeft, setTimeLeft] = React.useState({
  hours: 12,
  minutes: 34,
  seconds: 56
});

React.useEffect(() => {
  const interval = setInterval(() => {
    // Décrémenter chaque seconde
  }, 1000);
  return () => clearInterval(interval);
}, []);
```

### Barre de progression stock
```tsx
const progression = (vendus / (vendus + stock)) * 100;

<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${progression}%` }}
  transition={{ duration: 1 }}
  className="bg-gradient-to-r from-orange-500 to-red-500 h-full"
/>
```

---

## 🚀 Routes

| Page | Route | Composant |
|------|-------|-----------|
| Promotions | `/promotions` | `<Promotions />` |
| Jeux | `/jeux` | `<Jeux />` |
| Cartes Cadeaux | `/cartes-cadeaux` | `<CartesCadeaux />` |
| Jour de Marché | `/jour-de-marche` | `<JourDeMarche />` |

---

## 📊 Données de démo

### Promotions
- 6 promotions actives
- Types : flash, pourcentage, cadeau, special
- Réductions : -20% à -70%
- 89 à 456 produits par promotion

### Jeux
- Roue : 8 segments avec gains variés
- 3 tentatives par utilisateur
- 3 concours actifs
- 423 à 1247 participants

### Cartes Cadeaux
- 6 designs différents
- Montants : 5K à 100K FCFA
- Validité : 12 mois

### Jour de Marché
- 4 créneaux horaires
- 4 deals flash
- Stock limité (15-30 unités)
- Réductions : 40-50%

---

## 💡 Améliorations futures

### Fonctionnalités
- [ ] Intégration API backend pour les données réelles
- [ ] Système de notifications push
- [ ] Historique des gains à la roue
- [ ] Partage social des gains
- [ ] QR Code pour les cartes cadeaux
- [ ] Mode favoris pour les promotions
- [ ] Calendrier des jours de marché
- [ ] Système de points de fidélité

### Techniques
- [ ] Persistance localStorage des tentatives roue
- [ ] WebSocket pour le stock en temps réel
- [ ] Service Worker pour les notifications
- [ ] PWA pour installation mobile
- [ ] Analytics des conversions
- [ ] A/B testing des designs de cartes

---

## 🎯 Métriques de succès

### KPIs à suivre
- Taux de conversion des promotions
- Nombre de tours de roue/jour
- Taux de participation aux concours
- Ventes de cartes cadeaux
- Engagement Jour de Marché
- Taux d'inscription newsletter

---

## 📝 Notes techniques

### Performance
- Images optimisées avec lazy loading
- Animations GPU-accelerated (transform, opacity)
- Debounce sur les inputs
- Memoization des calculs

### Accessibilité
- Labels ARIA sur les éléments interactifs
- Contraste texte/fond conforme WCAG
- Navigation au clavier
- Alt text sur toutes les images

### SEO
- Meta titles et descriptions
- Schema.org markup pour les offres
- URLs sémantiques
- Sitemap inclusion

---

**© 2026 IPPOO FASHION - Module Promotions & Jeux v1.0**
