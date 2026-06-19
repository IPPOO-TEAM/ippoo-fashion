import React from "react";
import { motion } from "../utils/motion-shim";
import {
  Tag,
  Clock,
  Gift,
  Zap,
  TrendingDown,
  Calendar,
  Star,
  Heart,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router";
import { getAfricanImage } from "../utils/africanImages";
import { EditableSection } from "../components/cms/EditableSection";

interface Promotion {
  id: number;
  titre: string;
  description: string;
  type: "flash" | "pourcentage" | "cadeau" | "special";
  reduction: string;
  dateDebut: string;
  dateFin: string;
  image: string;
  produits: number;
  couleur: string;
  actif: boolean;
}

export function Promotions() {
  const [filter, setFilter] = React.useState<string>("all");

  const promotions: Promotion[] = [
    {
      id: 1,
      titre: "VENTE FLASH - 48H",
      description: "Jusqu'&agrave; -70% sur une s&eacute;lection de v&ecirc;tements",
      type: "flash",
      reduction: "-70%",
      dateDebut: "22 Mai 2026",
      dateFin: "24 Mai 2026",
      image: getAfricanImage("fashion", "promo-flash-48h"),
      produits: 156,
      couleur: "from-red-500 to-pink-500",
      actif: true,
    },
    {
      id: 2,
      titre: "HAPPY HOUR BEAUTÉ",
      description: "30% de remise sur tous les produits beaut&eacute;",
      type: "pourcentage",
      reduction: "-30%",
      dateDebut: "22 Mai 2026",
      dateFin: "31 Mai 2026",
      image: getAfricanImage("beauty", "promo-happy-hour"),
      produits: 89,
      couleur: "from-purple-500 to-pink-500",
      actif: true,
    },
    {
      id: 3,
      titre: "CADEAU DÈS 50 000 FCFA",
      description: "Un bijou offert pour tout achat sup&eacute;rieur &agrave; 50 000 FCFA",
      type: "cadeau",
      reduction: "Cadeau",
      dateDebut: "20 Mai 2026",
      dateFin: "30 Mai 2026",
      image: getAfricanImage("jewelry", "promo-cadeau-bijou"),
      produits: 234,
      couleur: "from-yellow-500 to-orange-500",
      actif: true,
    },
    {
      id: 4,
      titre: "SOLDES D'ÉTÉ",
      description: "De -20% &agrave; -50% sur toute la collection &eacute;t&eacute;",
      type: "pourcentage",
      reduction: "-50%",
      dateDebut: "15 Mai 2026",
      dateFin: "15 Juin 2026",
      image: getAfricanImage("fashion", "promo-soldes-ete"),
      produits: 456,
      couleur: "from-blue-500 to-cyan-500",
      actif: true,
    },
    {
      id: 5,
      titre: "TRIO MAGIQUE",
      description: "Achetez 2 articles, le 3&egrave;me &agrave; -50%",
      type: "special",
      reduction: "2+1",
      dateDebut: "22 Mai 2026",
      dateFin: "05 Juin 2026",
      image: getAfricanImage("accessories", "promo-trio-magique"),
      produits: 312,
      couleur: "from-green-500 to-teal-500",
      actif: true,
    },
    {
      id: 6,
      titre: "NOUVELLE COLLECTION -20%",
      description: "20% de r&eacute;duction sur la nouvelle collection printemps",
      type: "pourcentage",
      reduction: "-20%",
      dateDebut: "18 Mai 2026",
      dateFin: "28 Mai 2026",
      image: getAfricanImage("ankara", "promo-nouvelle-collection"),
      produits: 178,
      couleur: "from-indigo-500 to-purple-500",
      actif: true,
    },
  ];

  const categories = [
    { id: "all", label: "Toutes", icon: Tag },
    { id: "flash", label: "Ventes Flash", icon: Zap },
    { id: "pourcentage", label: "Pourcentages", icon: TrendingDown },
    { id: "cadeau", label: "Cadeaux", icon: Gift },
    { id: "special", label: "Sp&eacute;ciales", icon: Star },
  ];

  const filteredPromotions = filter === "all"
    ? promotions
    : promotions.filter(p => p.type === filter);

  const getTimeRemaining = (dateFin: string) => {
    const end = new Date(dateFin).getTime();
    const now = new Date().getTime();
    const diff = end - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days} jour${days > 1 ? "s" : ""}`;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <EditableSection pageId="promotions" slotId="hero" />
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-[#D4523A] via-[#E8A830] to-[#D4523A] text-white py-20 overflow-hidden"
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
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
              <Tag className="w-5 h-5" />
              <span className="font-semibold">Promotions Exclusives</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Les Meilleures Offres
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Ne ratez pas nos promotions exceptionnelles sur une s&eacute;lection de produits
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8F9FA] to-transparent"></div>
      </motion.section>

      {/* Filtres */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-xl p-4"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    filter === cat.id
                      ? "bg-[#D4523A] text-white shadow-lg scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span dangerouslySetInnerHTML={{ __html: cat.label }} />
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Grille de promotions */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPromotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Badge réduction */}
              <div className={`absolute top-4 right-4 z-10 bg-gradient-to-r ${promo.couleur} text-white px-4 py-2 rounded-xl font-bold text-lg shadow-lg`}>
                {promo.reduction}
              </div>

              {/* Badge actif */}
              {promo.actif && (
                <div className="absolute top-4 left-4 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  ACTIF
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.titre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {promo.titre}
                </h3>
                <p className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: promo.description }} />

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <ShoppingBag className="w-4 h-4" />
                    <span>{promo.produits} produits</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{getTimeRemaining(promo.dateFin)} restants</span>
                  </div>
                </div>

                {/* Dates */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg">
                  <Calendar className="w-4 h-4" />
                  <span>Du {promo.dateDebut} au {promo.dateFin}</span>
                </div>

                {/* CTA */}
                <Link
                  to="/marketplace"
                  className="flex items-center justify-center gap-2 w-full bg-[#D4523A] text-white py-3 rounded-xl font-semibold hover:bg-[#B8401F] transition-colors group"
                >
                  <span>Voir les produits</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message si aucun résultat */}
        {filteredPromotions.length === 0 && (
          <div className="text-center py-16">
            <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">
              Aucune promotion dans cette cat&eacute;gorie pour le moment
            </p>
          </div>
        )}
      </section>

      {/* Section Newsletter */}
      <section className="bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Gift className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ne Ratez Aucune Promotion
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Inscrivez-vous &agrave; notre newsletter et recevez nos meilleures offres en avant-premi&egrave;re
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <button className="bg-white text-[#D4523A] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors whitespace-nowrap">
                S'inscrire
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
