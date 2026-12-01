/**
 * Utilitaires d'import de données
 * Formats supportés: CSV, Excel (XLS), JSON
 */

export interface ImportResult {
  success: boolean;
  data: any[];
  errors: string[];
  warnings: string[];
  stats: {
    totalRows: number;
    validRows: number;
    invalidRows: number;
  };
}

export interface ImportOptions {
  delimiter?: string; // Pour CSV (par défaut: ";" ou ",")
  hasHeader?: boolean; // Première ligne = en-têtes
  encoding?: string; // Encodage (par défaut: détection auto UTF-8 → repli Windows-1252)
  skipEmptyLines?: boolean;
  trimValues?: boolean;
}

// Parser CSV
export async function parseCSV(file: File, options: ImportOptions = {}): Promise<ImportResult> {
  const {
    delimiter = ";",
    hasHeader = true,
    encoding,
    skipEmptyLines = true,
    trimValues = true,
  } = options;

  const result: ImportResult = {
    success: false,
    data: [],
    errors: [],
    warnings: [],
    stats: {
      totalRows: 0,
      validRows: 0,
      invalidRows: 0,
    },
  };

  try {
    const text = await readFileAsText(file, encoding);
    // Gérer les fins de ligne Windows (CRLF), Unix (LF) et Mac classique (CR)
    const lines = text.split(/\r\n|\r|\n/);

    if (lines.length === 0) {
      result.errors.push("Le fichier est vide");
      return result;
    }

    // Enlever le BOM UTF-8 si présent
    let firstLine = lines[0];
    if (firstLine.charCodeAt(0) === 0xfeff) {
      firstLine = firstLine.slice(1);
      lines[0] = firstLine;
    }

    // Détecter le délimiteur si pas spécifié
    let actualDelimiter = delimiter;
    if (delimiter === "auto") {
      actualDelimiter = detectDelimiter(firstLine);
    }

    // Extraire les en-têtes
    let headers: string[] = [];
    let startIndex = 0;

    if (hasHeader) {
      headers = parseCSVLine(firstLine, actualDelimiter, trimValues);
      startIndex = 1;
    } else {
      // Générer des en-têtes automatiques
      const firstDataLine = parseCSVLine(firstLine, actualDelimiter, trimValues);
      headers = firstDataLine.map((_, i) => `Colonne${i + 1}`);
    }

    // Parser les lignes de données
    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i];

      if (skipEmptyLines && !line.trim()) {
        continue;
      }

      result.stats.totalRows++;

      try {
        const values = parseCSVLine(line, actualDelimiter, trimValues);

        if (values.length !== headers.length) {
          result.warnings.push(
            `Ligne ${i + 1}: nombre de colonnes incorrect (${values.length} au lieu de ${headers.length})`
          );
        }

        const row: any = {};
        headers.forEach((header, index) => {
          row[header] = values[index] || "";
        });

        result.data.push(row);
        result.stats.validRows++;
      } catch (error) {
        result.stats.invalidRows++;
        result.errors.push(`Ligne ${i + 1}: ${error instanceof Error ? error.message : "Erreur inconnue"}`);
      }
    }

    result.success = result.stats.validRows > 0;
    return result;
  } catch (error) {
    result.errors.push(error instanceof Error ? error.message : "Erreur de lecture du fichier");
    return result;
  }
}

// Parser une ligne CSV (gestion des guillemets et virgules)
function parseCSVLine(line: string, delimiter: string, trim: boolean = true): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Double quote = quote échappée
        current += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote mode
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      // Fin de colonne
      values.push(trim ? current.trim() : current);
      current = "";
    } else {
      current += char;
    }
  }

  // Ajouter la dernière valeur
  values.push(trim ? current.trim() : current);

  return values;
}

