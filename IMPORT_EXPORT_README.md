# 📥📤 Documentation Import/Export - IPPOO FASHION

## Vue d'ensemble

Le système d'import/export d'IPPOO FASHION permet de gérer les flux de données entrants et sortants du back office administrateur. Il supporte plusieurs formats de fichiers et offre une validation robuste des données.

---

## 🔧 Utilitaires disponibles

### 1. Module d'export (`src/app/utils/export.ts`)

#### Fonctions principales

##### `exportToCSV(data, filename, headers?)`
Exporte des données au format CSV avec séparateur point-virgule.

**Paramètres:**
- `data` : Tableau d'objets à exporter
- `filename` : Nom du fichier (sans extension)
- `headers` : (Optionnel) En-têtes personnalisés

**Caractéristiques:**
- BOM UTF-8 pour compatibilité Excel
- Échappement automatique des guillemets et séparateurs
- Gestion des valeurs null/undefined

**Exemple:**
```typescript
import { exportToCSV } from "./utils/export";

const products = [
  { id: 1, nom: "Robe", prix: 45000, stock: 12 },
  { id: 2, nom: "Sac", prix: 35000, stock: 8 }
];

exportToCSV(products, "produits_export");
// Génère: produits_export.csv
```

##### `exportToExcel(data, filename, sheetName?)`
Exporte des données au format Excel (XLS).

**Paramètres:**
- `data` : Tableau d'objets à exporter
- `filename` : Nom du fichier (sans extension)
- `sheetName` : (Optionnel) Nom de la feuille (défaut: "Feuille1")

**Exemple:**
```typescript
exportToExcel(products, "catalogue", "Produits 2026");
// Génère: catalogue.xls
```

##### `exportToJSON(data, filename, pretty?)`
Exporte des données au format JSON.

**Paramètres:**
- `data` : Données à exporter (objet ou tableau)
- `filename` : Nom du fichier (sans extension)
- `pretty` : (Optionnel) Formatage indenté (défaut: true)

**Exemple:**
```typescript
exportToJSON(products, "produits_backup", true);
// Génère: produits_backup.json (formaté)
```

##### `formatDataForExport(data, type)`
Formate les données selon le type pour l'export.

**Types supportés:**
- `"products"` : Produits
- `"orders"` : Commandes
- `"clients"` : Clients
- `"analytics"` : Données analytiques

**Exemple:**
```typescript
import { formatDataForExport } from "./utils/export";

const formatted = formatDataForExport(rawProducts, "products");
exportToCSV(formatted, "produits_formates");
```

##### `generateFilename(prefix, extension?)`
Génère un nom de fichier unique avec timestamp.

**Exemple:**
```typescript
const filename = generateFilename("export_produits", "csv");
// Retourne: export_produits_20260522_1435.csv
```

---

### 2. Module d'import (`src/app/utils/import.ts`)

#### Fonctions principales

##### `parseCSV(file, options?)`
Parse un fichier CSV et retourne un résultat structuré.

**Paramètres:**
- `file` : Objet File à parser
- `options` : Configuration optionnelle
  - `delimiter` : Délimiteur (";" par défaut, "auto" pour détection)
  - `hasHeader` : Première ligne = en-têtes (défaut: true)
  - `skipEmptyLines` : Ignorer lignes vides (défaut: true)
  - `trimValues` : Nettoyer espaces (défaut: true)

**Retour:** `Promise<ImportResult>`
```typescript
{
  success: boolean,
  data: any[],
  errors: string[],
  warnings: string[],
  stats: {
    totalRows: number,
    validRows: number,
    invalidRows: number
  }
}
```

**Exemple:**
```typescript
import { parseCSV } from "./utils/import";

const handleFileUpload = async (file: File) => {
  const result = await parseCSV(file, {
    delimiter: "auto",
    hasHeader: true
  });
  
  if (result.success) {
    console.log(`${result.stats.validRows} lignes importées`);
    console.log(result.data);
  } else {
    console.error("Erreurs:", result.errors);
  }
};
```

##### `parseJSON(file)`
Parse un fichier JSON.

**Exemple:**
```typescript
const result = await parseJSON(file);
```

##### `validateImportData(data, type)`
Valide les données importées selon le type.

**Types:**
- `"produits"` : Validation nom, prix, stock
- `"commandes"` : Validation numéro, client, montant
- `"clients"` : Validation nom, email
- `"boutiques"` : Validation nom, ville

