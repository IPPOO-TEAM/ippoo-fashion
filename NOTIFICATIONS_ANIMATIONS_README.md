# 🔔 Système de Notifications & Animations - IPPOO FASHION

## Vue d'ensemble

Système complet de notifications natives type app mobile avec animations fluides et détection intelligente des événements pour une expérience utilisateur immersive.

---

## 📱 Système de Notifications

> **Design unifié** : toutes les notifications (push, toasts admin) utilisent `components/notifications/NotificationCard.tsx`
> et la palette de `notificationTones.ts`, issue de la charte IPPOO. Carte blanche à angles droits, étiquette en capitales,
> titre Playfair, barre de progression fine (pause au survol), balayage latéral pour fermer, 3 notifications visibles maximum.

### NotificationContext

Context React global pour gérer toutes les notifications de l'application.

#### Installation

```tsx
// Dans App.tsx
import { NotificationProvider } from "./context/NotificationContext";

function App() {
  return (
    <NotificationProvider>
      {/* Votre app */}
    </NotificationProvider>
  );
}
```

#### Utilisation

```tsx
import { useNotifications } from "./context/NotificationContext";

function MyComponent() {
  const { showReward, showPromo, showGame, showGift, showSuccess, showInfo, showWarning } = useNotifications();

  const handleAction = () => {
    showReward(
      "Félicitations !",
      "Vous avez gagné 5 000 FCFA",
      {
        label: "Voir mes gains",
        onClick: () => {
          window.location.href = "/recompenses";
        }
      }
    );
  };

  return <button onClick={handleAction}>Gagner</button>;
}
```

### Types de Notifications

