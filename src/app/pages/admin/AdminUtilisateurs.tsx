import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Users,
  Shield,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  X,
} from "lucide-react";
import { useToast } from "../../contexts/ToastContext";

type UserRole = "Administrateur" | "Éditeur" | "Vendeur" | "Client";
type UserStatus = "Actif" | "Inactif" | "Suspendu";

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: UserRole;
  statut: UserStatus;
  dateInscription: string;
  derniereConnexion: string;
  commandes?: number;
  totalDepense?: number;
  avatar?: string;
}

const initialUsers: User[] = [
    {
      id: 1,
      nom: "Diallo",
      prenom: "Aminata",
      email: "aminata.diallo@email.com",
      telephone: "+225 07 12 34 56 78",
      role: "Administrateur",
      statut: "Actif",
      dateInscription: "15 Jan 2024",
      derniereConnexion: "22 Mai 2026, 14:30",
    },
    {
      id: 2,
      nom: "Kouassi",
      prenom: "Marie",
      email: "marie.kouassi@email.com",
      telephone: "+225 07 23 45 67 89",
      role: "Éditeur",
      statut: "Actif",
      dateInscription: "20 F&eacute;v 2024",
      derniereConnexion: "22 Mai 2026, 12:15",
    },
    {
      id: 3,
      nom: "Traor&eacute;",
      prenom: "Ibrahim",
      email: "ibrahim.traore@email.com",
      telephone: "+225 07 34 56 78 90",
      role: "Vendeur",
      statut: "Actif",
      dateInscription: "10 Mar 2024",
      derniereConnexion: "22 Mai 2026, 10:45",
    },
    {
      id: 4,
      nom: "Ba",
      prenom: "Fatou",
      email: "fatou.ba@email.com",
      telephone: "+225 07 45 67 89 01",
      role: "Client",
      statut: "Actif",
      dateInscription: "05 Avr 2024",
      derniereConnexion: "21 Mai 2026, 18:20",
      commandes: 23,
      totalDepense: 1450000,
    },
    {
      id: 5,
      nom: "Kon&eacute;",
      prenom: "Moussa",
      email: "moussa.kone@email.com",
      telephone: "+225 07 56 78 90 12",
      role: "Client",
      statut: "Actif",
      dateInscription: "12 Mai 2024",
      derniereConnexion: "20 Mai 2026, 15:30",
      commandes: 45,
      totalDepense: 3200000,
    },
    {
      id: 6,
      nom: "Sow",
      prenom: "Awa",
      email: "awa.sow@email.com",
      telephone: "+225 07 67 89 01 23",
      role: "Vendeur",
      statut: "Inactif",
      dateInscription: "18 Juin 2024",
      derniereConnexion: "10 Mai 2026, 09:00",
    },
    {
      id: 7,
      nom: "Camara",
      prenom: "Youssouf",
      email: "youssouf.camara@email.com",
      telephone: "+225 07 78 90 12 34",
      role: "Client",
      statut: "Suspendu",
      dateInscription: "22 Juil 2024",
      derniereConnexion: "15 Avr 2026, 11:20",
      commandes: 12,
      totalDepense: 890000,
    },
    {
      id: 8,
      nom: "Sangar&eacute;",
      prenom: "Mariam",
      email: "mariam.sangare@email.com",
      telephone: "+225 07 89 01 23 45",
      role: "Client",
      statut: "Actif",
      dateInscription: "30 Ao&ucirc;t 2024",
      derniereConnexion: "22 Mai 2026, 16:45",
      commandes: 67,
      totalDepense: 5600000,
    },
  ];

