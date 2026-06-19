import React from "react";
import { motion } from "../utils/motion-shim";
import {
  Gift,
  CreditCard,
  Heart,
  Star,
  Sparkles,
  Check,
  Mail,
  Calendar,
  User,
  MessageSquare,
  Download,
  Share2,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

interface CardDesign {
  id: number;
  nom: string;
  image: string;
  theme: string;
  gradient: string;
}

export function CartesCadeaux() {
  const [montant, setMontant] = React.useState<number | null>(null);
  const [montantPersonnalise, setMontantPersonnalise] = React.useState("");
  const [designSelectionne, setDesignSelectionne] = React.useState(1);
  const [destinataire, setDestinataire] = React.useState({
    nom: "",
    email: "",
    message: "",
    dateEnvoi: "",
  });
  const [etape, setEtape] = React.useState(1);

  const montantsPredéfinis = [5000, 10000, 25000, 50000, 100000];

  const designs: CardDesign[] = [
    {
      id: 1,
      nom: "El&eacute;gance",
      image: "https://images.unsplash.com/photo-1604762512326-751e36c988f4?w=400&q=80",
      theme: "classique",
      gradient: "from-gray-800 to-gray-600",
    },
    {
      id: 2,
      nom: "Amour",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&q=80",
      theme: "romantique",
      gradient: "from-pink-500 to-red-500",
    },
    {
      id: 3,
      nom: "F&ecirc;te",
      image: "https://images.unsplash.com/photo-1492138786289-d8969922e1fe?w=400&q=80",
      theme: "celebration",
      gradient: "from-purple-500 to-indigo-500",
    },
    {
      id: 4,
      nom: "Nature",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea1c8b5e?w=400&q=80",
      theme: "naturel",
      gradient: "from-green-500 to-teal-500",
    },
    {
      id: 5,
      nom: "Luxe",
      image: "https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=400&q=80",
      theme: "premium",
      gradient: "from-yellow-600 to-orange-500",
    },
    {
      id: 6,
      nom: "Africain",
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80",
      theme: "afrique",
      gradient: "from-orange-600 to-red-600",
    },
  ];

  const avantages = [
    {
      icon: Gift,
      titre: "Cadeau parfait",
      description: "Le cadeau id&eacute;al pour toutes les occasions",
    },
    {
      icon: Calendar,
      titre: "Validit&eacute; 1 an",
      description: "Utilisable pendant 12 mois",
    },
    {
      icon: CreditCard,
      titre: "Simple &agrave; utiliser",
      description: "En boutique et en ligne",
    },
    {
      icon: Share2,
      titre: "Envoi instantan&eacute;",
      description: "Par email ou SMS",
    },
  ];

  const designActuel = designs.find(d => d.id === designSelectionne) || designs[0];

  const handleMontantClick = (m: number) => {
    setMontant(m);
    setMontantPersonnalise("");
  };

  const handleMontantPersonnalise = (value: string) => {
    setMontantPersonnalise(value);
    const num = parseInt(value);
    if (!isNaN(num) && num > 0) {
      setMontant(num);
    } else {
      setMontant(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <EditableSection pageId="cartes-cadeaux" slotId="hero" />
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-[#D4523A] via-[#E8A830] to-pink-500 text-white py-20 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Gift className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Cartes &amp; Tickets Cadeaux
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Offrez le plaisir de choisir avec nos cartes cadeaux IPPOO FASHION
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Avantages */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {avantages.map((a, index) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4523A] to-[#E8A830] rounded-2xl mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" dangerouslySetInnerHTML={{ __html: a.titre }} />
                  <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{ __html: a.description }} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Créateur de carte cadeau */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulaire */}
          <div className="space-y-8">
            {/* Étape 1: Montant */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  etape >= 1 ? "bg-[#D4523A] text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  1
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Choisissez le montant
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                {montantsPredéfinis.map(m => (
                  <button
                    key={m}
                    onClick={() => handleMontantClick(m)}
                    className={`py-4 px-2 rounded-xl font-bold text-lg transition-all ${
                      montant === m
                        ? "bg-[#D4523A] text-white shadow-lg scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {(m / 1000).toFixed(0)}K
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ou montant personnalis&eacute;
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={montantPersonnalise}
                    onChange={(e) => handleMontantPersonnalise(e.target.value)}
                    placeholder="Entrez un montant"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                    FCFA
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Étape 2: Design */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  etape >= 2 ? "bg-[#D4523A] text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  2
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  S&eacute;lectionnez un design
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {designs.map(d => (
                  <button
                    key={d.id}
                    onClick={() => {
                      setDesignSelectionne(d.id);
                      setEtape(Math.max(etape, 2));
                    }}
                    className={`relative group rounded-xl overflow-hidden transition-all ${
                      designSelectionne === d.id
                        ? "ring-4 ring-[#D4523A] scale-105"
                        : "hover:scale-105"
                    }`}
                  >
                    <img
                      src={d.image}
                      alt={d.nom}
                      className="w-full h-24 object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${d.gradient} opacity-60`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-bold text-sm" dangerouslySetInnerHTML={{ __html: d.nom }} />
                    </div>
                    {designSelectionne === d.id && (
                      <div className="absolute top-1 right-1 w-6 h-6 bg-[#D4523A] rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Étape 3: Destinataire */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  etape >= 3 ? "bg-[#D4523A] text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  3
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Informations du destinataire
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Nom du destinataire
                  </label>
                  <input
                    type="text"
                    value={destinataire.nom}
                    onChange={(e) => {
                      setDestinataire({ ...destinataire, nom: e.target.value });
                      setEtape(Math.max(etape, 3));
                    }}
                    placeholder="Ex: Fatou Diallo"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={destinataire.email}
                    onChange={(e) => setDestinataire({ ...destinataire, email: e.target.value })}
                    placeholder="fatou@example.com"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Date d'envoi
                  </label>
                  <input
                    type="date"
                    value={destinataire.dateEnvoi}
                    onChange={(e) => setDestinataire({ ...destinataire, dateEnvoi: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-1" />
                    Message personnalis&eacute; (optionnel)
                  </label>
                  <textarea
                    value={destinataire.message}
                    onChange={(e) => setDestinataire({ ...destinataire, message: e.target.value })}
                    rows={4}
                    placeholder="Joyeux anniversaire ! J'espère que ce cadeau te plaira..."
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] resize-none"
                  />
                </div>
              </div>
            </motion.div>

            {/* Bouton Commander */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={!montant || !designSelectionne || !destinataire.nom || !destinataire.email}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                !montant || !designSelectionne || !destinataire.nom || !destinataire.email
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white shadow-xl hover:shadow-2xl"
              }`}
            >
              Commander la carte cadeau
            </motion.button>
          </div>

          {/* Aperçu de la carte */}
          <div className="lg:sticky lg:top-24 h-fit">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Aper&ccedil;u de votre carte
              </h3>

              {/* Carte preview */}
              <div className="relative aspect-[1.6/1] rounded-2xl overflow-hidden shadow-2xl mb-6">
                <img
                  src={designActuel.image}
                  alt={designActuel.nom}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${designActuel.gradient} opacity-70`}></div>

                <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                  <div>
                    <Sparkles className="w-8 h-8 mb-2" />
                    <h4 className="text-2xl font-bold">CARTE CADEAU</h4>
                    <p className="text-sm opacity-90">IPPOO FASHION</p>
                  </div>

                  <div>
                    {montant && (
                      <div className="text-4xl font-bold mb-2">
                        {montant.toLocaleString("fr-FR")} FCFA
                      </div>
                    )}
                    {destinataire.nom && (
                      <div className="text-lg">
                        Pour: <span className="font-semibold">{destinataire.nom}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Résumé */}
              <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Montant:</span>
                  <span className="font-bold text-gray-900">
                    {montant ? `${montant.toLocaleString("fr-FR")} FCFA` : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Design:</span>
                  <span className="font-bold text-gray-900" dangerouslySetInnerHTML={{ __html: designActuel.nom }} />
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Destinataire:</span>
                  <span className="font-bold text-gray-900">
                    {destinataire.nom || "-"}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg">
                  <span className="font-bold text-gray-900">Total:</span>
                  <span className="font-bold text-[#D4523A]">
                    {montant ? `${montant.toLocaleString("fr-FR")} FCFA` : "-"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Questions Fr&eacute;quentes
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "Comment fonctionne la carte cadeau ?",
                r: "La carte cadeau IPPOO peut être utilisée en ligne ou en boutique. Il suffit de saisir le code lors du paiement.",
              },
              {
                q: "Quelle est la durée de validité ?",
                r: "Toutes nos cartes cadeaux sont valables 12 mois à compter de la date d'achat.",
              },
              {
                q: "Puis-je utiliser ma carte en plusieurs fois ?",
                r: "Oui, le solde restant est conservé et peut être utilisé lors de vos prochains achats.",
              },
              {
                q: "Que se passe-t-il si le montant de mon achat dépasse celui de la carte ?",
                r: "Vous pouvez compléter avec un autre moyen de paiement pour régler la différence.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h4 className="font-bold text-gray-900 mb-2" dangerouslySetInnerHTML={{ __html: faq.q }} />
                <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: faq.r }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