// Détecter le délimiteur automatiquement
function detectDelimiter(line: string): string {
  const delimiters = [";", ",", "\t", "|"];
  let maxCount = 0;
  let detectedDelimiter = ";";

  for (const delimiter of delimiters) {
    const count = line.split(delimiter).length - 1;
    if (count > maxCount) {
      maxCount = count;
      detectedDelimiter = delimiter;
    }
  }

  return detectedDelimiter;
}

// Parser Excel (lecture basique via CSV)
export async function parseExcel(file: File, options: ImportOptions = {}): Promise<ImportResult> {
  // Pour un vrai parser Excel, utiliser une lib comme xlsx
  // Ici on suppose que l'utilisateur peut exporter en CSV depuis Excel
  const result: ImportResult = {
    success: false,
    data: [],
    errors: ["Le parsing Excel nécessite la conversion en CSV. Veuillez exporter votre fichier Excel au format CSV."],
    warnings: [],
    stats: {
      totalRows: 0,
      validRows: 0,
      invalidRows: 0,
    },
  };
  return result;
}

// Parser JSON
export async function parseJSON(file: File): Promise<ImportResult> {
  const result: ImportResult = {
    success: false,
    data: [],
    errors: [],
    warnings: [],
    stats: {
      totalRows: 0,
      validRows: 0,
      invalidRows: 0,
    },
  };

  try {
    const text = await readFileAsText(file);
    const json = JSON.parse(text);

    if (Array.isArray(json)) {
      result.data = json;
      result.stats.totalRows = json.length;
      result.stats.validRows = json.length;
    } else if (typeof json === "object") {
      result.data = [json];
      result.stats.totalRows = 1;
      result.stats.validRows = 1;
    } else {
      result.errors.push("Le JSON doit contenir un objet ou un tableau");
      return result;
    }

    result.success = true;
    return result;
  } catch (error) {
    result.errors.push(`Erreur de parsing JSON: ${error instanceof Error ? error.message : "Erreur inconnue"}`);
    return result;
  }
}

// Lire un fichier comme texte avec gestion robuste de l'encodage.
// - Si un encodage est imposé (ex. "windows-1252"), il est utilisé tel quel.
// - Sinon : décodage UTF-8 strict ; si le fichier n'est pas de l'UTF-8 valide
//   (cas typique d'un CSV enregistré par Excel FR sous Windows), repli
//   automatique sur Windows-1252 pour éviter les caractères de
//   remplacement (U+FFFD) à la place des accents.
async function readFileAsText(file: File, encoding?: string): Promise<string> {
  let buffer: ArrayBuffer;
  try {
    buffer = await readFileAsArrayBuffer(file);
  } catch {
    throw new Error("Erreur de lecture du fichier");
  }

  const bytes = new Uint8Array(buffer);
  const forced = encoding?.trim().toLowerCase();

  if (forced && forced !== "utf-8" && forced !== "utf8") {
    try {
      return new TextDecoder(forced).decode(bytes);
    } catch {
      throw new Error(`Encodage non supporté : ${encoding}`);
    }
  }

  try {
    // fatal: true → lève une erreur sur toute séquence UTF-8 invalide.
    // Le BOM UTF-8 éventuel est retiré automatiquement par TextDecoder.
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    if (forced) {
      throw new Error("Le fichier n'est pas encodé en UTF-8 valide");
    }
    return new TextDecoder("windows-1252").decode(bytes);
  }
}

function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  if (typeof file.arrayBuffer === "function") {
    return file.arrayBuffer();
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result instanceof ArrayBuffer) {
        resolve(reader.result);
      } else {
        reject(new Error("Impossible de lire le fichier"));
      }
    };
    reader.onerror = () => reject(new Error("Erreur de lecture du fichier"));
    reader.readAsArrayBuffer(file);
  });
}

