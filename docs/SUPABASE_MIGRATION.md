# 🚀 Guide de Migration Supabase

## Vue d'ensemble

Ce guide explique comment migrer IPPOO FASHION de `LocalStorageAuthService` vers `SupabaseAuthService` pour une authentification production-ready.

**Durée estimée** : 30-45 minutes  
**Prérequis** : Compte Supabase gratuit

---

## Étape 1 : Créer le Projet Supabase

### 1.1 Créer un compte

1. Aller sur [https://supabase.com](https://supabase.com)
2. Cliquer sur "Start your project"
3. Se connecter avec GitHub (recommandé)

### 1.2 Créer un nouveau projet

1. Cliquer sur "New Project"
2. Remplir :
   - **Name** : `ippoo-fashion`
   - **Database Password** : Générer un mot de passe fort (SAUVEGARDER!)
   - **Region** : Choisir le plus proche de vos utilisateurs (ex: `eu-west-1` pour l'Europe)
3. Cliquer sur "Create new project"
4. Attendre 1-2 minutes que le projet s'initialise

---

## Étape 2 : Configuration Locale

### 2.1 Récupérer les credentials

1. Dans le dashboard Supabase, aller dans **Settings** > **API**
2. Copier :
   - **Project URL** : `https://your-project-id.supabase.co`
   - **anon/public key** : Commence par `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 2.2 Créer le fichier `.env`

```bash
cd /workspaces/default/code
cp .env.example .env
```

Éditer `.env` :
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxx...
VITE_AUTH_SERVICE=supabase
```

⚠️ **IMPORTANT** : Ne jamais commit `.env` (déjà dans `.gitignore`)

---

## Étape 3 : Créer la Table `profiles`

### 3.1 Ouvrir l'éditeur SQL

1. Dans Supabase, aller dans **SQL Editor**
2. Cliquer sur "+ New query"

### 3.2 Exécuter le script

Copier-coller ce SQL :

```sql
-- Enable Row Level Security
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create profiles table
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  phone text,
  avatar text,
  role text CHECK (role IN ('client', 'vendeur', 'admin')) NOT NULL DEFAULT 'client',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- Policy: Service role can read all profiles (for admin dashboard)
CREATE POLICY "Service role can read all profiles"
  ON profiles
  FOR SELECT
  USING (auth.jwt() ->> 'role' = 'service_role');

-- Function: Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'client')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create indexes for performance
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);

-- Insert default admin and vendeur accounts
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_user_meta_data
) VALUES (
  gen_random_uuid(),
  'admin@ippoo.com',
  crypt('admin123', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"name": "Admin IPPOO", "role": "admin"}'::jsonb
), (
  gen_random_uuid(),
  'vendeur@ippoo.com',
  crypt('vendeur123', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"name": "Vendeur Test", "role": "vendeur"}'::jsonb
);
```

3. Cliquer sur **Run** (ou `Ctrl+Enter`)
4. Vérifier "Success" en vert

---

## Étape 4 : Installer la Dépendance

```bash
pnpm add @supabase/supabase-js
```

---

## Étape 5 : Activer SupabaseAuthService

### 5.1 Décommenter le code

Ouvrir `src/app/services/SupabaseAuthService.ts` et **décommenter** tout le code (sauf les commentaires `// MIGRATION:`).

### 5.2 Exporter l'instance

En bas du fichier, décommenter :
```typescript
export const supabaseAuthService = new SupabaseAuthService();
```

### 5.3 Switcher dans AuthContext

Ouvrir `src/app/contexts/AuthContext.tsx` :

**Remplacer** :
```typescript
import { localStorageAuthService } from "../services/LocalStorageAuthService";
```

**Par** :
```typescript
import { supabaseAuthService as authService } from "../services/SupabaseAuthService";
```

**Puis remplacer** tous les appels `localStorageAuthService.xxx` par `authService.xxx`.

---

## Étape 6 : Tester

### 6.1 Lancer le dev server

```bash
pnpm dev
```

### 6.2 Tester la connexion

1. Aller sur `http://localhost:5173/login`
2. Se connecter avec `admin@ippoo.com` / `admin123`
3. Vérifier redirection vers `/`

### 6.3 Tester l'inscription

1. Aller sur `/login?mode=register`
2. Créer un nouveau compte
3. Vérifier email de confirmation (dans l'onglet "Auth" de Supabase)

### 6.4 Vérifier la BDD

Dans Supabase :
1. Aller dans **Table Editor** > `profiles`
2. Vérifier que le nouveau user apparaît avec `role = client`

---

## Étape 7 : Tests E2E

```bash
pnpm test:e2e
```

**Attendu** : Tous les tests passent ✅

---

## Étape 8 : Déploiement Production

### 8.1 Variables d'environnement

Sur votre plateforme de déploiement (Vercel, Netlify, etc.) :

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...
VITE_AUTH_SERVICE=supabase
```

### 8.2 Build

```bash
pnpm build
```

### 8.3 Configurer l'URL de redirection

Dans Supabase **Authentication** > **URL Configuration** :

- **Site URL** : `https://votre-domaine.com`
- **Redirect URLs** : Ajouter `https://votre-domaine.com/**`

---

## Troubleshooting

### Erreur : "Missing Supabase credentials"

**Solution** : Vérifier que `.env` existe et contient bien les clés

### Erreur : "relation 'profiles' does not exist"

**Solution** : Re-exécuter le script SQL de l'étape 3

### Tests E2E échouent

**Solution** : 
1. Vérifier que le serveur dev tourne (`pnpm dev`)
2. Clear localStorage : Ouvrir DevTools > Application > Clear storage

### Emails de confirmation pas reçus

**Solutions** :
1. Vérifier l'onglet "Spam"
2. Dans Supabase **Authentication** > **Email Templates**, désactiver temporairement la confirmation email (dev only)

---

## Migration Progressive (Recommandé)

Pour une migration sans downtime :

1. **Garder LocalStorage en parallèle** :
   ```typescript
   const authService = import.meta.env.VITE_AUTH_SERVICE === 'supabase'
     ? supabaseAuthService
     : localStorageAuthService;
   ```

2. **Tester en staging** d'abord

3. **Migrer les utilisateurs existants** :
   - Exporter depuis localStorage
   - Importer dans Supabase via script

4. **Switcher la variable** `VITE_AUTH_SERVICE=supabase`

---

## Rollback (si problème)

```bash
# Dans .env
VITE_AUTH_SERVICE=localStorage

# Redémarrer
pnpm dev
```

Tout revient comme avant ✅

---

## Prochaines Étapes Après Migration

- [ ] Configurer les email templates (branding IPPOO)
- [ ] Activer 2FA (optionnel)
- [ ] Setup webhooks Supabase → Analytics
- [ ] Monitoring erreurs auth via Sentry
- [ ] Backup automatique BDD

---

**Support** : [Supabase Discord](https://discord.supabase.com/)  
**Docs complètes** : [supabase.com/docs/guides/auth](https://supabase.com/docs/guides/auth)