**Retour:**
```typescript
{
  valid: any[],     // Données valides
  invalid: any[],   // Données invalides
  errors: string[]  // Messages d'erreur
}
```

**Exemple:**
```typescript
import { validateImportData } from "./utils/import";

const csvResult = await parseCSV(file);
const validation = validateImportData(csvResult.data, "produits");

console.log(`${validation.valid.length} produits valides`);
console.log(`${validation.invalid.length} produits invalides`);
validation.errors.forEach(err => console.error(err));
```

##### `downloadTemplate(type)`
Télécharge un template CSV pré-formaté.

**Types:**
- `"produits"`
- `"commandes"`
- `"clients"`
- `"boutiques"`

**Exemple:**
```typescript
import { downloadTemplate } from "./utils/import";

// Dans un composant React
<button onClick={() => downloadTemplate("produits")}>
  Télécharger le modèle
</button>
```

##### `detectFileType(file)`
Détecte automatiquement le type de fichier.

**Retour:** `"csv" | "excel" | "json" | "unknown"`

**Exemple:**
```typescript
const type = detectFileType(file);
if (type === "unknown") {
  alert("Format non supporté");
}
```

---

## 📋 Templates CSV

### Template Produits
```csv
id;nom;categorie;prix;stock;description;statut
PROD001;Ensemble Bazin;Vêtements;85000;50;Ensemble traditionnel en bazin riche;actif
```

**Champs requis:**
- `nom` : Nom du produit
- `prix` : Prix en FCFA (nombre)

**Champs optionnels:**
- `id`, `categorie`, `stock`, `description`, `statut`

### Template Commandes
```csv
numero;client;email;montant;date;statut_paiement;statut_livraison
CMD-2026-001;Fatou Diallo;fatou@example.com;125000;2026-05-22;payé;en_preparation
```

**Champs requis:**
- `numero` : Numéro de commande
- `client` : Nom du client
- `montant` : Montant en FCFA (nombre)

### Template Clients
```csv
nom;prenom;email;telephone;adresse;ville;pays
Diallo;Fatou;fatou@example.com;+225 07 12 34 56 78;Cocody Angré;Abidjan;Côte d'Ivoire
```

**Champs requis:**
- `nom` : Nom
- `email` : Email valide

### Template Boutiques
```csv
nom;adresse;ville;telephone;email;gerant;horaires
IPPOO Plateau;Avenue Chardy;Abidjan;+225 27 20 12 34 56;plateau@ippoo.com;Marie Kouassi;Lun-Sam 9h-19h
```

**Champs requis:**
- `nom` : Nom de la boutique
- `ville` : Ville

---

## 🎯 Utilisation dans les composants

### Exemple : Export de produits filtrés

```typescript
import React from "react";
import { exportToCSV, exportToExcel, exportToJSON, generateFilename } from "../utils/export";

export function ProductsList() {
  const [products, setProducts] = React.useState([...]);
  const [showExportMenu, setShowExportMenu] = React.useState(false);

  const handleExport = (format: "csv" | "excel" | "json") => {
    const filename = generateFilename("produits");

    switch (format) {
      case "csv":
        exportToCSV(products, filename);
        break;
      case "excel":
        exportToExcel(products, filename, "Produits");
        break;
      case "json":
        exportToJSON(products, filename);
        break;
    }

    setShowExportMenu(false);
  };

  return (
    <div>
      <button onClick={() => setShowExportMenu(!showExportMenu)}>
        Exporter
      </button>
      
      {showExportMenu && (
        <div>
          <button onClick={() => handleExport("csv")}>CSV</button>
          <button onClick={() => handleExport("excel")}>Excel</button>
          <button onClick={() => handleExport("json")}>JSON</button>
        </div>
      )}
    </div>
  );
}
```

### Exemple : Import de produits

