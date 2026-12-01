# Configuration locale — IPPOO FASHION

```bash
pnpm install --frozen-lockfile
pnpm dev
```

La démo utilise une authentification locale au navigateur et ne nécessite pas de variables d’environnement. Elle ne doit pas collecter de données réelles ni traiter de paiements.

Les fichiers `.env.example` et `.env.local.example` sont des modèles sans valeurs sensibles. Si besoin, créer un `.env.local` ignoré par Git. Tout `VITE_*` est public : n’y renseigner ni clé privée ni jeton d’administration. Les secrets des intégrations futures doivent rester côté serveur et être stockés dans le gestionnaire de secrets de l’hébergeur.

Les migrations et les notes de conception de Supabase dans `database/` et `docs/SUPABASE_MIGRATION.md` ne remplacent pas une authentification serveur opérationnelle. Les anciens guides de services décrivent des intégrations envisagées ; ne pas copier leurs anciens exemples `VITE_*` pour des secrets. Pour la publication de la démo statique, suivre le [guide Cloudflare](README.md#déploiement-sur-cloudflare).
