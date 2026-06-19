import React from "react";
import { motion } from "../utils/motion-shim";
import {
  Calendar,
  Clock,
  TrendingDown,
  Zap,
  Gift,
  Star,
  ShoppingBag,
  Heart,
  Tag,
  Users,
  MapPin,
  Sparkles,
  Timer,
} from "lucide-react";
import { Link } from "react-router";
import { EditableSection } from "../components/cms/EditableSection";

interface Deal {
  id: number;
  produit: string;
  prixNormal: number;
  prixPromo: number;
  reduction: number;
  image: string;
  stock: number;
  vendus: number;
  heureDebut: string;
  heureFin: string;
  actif: boolean;
}

interface Evenement {
  id: number;
  titre: string;
  description: string;
  heure: string;
  type: "flash" | "special" | "surprise";
  produits: number;
}

export function JourDeMarche() {
  const [timeLeft, setTimeLeft] = React.useState({ hours: 12, minutes: 34, seconds: 56 });

  // Simuler un compte à rebours
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const deals: Deal[] = [
    {
      id: 1,
      produit: "Robe Ankara Premium",
      prixNormal: 45000,
      prixPromo: 22500,
      reduction: 50,
      image: "https://images.unsplash.com/photo-1591369822096-fad4436d9a4d?w=400&q=80",
      stock: 20,
      vendus: 12,
      heureDebut: "09:00",
      heureFin: "11:00",
      actif: false,
    },
    {
      id: 2,
      produit: "Ensemble Bazin Riche",
      prixNormal: 89000,
      prixPromo: 53400,
      reduction: 40,
      image: "https://images.unsplash.com/photo-1575428652377-a2d80b2a4cf7?w=400&q=80",
      stock: 15,
      vendus: 8,
      heureDebut: "11:00",
      heureFin: "13:00",
      actif: true,
    },
    {
      id: 3,
      produit: "Sac en Cuir Artisanal",
      prixNormal: 35000,
      prixPromo: 21000,
      reduction: 40,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
      stock: 25,
      vendus: 15,
      heureDebut: "13:00",
      heureFin: "15:00",
      actif: false,
    },
    {
      id: 4,
      produit: "Bijoux Collection Or",
      prixNormal: 28000,
      prixPromo: 16800,
      reduction: 40,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80",
      stock: 30,
      vendus: 18,
      heureDebut: "15:00",
      heureFin: "17:00",
      actif: false,
    },
  ];

  const evenements: Evenement[] = [
    {
      id: 1,
      titre: "Vente Flash Mode",
      description: "50% sur une s&eacute;lection de robes",
      heure: "09:00 - 11:00",
      type: "flash",
      produits: 45,
    },
    {
      id: 2,
      titre: "Happy Hour Beaut&eacute;",
      description: "30% sur tous les produits beaut&eacute;",
      heure: "11:00 - 13:00",
      type: "special",
      produits: 67,
    },
    {
      id: 3,
      titre: "Bo&icirc;te Surprise",
      description: "Ouvrez une bo&icirc;te myst&egrave;re et gagnez jusqu'&agrave; -70%",
      heure: "13:00 - 15:00",
      type: "surprise",
      produits: 30,
    },
    {
      id: 4,
      titre: "Fin de Journ&eacute;e Choc",
      description: "Derni&egrave;res offres avec jusqu'&agrave; -60%",
      heure: "17:00 - 19:00",
      type: "flash",
      produits: 89,
    },
  ];

  const formatFCFA = (n: number) => n.toLocaleString("fr-FR") + " FCFA";

  const progressionStock = (vendus: number, stock: number) => {
    return (vendus / (vendus + stock)) * 100;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <EditableSection pageId="jour-de-marche" slotId="hero" />
      {/* Hero avec compte à rebours */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 text-white py-12 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="font-semibold">Aujourd'hui seulement</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              JOUR DE MARCH&Eacute;
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Des offres flash toute la journ&eacute;e • Jusqu'&agrave; -70%
            </p>

            {/* Compte à rebours */}
            <div className="flex justify-center gap-4 mb-8">
              {[
                { value: timeLeft.hours, label: "Heures" },
                { value: timeLeft.minutes, label: "Minutes" },
                { value: timeLeft.seconds, label: "Secondes" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 min-w-[100px]"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-1">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-white/80">{item.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 text-sm">
              <Clock className="w-4 h-4" />
              <span>Les offres changent toutes les 2 heures</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Planning de la journée */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
            Programme de la journ&eacute;e
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {evenements.map((evt, index) => {
              const isActif = index === 1; // Simuler l'événement en cours
              return (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-4 rounded-xl border-2 ${
                    isActif
                      ? "border-[#D4523A] bg-[#D4523A]/5"
                      : "border-gray-200"
                  }`}
                >
                  {isActif && (
                    <div className="absolute -top-2 -right-2">
                      <div className="bg-[#D4523A] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        EN COURS
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-[#D4523A]" />
                    <span className="font-bold text-sm text-gray-900">{evt.heure}</span>
                  </div>

                  <h4 className="font-bold text-gray-900 mb-1">{evt.titre}</h4>
                  <p className="text-sm text-gray-600 mb-2" dangerouslySetInnerHTML={{ __html: evt.description }} />

                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <ShoppingBag className="w-3 h-3" />
                    <span>{evt.produits} produits</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Offres Flash Actives */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-2 rounded-full mb-4">
            <Zap className="w-5 h-5" />
            <span className="font-semibold">OFFRES FLASH EN COURS</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ne Ratez Pas Ces Offres
          </h2>
          <p className="text-xl text-gray-600">
            Stock limit&eacute; • Valable 2 heures seulement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((deal, index) => {
            const progression = progressionStock(deal.vendus, deal.stock);
            return (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                {/* Badge réduction */}
                <div className="relative">
                  <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-2 rounded-xl font-bold text-lg shadow-lg">
                    -{deal.reduction}%
                  </div>

                  {deal.actif && (
                    <div className="absolute top-4 left-4 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      ACTIF
                    </div>
                  )}

                  <img
                    src={deal.image}
                    alt={deal.produit}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="p-4">
                  {/* Horaire */}
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                    <Timer className="w-3 h-3" />
                    <span>{deal.heureDebut} - {deal.heureFin}</span>
                  </div>

                  <h3 className="font-bold text-gray-900 mb-3 line-clamp-2">
                    {deal.produit}
                  </h3>

                  {/* Prix */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 line-through mb-1">
                      {formatFCFA(deal.prixNormal)}
                    </div>
                    <div className="text-2xl font-bold text-[#D4523A]">
                      {formatFCFA(deal.prixPromo)}
                    </div>
                  </div>

                  {/* Progression stock */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>{deal.vendus} vendus</span>
                      <span>{deal.stock} restants</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progression}%` }}
                        transition={{ duration: 1 }}
                        className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full"
                      />
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    disabled={!deal.actif}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      deal.actif
                        ? "bg-[#D4523A] text-white hover:bg-[#B8401F]"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {deal.actif ? "Acheter Maintenant" : `Bient&ocirc;t ${deal.heureDebut}`}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Avantages Jour de Marché */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-4xl font-bold mb-4">
              Pourquoi Participer ?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingDown,
                titre: "R&eacute;ductions Exceptionnelles",
                desc: "Jusqu'&agrave; -70% sur vos produits pr&eacute;f&eacute;r&eacute;s",
              },
              {
                icon: Zap,
                titre: "Nouvelles Offres Toutes les 2h",
                desc: "Des surprises tout au long de la journ&eacute;e",
              },
              {
                icon: Gift,
                titre: "Cadeaux Bonus",
                desc: "Des cadeaux offerts pour certains achats",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2" dangerouslySetInnerHTML={{ __html: item.titre }} />
                  <p className="text-white/90" dangerouslySetInnerHTML={{ __html: item.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Newsletter */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ne Manquez Plus Aucun Jour de March&eacute;
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Recevez une notification la veille de chaque &eacute;v&eacute;nement
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-6 py-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:border-[#D4523A]"
            />
            <button className="bg-[#D4523A] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#B8401F] transition-colors whitespace-nowrap">
              S'inscrire
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
