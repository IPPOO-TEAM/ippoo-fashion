import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Plus,
  Search,
  MapPin,
  Phone,
  Mail,
  Clock,
  Edit,
  Trash2,
  Eye,
  Store,
  CheckCircle,
  XCircle,
  Users,
  TrendingUp,
  X,
} from "lucide-react";
import { useToast } from "../../contexts/ToastContext";

interface Boutique {
  id: number;
  nom: string;
  adresse: string;
  ville: string;
  telephone: string;
  email: string;
  gerant: string;
  horaires: string;
  statut: "Actif" | "Inactif";
  ventes: number;
  commandes: number;
  image?: string;
}

const initialBoutiques: Boutique[] = [
    {
      id: 1,
      nom: "IPPOO Plateau",
      adresse: "Avenue Chardy, Immeuble Nour",
      ville: "Abidjan",
      telephone: "+225 27 20 12 34 56",
      email: "plateau@ippoo.com",
      gerant: "Marie Kouassi",
      horaires: "Lun-Sam 9h-19h",
      statut: "Actif",
      ventes: 15600000,
      commandes: 234,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200",
    },
    {
      id: 2,
      nom: "IPPOO Cocody",
      adresse: "Angr&eacute; 8&egrave;me Tranche",
      ville: "Abidjan",
      telephone: "+225 27 20 45 67 89",
      email: "cocody@ippoo.com",
      gerant: "Jean-Baptiste Traor&eacute;",
      horaires: "Lun-Sam 10h-20h",
      statut: "Actif",
      ventes: 18900000,
      commandes: 312,
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=200",
    },
    {
      id: 3,
      nom: "IPPOO Marcory",
      adresse: "Zone 4, Boulevard VGE",
      ville: "Abidjan",
      telephone: "+225 27 20 78 90 12",
      email: "marcory@ippoo.com",
      gerant: "Fatou Diallo",
      horaires: "Lun-Sam 9h-19h",
      statut: "Actif",
      ventes: 12300000,
      commandes: 189,
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=200",
    },
    {
      id: 4,
      nom: "IPPOO Yopougon",
      adresse: "Sicogi, Centre Commercial",
      ville: "Abidjan",
      telephone: "+225 27 20 34 56 78",
      email: "yopougon@ippoo.com",
      gerant: "Amadou Kon&eacute;",
      horaires: "Lun-Dim 10h-21h",
      statut: "Actif",
      ventes: 9800000,
      commandes: 156,
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200",
    },
    {
      id: 5,
      nom: "IPPOO Bouak&eacute;",
      adresse: "Centre-Ville, Avenue Ferkessedougou",
      ville: "Bouaké",
      telephone: "+225 27 21 12 34 56",
      email: "bouake@ippoo.com",
      gerant: "Awa Coulibaly",
      horaires: "Lun-Sam 9h-18h",
      statut: "Actif",
      ventes: 6700000,
      commandes: 98,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200",
    },
    {
      id: 6,
      nom: "IPPOO Yamoussoukro",
      adresse: "Boulevard Giscard d'Estaing",
      ville: "Yamoussoukro",
      telephone: "+225 27 22 45 67 89",
      email: "yamoussoukro@ippoo.com",
      gerant: "Ibrahim Sangar&eacute;",
      horaires: "Lun-Sam 9h-18h",
      statut: "Inactif",
      ventes: 3200000,
      commandes: 45,
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=200",
    },
  ];

