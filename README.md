# IPPOO FASHION

Marketplace & magazine de mode africaine premium — React 18, Vite 6, Tailwind CSS 4, React Router 7.
Projet conçu dans [Figma Make](https://www.figma.com/design/hFMDLauEgZd0GjJlu3zzYm/IPPOO-FASHION).

## Développement local

```bash
pnpm install --frozen-lockfile   # Node 22 et pnpm 10.34.3
pnpm dev              # serveur de développement
pnpm build            # build de production → dist/
pnpm preview          # prévisualiser le build
pnpm typecheck && pnpm test
```

## Déploiement sur Cloudflare

Le site est une application monopage statique : le dossier `dist/` suffit.

### Option A — Cloudflare Pages (recommandé)

Après le premier push, dans Cloudflare : **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git** → choisir le dépôt GitHub `IPPOO-TEAM/ippoo-fashion`. Autoriser l’application Cloudflare à accéder à ce seul dépôt.

| Réglage | Valeur |
|---|---|
| Production branch | `main` |
| Framework preset | `None` (ou `React (Vite)`) |
| Build command | `pnpm run build` |
| Build output directory | `dist` |
| Root directory | *(vide)* |

Variables d'environnement (Settings → Variables and Secrets) :

| Nom | Valeur | Rôle |
|---|---|---|
| `NODE_VERSION` | `22` | aligne le build sur `.node-version` |
| `PNPM_VERSION` | `10.34.3` | garantit un pnpm compatible avec `pnpm-lock.yaml` (v9) |

Cloudflare déclenche les builds lors des pushes : `main` pour la production, les autres branches pour les aperçus si ceux-ci sont activés. Aucun jeton à enregistrer dans le code ou dans GitHub Actions.

Le routage monopage est automatique sur Pages (pas de `404.html`). Vite génère `dist/_headers`
à partir de `cloudflare-headers.txt`. Après le premier déploiement, ouvrir une vraie route interne directement
dans un nouvel onglet et la recharger, puis vérifier les en-têtes HTTP de `/` et d’un fichier sous `/assets/`.

### Option B — Cloudflare Workers (Static Assets)

`wrangler.jsonc` est prêt (`assets.directory = ./dist`, mode SPA).
Dashboard → **Workers & Pages** → **Create** → **Import a repository**, puis :

| Réglage | Valeur |
|---|---|
| Project name | `ippoo-fashion` (doit correspondre à `name` dans `wrangler.jsonc`) |
| Build command | `pnpm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production branch deploy command | `npx wrangler versions upload` |
| Root directory | *(vide)* |

Ajouter les mêmes variables de build `NODE_VERSION` et `PNPM_VERSION` que pour Pages.
En ligne de commande : `pnpm run deploy:cloudflare`.

### Domaine personnalisé

Projet Cloudflare → **Custom domains** → ajouter `fashion.ippoo-aptdc.com`
(domaine utilisé dans `public/robots.txt` et `public/sitemap.xml`).

## Variables d'environnement & sécurité

- Aucune variable n'est requise pour le build de la **démo statique**.
- **Ne pas ouvrir la démo à de vrais clients.** L’authentification actuelle utilise le stockage local du navigateur et l’adaptateur Supabase n’est pas opérationnel. Avant de connecter des comptes ou des paiements réels, il faut implémenter l’authentification et les contrôles d’accès côté serveur.
- Toute variable préfixée `VITE_` est **intégrée au JavaScript envoyé au navigateur**.
  N'y mettez jamais de clé secrète (`*_SECRET_KEY`, `*_AUTH_TOKEN`, clé service Supabase…) :
  ces clés doivent rester côté serveur (Cloudflare Worker / Supabase Edge Functions).
- Les fichiers `.env*` sont ignorés par Git, sauf les modèles `.env.example` et `.env.local.example`.
- Vérifier les fichiers ajoutés avant chaque commit et activer la protection contre le push de secrets sur GitHub si disponible. Révoquer toute clé divulguée, même si elle n’a pas été commitée.

## Images Figma

Les imports `figma:asset/<fichier>` sont résolus vers `src/assets/<fichier>` (plugin dans `vite.config.ts`).
Si une image manque, le build la remplace par un visuel neutre et la liste dans les logs :
exportez alors le code depuis Figma Make et copiez le fichier dans `src/assets/`.

Sur GitHub, les images sont stockées comme fichiers Git ordinaires (sans Git LFS), afin que
les builds Cloudflare récupèrent directement les vraies images.
