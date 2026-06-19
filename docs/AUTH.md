# Système d'Authentification IPPOO FASHION

## Vue d'ensemble

Le système d'authentification d'IPPOO FASHION gère 3 rôles utilisateur avec des permissions granulaires :

- **Client** : Accès aux fonctionnalités publiques + profil, commandes, rencontres (après connexion)
- **Vendeur** : Tout ce que client peut faire + gestion de boutique et tableau de bord vendeur
- **Admin** : Accès complet incluant le back-office administrateur

## Architecture

### Contexte Auth (`src/app/contexts/AuthContext.tsx`)

```typescript
// Hooks disponibles
const { user, isAuthenticated, isLoading, login, register, logout, updateProfile } = useAuth();

// user.role: "client" | "vendeur" | "admin"
```

### Composants de protection

#### `RequireAuth` - Protection générique
```tsx
<RequireAuth role={["client", "vendeur"]} redirectTo="/login">
  <Page />
</RequireAuth>
```

#### `RequireAdmin` - Admin uniquement
```tsx
<RequireAdmin>
  <AdminPage />
</RequireAdmin>
```

#### `RequireVendeur` - Vendeurs et admins
```tsx
<RequireVendeur>
  <VendeurPage />
</RequireVendeur>
```

## Routes Protégées

### ✅ Déjà Protégées

| Route | Protection | Redirection |
|-------|-----------|-------------|
| `/admin/*` | `RequireAdmin` | `/admin/login` |
| `/profile` | `RequireAuth` | `/login` |
| `/mes-commandes` | `RequireAuth` | `/login` |
| `/vendeur/dashboard` | `RequireVendeur` | `/login` |
| `/espace-vendeur` | `RequireVendeur` | `/login` |
| `/editeur/dashboard` | `RequireAdmin` | `/login` |

### Routes Rencontre

**Publiques** (pas d'auth requise) :
- `/rencontre` (page d'accueil)
- `/rencontre/a-propos`
- `/rencontre/inscription`
- `/rencontre/connexion`
- `/rencontre/editorial`
- `/rencontre/echanges-guides`

**Protégées** (nécessitent `RequireAuth`) :
- `/rencontre/explorer`
- `/rencontre/matching`
- `/rencontre/messagerie`
- `/rencontre/mon-profil`
- `/rencontre/dashboard`
- `/rencontre/favoris`
- `/rencontre/parametres`
- ... (toutes les autres routes rencontre)

## Comptes de Test

### Admin
```
Email: admin@ippoo.com
Mot de passe: admin123
```

### Vendeur
```
Email: vendeur@ippoo.com
Mot de passe: vendeur123
```

### Créer un compte client
Utiliser le formulaire d'inscription sur `/login?mode=register`

## Sécurité

### Protection XSS

**IMPORTANT** : Pour tout contenu HTML dynamique (CMS admin, API externe), utiliser le composant `SafeHtml` :

```tsx
import { SafeHtml } from "../components/SafeHtml";

// ✅ BON - Protège contre XSS
<SafeHtml html={adminContent} className="prose" />

// ❌ DANGER - Vulnérable aux injections
<div dangerouslySetInnerHTML={{ __html: adminContent }} />
```

#### Cas d'usage SafeHtml

1. **Contenu CMS** : Tout texte saisi par l'admin dans le Page Builder
2. **Données API** : Réponses d'APIs externes
3. **User-generated content** : Commentaires, bio, messages

#### Exceptions (dangerouslySetInnerHTML acceptable)

- Entités HTML statiques dans le code source (`&eacute;`, `&egrave;`)
- Templates hard-codés dans les composants

### Hashing de mots de passe

⚠️ **ATTENTION** : Le système actuel utilise un hash FNV-1a **NON cryptographique** (placeholder).

**À faire avant production** :
- Migration vers Supabase Auth (bcrypt côté serveur)
- Ou implémenter un vrai hashing (bcrypt, argon2)

## Migration Supabase (Recommandée)

Le système actuel utilise `localStorage`. Pour la production :

1. Configurer Supabase Auth
2. Remplacer `login/register` dans `AuthContext.tsx`
3. Utiliser `supabase.auth.signIn()` / `signUp()`
4. Les guards `RequireAuth` restent identiques

## Tests

```bash
pnpm test
```

**Résultat actuel** : ✅ 11/11 tests passing

Tests couvrent :
- Inscription + persistance
- Login/logout
- Rejet de mauvais mots de passe
- Prévention d'emails dupliqués

## Débogage

### User connecté mais accès refusé

```tsx
const { user } = useAuth();
console.log("Role actuel:", user?.role);
```

Vérifier que le rôle correspond à la route :
- Admin : `role === "admin"`
- Vendeur : `role === "vendeur" || role === "admin"`
- Client : `role === "client"` (par défaut lors de l'inscription)

### Redirection infinie

Si `RequireAuth` redirige vers `/login` qui redirige à nouveau :
- Vérifier que `/login` n'est PAS wrappé dans `RequireAuth`
- Vérifier `redirectTo` dans les composants de garde

## Prochaines Étapes

1. ✅ **Auth routes** : Protégées
2. ✅ **SafeHtml anti-XSS** : Implémenté
3. ⏳ **Migration Supabase** : Planifié (voir skill `make:supabase`)
4. ⏳ **Tests E2E** : À ajouter (Playwright/Cypress)

---

**Dernière mise à jour** : 25 Mai 2026  
**Tests** : 11/11 ✅  
**Production-readiness** : 7/10 (migration Supabase requise pour 10/10)