#### 1. **Récompense** (`showReward`)
- Ton: Or (#C9A84C) · étiquette « Récompense »
- Icône: Trophy
- Durée: 7 secondes
- Usage: Gains, points bonus, récompenses

```tsx
showReward(
  "Points Bonus !",
  "+100 points pour votre connexion quotidienne",
  {
    label: "Voir mes points",
    onClick: () => router.push("/recompenses")
  }
);
```

#### 2. **Promotion** (`showPromo`)
- Ton: Terracotta (#D4523A) · étiquette « Offre »
- Icône: Tag
- Durée: 6 secondes
- Usage: Ventes flash, réductions, offres

```tsx
showPromo(
  "Vente Flash !",
  "Jusqu'à -70% pendant 48h sur une sélection",
  {
    label: "Voir les promos",
    onClick: () => router.push("/promotions")
  }
);
```

#### 3. **Jeu** (`showGame`)
- Ton: Encre (#1A1A1A) sur sable · étiquette « Jeu »
- Icône: Zap
- Durée: 6 secondes
- Usage: Roue de la fortune, concours, jeux

```tsx
showGame(
  "Roue de la Fortune !",
  "3 tentatives gratuites disponibles",
  {
    label: "Jouer maintenant",
    onClick: () => router.push("/jeux")
  }
);
```

#### 4. **Cadeau** (`showGift`)
- Ton: Rose (#D4568A) · étiquette « Cadeau »
- Icône: Gift
- Durée: 7 secondes
- Usage: Cadeaux, bonus, offres spéciales

```tsx
showGift(
  "Cadeau de Bienvenue !",
  "5 000 FCFA offerts pour votre inscription",
  {
    label: "Réclamer",
    onClick: handleClaim
  }
);
```

#### 5. **Succès** (`showSuccess`)
- Ton: Sauge (#5A8F7B) · étiquette « Confirmé »
- Icône: CheckCircle
- Durée: 4 secondes
- Usage: Confirmation d'action, succès

```tsx
showSuccess(
  "Commande Confirmée",
  "Votre commande a été passée avec succès"
);
```

#### 6. **Info** (`showInfo`)
- Ton: Taupe (#6B6355) · étiquette « Information »
- Icône: Info
- Durée: 4 secondes
- Usage: Informations générales

```tsx
showInfo(
  "Nouvelle Fonctionnalité",
  "Découvrez notre nouveau système de récompenses"
);
```

#### 7. **Avertissement** (`showWarning`)
- Ton: Ambre (#E8A830) · étiquette « Attention »
- Icône: AlertCircle
- Durée: 5 secondes
- Usage: Avertissements, actions à faire

```tsx
showWarning(
  "Profil Incomplet",
  "Complétez votre profil pour gagner 200 points"
);
```

### Caractéristiques

#### Animations
- ✨ **Entrée** : Slide from right + scale + fade
- 🚀 **Sortie** : Slide to right + scale + fade
- 🎯 **Hover** : Scale 1.02
- 🎨 **Icône** : Rotation + scale en boucle
- ⏱️ **Barre de progression** : Décompte visuel

#### Interactions
- **Bouton fermer** (X) : Fermeture immédiate
- **Bouton action** : CTA personnalisé avec callback
- **Auto-dismiss** : Disparition automatique après la durée
- **Click extérieur** : Notification reste visible

#### Position
- **Fixed** : top-4 right-4
- **Z-index** : 9999 (au-dessus de tout)
- **Max-width** : 384px (sm)
- **Stack** : Empilé verticalement avec gap-3

---

## 🎁 Système de Cadeau de Bienvenue

### useWelcomeReward Hook

Hook automatique qui détecte la première visite et affiche les notifications appropriées.

#### Fonctionnement

```tsx
// Automatiquement intégré dans App.tsx
import { useWelcomeReward, WelcomeModal } from "./hooks/useWelcomeReward";

function AppContent() {
  const { showWelcomeModal, handleCloseWelcome } = useWelcomeReward();

  return (
    <>
      <RouterProvider router={router} />
      <WelcomeModal show={showWelcomeModal} onClose={handleCloseWelcome} />
    </>
  );
}
```

### Événements Détectés

#### 1. **Première Visite Absolue** (1 seconde après chargement)
- Modal de bienvenue avec 5 000 FCFA
- Confettis animés
- LocalStorage: `ippoo_visited = true`

#### 2. **Connexion Quotidienne** (3 secondes après chargement)
- Notification +100 points
- Compte des jours consécutifs
- LocalStorage: `ippoo_last_login`, `ippoo_consecutive_days`

```tsx
// Exemple de notification
"Connexion Quotidienne"
"+100 points ! Vous êtes connecté depuis 4 jours consécutifs"
[Voir mes points] → /recompenses
```

#### 3. **Promotion Flash** (5 secondes après chargement)
- Notification des promos actives
- Une fois par jour
- LocalStorage: `ippoo_promo_flash_seen`

```tsx
"Vente Flash Active !"
"Jusqu'à -70% sur une sélection de produits pendant 48h"
[Voir les promos] → /promotions
```

#### 4. **Roue de la Fortune** (8 secondes après chargement)
- Rappel des tentatives quotidiennes
- Une fois par jour
- LocalStorage: `ippoo_last_game_check`

```tsx
"Roue de la Fortune !"
"Vous avez 3 tentatives gratuites aujourd'hui. Tentez de gagner jusqu'à 50 000 FCFA !"
[Jouer maintenant] → /jeux
```

#### 5. **Bonus Premier Achat** (2 secondes après fermeture du modal de bienvenue)
- -20% sur première commande
- Notification avec CTA marketplace

```tsx
"Premier Achat -20% !"
"Profitez de 20% de réduction sur votre première commande"
[Découvrir] → /marketplace
```

### LocalStorage Keys

```typescript
// Tracking des visites
"ippoo_visited": "true"                    // A déjà visité le site
"ippoo_welcome_modal": "true"              // A vu le modal de bienvenue
"ippoo_last_login": "Thu May 22 2026"      // Dernière connexion
"ippoo_consecutive_days": "4"              // Jours consécutifs

// Tracking des notifications
"ippoo_promo_flash_seen": "Thu May 22 2026"  // Dernière notif promo
"ippoo_last_game_check": "Thu May 22 2026"   // Dernier rappel jeux

// Tracking des achats
"ippoo_first_order": "true"                // Premier achat effectué
```

---

## 🎨 Système d'Animations Globales

### usePageAnimations Hook

Hook pour animer les transitions de page.

```tsx
import { AnimatedPage } from "./hooks/usePageAnimations";

function MyPage() {
  return (
    <AnimatedPage>
      <div>Contenu de la page</div>
    </AnimatedPage>
  );
}
```

**Animations** :
- Initial: opacity 0, y 20
- Animate: opacity 1, y 0
- Exit: opacity 0, y -20
- Transition: Spring (damping 20, stiffness 100)

### Composants Animés Réutilisables

#### ScrollReveal
Animation au scroll avec Intersection Observer

```tsx
import { ScrollReveal } from "./hooks/usePageAnimations";

<ScrollReveal delay={0.2}>
  <div>Apparaît au scroll</div>
</ScrollReveal>
```

**Props** :
- `delay`: Délai avant animation (défaut: 0)
- Animation: opacity 0→1, y 50→0
- Viewport: once=true, margin="-100px"

#### AnimatedButton
Bouton avec hover et tap animations

```tsx
import { AnimatedButton } from "./hooks/usePageAnimations";

<AnimatedButton 
  variant="primary"  // "primary" | "secondary" | "ghost"
  onClick={handleClick}
  disabled={false}
>
  Cliquer ici
</AnimatedButton>
```

**Animations** :
- Hover: scale 1.05
- Tap: scale 0.95
- Variants:
  - primary: Gradient orange/rouge
  - secondary: Blanc avec bordure
  - ghost: Transparent

#### AnimatedCard
Carte avec animation d'apparition et hover

```tsx
import { AnimatedCard } from "./hooks/usePageAnimations";

<AnimatedCard delay={0.1}>
  <div className="p-6">Contenu</div>
</AnimatedCard>
```

**Animations** :
- Initial: opacity 0, y 20
- Animate: opacity 1, y 0
- Hover: y -8

#### PulsingBadge
Badge avec effet de pulsation

```tsx
import { PulsingBadge } from "./hooks/usePageAnimations";

<PulsingBadge color="red">  {/* "red" | "green" | "blue" | "yellow" | "purple" */}
  NOUVEAU
</PulsingBadge>
```

**Animations** :
- Scale: 1 → 1.2 → 1
- Opacity: 1 → 0.5 → 1
- Duration: 2 secondes
- Repeat: Infinity

#### AnimatedCounter
Compteur animé avec incrémentation progressive

```tsx
import { AnimatedCounter } from "./hooks/usePageAnimations";

<AnimatedCounter 
  value={2450} 
  duration={1} 
  suffix=" FCFA"
/>
```

**Props** :
- `value`: Valeur finale
- `duration`: Durée de l'animation en secondes (défaut: 1)
- `suffix`: Texte après le nombre (défaut: "")

**Animations** :
- Incrémentation: 60 fps
- Color flash: Orange au changement
- Scale: 1.2 → 1

#### ShimmerSkeleton
Skeleton loader avec effet shimmer

```tsx
import { ShimmerSkeleton } from "./hooks/usePageAnimations";

<ShimmerSkeleton className="h-20 w-full" />
```

**Animations** :
- Gradient blanc qui glisse de gauche à droite
- Duration: 1.5 secondes
- Repeat: Infinity
- Ease: Linear

#### FloatingElement
Élément flottant (mouvement vertical)

```tsx
import { FloatingElement } from "./hooks/usePageAnimations";

<FloatingElement duration={3} yOffset={20}>
  <Gift className="w-12 h-12" />
</FloatingElement>
```

**Props** :
- `duration`: Durée d'un cycle (défaut: 3s)
- `yOffset`: Amplitude du mouvement (défaut: 20px)

**Animations** :
- Y: -20 → 20 → -20
- Ease: easeInOut
- Repeat: Infinity

#### RotatingElement
Élément en rotation continue

```tsx
import { RotatingElement } from "./hooks/usePageAnimations";

<RotatingElement duration={20}>
  <div className="w-32 h-32 bg-white/10 rounded-full" />
</RotatingElement>
```

**Props** :
- `duration`: Durée d'un tour complet (défaut: 20s)

#### ShakeElement
Animation de tremblement (attirer l'attention)

```tsx
import { ShakeElement } from "./hooks/usePageAnimations";

const [shouldShake, setShouldShake] = React.useState(false);

<ShakeElement trigger={shouldShake}>
  <button>Cliquez-moi !</button>
</ShakeElement>
```

**Props** :
- `trigger`: Boolean pour déclencher l'animation

**Animations** :
- X: 0 → -10 → 10 → -10 → 10 → 0
- Duration: 0.5 seconde

#### BounceElement
Animation de rebond à l'apparition

```tsx
import { BounceElement } from "./hooks/usePageAnimations";

<BounceElement delay={0.2}>
  <div>Contenu qui rebondit</div>
</BounceElement>
```

**Props** :
- `delay`: Délai avant animation (défaut: 0)

**Animations** :
- Initial: y -20, opacity 0
- Animate: y 0, opacity 1
- Type: Spring (stiffness 300, damping 10)

#### StaggerContainer & StaggerItem
Animation en cascade pour listes

```tsx
import { StaggerContainer, StaggerItem } from "./hooks/usePageAnimations";

<StaggerContainer staggerDelay={0.1}>
  {items.map((item) => (
    <StaggerItem key={item.id}>
      <div>{item.name}</div>
    </StaggerItem>
  ))}
</StaggerContainer>
```

**Props** :
- `staggerDelay`: Délai entre chaque enfant (défaut: 0.1s)

**Animations** :
- Container: Orchestre les animations
- Items: opacity 0→1, y 20→0

---

## 🎯 Intégration des Notifications Intelligentes

### Événements Automatiques

#### Au Chargement de l'App
```tsx
// Déjà intégré dans App.tsx via useWelcomeReward
- Modal de bienvenue (première visite absolue)
- Notification simple (visite suivante)
- Connexion quotidienne
- Promo flash
- Rappel jeux
```

#### Sur Actions Utilisateur

##### Après un Achat
```tsx
// Dans la page de confirmation
import { useNotifications } from "../context/NotificationContext";

function CheckoutSuccess() {
  const { showSuccess, showReward } = useNotifications();
  
  React.useEffect(() => {
    showSuccess("Commande Confirmée", "Votre commande #12345 a été passée");
    
    const isFirstOrder = !localStorage.getItem("ippoo_first_order");
    if (isFirstOrder) {
      setTimeout(() => {
        showReward(
          "Premier Achat Réussi !",
          "Vous avez gagné 200 points bonus",
          {
            label: "Voir mes points",
            onClick: () => window.location.href = "/recompenses"
          }
        );
      }, 2000);
      localStorage.setItem("ippoo_first_order", "true");
    }
  }, []);
  
  return <div>Merci pour votre commande !</div>;
}
```

##### Ajout au Panier
```tsx
function ProductDetail() {
  const { showSuccess } = useNotifications();
  
  const handleAddToCart = () => {
    // Logique d'ajout au panier
    showSuccess("Ajouté au Panier", "Produit ajouté avec succès");
  };
  
  return <button onClick={handleAddToCart}>Ajouter</button>;
}
```

##### Inscription Newsletter
```tsx
function Newsletter() {
  const { showGift } = useNotifications();
  
  const handleSubscribe = () => {
    // Logique d'inscription
    showGift(
      "Bienvenue dans le Club !",
      "Vous recevrez nos offres exclusives en avant-première",
      {
        label: "Voir les avantages",
        onClick: () => window.location.href = "/club-ippoo"
      }
    );
  };
  
  return <button onClick={handleSubscribe}>S'inscrire</button>;
}
```

##### Parrainage
```tsx
function ReferralPage() {
  const { showReward } = useNotifications();
  
  const handleReferralSuccess = () => {
    showReward(
      "Parrainage Réussi !",
      "Vous avez gagné 3 000 FCFA. Votre ami recevra 5 000 FCFA",
      {
        label: "Inviter d'autres amis",
        onClick: () => {/* Ouvrir modal de partage */}
      }
    );
  };
  
  return <button onClick={handleReferralSuccess}>Parrainer</button>;
}
```

### Notifications Contextuelles

#### Page Marketplace
```tsx
// Afficher promo si disponible
React.useEffect(() => {
  const activePromo = checkActivePromo();
  if (activePromo) {
    showPromo(
      activePromo.titre,
      activePromo.description,
      {
        label: "Profiter de l'offre",
        onClick: () => scrollToPromo()
      }
    );
  }
}, []);
```

#### Page Jeux
```tsx
// Rappel des tentatives restantes
React.useEffect(() => {
  const spinsLeft = getSpinsLeft();
  if (spinsLeft > 0) {
    showGame(
      `${spinsLeft} Tentative${spinsLeft > 1 ? 's' : ''} Restante${spinsLeft > 1 ? 's' : ''}`,
      "Tournez la roue pour tenter de gagner jusqu'à 50 000 FCFA"
    );
  }
}, []);
```

#### Page Récompenses
```tsx
// Mission presque terminée
React.useEffect(() => {
  missions.forEach((mission) => {
    if (mission.progression === mission.total - 1) {
      showInfo(
        "Mission Presque Terminée !",
        `${mission.titre} - Plus qu'une étape pour gagner ${mission.recompense} points`
      );
    }
  });
}, [missions]);
```

---

## 📊 Métriques & Analytics

### Tracking des Notifications

```typescript
// Tracker les impressions
gtag('event', 'notification_shown', {
  'notification_type': 'reward',
  'notification_title': 'Connexion Quotidienne',
  'user_id': userId
});

// Tracker les clics
gtag('event', 'notification_action', {
  'notification_type': 'promo',
  'action_label': 'Voir les promos',
  'user_id': userId
});

// Tracker les fermetures
gtag('event', 'notification_dismissed', {
  'notification_type': 'game',
  'duration_shown': 3.5, // secondes
  'user_id': userId
});
```

### Tracking des Animations

```typescript
// Tracker les interactions
gtag('event', 'animation_interaction', {
  'animation_type': 'hover_card',
  'element': 'product_card',
  'user_id': userId
});
```

---

## 🎨 Personnalisation

### Modifier les Durées de Notification

```tsx
// Dans NotificationContext.tsx
const showReward = (titre, message, action) => {
  addNotification({
    type: "reward",
    titre,
    message,
    icone: Trophy,
    action,
    duration: 10000, // 10 secondes au lieu de 7
  });
};
```

### Ajouter un Nouveau Type de Notification

```tsx
// 1. Ajouter le type
type NotificationType = "success" | "info" | "warning" | "reward" | "promo" | "game" | "gift" | "custom";

// 2. Ajouter le style
const getStyle = (type: NotificationType) => {
  switch (type) {
    // ... autres cas
    case "custom":
      return {
        bg: "bg-gradient-to-r from-indigo-500 to-purple-500",
        border: "border-indigo-400",
        shadow: "shadow-indigo-500/50",
      };
  }
};

// 3. Ajouter la fonction helper
const showCustom = (titre, message, action) => {
  addNotification({
    type: "custom",
    titre,
    message,
    icone: Star,
    action,
    duration: 6000,
  });
};
```

### Modifier les Animations

```tsx
// Dans NotificationItem
initial={{ x: 400, opacity: 0, scale: 0.8 }}     // Modifier l'entrée
animate={{ x: 0, opacity: 1, scale: 1 }}         // État final
exit={{ x: 400, opacity: 0, scale: 0.8 }}        // Modifier la sortie
transition={{ 
  type: "spring",      // "spring" | "tween"
  damping: 25,         // Plus bas = plus de rebond
  stiffness: 300       // Plus haut = plus rapide
}}
```

---

## 🔧 Troubleshooting

### Les Notifications Ne S'affichent Pas

```tsx
// 1. Vérifier que NotificationProvider est bien dans App.tsx
<NotificationProvider>
  <App />
</NotificationProvider>

// 2. Vérifier le z-index
// Les notifications ont z-index 9999, vérifier qu'aucun élément ne passe au-dessus
```

### Les Animations Sont Saccadées

```tsx
// 1. Vérifier que motion est bien importé
import { motion } from "../utils/motion-shim";

// 2. Activer l'accélération GPU
className="transform-gpu"

// 3. Réduire le nombre d'éléments animés simultanément
```

### Le LocalStorage Ne Fonctionne Pas

```tsx
// 1. Vérifier que le localStorage est disponible
if (typeof window !== "undefined" && window.localStorage) {
  localStorage.setItem("key", "value");
}

// 2. Vérifier les clés
console.log(localStorage.getItem("ippoo_visited"));
```

---

**© 2026 IPPOO FASHION - Système de Notifications & Animations v1.0**
