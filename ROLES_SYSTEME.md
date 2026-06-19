# 🔐 Système de Rôles - IPPOO FASHION

## 📊 Vue d'ensemble des rôles

Le système IPPOO FASHION utilise un système de rôles défini dans la gestion des utilisateurs. Voici l'ensemble des rôles identifiés dans le code.

---

## ✅ Rôles Définis et Actifs

### 1. **Administrateur** 🛡️
**Type:** `UserRole = "Administrateur"`  
**Fichier source:** `src/app/pages/admin/AdminUtilisateurs.tsx`

**Caractéristiques :**
- Accès complet au back office
- Gestion de tous les modules administratifs
- Permissions les plus élevées du système
- Badge couleur : Rouge (`bg-red-100 text-red-800`)

**Pages accessibles :**
- ✅ Dashboard
- ✅ Gestion Produits
- ✅ Gestion Commandes
- ✅ Gestion Boutiques
- ✅ Gestion Utilisateurs
- ✅ Gestion Contenu (CMS)
- ✅ Import de données
- ✅ Journal d'audit
- ✅ Analytics & Rapports
- ✅ Paramètres système

**Identifiant de démo :**
- Email : `admin@ippoo.com`
- Mot de passe : `admin123`

---

### 2. **Éditeur** ✍️
**Type:** `UserRole = "Éditeur"`  
**Fichier source:** `src/app/pages/admin/AdminUtilisateurs.tsx`

**Caractéristiques :**
- Spécialisé dans la gestion de contenu
- Création et modification d'articles, blogs, pages
- Gestion du contenu éditorial
- Badge couleur : Bleu (`bg-blue-100 text-blue-800`)

**Pages accessibles (recommandées) :**
- ✅ Dashboard (lecture seule)
- ✅ Gestion Contenu (CMS) - Accès complet
- ⚠️ Gestion Produits (lecture seule ou limitée)
- ⚠️ Analytics (lecture seule)

**Permissions suggérées :**
- Créer, modifier, supprimer du contenu éditorial
- Gérer les tags et catégories
- Planifier des publications
- Voir les statistiques de contenu

---

### 3. **Vendeur** 🛍️
**Type:** `UserRole = "Vendeur"`  
**Fichier source:** `src/app/pages/admin/AdminUtilisateurs.tsx`

**Caractéristiques :**
- Gestion de boutique et produits
- Suivi des ventes et commandes
- Interface "Espace Vendeur" dédiée
- Badge couleur : Violet (`bg-purple-100 text-purple-800`)

**Pages accessibles :**
- ✅ Espace Vendeur (`/espace-vendeur`)
- ✅ Vendeur Dashboard (`/vendeur/dashboard`)
- ✅ Gestion Produits (ses produits uniquement)
- ✅ Gestion Commandes (ses commandes uniquement)
- ✅ Gestion Boutique (sa boutique uniquement)
- ⚠️ Analytics (ses données uniquement)

**Permissions suggérées :**
- Ajouter/modifier/supprimer ses produits
- Gérer son stock
- Voir et traiter ses commandes
- Gérer les informations de sa boutique
- Voir ses statistiques de vente

**Routes dédiées :**
- `/espace-vendeur` - Page principale vendeur
- `/vendeur/dashboard` - Tableau de bord vendeur

---

### 4. **Client** 👤
**Type:** `UserRole = "Client"`  
**Fichier source:** `src/app/pages/admin/AdminUtilisateurs.tsx`

**Caractéristiques :**
- Utilisateur final de la plateforme
- Accès au front-end uniquement (pas de back office)
- Gestion de compte personnel
- Badge couleur : Vert (`bg-green-100 text-green-800`)

**Fonctionnalités accessibles :**
- ✅ Navigation du site IPPOO Fashion
- ✅ Consultation des produits et boutiques
- ✅ Passer des commandes
- ✅ Gestion du compte personnel
- ✅ Historique des commandes
- ✅ Favoris et listes de souhaits
- ✅ Avis et commentaires

**Données spécifiques :**
- `commandes` : Nombre de commandes passées
- `totalDepense` : Montant total dépensé (en FCFA)
- Statistiques visibles dans le profil utilisateur

---

## 📋 Récapitulatif des Rôles

| Rôle | Type | Badge Couleur | Accès Back Office | Pages Dédiées | Statut |
|------|------|---------------|-------------------|---------------|--------|
| **Administrateur** | `UserRole` | 🔴 Rouge | Complet | Toutes | ✅ Actif |
| **Éditeur** | `UserRole` | 🔵 Bleu | Partiel (CMS) | Contenu | ✅ Actif |
| **Vendeur** | `UserRole` | 🟣 Violet | Partiel | Espace Vendeur | ✅ Actif |
| **Client** | `UserRole` | 🟢 Vert | Aucun | Front-end | ✅ Actif |