export function AdminUtilisateurs() {
  const toast = useToast();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedRole, setSelectedRole] = React.useState<string>("Tous");
  const [selectedStatus, setSelectedStatus] = React.useState<string>("Tous");
  const [users, setUsers] = React.useState<User[]>(initialUsers);

  // États pour le modal d'édition
  const [showEditor, setShowEditor] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [nom, setNom] = React.useState("");
  const [prenom, setPrenom] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [telephone, setTelephone] = React.useState("");
  const [role, setRole] = React.useState<UserRole>("Client");
  const [statut, setStatut] = React.useState<UserStatus>("Actif");

  // États pour le modal de détails
  const [showDetailModal, setShowDetailModal] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);

  const handleNewUser = () => {
    setEditingUser(null);
    setNom("");
    setPrenom("");
    setEmail("");
    setTelephone("");
    setRole("Client");
    setStatut("Actif");
    setShowEditor(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setNom(user.nom);
    setPrenom(user.prenom);
    setEmail(user.email);
    setTelephone(user.telephone);
    setRole(user.role);
    setStatut(user.statut);
    setShowEditor(true);
  };

  const handleSaveUser = () => {
    if (!nom.trim() || !prenom.trim() || !email.trim()) {
      toast.warning("Veuillez remplir tous les champs obligatoires");
      return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timeStr = now.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (editingUser) {
      // Mise à jour
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                nom,
                prenom,
                email,
                telephone,
                role,
                statut,
              }
            : u
        )
      );
      toast.success(`Utilisateur "${prenom} ${nom}" mis à jour avec succès`);
    } else {
      // Création
      const newUser: User = {
        id: Math.max(...users.map((u) => u.id)) + 1,
        nom,
        prenom,
        email,
        telephone,
        role,
        statut,
        dateInscription: dateStr,
        derniereConnexion: `${dateStr}, ${timeStr}`,
        commandes: role === "Client" ? 0 : undefined,
        totalDepense: role === "Client" ? 0 : undefined,
      };
      setUsers([newUser, ...users]);
      toast.success(`Utilisateur "${prenom} ${nom}" créé avec succès`);
    }

    setShowEditor(false);
  };

  const handleDeleteUser = (user: User) => {
    if (
      window.confirm(
        `Êtes-vous sûr de vouloir supprimer l'utilisateur "${user.prenom} ${user.nom}" ?`
      )
    ) {
      setUsers(users.filter((u) => u.id !== user.id));
      toast.success(`Utilisateur "${user.prenom} ${user.nom}" supprimé`);
    }
  };

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setShowDetailModal(true);
  };

  const stats = [
    {
      label: "Total utilisateurs",
      value: users.length,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Utilisateurs actifs",
      value: users.filter((u) => u.statut === "Actif").length,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Administrateurs",
      value: users.filter((u) => u.role === "Administrateur").length,
      icon: Shield,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Clients",
      value: users.filter((u) => u.role === "Client").length,
      icon: ShoppingBag,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.prenom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "Tous" || u.role === selectedRole;
    const matchesStatus = selectedStatus === "Tous" || u.statut === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case "Administrateur":
        return "bg-red-100 text-red-800";
      case "Éditeur":
        return "bg-blue-100 text-blue-800";
      case "Vendeur":
        return "bg-purple-100 text-purple-800";
      case "Client":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case "Actif":
        return "bg-green-100 text-green-800";
      case "Inactif":
        return "bg-gray-100 text-gray-800";
      case "Suspendu":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: UserStatus) => {
    switch (status) {
      case "Actif":
        return CheckCircle;
      case "Inactif":
        return Clock;
      case "Suspendu":
        return XCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Utilisateurs
          </h1>
          <p className="text-gray-600 mt-1">
            G&eacute;rez les utilisateurs, r&ocirc;les et permissions
          </p>
        </div>
        <button
          onClick={handleNewUser}
          className="flex items-center gap-2 px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Ajouter un utilisateur
        </button>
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
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, pr&eacute;nom ou email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
            />
          </div>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option>Tous les r&ocirc;les</option>
            <option>Administrateur</option>
            <option>&Eacute;diteur</option>
            <option>Vendeur</option>
            <option>Client</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            <option>Tous les statuts</option>
            <option>Actif</option>
            <option>Inactif</option>
            <option>Suspendu</option>
          </select>
        </div>
      </div>

      {/* Tableau des utilisateurs */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  R&ocirc;le
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inscription
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Derni&egrave;re connexion
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user, index) => {
                const StatusIcon = getStatusIcon(user.statut);
                return (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4523A] to-[#E8A830] flex items-center justify-center text-white font-semibold">
                          {user.prenom.charAt(0)}
                          {user.nom.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {user.prenom} {user.nom}
                          </div>
                          <div className="text-xs text-gray-500">ID: {user.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Mail className="w-3 h-3 text-gray-400" />
                          <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Phone className="w-3 h-3 text-gray-400" />
                          <span>{user.telephone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRoleColor(
                          user.role
                        )}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          user.statut
                        )}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {user.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {user.dateInscription}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {user.derniereConnexion}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(user)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Voir les détails"
                        >
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleEditUser(user)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Éditer"
                        >
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message si aucun résultat */}
      {filteredUsers.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            Aucun utilisateur ne correspond aux filtres s&eacute;lectionn&eacute;s
          </p>
        </div>
      )}

      {/* Modal Éditeur */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingUser ? "Éditer l'utilisateur" : "Nouvel utilisateur"}
              </h2>
              <button
                onClick={() => setShowEditor(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    placeholder="Ex: Marie"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    placeholder="Ex: Kouassi"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="email@exemple.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone
                </label>
                <input
                  type="text"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="+225 07 12 34 56 78"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rôle
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  >
                    <option value="Client">Client</option>
                    <option value="Vendeur">Vendeur</option>
                    <option value="Éditeur">Éditeur</option>
                    <option value="Administrateur">Administrateur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Statut
                  </label>
                  <select
                    value={statut}
                    onChange={(e) => setStatut(e.target.value as UserStatus)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                    <option value="Suspendu">Suspendu</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
              <button
                onClick={() => setShowEditor(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveUser}
                className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
              >
                {editingUser ? "Mettre à jour" : "Créer l'utilisateur"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Modal Détails */}
      {showDetailModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Détails de l'utilisateur
              </h2>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Avatar et identité */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4523A] to-[#E8A830] flex items-center justify-center text-white font-bold text-2xl">
                  {selectedUser.prenom.charAt(0)}
                  {selectedUser.nom.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedUser.prenom} {selectedUser.nom}
                  </h3>
                  <p className="text-gray-600 mt-1">ID: {selectedUser.id}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRoleColor(
                        selectedUser.role
                      )}`}
                    >
                      {selectedUser.role}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        selectedUser.statut
                      )}`}
                    >
                      {selectedUser.statut}
                    </span>
                  </div>
                </div>
              </div>

              {/* Informations de contact */}
              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Mail className="w-4 h-4" />
                    <span className="font-semibold">Email</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedUser.email}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Phone className="w-4 h-4" />
                    <span className="font-semibold">Téléphone</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedUser.telephone}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">Date d'inscription</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedUser.dateInscription}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">Dernière connexion</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedUser.derniereConnexion}</p>
                </div>
              </div>

              {/* Statistiques clients */}
              {selectedUser.role === "Client" && selectedUser.commandes !== undefined && (
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Commandes</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {selectedUser.commandes}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Total dépensé</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {(selectedUser.totalDepense! / 1000).toFixed(0)}K FCFA
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
              <button
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  handleEditUser(selectedUser);
                }}
                className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
              >
                Éditer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
