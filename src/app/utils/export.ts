/**
 * Utilitaires d'export de données
 * Formats supportés: CSV, Excel, JSON, PDF
 * Encodage : tous les fichiers générés sont en UTF-8 (avec BOM pour Excel).
 */

// BOM UTF-8 : indispensable pour qu'Excel (Windows / FR) détecte l'UTF-8
// au lieu de Windows-1252 (sinon chaque lettre accentuée s'affiche
// sous forme de deux caractères parasites).
const UTF8_BOM = "\uFEFF";

// Échapper le texte injecté dans du HTML (évite de casser le document
// avec des caractères comme <, > ou &).
function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Envelopper un tableau HTML dans un document Excel déclaré en UTF-8
function buildExcelHtml(tableHtml: string, sheetName: string): string {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta charset="UTF-8">
  <!--[if gte mso 9]>
  <xml>
    <x:ExcelWorkbook>
      <x:ExcelWorksheets>
        <x:ExcelWorksheet>
          <x:Name>${escapeHtml(sheetName)}</x:Name>
          <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
        </x:ExcelWorksheet>
      </x:ExcelWorksheets>
    </x:ExcelWorkbook>
  </xml>
  <![endif]-->
</head>
<body>
${tableHtml}
</body>
</html>`;
}

// Export CSV
export function exportToCSV(data: any[], filename: string, headers?: string[]) {
  if (!data || data.length === 0) {
    console.warn("Aucune donnée à exporter");
    return;
  }

  // Extraire les en-têtes si non fournis
  const csvHeaders = headers || Object.keys(data[0]);

  // Construire le contenu CSV
  const csvContent = [
    // En-têtes
    csvHeaders.join(";"),
    // Lignes de données
    ...data.map(row =>
      csvHeaders.map(header => {
        const value = row[header] ?? "";
        // Échapper les guillemets et les virgules
        const escaped = String(value).replace(/"/g, '""');
        return escaped.includes(";") || escaped.includes("\n") || escaped.includes('"')
          ? `"${escaped}"`
          : escaped;
      }).join(";")
    )
  ].join("\n");

  // Ajouter le BOM UTF-8 pour Excel
  const blob = new Blob([UTF8_BOM + csvContent], { type: "text/csv;charset=utf-8;" });
  downloadBlob(blob, `${filename}.csv`);
}

// Export Excel (format compatible)
export function exportToExcel(data: any[], filename: string, sheetName: string = "Feuille1") {
  if (!data || data.length === 0) {
    console.warn("Aucune donnée à exporter");
    return;
  }

  const headers = Object.keys(data[0]);

  // Créer un tableau HTML qui sera interprété comme Excel
  const table = `<table>
  <thead>
    <tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
  </thead>
  <tbody>
${data.map(row => `    <tr>${headers.map(h => `<td>${escapeHtml(row[h])}</td>`).join("")}</tr>`).join("\n")}
  </tbody>
</table>`;

  const html = buildExcelHtml(table, sheetName);
  const blob = new Blob([UTF8_BOM + html], { type: "application/vnd.ms-excel;charset=utf-8" });
  downloadBlob(blob, `${filename}.xls`);
}

// Export JSON
export function exportToJSON(data: any, filename: string, pretty: boolean = true) {
  const json = pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  downloadBlob(blob, `${filename}.json`);
}

// Export texte
export function exportToText(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  downloadBlob(blob, `${filename}.txt`);
}

// Générer un PDF simple (nécessite une bibliothèque pour plus avancé)
export function exportToPDF(content: string, filename: string) {
  // Pour un vrai PDF, il faudrait utiliser jsPDF ou pdfmake
  // Ici on crée un HTML imprimable
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Veuillez autoriser les pop-ups pour exporter en PDF");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtml(filename)}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        @media print {
          button { display: none; }
        }
      </style>
    </head>
    <body>
      ${content}
      <br>
      <button onclick="window.print()">Imprimer / Sauvegarder en PDF</button>
    </body>
    </html>
  `);
  printWindow.document.close();
}

// Fonction helper pour télécharger un blob
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Exporter un tableau HTML vers Excel
export function exportTableToExcel(tableId: string, filename: string) {
  const table = document.getElementById(tableId);
  if (!table) {
    console.error(`Table avec l'id "${tableId}" non trouvée`);
    return;
  }

  // Le tableau brut n'a pas de déclaration d'encodage : on l'enveloppe
  // dans un document UTF-8 + BOM pour qu'Excel lise correctement les accents.
  const html = buildExcelHtml(table.outerHTML, filename);
  const blob = new Blob([UTF8_BOM + html], { type: "application/vnd.ms-excel;charset=utf-8" });
  downloadBlob(blob, `${filename}.xls`);
}

// Formater les données pour l'export
export function formatDataForExport(data: any[], type: "products" | "orders" | "clients" | "analytics") {
  switch (type) {
    case "products":
      return data.map(p => ({
        ID: p.id,
        Nom: p.name,
        Catégorie: p.category,
        Prix: p.price,
        Stock: p.stock,
        Ventes: p.sales,
        Statut: p.status,
      }));

    case "orders":
      return data.map(o => ({
        "Numéro": o.orderNumber,
        Client: o.customer,
        Date: o.date,
        Montant: o.amount,
        "Statut paiement": o.paymentStatus,
        "Statut livraison": o.deliveryStatus,
      }));

    case "clients":
      return data.map(c => ({
        Nom: c.name,
        Email: c.email,
        Téléphone: c.phone,
        Ville: c.city,
        "Nombre de commandes": c.orders,
        "Total dépensé": c.totalSpent,
      }));

    case "analytics":
      return data.map(a => ({
        Période: a.period,
        Ventes: a.sales,
        Commandes: a.orders,
        Clients: a.clients,
        "Taux de conversion": a.conversion,
      }));

    default:
      return data;
  }
}

// Générer un nom de fichier avec timestamp
export function generateFilename(prefix: string, extension: string = "") {
  const date = new Date();
  const timestamp = date.toISOString().slice(0, 10).replace(/-/g, "");
  const time = date.toTimeString().slice(0, 5).replace(/:/g, "");
  const ext = extension ? `.${extension}` : "";
  return `${prefix}_${timestamp}_${time}${ext}`;
}
