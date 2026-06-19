import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Activity,
  Filter,
  Download,
  User,
  Eye,
  Edit,
  Trash2,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Info,
  FileText,
  FileSpreadsheet,
} from "lucide-react";
import {
  exportToCSV,
  exportToExcel,
  exportToJSON,
  generateFilename,
} from "../../utils/export";

interface AuditLog {
  id: string;
  timestamp: string;
  user: {
    name: string;
    email: string;
    avatar?: string;
  };
  action: "create" | "edit" | "delete" | "login" | "logout" | "view" | "export" | "import";
  entity: "produit" | "commande" | "client" | "boutique" | "contenu" | "utilisateur" | "système";
  entityName: string;
  details: string;
  ipAddress: string;
  status: "success" | "error" | "warning" | "info";
}

export function AdminAudit() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filterUser, setFilterUser] = React.useState("all");
  const [filterAction, setFilterAction] = React.useState("all");
  const [filterEntity, setFilterEntity] = React.useState("all");
  const [filterStatus, setFilterStatus] = React.useState("all");
  const [dateRange, setDateRange] = React.useState("7days");
  const [showExportMenu, setShowExportMenu] = React.useState(false);

  const auditLogs: AuditLog[] = [
    {
      id: "AUD-001",
      timestamp: "2026-05-22T14:32:15",
      user: {
        name: "Sophie Martin",
        email: "sophie@ippoo.com",
      },
      action: "edit",
      entity: "produit",
      entityName: "Ensemble Bazin Riche Terracotta",
      details: "Modification du prix de 85000 &agrave; 89000 FCFA",
      ipAddress: "192.168.1.45",
      status: "success",
    },
    {
      id: "AUD-002",
      timestamp: "2026-05-22T14:15:32",
      user: {
        name: "Admin Principal",
        email: "admin@ippoo.com",
      },
      action: "delete",
      entity: "contenu",
      entityName: "Brouillon Article Test",
      details: "Suppression d'un article en brouillon",
      ipAddress: "192.168.1.12",
      status: "success",
    },
    {
      id: "AUD-003",
      timestamp: "2026-05-22T13:48:20",
      user: {
        name: "Jean Kouassi",
        email: "jean@ippoo.com",
      },
      action: "create",
      entity: "commande",
      entityName: "CMD-2026-1234",
      details: "Nouvelle commande cr&eacute;&eacute;e manuellement",
      ipAddress: "192.168.1.78",
      status: "success",
    },
    {
      id: "AUD-004",
      timestamp: "2026-05-22T12:20:10",
      user: {
        name: "Sophie Martin",
        email: "sophie@ippoo.com",
      },
      action: "import",
      entity: "produit",
      entityName: "Import produits Mai 2026",
      details: "Import de 45 produits depuis fichier CSV",
      ipAddress: "192.168.1.45",
      status: "success",
    },
    {
      id: "AUD-005",
      timestamp: "2026-05-22T11:55:42",
      user: {
        name: "Admin Principal",
        email: "admin@ippoo.com",
      },
      action: "edit",
      entity: "boutique",
      entityName: "Boutique Cocody",
      details: "Modification des horaires d'ouverture",
      ipAddress: "192.168.1.12",
      status: "success",
    },
    {
      id: "AUD-006",
      timestamp: "2026-05-22T11:30:15",
      user: {
        name: "Jean Kouassi",
        email: "jean@ippoo.com",
      },
      action: "export",
      entity: "commande",
      entityName: "Export commandes Mai",
      details: "Export de 234 commandes au format Excel",
      ipAddress: "192.168.1.78",
      status: "success",
    },
    {
      id: "AUD-007",
      timestamp: "2026-05-22T10:15:30",
      user: {
        name: "Sophie Martin",
        email: "sophie@ippoo.com",
      },
      action: "login",
      entity: "système",
      entityName: "Connexion au back office",
      details: "Connexion r&eacute;ussie",
      ipAddress: "192.168.1.45",
      status: "success",
    },
    {
      id: "AUD-008",
      timestamp: "2026-05-22T09:42:18",
      user: {
        name: "Test User",
        email: "test@example.com",
      },
      action: "login",
      entity: "système",
      entityName: "Tentative de connexion",
      details: "&Eacute;chec - Mot de passe incorrect",
      ipAddress: "45.123.67.89",
      status: "error",
    },
    {
      id: "AUD-009",
      timestamp: "2026-05-22T09:12:05",
      user: {
        name: "Admin Principal",
        email: "admin@ippoo.com",
      },
      action: "create",
      entity: "utilisateur",
      entityName: "Sophie Martin",
      details: "Nouvel utilisateur cr&eacute;&eacute; avec r&ocirc;le &Eacute;diteur",
      ipAddress: "192.168.1.12",
      status: "success",
    },
    {
      id: "AUD-010",
      timestamp: "2026-05-22T08:45:22",
      user: {
        name: "Admin Principal",
        email: "admin@ippoo.com",
      },
      action: "login",
      entity: "système",
      entityName: "Connexion au back office",
      details: "Connexion r&eacute;ussie",
      ipAddress: "192.168.1.12",
      status: "success",
    },
    {
      id: "AUD-011",
      timestamp: "2026-05-21T18:30:45",
      user: {
        name: "Jean Kouassi",
        email: "jean@ippoo.com",
      },
      action: "logout",
      entity: "système",
      entityName: "D&eacute;connexion",
      details: "D&eacute;connexion normale",
      ipAddress: "192.168.1.78",
      status: "success",
    },
    {
      id: "AUD-012",
      timestamp: "2026-05-21T17:15:30",
      user: {
        name: "Jean Kouassi",
        email: "jean@ippoo.com",
      },
      action: "view",
      entity: "commande",
      entityName: "CMD-2026-1180",
      details: "Consultation des d&eacute;tails de la commande",
      ipAddress: "192.168.1.78",
      status: "info",
    },
  ];

  const stats = [
    {
      label: "Actions aujourd'hui",
      value: "234",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Connexions r&eacute;ussies",
      value: "45",
      icon: LogIn,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Erreurs d&eacute;tect&eacute;es",
      value: "3",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      label: "Utilisateurs actifs",
      value: "12",
      icon: User,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const getActionIcon = (action: AuditLog["action"]) => {
    switch (action) {
      case "create":
        return Plus;
      case "edit":
        return Edit;
      case "delete":
        return Trash2;
      case "login":
        return LogIn;
      case "logout":
        return LogOut;
      case "view":
        return Eye;
      case "export":
        return Download;
      case "import":
        return RefreshCw;
      default:
        return Activity;
    }
  };

  const getActionColor = (action: AuditLog["action"]) => {
    switch (action) {
      case "create":
        return "text-green-600 bg-green-50";
      case "edit":
        return "text-blue-600 bg-blue-50";
      case "delete":
        return "text-red-600 bg-red-50";
      case "login":
        return "text-purple-600 bg-purple-50";
      case "logout":
        return "text-gray-600 bg-gray-50";
      case "view":
        return "text-cyan-600 bg-cyan-50";
      case "export":
      case "import":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: AuditLog["status"]) => {
    switch (status) {
      case "success":
        return CheckCircle;
      case "error":
        return XCircle;
      case "warning":
        return AlertCircle;
      case "info":
        return Info;
      default:
        return Info;
    }
  };

  const getStatusColor = (status: AuditLog["status"]) => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "error":
        return "text-red-600";
      case "warning":
        return "text-orange-600";
      case "info":
        return "text-blue-600";
      default:
        return "text-gray-600";
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  };

  const filteredLogs = auditLogs.filter((log) => {
    if (searchTerm && !log.entityName.toLowerCase().includes(searchTerm.toLowerCase()) && !log.user.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (filterUser !== "all" && log.user.email !== filterUser) {
      return false;
    }
    if (filterAction !== "all" && log.action !== filterAction) {
      return false;
    }
    if (filterEntity !== "all" && log.entity !== filterEntity) {
      return false;
    }
    if (filterStatus !== "all" && log.status !== filterStatus) {
      return false;
    }
    return true;
  });

  const handleExport = (format: "csv" | "excel" | "json") => {
    const data = filteredLogs.map(log => ({
      ID: log.id,
      "Date/Heure": log.timestamp,
      Utilisateur: log.user.name,
      Email: log.user.email,
      Action: log.action,
      "Entité": log.entity,
      "Nom entité": log.entityName,
      "Détails": log.details,
      "Adresse IP": log.ipAddress,
      Statut: log.status,
    }));

    const filename = generateFilename("audit");

    switch (format) {
      case "csv":
        exportToCSV(data, filename);
        break;
      case "excel":
        exportToExcel(data, filename, "Audit Logs");
        break;
      case "json":
        exportToJSON(data, filename);
        break;
    }

    setShowExportMenu(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Journal d'audit
          </h1>
          <p className="text-gray-600 mt-1">
            Historique complet des actions et &eacute;v&eacute;nements syst&egrave;me
          </p>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
          >
            <Download className="w-4 h-4" />
            Exporter les logs
          </button>
          {showExportMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden z-10">
              <button
                onClick={() => handleExport("csv")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileText size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">CSV</span>
              </button>
              <button
                onClick={() => handleExport("excel")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileSpreadsheet size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">Excel</span>
              </button>
              <button
                onClick={() => handleExport("json")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileText size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">JSON</span>
              </button>
            </div>
          )}
        </div>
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
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filtres</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Recherche */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
              />
            </div>
          </div>

          {/* Filtre utilisateur */}
          <select
            value={filterUser}
            onChange={(e) => setFilterUser(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option value="all">Tous les utilisateurs</option>
            <option value="admin@ippoo.com">Admin Principal</option>
            <option value="sophie@ippoo.com">Sophie Martin</option>
            <option value="jean@ippoo.com">Jean Kouassi</option>
          </select>

          {/* Filtre action */}
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option value="all">Toutes les actions</option>
            <option value="create">Cr&eacute;ation</option>
            <option value="edit">&Eacute;dition</option>
            <option value="delete">Suppression</option>
            <option value="login">Connexion</option>
            <option value="logout">D&eacute;connexion</option>
            <option value="view">Consultation</option>
            <option value="export">Export</option>
            <option value="import">Import</option>
          </select>

          {/* Filtre entité */}
          <select
            value={filterEntity}
            onChange={(e) => setFilterEntity(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option value="all">Toutes les entit&eacute;s</option>
            <option value="produit">Produit</option>
            <option value="commande">Commande</option>
            <option value="client">Client</option>
            <option value="boutique">Boutique</option>
            <option value="contenu">Contenu</option>
            <option value="utilisateur">Utilisateur</option>
            <option value="système">Syst&egrave;me</option>
          </select>

          {/* Période */}
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option value="today">Aujourd'hui</option>
            <option value="7days">7 derniers jours</option>
            <option value="30days">30 derniers jours</option>
            <option value="90days">90 derniers jours</option>
            <option value="all">Tout l'historique</option>
          </select>
        </div>
      </div>

      {/* Tableau des logs */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date &amp; Heure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entit&eacute;
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  D&eacute;tails
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLogs.map((log, index) => {
                const ActionIcon = getActionIcon(log.action);
                const StatusIcon = getStatusIcon(log.status);
                return (
                  <motion.tr
                    key={log.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1 text-sm text-gray-900">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          {formatDate(log.timestamp)}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                          <Clock className="w-3 h-3 text-gray-400" />
                          {formatTime(log.timestamp)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4523A] to-[#E8A830] flex items-center justify-center text-white text-sm font-semibold">
                          {log.user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {log.user.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {log.user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getActionColor(
                          log.action
                        )}`}
                      >
                        <ActionIcon className="w-3 h-3" />
                        {log.action === "create" && "Cr&eacute;ation"}
                        {log.action === "edit" && "&Eacute;dition"}
                        {log.action === "delete" && "Suppression"}
                        {log.action === "login" && "Connexion"}
                        {log.action === "logout" && "D&eacute;connexion"}
                        {log.action === "view" && "Consultation"}
                        {log.action === "export" && "Export"}
                        {log.action === "import" && "Import"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {log.entityName}
                      </div>
                      <div className="text-xs text-gray-500 capitalize">
                        {log.entity}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600 max-w-md">
                        {log.details}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                      {log.ipAddress}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusIcon
                        className={`w-5 h-5 ${getStatusColor(log.status)}`}
                      />
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Message si aucun résultat */}
        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              Aucun log ne correspond aux filtres s&eacute;lectionn&eacute;s
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Affichage de {filteredLogs.length} logs sur {auditLogs.length} au total
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Pr&eacute;c&eacute;dent
          </button>
          <button className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors">
            1
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            2
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            3
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
}