---

## 🔧 Implémentation Technique

### Définition TypeScript

```typescript
type UserRole = "Administrateur" | "Éditeur" | "Vendeur" | "Client";
type UserStatus = "Actif" | "Inactif" | "Suspendu";

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: UserRole;
  statut: UserStatus;
  dateInscription: string;
  derniereConnexion: string;
  commandes?: number;        // Pour les clients
  totalDepense?: number;     // Pour les clients (en FCFA)
  avatar?: string;
}
```

### Fonction de couleur de badge

```typescript
const getRoleColor = (role: UserRole) => {
  switch (role) {
    case "Administrateur":
      return "bg-red-100 text-red-800";
    case "Éditeur":
      return "bg-blue-100 text-blue-800";
    case "Vendeur":
      return "bg-purple-100 text-purple-800";
    case "Client":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};
```

---

## 🚧 Permissions à Implémenter

### Système de Permissions (Recommandé)

```typescript
interface Permission {
  resource: string;      // Ex: "produits", "commandes", "contenu"
  actions: string[];     // Ex: ["create", "read", "update", "delete"]
  scope?: "own" | "all"; // "own" = ses données, "all" = toutes
}

interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}

const rolePermissions: RolePermissions[] = [
  {
    role: "Administrateur",
    permissions: [
      { resource: "*", actions: ["create", "read", "update", "delete"], scope: "all" }
    ]
  },
  {
    role: "Éditeur",
    permissions: [
      { resource: "contenu", actions: ["create", "read", "update", "delete"], scope: "all" },
      { resource: "produits", actions: ["read"], scope: "all" },
      { resource: "analytics", actions: ["read"], scope: "all" }
    ]
  },
  {
    role: "Vendeur",
    permissions: [
      { resource: "produits", actions: ["create", "read", "update", "delete"], scope: "own" },
      { resource: "commandes", actions: ["read", "update"], scope: "own" },
      { resource: "boutique", actions: ["read", "update"], scope: "own" },
      { resource: "analytics", actions: ["read"], scope: "own" }
    ]
  },
  {
    role: "Client",
    permissions: [
      { resource: "profil", actions: ["read", "update"], scope: "own" },
      { resource: "commandes", actions: ["create", "read"], scope: "own" },
      { resource: "favoris", actions: ["create", "read", "delete"], scope: "own" }
    ]
  }
];
```

---

## 📊 Statistiques des Utilisateurs

**Données du système (8 utilisateurs de démo) :**

| Rôle | Nombre | Pourcentage |
|------|---------|-------------|
| Administrateur | 1 | 12.5% |
| Éditeur | 1 | 12.5% |
| Vendeur | 2 | 25% |
| Client | 4 | 50% |

---

## 🎯 Recommandations

### Sécurité
1. ✅ Implémenter un middleware de vérification de rôle
2. ✅ Ajouter des guards sur les routes protégées
3. ✅ Logger toutes les actions sensibles dans AdminAudit
4. ⚠️ Implémenter un système de permissions granulaires
5. ⚠️ Ajouter la validation côté serveur des rôles

### UX/UI
1. ✅ Badges de rôles colorés dans AdminUtilisateurs
2. ✅ Interfaces séparées (Admin vs Vendeur)
3. ⚠️ Dashboard personnalisé selon le rôle
4. ⚠️ Menu de navigation adapté au rôle
5. ⚠️ Notifications ciblées par rôle

### Fonctionnalités futures
1. ⚠️ Rôles personnalisés (créer ses propres rôles)
2. ⚠️ Permissions granulaires par utilisateur
3. ⚠️ Groupes d'utilisateurs
4. ⚠️ Délégation de permissions temporaires
5. ⚠️ Audit trail des changements de rôle

---

## 📝 Notes Importantes

### Statuts Utilisateur
En plus des rôles, chaque utilisateur a un statut :
- **Actif** : Peut se connecter et utiliser le système
- **Inactif** : Compte désactivé temporairement
- **Suspendu** : Accès bloqué (violation des règles)

### Routes Spécifiques

**Admin :**
- `/admin/login` - Connexion administrateur
- `/admin/*` - Toutes les pages admin

**Vendeur :**
- `/espace-vendeur` - Interface vendeur
- `/vendeur/dashboard` - Dashboard vendeur

**Front-end (Client) :**
- `/login` - Connexion utilisateur
- Toutes les autres routes publiques

---

**Dernière mise à jour :** 22 Mai 2026  
**Version :** 1.0  
**Fichier source principal :** `src/app/pages/admin/AdminUtilisateurs.tsx`
