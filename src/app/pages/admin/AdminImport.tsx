import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Upload,
  Download,
  FileText,
  CheckCircle,
  AlertCircle,
  XCircle,
  Clock,
  Package,
  Users,
  ShoppingCart,
  Store,
  FileSpreadsheet,
  Database,
  RefreshCw,
  X,
  AlertTriangle,
  Info,
} from "lucide-react";
import {
  parseCSV,
  parseJSON,
  detectFileType,
  validateImportData,
  downloadTemplate,
  type ImportResult,
} from "../../utils/import";
import { useToast } from "../../contexts/ToastContext";

type ImportType = "produits" | "commandes" | "clients" | "boutiques";
type ImportStatus = "En attente" | "En cours" | "Terminé" | "Erreur";

interface ImportHistory {
  id: number;
  type: ImportType;
  fileName: string;
  date: string;
  records: number;
  success: number;
  errors: number;
  status: ImportStatus;
  user: string;
}

export function AdminImport() {
  const toast = useToast();
  const [selectedType, setSelectedType] = React.useState<ImportType>("produits");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isImporting, setIsImporting] = React.useState(false);
  const [importResult, setImportResult] = React.useState<ImportResult | null>(null);
  const [showResultModal, setShowResultModal] = React.useState(false);
  const [history, setHistory] = React.useState<ImportHistory[]>([
    {
      id: 1,
      type: "produits",
      fileName: "produits_mai_2026.csv",
      date: "22 Mai 2026, 14:30",
      records: 150,
      success: 148,
      errors: 2,
      status: "Terminé",
      user: "Admin IPPOO",
    },
    {
      id: 2,
      type: "clients",
      fileName: "nouveaux_clients_mai.csv",
      date: "20 Mai 2026, 10:15",
      records: 89,
      success: 89,
      errors: 0,
      status: "Terminé",
      user: "Koffi Mensah",
    },
    {
      id: 3,
      type: "commandes",
      fileName: "commandes_avril_2026.csv",
      date: "18 Mai 2026, 16:45",
      records: 234,
      success: 230,
      errors: 4,
      status: "Terminé",
      user: "Admin IPPOO",
    },
    {
      id: 4,
      type: "boutiques",
      fileName: "boutiques_partenaires.csv",
      date: "15 Mai 2026, 09:20",
      records: 12,
      success: 12,
      errors: 0,
      status: "Terminé",
      user: "Fatou Ba",
    },
    {
      id: 5,
      type: "produits",
      fileName: "catalogue_complet_Q2.csv",
      date: "10 Mai 2026, 11:30",
      records: 1247,
      success: 1235,
      errors: 12,
      status: "Terminé",
      user: "Admin IPPOO",
    },
  ]);

  const importTypes = [
    {
      type: "produits" as ImportType,
      label: "Produits",
      icon: Package,
      color: "#D4523A",
      description: "Importer des produits avec prix, stock, images et cat&eacute;gories",
    },
    {
      type: "commandes" as ImportType,
      label: "Commandes",
      icon: ShoppingCart,
      color: "#0066FF",
      description: "Importer l'historique des commandes et transactions",
    },
    {
      type: "clients" as ImportType,
      label: "Clients",
      icon: Users,
      color: "#10B981",
      description: "Importer les donn&eacute;es clients (noms, emails, t&eacute;l&eacute;phones)",
    },
    {
      type: "boutiques" as ImportType,
      label: "Boutiques",
      icon: Store,
      color: "#F59E0B",
      description: "Importer les boutiques partenaires et leurs informations",
    },
  ];

  const stats = [
    {
      label: "Imports r&eacute;ussis",
      value: history.filter((h) => h.status === "Terminé").length,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Total enregistrements",
      value: history.reduce((sum, h) => sum + h.success, 0).toLocaleString("fr-FR"),
      icon: Database,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Erreurs",
      value: history.reduce((sum, h) => sum + h.errors, 0),
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      label: "Dernier import",
      value: history[0]?.date.split(",")[0] || "N/A",
      icon: Clock,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    const fileType = detectFileType(file);

    if (fileType === "unknown") {
      toast.error("Type de fichier non supporté. Veuillez utiliser CSV ou JSON.");
      return;
    }

    if (fileType === "excel") {
      toast.warning("Les fichiers Excel doivent être exportés en CSV avant l'import.");
      return;
    }

    setSelectedFile(file);
  };

  const handleImport = async () => {
    if (!selectedFile) return;

    setIsImporting(true);
    setImportResult(null);

    try {
      const fileType = detectFileType(selectedFile);
      let result: ImportResult;

      if (fileType === "csv") {
        result = await parseCSV(selectedFile, {
          delimiter: "auto",
          hasHeader: true,
          skipEmptyLines: true,
          trimValues: true,
        });
      } else if (fileType === "json") {
        result = await parseJSON(selectedFile);
      } else {
        throw new Error("Type de fichier non supporté");
      }

      // Validation spécifique au type d'import
      if (result.success && result.data.length > 0) {
        const validation = validateImportData(result.data, selectedType);

        result.stats.validRows = validation.valid.length;
        result.stats.invalidRows = validation.invalid.length;
        result.errors = [...result.errors, ...validation.errors];
        result.data = validation.valid;

        if (validation.valid.length === 0) {
          result.success = false;
          result.errors.push("Aucune donn&eacute;e valide trouv&eacute;e dans le fichier");
        }
      }

      setImportResult(result);
      setShowResultModal(true);

      // Si l'import a réussi, ajouter à l'historique
      if (result.success && result.data.length > 0) {
        const newHistoryEntry: ImportHistory = {
          id: history.length + 1,
          type: selectedType,
          fileName: selectedFile.name,
          date: new Date().toLocaleString("fr-FR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          records: result.stats.totalRows,
          success: result.stats.validRows,
          errors: result.stats.invalidRows,
          status: "Terminé",
          user: "Admin IPPOO",
        };
        setHistory([newHistoryEntry, ...history]);
      }
    } catch (error) {
      setImportResult({
        success: false,
        data: [],
        errors: [error instanceof Error ? error.message : "Erreur inconnue"],
        warnings: [],
        stats: {
          totalRows: 0,
          validRows: 0,
          invalidRows: 0,
        },
      });
      setShowResultModal(true);
    } finally {
      setIsImporting(false);
    }
  };

  const handleDownloadTemplate = (type: ImportType) => {
    downloadTemplate(type);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const getStatusIcon = (status: ImportStatus) => {
    switch (status) {
      case "Terminé":
        return CheckCircle;
      case "En cours":
        return RefreshCw;
      case "Erreur":
        return XCircle;
      default:
        return Clock;
    }
  };

  const getStatusColor = (status: ImportStatus) => {
    switch (status) {
      case "Terminé":
        return "text-green-600 bg-green-50";
      case "En cours":
        return "text-blue-600 bg-blue-50";
      case "Erreur":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Import de donn&eacute;es</h1>
        <p className="text-gray-600 mt-1">
          Importez vos donn&eacute;es depuis des fichiers CSV ou JSON
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sélection du type d'import */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Type d'import
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {importTypes.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedType === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? "border-[#D4523A] bg-[#D4523A]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon
                    className="w-5 h-5"
                    style={{ color: isSelected ? item.color : "#6B7280" }}
                  />
                  <span className="font-semibold text-gray-900">{item.label}</span>
                </div>
                <p className="text-xs text-gray-600" dangerouslySetInnerHTML={{ __html: item.description }} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Zone d'upload */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Fichier &agrave; importer
          </h2>
          <button
            onClick={() => handleDownloadTemplate(selectedType)}
            className="flex items-center gap-2 px-4 py-2 text-[#D4523A] border border-[#D4523A] rounded-lg hover:bg-[#D4523A]/5 transition-colors"
          >
            <Download className="w-4 h-4" />
            T&eacute;l&eacute;charger le mod&egrave;le
          </button>
        </div>

        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            isDragging
              ? "border-[#D4523A] bg-[#D4523A]/5"
              : "border-gray-300 hover:border-gray-400"
          }`}
        >
          {selectedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <FileText className="w-12 h-12 text-[#D4523A]" />
                <div className="text-left">
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <button
                onClick={handleImport}
                disabled={isImporting}
                className="px-6 py-3 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
              >
                {isImporting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Import en cours...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Lancer l'import
                  </>
                )}
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-semibold text-gray-900 mb-2">
                Glissez-d&eacute;posez votre fichier ici
              </p>
              <p className="text-sm text-gray-600 mb-4">
                ou cliquez pour s&eacute;lectionner un fichier
              </p>
              <input
                type="file"
                accept=".csv,.json,.txt"
                onChange={handleFileInputChange}
                className="hidden"
                id="file-input"
              />
              <label
                htmlFor="file-input"
                className="inline-block px-6 py-3 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors cursor-pointer"
              >
                S&eacute;lectionner un fichier
              </label>
              <p className="text-xs text-gray-500 mt-4">
                Formats accept&eacute;s : CSV, JSON (max 10 MB)
              </p>
            </>
          )}
        </div>
      </div>

      {/* Historique des imports */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Historique des imports
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fichier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Enregistrements
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {history.map((item) => {
                const Icon = importTypes.find((t) => t.type === item.type)?.icon || FileSpreadsheet;
                const StatusIcon = getStatusIcon(item.status);
                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-900 capitalize">
                          {item.type}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {item.fileName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {item.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>
                        <div className="font-semibold">{item.success.toLocaleString("fr-FR")}</div>
                        {item.errors > 0 && (
                          <div className="text-xs text-red-600">
                            {item.errors} erreur{item.errors > 1 ? "s" : ""}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {item.user}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de résultat */}
      {showResultModal && importResult && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                R&eacute;sultat de l'import
              </h2>
              <button
                onClick={() => setShowResultModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
              {/* Statut global */}
              <div
                className={`p-4 rounded-lg mb-6 ${
                  importResult.success ? "bg-green-50" : "bg-red-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  {importResult.success ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <p
                      className={`font-semibold ${
                        importResult.success ? "text-green-900" : "text-red-900"
                      }`}
                    >
                      {importResult.success
                        ? "Import r&eacute;ussi"
                        : "&Eacute;chec de l'import"}
                    </p>
                    <p
                      className={`text-sm ${
                        importResult.success ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {importResult.stats.validRows} enregistrement
                      {importResult.stats.validRows > 1 ? "s" : ""} import&eacute;
                      {importResult.stats.validRows > 1 ? "s" : ""}
                      {importResult.stats.invalidRows > 0 &&
                        `, ${importResult.stats.invalidRows} erreur${
                          importResult.stats.invalidRows > 1 ? "s" : ""
                        }`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Statistiques */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-900">
                    {importResult.stats.totalRows}
                  </p>
                  <p className="text-xs text-blue-700">Lignes lues</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-900">
                    {importResult.stats.validRows}
                  </p>
                  <p className="text-xs text-green-700">Valides</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-2xl font-bold text-red-900">
                    {importResult.stats.invalidRows}
                  </p>
                  <p className="text-xs text-red-700">Erreurs</p>
                </div>
              </div>

              {/* Erreurs */}
              {importResult.errors.length > 0 && (
                <div className="mb-6">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-red-900 mb-3">
                    <AlertCircle className="w-4 h-4" />
                    Erreurs ({importResult.errors.length})
                  </h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {importResult.errors.map((error, index) => (
                      <div
                        key={index}
                        className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800"
                      >
                        {error}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Avertissements */}
              {importResult.warnings.length > 0 && (
                <div className="mb-6">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-orange-900 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    Avertissements ({importResult.warnings.length})
                  </h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {importResult.warnings.map((warning, index) => (
                      <div
                        key={index}
                        className="p-3 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-800"
                      >
                        {warning}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Aperçu des données */}
              {importResult.success && importResult.data.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                    <Info className="w-4 h-4" />
                    Aper&ccedil;u des donn&eacute;es (5 premi&egrave;res lignes)
                  </h3>
                  <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-xs">
                      <thead className="bg-gray-50">
                        <tr>
                          {Object.keys(importResult.data[0]).map((key) => (
                            <th
                              key={key}
                              className="px-3 py-2 text-left font-medium text-gray-700"
                            >
                              {key}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {importResult.data.slice(0, 5).map((row, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            {Object.values(row).map((value: any, i) => (
                              <td key={i} className="px-3 py-2 text-gray-900">
                                {String(value)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowResultModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Fermer
              </button>
              {importResult.success && (
                <button className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors">
                  Valider l'import
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