export function AdminBoutiques() {
  const toast = useToast();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedVille, setSelectedVille] = React.useState("Toutes");
  const [boutiques, setBoutiques] = React.useState<Boutique[]>(initialBoutiques);

  // États pour le modal d'édition
  const [showEditor, setShowEditor] = React.useState(false);
  const [editingBoutique, setEditingBoutique] = React.useState<Boutique | null>(null);
  const [nom, setNom] = React.useState("");
  const [adresse, setAdresse] = React.useState("");
  const [ville, setVille] = React.useState("");
  const [telephone, setTelephone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [gerant, setGerant] = React.useState("");
  const [horaires, setHoraires] = React.useState("");
  const [statut, setStatut] = React.useState<"Actif" | "Inactif">("Actif");
  const [image, setImage] = React.useState("");

  // États pour le modal de détails
  const [showDetailModal, setShowDetailModal] = React.useState(false);
  const [selectedBoutique, setSelectedBoutique] = React.useState<Boutique | null>(null);

  const handleNewBoutique = () => {
    setEditingBoutique(null);
    setNom("");
    setAdresse("");
    setVille("");
    setTelephone("");
    setEmail("");
    setGerant("");
    setHoraires("");
    setStatut("Actif");
    setImage("");
    setShowEditor(true);
  };

  const handleEditBoutique = (boutique: Boutique) => {
    setEditingBoutique(boutique);
    setNom(boutique.nom);
    setAdresse(boutique.adresse);
    setVille(boutique.ville);
    setTelephone(boutique.telephone);
    setEmail(boutique.email);
    setGerant(boutique.gerant);
    setHoraires(boutique.horaires);
    setStatut(boutique.statut);
    setImage(boutique.image || "");
    setShowEditor(true);
  };

  const handleSaveBoutique = () => {
    if (!nom.trim() || !adresse.trim() || !ville.trim() || !gerant.trim()) {
      toast.warning("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (editingBoutique) {
      // Mise à jour
      setBoutiques(
        boutiques.map((b) =>
          b.id === editingBoutique.id
            ? {
                ...b,
                nom,
                adresse,
                ville,
                telephone,
                email,
                gerant,
                horaires,
                statut,
                image: image || b.image,
              }
            : b
        )
      );
      toast.success(`Boutique "${nom}" mise à jour avec succès`);
    } else {
      // Création
      const newBoutique: Boutique = {
        id: Math.max(...boutiques.map((b) => b.id)) + 1,
        nom,
        adresse,
        ville,
        telephone,
        email,
        gerant,
        horaires,
        statut,
        ventes: 0,
        commandes: 0,
        image: image || undefined,
      };
      setBoutiques([newBoutique, ...boutiques]);
      toast.success(`Boutique "${nom}" créée avec succès`);
    }

    setShowEditor(false);
  };

  const handleDeleteBoutique = (boutique: Boutique) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la boutique "${boutique.nom}" ?`)) {
      setBoutiques(boutiques.filter((b) => b.id !== boutique.id));
      toast.success(`Boutique "${boutique.nom}" supprimée`);
    }
  };

  const handleViewDetails = (boutique: Boutique) => {
    setSelectedBoutique(boutique);
    setShowDetailModal(true);
  };

  const stats = [
    {
      label: "Total boutiques",
      value: boutiques.length,
      icon: Store,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Boutiques actives",
      value: boutiques.filter((b) => b.statut === "Actif").length,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Total commandes",
      value: boutiques.reduce((sum, b) => sum + b.commandes, 0).toLocaleString("fr-FR"),
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Total ventes",
      value: (boutiques.reduce((sum, b) => sum + b.ventes, 0) / 1000000).toFixed(1) + "M FCFA",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const villes = ["Toutes", ...Array.from(new Set(boutiques.map((b) => b.ville)))];

  const filteredBoutiques = boutiques.filter((b) => {
    const matchesSearch =
      b.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.ville.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVille = selectedVille === "Toutes" || b.ville === selectedVille;
    return matchesSearch && matchesVille;
  });

  const formatFCFA = (n: number) => {
    return n.toLocaleString("fr-FR") + " FCFA";
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Boutiques
          </h1>
          <p className="text-gray-600 mt-1">
            G&eacute;rez vos boutiques partenaires et points de vente
          </p>
        </div>
        <button
          onClick={handleNewBoutique}
          className="flex items-center gap-2 px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Ajouter une boutique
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
              placeholder="Rechercher une boutique..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
            />
          </div>
          <select
            value={selectedVille}
            onChange={(e) => setSelectedVille(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
          >
            {villes.map((ville) => (
              <option key={ville} value={ville}>
                {ville}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grille des boutiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBoutiques.map((boutique, index) => (
          <motion.div
            key={boutique.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Image */}
            {boutique.image && (
              <div className="h-48 overflow-hidden">
                <img
                  src={boutique.image}
                  alt={boutique.nom}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {boutique.nom}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    G&eacute;rant: {boutique.gerant}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    boutique.statut === "Actif"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {boutique.statut}
                </span>
              </div>

              {/* Informations */}
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div>{boutique.adresse}</div>
                    <div className="font-semibold">{boutique.ville}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{boutique.telephone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{boutique.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{boutique.horaires}</span>
                </div>
              </div>

              {/* Statistiques */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 mb-4">
                <div>
                  <p className="text-xs text-gray-600">Ventes</p>
                  <p className="text-lg font-bold text-gray-900">
                    {(boutique.ventes / 1000000).toFixed(1)}M
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Commandes</p>
                  <p className="text-lg font-bold text-gray-900">
                    {boutique.commandes}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDetails(boutique)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Voir
                </button>
                <button
                  onClick={() => handleEditBoutique(boutique)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  &Eacute;diter
                </button>
                <button
                  onClick={() => handleDeleteBoutique(boutique)}
                  className="flex items-center justify-center gap-2 px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Message si aucun résultat */}
      {filteredBoutiques.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Store className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            Aucune boutique ne correspond aux filtres s&eacute;lectionn&eacute;s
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
                {editingBoutique ? "Éditer la boutique" : "Nouvelle boutique"}
              </h2>
              <button
                onClick={() => setShowEditor(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom de la boutique *
                </label>
                <input
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="Ex: IPPOO Plateau"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ville *
                  </label>
                  <input
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    placeholder="Ex: Abidjan"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Statut
                  </label>
                  <select
                    value={statut}
                    onChange={(e) => setStatut(e.target.value as "Actif" | "Inactif")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse *
                </label>
                <input
                  type="text"
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="Ex: Avenue Chardy, Immeuble Nour"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gérant *
                </label>
                <input
                  type="text"
                  value={gerant}
                  onChange={(e) => setGerant(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="Ex: Marie Kouassi"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  <input
                    type="text"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    placeholder="+225 27 20 12 34 56"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    placeholder="plateau@ippoo.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Horaires
                </label>
                <input
                  type="text"
                  value={horaires}
                  onChange={(e) => setHoraires(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="Ex: Lun-Sam 9h-19h"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL Image
                </label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  placeholder="https://..."
                />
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
                onClick={handleSaveBoutique}
                className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
              >
                {editingBoutique ? "Mettre à jour" : "Créer la boutique"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Modal Détails */}
      {showDetailModal && selectedBoutique && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Détails de la boutique
              </h2>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Image */}
              {selectedBoutique.image && (
                <div className="mb-6">
                  <img
                    src={selectedBoutique.image}
                    alt={selectedBoutique.nom}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              )}

              {/* Nom et statut */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedBoutique.nom}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    G&eacute;rant: {selectedBoutique.gerant}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedBoutique.statut === "Actif"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {selectedBoutique.statut}
                </span>
              </div>

              {/* Informations */}
              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span className="font-semibold">Adresse</span>
                  </div>
                  <p className="text-gray-900 ml-6">
                    {selectedBoutique.adresse}
                    <br />
                    {selectedBoutique.ville}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Phone className="w-4 h-4" />
                    <span className="font-semibold">Téléphone</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedBoutique.telephone}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Mail className="w-4 h-4" />
                    <span className="font-semibold">Email</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedBoutique.email}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">Horaires</span>
                  </div>
                  <p className="text-gray-900 ml-6">{selectedBoutique.horaires}</p>
                </div>
              </div>

              {/* Statistiques */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Ventes</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {(selectedBoutique.ventes / 1000000).toFixed(1)}M FCFA
                  </p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Commandes</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedBoutique.commandes}
                  </p>
                </div>
              </div>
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
                  handleEditBoutique(selectedBoutique);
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
