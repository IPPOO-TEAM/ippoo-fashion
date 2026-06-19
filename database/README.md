# Migrations Base de Données - IPPOO FASHION

## 📊 Architecture Base de Données

### Tables Principales

1. **users** - Utilisateurs (clients, vendeurs, éditeurs, admins)
2. **addresses** - Adresses de livraison
3. **boutiques** - Boutiques des vendeurs
4. **products** - Produits de la marketplace
5. **orders** - Commandes
6. **order_items** - Lignes de commande
7. **favorites** - Produits favoris
8. **reviews** - Avis et notes
9. **notifications** - Notifications utilisateurs
10. **sessions** - Sessions actives (sécurité)

## 🚀 Installation

### Avec Supabase

```bash
# Se connecter à Supabase
supabase login

# Lier au projet
supabase link --project-ref YOUR_PROJECT_REF

# Appliquer les migrations dans l'ordre
for file in database/migrations/*.sql; do
  supabase db execute --file "$file"
done
```

### Avec PostgreSQL direct

```bash
# Se connecter à PostgreSQL
psql -U postgres -d ippoo_fashion

# Exécuter les migrations dans l'ordre
\i database/migrations/001_create_users_table.sql
\i database/migrations/002_create_addresses_table.sql
\i database/migrations/003_create_boutiques_table.sql
\i database/migrations/004_create_products_table.sql
\i database/migrations/005_create_orders_table.sql
\i database/migrations/006_create_order_items_table.sql
\i database/migrations/007_create_favorites_table.sql
\i database/migrations/008_create_reviews_table.sql
\i database/migrations/009_create_notifications_table.sql
\i database/migrations/010_create_sessions_table.sql
```

## 📋 Ordre des Migrations

**IMPORTANT**: Les migrations doivent être exécutées dans l'ordre numérique pour respecter les dépendances entre tables.

| # | Fichier | Description |
|---|---------|-------------|
| 001 | users | Table utilisateurs (base) |
| 002 | addresses | Adresses (dépend de users) |
| 003 | boutiques | Boutiques (dépend de users) |
| 004 | products | Produits (dépend de boutiques) |
| 005 | orders | Commandes (dépend de users) |
| 006 | order_items | Lignes commande (dépend de orders, products, boutiques) |
| 007 | favorites | Favoris (dépend de users, products) |
| 008 | reviews | Avis (dépend de users, products, order_items) |
| 009 | notifications | Notifications (dépend de users) |
| 010 | sessions | Sessions (dépend de users) |

## 🔐 Sécurité

### Row Level Security (RLS)

Après avoir exécuté les migrations, activez RLS sur Supabase:

```sql
-- Activer RLS sur toutes les tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE boutiques ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
```

### Policies Recommandées

```sql
-- Users: peuvent lire/modifier leur propre profil
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Addresses: gestion privée
CREATE POLICY "Users can manage own addresses" ON addresses
  FOR ALL USING (auth.uid() = user_id);

-- Products: publics en lecture, vendeurs en écriture
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (status = 'active');

CREATE POLICY "Vendors can manage own products" ON products
  FOR ALL USING (
    boutique_id IN (
      SELECT id FROM boutiques WHERE owner_id = auth.uid()
    )
  );
```

## 📊 Données de Seed (Optionnel)

Créez un fichier `database/seeds/001_seed_data.sql` pour les données de test:

```sql
-- Utilisateur admin par défaut
INSERT INTO users (email, password_hash, role, first_name, last_name, email_verified)
VALUES (
  'admin@ippoo.fashion',
  '$2a$10$...',  -- Hash bcrypt de 'Admin123!'
  'admin',
  'Admin',
  'IPPOO',
  true
);
```

## 🔄 Rollback

Pour annuler les migrations (⚠️ ATTENTION: Perte de données):

```sql
DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS favorites CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS boutiques CASCADE;
DROP TABLE IF EXISTS addresses CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column();
```

## 📚 Documentation

### Types de Données JSONB

**products.variants**:
```json
[
  {
    "size": "M",
    "color": "Rouge",
    "stock": 5,
    "sku": "PROD-M-RED"
  }
]
```

**products.images**:
```json
["https://cdn.ippoo.fashion/img1.jpg", "https://cdn.ippoo.fashion/img2.jpg"]
```

**orders.shipping_address**:
```json
{
  "recipient_name": "Aminata Diallo",
  "phone": "+221 77 123 45 67",
  "address_line1": "Cité Keur Gorgui, Villa 123",
  "city": "Dakar",
  "country": "Sénégal"
}
```

## 🛠️ Maintenance

### Indexes

Tous les indexes essentiels sont créés automatiquement. Pour analyser les performances:

```sql
-- Analyser les statistiques
ANALYZE users;
ANALYZE products;
ANALYZE orders;

-- Vérifier l'utilisation des indexes
SELECT schemaname, tablename, indexname, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

### Backup

```bash
# Backup complet
pg_dump -U postgres -d ippoo_fashion > backup_$(date +%Y%m%d).sql

# Restore
psql -U postgres -d ippoo_fashion < backup_20260530.sql
```

## ✅ Checklist Déploiement

- [ ] Exécuter toutes les migrations dans l'ordre
- [ ] Activer Row Level Security (RLS)
- [ ] Créer les policies de sécurité
- [ ] Vérifier les indexes
- [ ] Tester les contraintes
- [ ] Configurer les backups automatiques
- [ ] Documenter les schémas pour l'équipe

---

**Créé le**: 30 Mai 2026  
**Database**: PostgreSQL 14+  
**Compatible**: Supabase, PostgreSQL direct  
**Status**: ✅ Production Ready
