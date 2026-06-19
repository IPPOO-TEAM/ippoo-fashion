# Back Office Administrateur IPPOO FASHION

## 🎯 Vue d'ensemble

Le back office administrateur d'IPPOO FASHION est une interface complète de gestion permettant aux administrateurs de gérer l'ensemble de la plateforme e-commerce et magazine.

## 🔐 Connexion

### URL d'accès
```
/admin/login
```

### Identifiants de démonstration
- **Email :** admin@ippoo.com
- **Mot de passe :** admin123

## 📊 Fonctionnalités

### 1. **Dashboard** (`/admin`)
- Vue d'ensemble des KPI principaux :
  - Ventes du mois en FCFA
  - Nombre de commandes
  - Nouveaux clients
  - Produits actifs
- Graphiques de ventes mensuelles (Area Chart)
- Répartition par catégorie (Pie Chart)
- Top 5 produits les plus vendus
- Commandes récentes avec statuts
- Indicateurs de tendance (+/-%)

### 2. **Gestion des Produits** (`/admin/produits`)
- **Liste complète** avec :
  - Recherche par nom/ID
  - Filtres par catégorie
  - Vue d'ensemble : Actifs, Stock bas, Rupture
  - Total du stock
- **Colonnes du tableau** :
  - Image + Nom du produit
  - Catégorie
  - Prix en FCFA
  - Stock (avec code couleur)
  - Nombre de ventes
  - Statut (badges colorés)
- **Actions** :
  - Voir le détail
  - Éditer
  - Supprimer
- **Pagination** complète

### 3. **Gestion des Commandes** (`/admin/commandes`)
- **Statistiques par statut** :
  - En attente
  - En préparation
  - En livraison
  - Livrées
  - Annulées
- **Filtres** :
  - Recherche par numéro ou client
  - Filtre par statut
- **Informations affichées** :
  - Numéro de commande
  - Client (nom + email)
  - Date et heure
  - Montant en FCFA
  - Statut paiement
  - Statut livraison (avec icônes)
- **Actions** :
  - Voir détails
  - Imprimer facture
- Export des données

### 4. **Analytics** (`/admin/analytics`)
- **KPIs détaillés** :
  - Revenu total avec croissance
  - Nombre de commandes
  - Nouveaux clients
  - Taux de conversion
- **Graphiques interactifs** (Recharts) :
  - **Revenu vs Objectif** : Area Chart comparatif
  - **Performance par catégorie** : Bar Chart avec ventes et croissance
  - **Segments clients** : Pie Chart (Nouveaux, Récurrents, VIP, Inactifs)
  - **Métriques de performance** : Radar Chart (Conversion, Engagement, Satisfaction, Fidélité, Recommandation)
- **Sources de trafic** :
  - Tableau détaillé avec visites et taux de conversion
  - Barres de progression visuelles
- Export des rapports

### 5. **Gestion du Contenu** (`/admin/contenu`)
- **Vue en grille** des contenus avec :
  - Miniatures des images
  - Titre et extrait
  - Type (Article, Blog, Page, Newsletter)
  - Statut (Brouillon, Publié, Planifié, Archivé)
  - Nombre de vues et commentaires
  - Date de publication
- **Filtres multiples** :
  - Recherche par titre
  - Filtre par type de contenu
  - Filtre par statut
- **Éditeur de contenu** (Modal) :
  - Champ titre
  - Sélecteur de type et catégorie
  - Barre d'outils WYSIWYG (Gras, Italique, Souligné, Image, Vidéo, Lien)
  - Zone de texte pour le contenu
  - Gestion des tags (ajout/suppression)
  - Boutons "Brouillon" et "Publier"
- **Actions** :
  - Voir le contenu
  - Éditer
  - Dupliquer
  - Supprimer
- Statistiques : Total contenus, Publiés, Brouillons, Vues totales

### 6. **Import de Données** (`/admin/import`)
- **4 types d'import** :
  - Produits (images, prix, stocks, catégories)
  - Commandes (numéros, clients, montants, statuts)
  - Clients (noms, emails, adresses, téléphones)
  - Boutiques (noms, adresses, gérants, horaires)
- **Zone de drag & drop** :
  - Glisser-déposer de fichiers CSV/Excel
  - Sélection manuelle de fichiers
  - Validation automatique du format
  - Affichage de la taille du fichier