// Valider les données importées selon le type
export function validateImportData(
  data: any[],
  type: "produits" | "commandes" | "clients" | "boutiques"
): { valid: any[]; invalid: any[]; errors: string[] } {
  const valid: any[] = [];
  const invalid: any[] = [];
  const errors: string[] = [];

  data.forEach((row, index) => {
    const rowErrors: string[] = [];

    switch (type) {
      case "produits":
        if (!row.nom || !row.nom.trim()) {
          rowErrors.push("Le nom est requis");
        }
        if (!row.prix || isNaN(parseFloat(row.prix))) {
          rowErrors.push("Le prix doit être un nombre valide");
        }
        if (row.stock && isNaN(parseInt(row.stock))) {
          rowErrors.push("Le stock doit être un nombre entier");
        }
        break;

      case "commandes":
        if (!row.numero || !row.numero.trim()) {
          rowErrors.push("Le numéro de commande est requis");
        }
        if (!row.client || !row.client.trim()) {
          rowErrors.push("Le nom du client est requis");
        }
        if (!row.montant || isNaN(parseFloat(row.montant))) {
          rowErrors.push("Le montant doit être un nombre valide");
        }
        break;

      case "clients":
        if (!row.nom || !row.nom.trim()) {
          rowErrors.push("Le nom est requis");
        }
        if (!row.email || !isValidEmail(row.email)) {
          rowErrors.push("L'email doit être valide");
        }
        break;

      case "boutiques":
        if (!row.nom || !row.nom.trim()) {
          rowErrors.push("Le nom de la boutique est requis");
        }
        if (!row.ville || !row.ville.trim()) {
          rowErrors.push("La ville est requise");
        }
        break;
    }

    if (rowErrors.length > 0) {
      invalid.push(row);
      errors.push(`Ligne ${index + 2}: ${rowErrors.join(", ")}`);
    } else {
      valid.push(row);
    }
  });

  return { valid, invalid, errors };
}

// Valider un email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Détecter le type de fichier
export function detectFileType(file: File): "csv" | "excel" | "json" | "unknown" {
  const extension = file.name.split(".").pop()?.toLowerCase();

  switch (extension) {
    case "csv":
    case "txt":
      return "csv";
    case "xls":
    case "xlsx":
      return "excel";
    case "json":
      return "json";
    default:
      return "unknown";
  }
}

// Générer un template CSV
export function generateCSVTemplate(type: "produits" | "commandes" | "clients" | "boutiques"): string {
  let headers: string[] = [];
  let exampleRow: string[] = [];

  switch (type) {
    case "produits":
      headers = ["id", "nom", "categorie", "prix", "stock", "description", "statut"];
      exampleRow = [
        "PROD001",
        "Ensemble Bazin",
        "Vêtements",
        "85000",
        "50",
        "Ensemble traditionnel en bazin riche",
        "actif"
      ];
      break;

    case "commandes":
      headers = ["numero", "client", "email", "montant", "date", "statut_paiement", "statut_livraison"];
      exampleRow = [
        "CMD-2026-001",
        "Fatou Diallo",
        "fatou@example.com",
        "125000",
        "2026-05-22",
        "payé",
        "en_preparation"
      ];
      break;

    case "clients":
      headers = ["nom", "prenom", "email", "telephone", "adresse", "ville", "pays"];
      exampleRow = [
        "Diallo",
        "Fatou",
        "fatou@example.com",
        "+225 07 12 34 56 78",
        "Cocody Angré",
        "Abidjan",
        "Côte d'Ivoire"
      ];
      break;

    case "boutiques":
      headers = ["nom", "adresse", "ville", "telephone", "email", "gerant", "horaires"];
      exampleRow = [
        "IPPOO Plateau",
        "Avenue Chardy",
        "Abidjan",
        "+225 27 20 12 34 56",
        "plateau@ippoo.com",
        "Marie Kouassi",
        "Lun-Sam 9h-19h"
      ];
      break;
  }

  // Construire le CSV avec BOM UTF-8
  return "\uFEFF" + headers.join(";") + "\n" + exampleRow.join(";");
}

// Télécharger un template
export function downloadTemplate(type: "produits" | "commandes" | "clients" | "boutiques") {
  const csv = generateCSVTemplate(type);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `template_${type}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
