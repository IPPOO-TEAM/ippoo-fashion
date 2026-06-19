import React from "react";
import { motion } from "../utils/motion-shim";
import {
  CreditCard,
  Smartphone,
  Shield,
  CheckCircle,
  ArrowLeft,
  Lock,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import moovLogo from "../../imports/promotion-1-1-350x250__1_.png";
import mtnLogo from "../../imports/images__19_.png";
import celtiisLogo from "../../imports/FiRK9VOXwBEtkoy.jpg";
import waveLogo from "../../imports/wave_logo_670.jpg";
import orangeLogo from "../../imports/Orange-Money-logo.jpg";
import mastercardLogo from "../../imports/MasterCard-Logo.svg.png";
import { EditableSection } from "../components/cms/EditableSection";

type PaymentMethod = "moov" | "mtn" | "celtiis" | "wave" | "orange" | "card";

interface PaymentOption {
  id: PaymentMethod;
  nom: string;
  logo: string;
  type: "mobile" | "card";
  couleur: string;
}

export function Paiement() {
  const [methodeSelectionnee, setMethodeSelectionnee] = React.useState<PaymentMethod | null>(null);
  const [etape, setEtape] = React.useState<"selection" | "formulaire" | "confirmation">("selection");

  // Formulaire Mobile Money
  const [numeroTelephone, setNumeroTelephone] = React.useState("");
  const [nomComplet, setNomComplet] = React.useState("");

  // Formulaire Carte Bancaire
  const [numeroCarte, setNumeroCarte] = React.useState("");
  const [nomCarte, setNomCarte] = React.useState("");
  const [dateExpiration, setDateExpiration] = React.useState("");
  const [cvv, setCvv] = React.useState("");

  // État de paiement
  const [enTraitement, setEnTraitement] = React.useState(false);
  const [paiementReussi, setPaiementReussi] = React.useState(false);
  const [erreur, setErreur] = React.useState("");

  // Montant fictif pour la démo
  const montantTotal = 45000;

  const methodesDisponibles: PaymentOption[] = [
    {
      id: "moov",
      nom: "MOOV MONEY",
      logo: moovLogo,
      type: "mobile",
      couleur: "from-orange-500 to-blue-600",
    },
    {
      id: "mtn",
      nom: "MTN MONEY",
      logo: mtnLogo,
      type: "mobile",
      couleur: "from-yellow-400 to-yellow-600",
    },
    {
      id: "celtiis",
      nom: "CELTIIS CASH",
      logo: celtiisLogo,
      type: "mobile",
      couleur: "from-blue-700 to-blue-900",
    },
    {
      id: "wave",
      nom: "WAVE",
      logo: waveLogo,
      type: "mobile",
      couleur: "from-cyan-400 to-cyan-600",
    },
    {
      id: "orange",
      nom: "ORANGE MONEY",
      logo: orangeLogo,
      type: "mobile",
      couleur: "from-orange-500 to-orange-700",
    },
    {
      id: "card",
      nom: "CARTE BANCAIRE",
      logo: mastercardLogo,
      type: "card",
      couleur: "from-gray-700 to-gray-900",
    },
  ];

  const methodeActuelle = methodesDisponibles.find(m => m.id === methodeSelectionnee);

  const handleSelectionMethode = (methode: PaymentMethod) => {
    setMethodeSelectionnee(methode);
    setEtape("formulaire");
    setErreur("");
  };

  const handleRetourSelection = () => {
    setEtape("selection");
    setMethodeSelectionnee(null);
    setNumeroTelephone("");
    setNomComplet("");
    setNumeroCarte("");
    setNomCarte("");
    setDateExpiration("");
    setCvv("");
    setErreur("");
  };

  const validerFormulaireMobileMoney = (): boolean => {
    if (!numeroTelephone) {
      setErreur("Veuillez entrer votre num&eacute;ro de t&eacute;l&eacute;phone");
      return false;
    }
    if (numeroTelephone.length < 10) {
      setErreur("Num&eacute;ro de t&eacute;l&eacute;phone invalide");
      return false;
    }
    if (!nomComplet) {
      setErreur("Veuillez entrer votre nom complet");
      return false;
    }
    return true;
  };

  const validerFormulaireCarteBancaire = (): boolean => {
    if (!numeroCarte) {
      setErreur("Veuillez entrer votre num&eacute;ro de carte");
      return false;
    }
    if (numeroCarte.replace(/\s/g, "").length !== 16) {
      setErreur("Num&eacute;ro de carte invalide (16 chiffres requis)");
      return false;
    }
    if (!nomCarte) {
      setErreur("Veuillez entrer le nom sur la carte");
      return false;
    }
    if (!dateExpiration) {
      setErreur("Veuillez entrer la date d'expiration");
      return false;
    }
    if (!cvv || cvv.length !== 3) {
      setErreur("CVV invalide (3 chiffres requis)");
      return false;
    }
    return true;
  };

  const handlePaiement = () => {
    setErreur("");

    // Validation selon le type de méthode
    let valide = false;
    if (methodeActuelle?.type === "mobile") {
      valide = validerFormulaireMobileMoney();
    } else if (methodeActuelle?.type === "card") {
      valide = validerFormulaireCarteBancaire();
    }

    if (!valide) return;

    // Simulation de traitement du paiement
    setEnTraitement(true);

    setTimeout(() => {
      setEnTraitement(false);
      setPaiementReussi(true);
      setEtape("confirmation");
    }, 3000);
  };

  const formatNumeroCarte = (value: string) => {
    const numbers = value.replace(/\s/g, "");
    const formatted = numbers.match(/.{1,4}/g)?.join(" ") || numbers;
    return formatted.substring(0, 19); // 16 digits + 3 spaces
  };

  const handleNumeroCarteChange = (value: string) => {
    const formatted = formatNumeroCarte(value);
    setNumeroCarte(formatted);
  };

  const formatDateExpiration = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length >= 2) {
      return numbers.substring(0, 2) + "/" + numbers.substring(2, 4);
    }
    return numbers;
  };

  const handleDateExpirationChange = (value: string) => {
    const formatted = formatDateExpiration(value);
    setDateExpiration(formatted);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <EditableSection pageId="paiement" slotId="hero" />
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-[#D4523A] via-[#E8A830] to-[#D4523A] text-white py-16 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <Lock className="w-12 h-12 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Paiement S&eacute;curis&eacute;
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Choisissez votre m&eacute;thode de paiement pr&eacute;f&eacute;r&eacute;e
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Contenu principal */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2">
            {/* Étape 1: Sélection de la méthode */}
            {etape === "selection" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  S&eacute;lectionnez votre m&eacute;thode de paiement
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {methodesDisponibles.map((methode) => (
                    <motion.button
                      key={methode.id}
                      onClick={() => handleSelectionMethode(methode.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#D4523A] hover:shadow-lg transition-all text-left group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <ImageWithFallback
                            src={methode.logo}
                            alt={methode.nom}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 mb-1">
                            {methode.nom}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {methode.type === "mobile" ? "Mobile Money" : "Paiement par carte"}
                          </p>
                        </div>
                        <div className="text-[#D4523A] opacity-0 group-hover:opacity-100 transition-opacity">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-2 text-sm text-gray-600 bg-blue-50 p-4 rounded-xl">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>
                    Toutes les transactions sont s&eacute;curis&eacute;es et crypt&eacute;es
                  </span>
                </div>
              </motion.div>
            )}

            {/* Étape 2: Formulaire de paiement */}
            {etape === "formulaire" && methodeActuelle && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <button
                  onClick={handleRetourSelection}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Retour</span>
                </button>

                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                    <ImageWithFallback
                      src={methodeActuelle.logo}
                      alt={methodeActuelle.nom}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {methodeActuelle.nom}
                    </h2>
                    <p className="text-gray-600">
                      Montant: {montantTotal.toLocaleString("fr-FR")} FCFA
                    </p>
                  </div>
                </div>

                {/* Formulaire Mobile Money */}
                {methodeActuelle.type === "mobile" && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Num&eacute;ro de t&eacute;l&eacute;phone
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={numeroTelephone}
                          onChange={(e) => setNumeroTelephone(e.target.value)}
                          placeholder="+225 XX XX XX XX XX"
                          className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Entrez le num&eacute;ro associ&eacute; &agrave; votre compte {methodeActuelle.nom}
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom complet
                      </label>
                      <input
                        type="text"
                        value={nomComplet}
                        onChange={(e) => setNomComplet(e.target.value)}
                        placeholder="Pr&eacute;nom NOM"
                        className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg"
                      />
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                      <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Instructions
                      </h4>
                      <ol className="text-sm text-amber-800 space-y-1 ml-7 list-decimal">
                        <li>Validez votre num&eacute;ro de t&eacute;l&eacute;phone</li>
                        <li>Vous recevrez une demande de confirmation sur votre mobile</li>
                        <li>Composez votre code PIN pour valider le paiement</li>
                        <li>Vous recevrez un SMS de confirmation</li>
                      </ol>
                    </div>
                  </div>
                )}

                {/* Formulaire Carte Bancaire */}
                {methodeActuelle.type === "card" && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Num&eacute;ro de carte
                      </label>
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={numeroCarte}
                          onChange={(e) => handleNumeroCarteChange(e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom sur la carte
                      </label>
                      <input
                        type="text"
                        value={nomCarte}
                        onChange={(e) => setNomCarte(e.target.value.toUpperCase())}
                        placeholder="PRENOM NOM"
                        className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg uppercase"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Date d'expiration
                        </label>
                        <input
                          type="text"
                          value={dateExpiration}
                          onChange={(e) => handleDateExpirationChange(e.target.value)}
                          placeholder="MM/AA"
                          maxLength={5}
                          className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").substring(0, 3))}
                          placeholder="123"
                          maxLength={3}
                          className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#D4523A] text-lg font-mono"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                      <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-800">
                        <p className="font-semibold mb-1">Paiement 100% s&eacute;curis&eacute;</p>
                        <p>Vos informations bancaires sont crypt&eacute;es et ne sont jamais stock&eacute;es sur nos serveurs.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Erreur */}
                {erreur && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-sm text-red-800" dangerouslySetInnerHTML={{ __html: erreur }} />
                  </motion.div>
                )}

                {/* Bouton de paiement */}
                <motion.button
                  onClick={handlePaiement}
                  disabled={enTraitement}
                  whileHover={{ scale: enTraitement ? 1 : 1.02 }}
                  whileTap={{ scale: enTraitement ? 1 : 0.98 }}
                  className={`w-full py-4 rounded-xl font-bold text-lg mt-8 transition-all ${
                    enTraitement
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white shadow-xl hover:shadow-2xl"
                  }`}
                >
                  {enTraitement ? (
                    <span className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Traitement en cours...
                    </span>
                  ) : (
                    `Payer ${montantTotal.toLocaleString("fr-FR")} FCFA`
                  )}
                </motion.button>
              </motion.div>
            )}

            {/* Étape 3: Confirmation */}
            {etape === "confirmation" && paiementReussi && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </motion.div>

                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Paiement R&eacute;ussi !
                </h2>

                <p className="text-lg text-gray-600 mb-8">
                  Votre paiement de <span className="font-bold text-[#D4523A]">{montantTotal.toLocaleString("fr-FR")} FCFA</span> a &eacute;t&eacute; trait&eacute; avec succ&egrave;s.
                </p>

                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-left">
                      <p className="text-gray-600 mb-1">M&eacute;thode de paiement</p>
                      <p className="font-semibold text-gray-900">{methodeActuelle?.nom}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-gray-600 mb-1">R&eacute;f&eacute;rence</p>
                      <p className="font-semibold text-gray-900 font-mono">#{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-gray-600 mb-1">Date</p>
                      <p className="font-semibold text-gray-900">{new Date().toLocaleDateString("fr-FR")}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-gray-600 mb-1">Heure</p>
                      <p className="font-semibold text-gray-900">{new Date().toLocaleTimeString("fr-FR")}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/marketplace"
                    className="flex-1 bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-shadow"
                  >
                    Continuer mes achats
                  </Link>
                  <button
                    onClick={() => window.print()}
                    className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Imprimer le re&ccedil;u
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Résumé de la commande */}
          <div className="lg:sticky lg:top-24 h-fit">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                R&eacute;sum&eacute; de la commande
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total</span>
                  <span>{(montantTotal - 2000).toLocaleString("fr-FR")} FCFA</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison</span>
                  <span>2 000 FCFA</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#D4523A]">{montantTotal.toLocaleString("fr-FR")} FCFA</span>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-green-800 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Livraison gratuite d&egrave;s 50 000 FCFA</span>
                </p>
              </div>

              <div className="space-y-3 text-xs text-gray-600">
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-[#D4523A] flex-shrink-0 mt-0.5" />
                  <span>Paiement 100% s&eacute;curis&eacute;</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#D4523A] flex-shrink-0 mt-0.5" />
                  <span>Garantie satisfait ou rembours&eacute;</span>
                </div>
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-[#D4523A] flex-shrink-0 mt-0.5" />
                  <span>Vos donn&eacute;es sont prot&eacute;g&eacute;es</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
