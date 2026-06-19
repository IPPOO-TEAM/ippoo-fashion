# Configuration de l'Environnement - IPPOO FASHION

## ⚠️ IMPORTANT - Figma Make

**Figma Make supprime automatiquement les fichiers nommés `.env`**

Par conséquent, toutes les configurations sont dans:

### 📁 Fichiers de Configuration

| Fichier | Usage | Status |
|---------|-------|--------|
| **ENVIRONNEMENT_DE_DEV.txt** | ✅ Configuration DEV complète | À utiliser |
| `.env.example` | Template production | Référence |
| `.env.local.example` | Template dev minimal | Référence |
| **SERVICES_CONFIG.md** | Guide détaillé | Documentation |

## 🚀 Démarrage Rapide

### 1. Copier la Configuration

```bash
# Sur Figma Make: ENVIRONNEMENT_DE_DEV.txt contient TOUTE la config
# Lire ce fichier et copier les variables nécessaires

# En local (hors Figma):
cp .env.example .env.local
# Puis éditer .env.local avec vos clés
```

### 2. Services à Configurer

**Priorité 🔴 REQUIS:**
- ✅ **Supabase** (15 min) - Base de données
  - https://supabase.com → New Project
  - Copier URL + anon key
  - Exécuter migrations SQL

**Priorité 🟠 IMPORTANT:**
- ✅ **FedaPay** (10 min) - Paiements Mobile Money
  - https://fedapay.com → Mode SANDBOX
  - Copier Public + Secret keys

- ✅ **SendGrid** (20 min) - Emails
  - https://sendgrid.com → Free (100/jour)
  - Créer API key + 5 templates

- ✅ **Cloudinary** (10 min) - Images
  - https://cloudinary.com → Free
  - Créer preset "unsigned"

**Priorité 🟡 OPTIONNEL:**
- ⭕ **Twilio** (15 min) - SMS
  - https://twilio.com → Crédit gratuit

### 3. Lancer l'Application

```bash
pnpm install
pnpm dev
```

→ http://localhost:5173

## 📚 Documentation Détaillée

- **ENVIRONNEMENT_DE_DEV.txt** - Configuration complète avec instructions
- **SERVICES_CONFIG.md** - Guide pas-à-pas pour chaque service
- **database/README.md** - Migrations et setup DB
- **DEPLOYMENT_READY.md** - Checklist déploiement

## 🆘 Support

En cas de problème:
1. Lire ENVIRONNEMENT_DE_DEV.txt (toutes les instructions)
2. Consulter SERVICES_CONFIG.md (guide détaillé)
3. Vérifier database/README.md (pour Supabase)

## ⏱️ Temps Estimé

**Configuration complète**: 1-2h
- Supabase: 15 min
- FedaPay: 10 min
- SendGrid: 20 min
- Cloudinary: 10 min
- Twilio: 15 min (optionnel)

---

**Créé le**: 30 Mai 2026  
**Status**: ✅ PRÊT À UTILISER