```typescript
import React from "react";
import { parseCSV, validateImportData, downloadTemplate } from "../utils/import";

export function ProductsImport() {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [importResult, setImportResult] = React.useState(null);

  const handleImport = async () => {
    if (!selectedFile) return;

    // Parser le CSV
    const csvResult = await parseCSV(selectedFile, {
      delimiter: "auto",
      hasHeader: true
    });

    if (!csvResult.success) {
      alert("Erreur de parsing");
      return;
    }

    // Valider les données
    const validation = validateImportData(csvResult.data, "produits");

    if (validation.valid.length === 0) {
      alert("Aucune donnée valide trouvée");
      return;
    }

    // Enregistrer les produits valides
    console.log(`${validation.valid.length} produits à importer`);
    setImportResult({
      success: validation.valid.length,
      errors: validation.errors
    });
  };

  return (
    <div>
      <button onClick={() => downloadTemplate("produits")}>
        Télécharger le modèle
      </button>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
      />

      <button onClick={handleImport} disabled={!selectedFile}>
        Importer
      </button>

      {importResult && (
        <div>
          {importResult.success} produits importés
          {importResult.errors.map((err, i) => (
            <p key={i}>{err}</p>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## 🔒 Validation des données

### Règles de validation par type

#### Produits
- `nom` : requis, non vide
- `prix` : requis, nombre valide
- `stock` : optionnel, entier si présent

#### Commandes
- `numero` : requis, non vide
- `client` : requis, non vide
- `montant` : requis, nombre valide

#### Clients
- `nom` : requis, non vide
- `email` : requis, format email valide

#### Boutiques
- `nom` : requis, non vide
- `ville` : requis, non vide

---

## ⚠️ Gestion des erreurs

### Erreurs courantes

1. **"Le fichier est vide"**
   - Le fichier CSV ne contient aucune donnée
   - Solution : Vérifier le contenu du fichier

2. **"Nombre de colonnes incorrect"**
   - Une ligne a plus ou moins de colonnes que les en-têtes
   - Solution : Vérifier le délimiteur et le format

3. **"Le prix doit être un nombre valide"**
   - La colonne prix contient du texte
   - Solution : S'assurer que les prix sont des nombres

4. **"L'email doit être valide"**
   - Format d'email incorrect
   - Solution : Vérifier le format (xxx@yyy.zzz)

---

## 🚀 Performances

### Recommandations

- **Taille maximale** : 10 MB par fichier
- **Nombre de lignes** : Jusqu'à 10 000 lignes par import
- **Format préféré** : CSV (plus rapide que JSON)
- **Encodage** : UTF-8 avec BOM pour Excel

### Optimisations

Pour de gros volumes :
1. Découper les imports en plusieurs fichiers
2. Utiliser le format CSV plutôt que JSON
3. Valider les données avant l'import
4. Implémenter un import progressif (batch)

---

## 📊 Statistiques d'import

Le système génère automatiquement des statistiques :
- **Lignes lues** : Nombre total de lignes dans le fichier
- **Lignes valides** : Nombre de lignes correctement formatées
- **Lignes invalides** : Nombre de lignes avec erreurs
- **Erreurs détaillées** : Liste des erreurs par ligne

---

## 🎨 Interface utilisateur

### Composants disponibles

1. **Zone de drag & drop** : Glisser-déposer de fichiers
2. **Sélecteur de fichier** : Input file classique
3. **Modal de résultat** : Affichage des stats et erreurs
4. **Boutons d'export** : Menu déroulant avec formats
5. **Templates** : Boutons de téléchargement

---

## 🔄 Workflow complet

### Import
1. Télécharger le template
2. Remplir avec les données
3. Sélectionner le type d'import
4. Glisser-déposer le fichier
5. Lancer l'import
6. Vérifier le rapport
7. Valider ou corriger

### Export
1. Filtrer les données si nécessaire
2. Cliquer sur "Exporter"
3. Sélectionner le format (CSV/Excel/JSON)
4. Le fichier est téléchargé automatiquement

---

## 📝 Notes techniques

### Séparateur CSV
- **Europe/Afrique** : Point-virgule (;)
- **Amérique** : Virgule (,)
- **Détection auto** : Disponible

### Encodage
- UTF-8 avec BOM pour Excel
- UTF-8 sans BOM pour autres usages

### Formats de date
- ISO 8601 : `2026-05-22`
- Format français : `22/05/2026`

### Devises
- Toujours en **FCFA**
- Format : nombre entier (ex: `85000`)

---

## 🆘 Support

Pour toute question :
- Documentation technique : Ce fichier
- Exemples : Voir composants dans `/src/app/pages/admin/`
- Issues : À définir

---

**© 2026 IPPOO FASHION - Documentation Import/Export v1.0**