- **Historique des imports** :
  - Tableau avec les 5 derniers imports
  - Informations : Type, date, fichier, nombre de lignes, statut
  - Statuts colorés (En attente, En cours, Terminé, Erreur)
- **Statistiques** :
  - Imports réussis
  - Total d'enregistrements importés
  - Nombre d'erreurs
  - Date du dernier import
- **Téléchargement de templates** :
  - Modèles CSV pré-formatés pour chaque type d'import
  - Instructions d'utilisation

### 7. **Journal d'Audit** (`/admin/audit`)
- **Statistiques en temps réel** :
  - Actions aujourd'hui
  - Connexions réussies
  - Erreurs détectées
  - Utilisateurs actifs
- **Filtres complets** :
  - Recherche par nom d'entité ou utilisateur
  - Filtre par utilisateur
  - Filtre par type d'action (Création, Édition, Suppression, Connexion, etc.)
  - Filtre par entité (Produit, Commande, Client, Boutique, etc.)
  - Filtre par statut (Succès, Erreur, Avertissement, Info)
  - Sélection de période (Aujourd'hui, 7 jours, 30 jours, etc.)
- **Journal détaillé** :
  - Date et heure précises
  - Utilisateur avec avatar
  - Type d'action avec icône colorée
  - Entité concernée
  - Détails de l'action
  - Adresse IP
  - Statut avec icône
- **Export des logs** :
  - Possibilité d'exporter les logs pour conformité
- **Pagination** complète

### 8. **Autres sections** (placeholders)
- Gestion des boutiques
- Gestion des utilisateurs
- Paramètres

## 🎨 Design & UX

### Palette de couleurs
- **Primary :** #D4523A (Terracotta IPPOO)
- **Secondary :** #E8A830 (Or)
- **Success :** #10B981 (Vert)
- **Warning :** #F59E0B (Orange)
- **Danger :** #EF4444 (Rouge)
- **Info :** #0066FF (Bleu)
- **Background :** #F8F9FA (Gris clair)

### Composants UI
- **Cards** : Arrondies (rounded-xl) avec border subtile
- **Tables** : Hover states, pagination, responsive
- **Buttons** : Arrondis, avec états hover et active
- **Badges** : Colorés selon le contexte (statuts, tendances)
- **Graphiques** : Recharts avec palette IPPOO

### Animations
- **Motion/Framer Motion** pour :
  - Apparition progressive des cartes (stagger)
  - Transitions des overlays (sidebar mobile)
  - Hover effects sur les boutons et cartes
- **Transitions Tailwind** sur tous les éléments interactifs

## 📱 Responsive

Le back office est entièrement responsive :
- **Mobile** : Sidebar en overlay, grilles adaptatives
- **Tablet** : Layout 2 colonnes
- **Desktop** : Sidebar fixe, layout 3-4 colonnes

## 🔒 Sécurité

### Authentification
- Page de login dédiée avec validation
- Token stocké dans localStorage
- Redirection automatique si non authentifié

### Permissions (à implémenter)
- Système de rôles (Admin, Éditeur, Vendeur)
- Restrictions d'accès par section
- Logs des actions administrateurs

## 🚀 Navigation

### Structure des routes
```
/admin/login              → Page de connexion
/admin                    → Dashboard
/admin/produits           → Gestion produits
/admin/commandes          → Gestion commandes
/admin/boutiques          → Gestion boutiques
/admin/utilisateurs       → Gestion utilisateurs
/admin/contenu            → Gestion contenu (CMS)
/admin/import             → Import de données
/admin/audit              → Journal d'audit
/admin/analytics          → Analytics & rapports
/admin/parametres         → Paramètres système
```

### Menu latéral
- **Dashboard** : Vue d'ensemble
- **Produits** : Catalogue complet
- **Commandes** : Suivi des ventes
- **Boutiques** : Partenaires
- **Utilisateurs** : Clients et admins
- **Contenu** : CMS et éditeur WYSIWYG
- **Import** : Import de données CSV/Excel
- **Audit** : Journal d'activité et logs
- **Analytics** : Statistiques et rapports
- **Paramètres** : Configuration

## 📈 Statistiques en temps réel

### Métriques suivies
- Ventes quotidiennes/mensuelles/annuelles
- Panier moyen
- Taux d'abandon panier
- Produits les plus vus
- Produits les plus vendus
- Taux de conversion par source
- Performance par catégorie
- Satisfaction client

### Graphiques disponibles
- **Line Chart** : Évolution temporelle
- **Area Chart** : Comparaisons cumulées
- **Bar Chart** : Comparaisons par catégorie
- **Pie Chart** : Répartitions
- **Radar Chart** : Métriques multiples

## 📥📤 Import/Export de données

### Fonctionnalités d'import
Le système d'import supporte :
- **Formats** : CSV, JSON
- **Types de données** : Produits, Commandes, Clients, Boutiques
- **Validation automatique** : Vérification des champs requis et types de données
- **Parsing intelligent** : Détection automatique du délimiteur CSV, gestion des guillemets
- **Rapport détaillé** : Statistiques complètes (lignes lues, valides, invalides), liste des erreurs
- **Templates téléchargeables** : Modèles CSV pré-formatés pour chaque type
- **Drag & drop** : Interface intuitive de glisser-déposer

### Fonctionnalités d'export
Toutes les pages disposent de boutons d'export avec 3 formats :
- **CSV** : Format universel avec BOM UTF-8 pour Excel
- **Excel** : Format XLS compatible
- **JSON** : Format structuré pour API

**Pages avec export** :
- `/admin/produits` : Export du catalogue filtré
- `/admin/commandes` : Export des commandes filtrées
- `/admin/analytics` : Export des données analytiques
- `/admin/audit` : Export des logs d'audit filtrés

### Utilitaires techniques
- `src/app/utils/export.ts` : Fonctions d'export (CSV, Excel, JSON, PDF)
- `src/app/utils/import.ts` : Fonctions d'import et parsing avec validation

## 🛠️ Technologies utilisées

- **React 18.3** (avec hooks, pas de destructuring)
- **React Router 7** (navigation)
- **Recharts** (graphiques)
- **Motion** (animations)
- **Tailwind CSS v4** (styling)
- **Lucide React** (icônes)
- **TypeScript** (typage)
- **File API** : Import/export de fichiers

## 📝 Conventions

### Code
- Pas de destructuring React (`React.useState` au lieu de `useState`)
- Entités HTML pour les accents (`&eacute;`, `&agrave;`, etc.)
- Composants fonctionnels
- Props typées avec TypeScript

### Données
- Toutes les devises en **FCFA**
- Dates au format français
- Séparateurs de milliers pour les nombres

## 🔄 Prochaines étapes

### Fonctionnalités à développer
- [ ] Formulaires d'ajout/édition de produits
- [ ] Détail complet d'une commande
- [ ] Gestion des boutiques partenaires
- [ ] Gestion des utilisateurs avec rôles
- [ ] Paramètres système avancés
- [ ] Notifications push en temps réel
- [ ] Backup automatique de la base de données
- [ ] Mapping personnalisé des colonnes à l'import
- [ ] Import progressif avec barre de progression
- [ ] Export PDF avancé avec jsPDF ou pdfmake

### Intégrations
- [ ] API backend réelle
- [ ] Base de données
- [ ] Paiement en ligne
- [ ] Service de livraison
- [ ] Email transactionnel
- [ ] Analytics Google
- [ ] CRM

## 💡 Utilisation

1. **Accéder à l'admin** : `/admin/login`
2. **Se connecter** avec les identifiants de démo
3. **Explorer le dashboard** pour avoir une vue d'ensemble
4. **Naviguer** entre les sections via le menu latéral
5. **Utiliser les filtres** et la recherche pour trouver des données
6. **Exporter** les rapports selon les besoins (CSV, Excel, JSON)
7. **Importer** des données depuis `/admin/import`
   - Télécharger un template CSV
   - Remplir le fichier avec vos données
   - Glisser-déposer le fichier ou cliquer pour sélectionner
   - Lancer l'import et vérifier le rapport
8. **Consulter l'audit** depuis `/admin/audit` pour voir l'historique des actions

## 🎯 Support

Pour toute question ou problème :
- Email : admin@ippoo.com
- Documentation : [En cours de rédaction]
- GitHub Issues : [À configurer]

---

**© 2026 IPPOO FASHION - Back Office Administrateur v1.0**
