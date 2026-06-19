import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BannerCTA } from "../components/CTASection";
import {
  Clock,
  Star,
  Heart,
  ArrowRight,
  Sparkles,
  Droplets,
  Leaf,
  Sun,
  ShieldCheck,
  ChevronRight,
  Bookmark,
  Eye,
  Gift,
  TrendingUp,
  TreePine,
  Mountain,
  CircleDot,
  Flower2,
  Bath,
} from "lucide-react";
import figGoldenSunglasses from "figma:asset/fed50f3caa586447f07113c1e72d61a4b59d06be.png";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import { EditableSection } from "../components/cms/EditableSection";

const ingredientIconMap: Record<string, React.ElementType> = {
  karite: Sun,
  baobab: TreePine,
  ghassoul: Mountain,
  marula: CircleDot,
  moringa: Leaf,
  savon: Bath,
};

const img = {
  hero: "https://images.unsplash.com/photo-1758739010986-cbcd556b34ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBza2luY2FyZSUyMGJlYXV0eSUyMHJvdXRpbmUlMjBmYWNlfGVufDF8fHx8MTc3MzYxMDkzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shea: "https://images.unsplash.com/photo-1758745464235-ccb8c1253074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2hlYSUyMGJ1dHRlciUyMGNvc21ldGljcyUyMGFmcmljYW4lMjBpbmdyZWRpZW50c3xlbnwxfHx8fDE3NzM2MTA5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  serum: "https://images.unsplash.com/photo-1621958180509-74e9a29b3758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZXJ1bSUyMG9pbCUyMGRyb3BwZXIlMjBza2luY2FyZSUyMGdvbGRlbnxlbnwxfHx8fDE3NzM2MTA5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  spa: "https://images.unsplash.com/photo-1761864293840-cf73a186bff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwYm9keSUyMGNyZWFtJTIwbG90aW9uJTIwc3BhJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzM2MTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  coffret: "https://images.unsplash.com/photo-1765963449601-02d96e3dcfcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMGdpZnQlMjBib3glMjBiZWF1dHklMjBzZXQlMjBwcmVtaXVtfGVufDF8fHx8MTc3MzYxMDkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glow: "https://images.unsplash.com/photo-1551512167-b8834db1d639?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnbG93aW5nJTIwc2tpbiUyMHBvcnRyYWl0JTIwYmVhdXRpZnVsfGVufDF8fHx8MTc3MzYxMDkzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  soap: "https://images.unsplash.com/photo-1726235812628-23558521686f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc29hcCUyMGhhbmRtYWRlJTIwYXJ0aXNhbiUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzM2MTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bottles: "https://images.unsplash.com/photo-1761095870661-c4ae15cac605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY29zbWV0aWNzJTIwYm90dGxlcyUyMGVsZWdhbnQlMjBkaXNwbGF5fGVufDF8fHx8MTc3MzYxMDkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mask: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwbWFzayUyMGNsYXklMjB0cmVhdG1lbnQlMjB3b21hbiUyMHNwYXxlbnwxfHx8fDE3NzM2MTA5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  flatlay: "https://images.unsplash.com/photo-1749599018738-b8fb6c4a83e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9kdWN0cyUyMGZsYXRsYXklMjBjcmVhbSUyMHNlcnVtJTIwc2tpbmNhcmV8ZW58MXx8fHwxNzczNjEwOTM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ── Data ──
const subcategories = [
  { id: "visage", name: "Soins visage", icon: Sun, count: 16, color: "#F97316" },
  { id: "corps", name: "Soins corps", icon: Droplets, count: 12, color: "#0066FF" },
  { id: "huiles", name: "Huiles & serums", icon: Sparkles, count: 9, color: "#E91E8C" },
  { id: "bio", name: "Produits naturels & bio", icon: Leaf, count: 14, color: "#10B981" },
  { id: "coffrets", name: "Kits & coffrets", icon: Gift, count: 7, color: "#EF4444" },
];

const featuredProducts = [
  {
    id: 1,
    name: "Serum Eclat Vitamine C",
    brand: "Naya Cosmetics",
    price: 18500,
    oldPrice: 24000,
    rating: 4.8,
    reviews: 127,
    image: img.serum,
    badge: "Best-seller",
    badgeColor: "#F97316",
    category: "Huiles & serums",
  },
  {
    id: 2,
    name: "Beurre de Karite Pur du Ghana",
    brand: "Mama Africa Beauty",
    price: 8900,
    rating: 4.9,
    reviews: 203,
    image: img.shea,
    badge: "Bio",
    badgeColor: "#10B981",
    category: "Soins corps",
  },
  {
    id: 3,
    name: "Masque Detox Argile Ghassoul",
    brand: "Terre d'Afrique",
    price: 12500,
    rating: 4.7,
    reviews: 89,
    image: img.mask,
    badge: "Nouveau",
    badgeColor: "#0066FF",
    category: "Soins visage",
  },
  {
    id: 4,
    name: "Coffret Rituel Eclat 5 pieces",
    brand: "IPPOO Selection",
    price: 45000,
    oldPrice: 58000,
    rating: 4.9,
    reviews: 64,
    image: img.coffret,
    badge: "-22%",
    badgeColor: "#EF4444",
    category: "Kits & coffrets",
  },
  {
    id: 5,
    name: "Savon Noir Africain Artisanal",
    brand: "Osun Naturals",
    price: 4500,
    rating: 4.6,
    reviews: 312,
    image: img.soap,
    badge: "Populaire",
    badgeColor: "#E91E8C",
    category: "Produits naturels",
  },
  {
    id: 6,
    name: "Lait Corps Hydratant Baobab",
    brand: "Aduna Beauty",
    price: 14200,
    rating: 4.7,
    reviews: 156,
    image: img.spa,
    category: "Soins corps",
  },
];

const ingredients = [
  {
    name: "Beurre de Karite",
    origin: "Ghana, Burkina Faso",
    benefit: "Hydratation profonde, reparation",
    icon: "karite",
    desc: "Extrait de la noix de l'arbre a karite, ce beurre est utilise depuis des siecles pour nourrir la peau et les cheveux.",
  },
  {
    name: "Huile de Baobab",
    origin: "Senegal, Mali",
    benefit: "Regeneration cellulaire, anti-age",
    icon: "baobab",
    desc: "Riche en vitamines A, D, E et F, l'huile de baobab est un veritable elixir pour la peau mature.",
  },
  {
    name: "Argile Ghassoul",
    origin: "Maroc",
    benefit: "Purification, eclat naturel",
    icon: "ghassoul",
    desc: "Argile volcanique marocaine, le ghassoul purifie en douceur sans dessecher la peau.",
  },
  {
    name: "Huile de Marula",
    origin: "Afrique du Sud",
    benefit: "Anti-oxydant, protection",
    icon: "marula",
    desc: "Contient 4 fois plus de vitamine C que l'orange, ideale pour proteger la peau des agressions.",
  },
  {
    name: "Moringa",
    origin: "Afrique de l'Est",
    benefit: "Detoxification, eclat",
    icon: "moringa",
    desc: "Surnommee \"arbre de vie\", la poudre de moringa est un anti-oxydant surpuissant pour la peau.",
  },
  {
    name: "Savon Noir Africain",
    origin: "Ghana, Nigeria",
    benefit: "Nettoyage en profondeur",
    icon: "savon",
    desc: "Fabrique a partir de cendres de plantain et de beurre de karite, il purifie sans agresser.",
  },
];

const articles = [
  {
    id: 1,
    category: "Routine",
    title: "La routine coreen adaptee aux peaux noires et metissees",
    excerpt: "Les 10 etapes revisitees avec des ingredients africains pour un resultat optimal.",
    image: img.glow,
    date: "14 Mars 2026",
    readTime: "8 min",
    views: 2340,
  },
  {
    id: 2,
    category: "Guide",
    title: "Guide complet : choisir sa creme hydratante selon sa carnation",
    excerpt: "Decouvrez comment trouver le produit parfait adapte a votre type de peau.",
    image: img.bottles,
    date: "12 Mars 2026",
    readTime: "6 min",
    views: 1890,
  },
  {
    id: 3,
    category: "Tendance",
    title: "Les 5 serums vitamine C preferes des makeup artists africaines",
    excerpt: "Selection testee et approuvee par les professionnelles du continent.",
    image: img.serum,
    date: "10 Mars 2026",
    readTime: "5 min",
    views: 3120,
  },
  {
    id: 4,
    category: "DIY",
    title: "3 masques maison au karite pour un teint eclatant",
    excerpt: "Des recettes simples et efficaces a realiser chez soi avec des ingredients naturels.",
    image: img.shea,
    date: "9 Mars 2026",
    readTime: "4 min",
    views: 4560,
  },
  {
    id: 5,
    category: "Decouverte",
    title: "Cosmetique africaine : 10 marques emergentes a connaitre en 2026",
    excerpt: "Ces labels innovants qui revolutionnent l'industrie beaute sur le continent.",
    image: img.flatlay,
    date: "7 Mars 2026",
    readTime: "7 min",
    views: 2780,
  },
  {
    id: 6,
    category: "Bien-etre",
    title: "Rituel spa a la maison : recreer l'experience hammam africain",
    excerpt: "Du gommage au savon noir a l'hydratation au karite, le guide complet.",
    image: img.spa,
    date: "5 Mars 2026",
    readTime: "9 min",
    views: 1650,
  },
];

const routines = [
  {
    name: "Routine Matin Express",
    steps: ["Nettoyant doux", "Serum vitamine C", "Creme SPF 50", "Baume a levres"],
    duration: "5 min",
    skin: "Tous types",
    color: "#F97316",
  },
  {
    name: "Routine Soir Reparatrice",
    steps: ["Double nettoyage", "Tonique", "Serum retinol", "Huile de baobab", "Creme nuit"],
    duration: "10 min",
    skin: "Peaux seches",
    color: "#0066FF",
  },
  {
    name: "Rituel Hebdomadaire",
    steps: ["Gommage karite", "Masque ghassoul", "Serum intensif", "Beurre fouette"],
    duration: "30 min",
    skin: "Tous types",
    color: "#E91E8C",
  },
  {
    name: "SOS Anti-taches",
    steps: ["Nettoyant AHA", "Serum niacinamide", "Creme eclaircissante", "SPF 50+"],
    duration: "7 min",
    skin: "Peaux a imperfections",
    color: "#10B981",
  },
];

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// Map local product IDs to ProductDetail IDs
const cosmetiqueIdMap: Record<number, number> = { 1: 2, 2: 4, 3: 17, 4: 8, 5: 12, 6: 18 };

export function Cosmetique() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [likedProducts, setLikedProducts] = React.useState<Set<number>>(new Set());
  const [bookmarkedArticles, setBookmarkedArticles] = React.useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLikedProducts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedArticles((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredProducts =
    activeTab === "all"
      ? featuredProducts
      : featuredProducts.filter((p) =>
          p.category.toLowerCase().includes(activeTab.toLowerCase())
        );

  return (
    <div>
      <EditableSection pageId="cosmetique" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div
          className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]"
          style={{ fontSize: "11px" }}
        >
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">
            Catalogue
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>
            Cosmetique
          </span>
        </div>
      </div>

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={img.hero}
            alt="Cosmetique africaine"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>

        {/* Decorative circles */}
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,102,255,0.08) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 left-1/3 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(233,30,140,0.06) 0%, transparent 70%)" }}
        />

        {/* Floating editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block absolute right-8 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figGoldenSunglasses} alt="" className="w-[280px] h-auto rounded-bl-[40px]" style={{ filter: "saturate(0.8)" }} />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span
                className="px-3 py-1.5 text-white uppercase tracking-[0.15em]"
                style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#0066FF" }}
              >
                Cosmetique
              </span>
              <span
                className="text-white uppercase tracking-[0.15em]"
                style={{ fontSize: "9px", fontWeight: 700 }}
              >
                <strong>5</strong> rubriques &bull; <strong>58</strong> articles
              </span>
            </div>

            <h1
              className="text-white uppercase m-0 mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 6vw, 56px)",
                letterSpacing: "0.06em",
                lineHeight: 1.05,
              }}
            >
              L'art de la cosmetique africaine
            </h1>

            <p
              className="text-white/50 mb-8 max-w-lg"
              style={{ fontSize: "15px", lineHeight: 1.8 }}
            >
              Soins du visage et du corps, huiles precieuses, serums actifs et coffrets decouverte.
              Explorez les tresors naturels du continent au service de votre beaute.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-8 lg:gap-12">
              {[
                { value: "58", label: "Articles" },
                { value: "26", label: "Marques" },
                { value: "4.8", label: "Note moy." },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-[#D4B68A]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(22px, 3vw, 32px)",
                      fontWeight: 700,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-white/30 uppercase tracking-[0.15em] mt-1"
                    style={{ fontSize: "9px" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ SUBCATEGORIES NAV ══════════════════ */}
      <section className="bg-white border-b border-black/8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {subcategories.map((sub, i) => (
              <motion.button
                key={sub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => setActiveTab(activeTab === sub.id ? "all" : sub.id)}
                className={`group relative p-5 border text-left transition-all ${
                  activeTab === sub.id
                    ? "border-black/20 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
                    : "border-black/6 hover:border-black/15 hover:shadow-sm"
                }`}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${sub.color}15` }}
                >
                  <sub.icon size={18} style={{ color: sub.color }} />
                </div>
                <h3
                  className="m-0 mb-1 text-[#1A1A1A]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "14px",
                  }}
                >
                  {sub.name}
                </h3>
                <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  {sub.count} articles
                </span>
                {/* Active indicator */}
                {activeTab === sub.id && (
                  <motion.div
                    layoutId="activeSubTab"
                    className="absolute bottom-0 left-0 right-0 h-[3px]"
                    style={{ backgroundColor: sub.color }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ PRODUITS VEDETTES ══════════════════ */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span
                className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Selection IPPOO
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 32px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                }}
              >
                Produits vedettes
              </h2>
            </div>
            <Link
              to="/catalogue/cosmetique"
              className="hidden sm:flex items-center gap-2 text-[#0066FF] hover:gap-3 transition-all"
            >
              <span
                className="uppercase tracking-[0.12em]"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Tout voir
              </span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar">
            {[
              { key: "all", label: "Tous" },
              { key: "huiles", label: "Huiles" },
              { key: "soins corps", label: "Corps" },
              { key: "soins visage", label: "Visage" },
              { key: "kits", label: "Coffrets" },
              { key: "naturel", label: "Bio" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 px-4 py-2 uppercase tracking-[0.08em] transition-colors ${
                  activeTab === tab.key
                    ? "bg-[#1A1A1A] text-white"
                    : "bg-white border border-black/8 text-[#6B6355] hover:border-black/20"
                }`}
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Products grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
              >
                <Link to={`/produit/${cosmetiqueIdMap[product.id] || product.id}`} className="block">
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Badge */}
                  {product.badge && (
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]"
                      style={{
                        fontSize: "8px",
                        fontWeight: 700,
                        backgroundColor: product.badgeColor || "#1A1A1A",
                      }}
                    >
                      {product.badge}
                    </span>
                  )}
                  {/* Like button */}
                  <button
                    onClick={() => toggleLike(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
                  >
                    <Heart
                      size={14}
                      className={
                        likedProducts.has(product.id)
                          ? "text-[#EF4444] fill-[#EF4444]"
                          : "text-[#6B6355]"
                      }
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4 lg:p-5">
                  <span
                    className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1"
                    style={{ fontSize: "9px" }}
                  >
                    {product.brand}
                  </span>
                  <h3
                    className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#0066FF] transition-colors"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "16px",
                      lineHeight: 1.3,
                    }}
                  >
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={11}
                          className={
                            i < Math.floor(product.rating)
                              ? "text-[#D4B68A] fill-[#D4B68A]"
                              : "text-[#E8DCCB]"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>
                      {product.rating}
                    </span>
                    <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>
                      ({product.reviews} avis)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[#1A1A1A]"
                      style={{ fontSize: "16px", fontWeight: 700 }}
                    >
                      {formatFCFA(product.price)}
                    </span>
                    {product.oldPrice && (
                      <span
                        className="text-[#6B6355] line-through"
                        style={{ fontSize: "12px" }}
                      >
                        {formatFCFA(product.oldPrice)}
                      </span>
                    )}
                  </div>
                </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ INGREDIENTS PHARES ══════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span
              className="text-[#10B981] uppercase tracking-[0.2em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Ingredients stars
            </span>
            <h2
              className="text-white m-0 mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                letterSpacing: "0.04em",
              }}
            >
              Tresors naturels d'Afrique
            </h2>
            <p className="text-white/40 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Les ingredients ancestraux qui nourrissent, protegent et subliment votre peau.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ingredients.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-white/5 border border-white/8 hover:border-white/20 p-5 lg:p-6 transition-all hover:bg-white/8"
              >
                <div className="flex items-start gap-4">
                  {(() => { const Icon = ingredientIconMap[item.icon] || Sparkles; return <Icon size={28} className="text-[#D4B68A]" />; })()}
                  <div className="flex-1">
                    <h3
                      className="text-white m-0 mb-1"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "16px",
                      }}
                    >
                      {item.name}
                    </h3>
                    <span
                      className="text-[#D4B68A] uppercase tracking-[0.1em] block mb-2"
                      style={{ fontSize: "9px", fontWeight: 700 }}
                    >
                      {item.origin}
                    </span>
                    <p className="text-white/40 m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={12} className="text-[#10B981]" />
                      <span className="text-[#10B981]" style={{ fontSize: "11px", fontWeight: 700 }}>
                        {item.benefit}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ ROUTINES ══════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#E91E8C]" />
            <div>
              <span
                className="text-[#E91E8C] uppercase tracking-[0.2em] block mb-1"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Guides pratiques
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(20px, 3vw, 28px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                }}
              >
                Routines beaute recommandees
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {routines.map((routine, i) => (
              <motion.div
                key={routine.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group border border-black/6 hover:border-black/15 p-5 transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] cursor-pointer"
              >
                {/* Color accent bar */}
                <div className="w-8 h-[3px] mb-4" style={{ backgroundColor: routine.color }} />

                <h3
                  className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "16px",
                    lineHeight: 1.3,
                  }}
                >
                  {routine.name}
                </h3>

                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="flex items-center gap-1 text-[#6B6355]"
                    style={{ fontSize: "10px", fontWeight: 700 }}
                  >
                    <Clock size={10} /> {routine.duration}
                  </span>
                  <span
                    className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]"
                    style={{ fontSize: "9px", fontWeight: 700 }}
                  >
                    {routine.skin}
                  </span>
                </div>

                {/* Steps */}
                <div className="space-y-2">
                  {routine.steps.map((step, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0"
                        style={{
                          backgroundColor: routine.color,
                          fontSize: "9px",
                          fontWeight: 700,
                        }}
                      >
                        {si + 1}
                      </span>
                      <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ ARTICLES EDITO ══════════════════ */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span
              className="text-[#F97316] uppercase tracking-[0.2em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Magazine
            </span>
            <h2
              className="m-0 mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                color: "#1A1A1A",
                letterSpacing: "0.03em",
              }}
            >
              Articles & conseils beaute
            </h2>
            <p className="text-[#6B6355] max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Guides, tutoriels et tendances pour sublimer votre routine cosmetique.
            </p>
          </div>

          {/* Articles grid – editorial magazine style */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Main featured article */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <button
                  onClick={() => toggleBookmark(articles[0].id)}
                  className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 transition-colors"
                >
                  <Bookmark
                    size={16}
                    className={
                      bookmarkedArticles.has(articles[0].id)
                        ? "text-[#D4B68A] fill-[#D4B68A]"
                        : "text-white/60"
                    }
                  />
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span
                    className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block"
                    style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}
                  >
                    {articles[0].category}
                  </span>
                  <h3
                    className="text-white m-0 mb-3"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(18px, 2.5vw, 24px)",
                      lineHeight: 1.3,
                    }}
                  >
                    {articles[0].title}
                  </h3>
                  <p className="text-white/50 mb-3 hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    {articles[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Clock size={11} /> {articles[0].readTime}
                    </span>
                    <span style={{ fontSize: "10px", fontWeight: 700 }}>{articles[0].date}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Eye size={11} /> {articles[0].views.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Side articles */}
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 4).map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm"
                >
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span
                      className="text-[#0066FF] uppercase tracking-[0.1em] block mb-1"
                      style={{ fontSize: "8px", fontWeight: 700 }}
                    >
                      {article.category}
                    </span>
                    <h4
                      className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "14px",
                        lineHeight: 1.3,
                      }}
                    >
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                        <Clock size={10} /> {article.readTime}
                      </span>
                      <span style={{ fontSize: "10px", fontWeight: 700 }}>{article.date}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(article.id);
                    }}
                    className="shrink-0 self-start p-1 text-[#6B6355]/30 hover:text-[#B86B5A] transition-colors"
                  >
                    <Bookmark
                      size={14}
                      className={
                        bookmarkedArticles.has(article.id)
                          ? "text-[#D4B68A] fill-[#D4B68A]"
                          : ""
                      }
                    />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom articles row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
            {articles.slice(4).map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-4 transition-all cursor-pointer hover:shadow-sm"
              >
                <div className="w-28 h-28 shrink-0 overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="text-[#E91E8C] uppercase tracking-[0.1em] block mb-1"
                    style={{ fontSize: "8px", fontWeight: 700 }}
                  >
                    {article.category}
                  </span>
                  <h4
                    className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "15px",
                      lineHeight: 1.3,
                    }}
                  >
                    {article.title}
                  </h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2 hidden sm:block" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Clock size={10} /> {article.readTime}
                    </span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Eye size={10} /> {article.views.toLocaleString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ AVANT/APRES (CONFIANCE) ══════════════════ */}
      <section className="bg-white border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <ImageWithFallback
                  src={img.glow}
                  alt="Peau eclatante"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 lg:right-8 bg-[#1A1A1A] text-white px-5 py-4 shadow-lg"
                style={{ maxWidth: "200px" }}
              >
                <div
                  className="text-[#D4B68A]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "28px",
                    fontWeight: 700,
                  }}
                >
                  97%
                </div>
                <p className="text-white/60 m-0" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                  de nos lectrices constatent une amelioration visible en 4 semaines
                </p>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="text-[#10B981] uppercase tracking-[0.2em] block mb-3"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Pourquoi nous faire confiance
              </span>
              <h2
                className="m-0 mb-5"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 30px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                  lineHeight: 1.2,
                }}
              >
                Des soins testes, approuves et adaptes aux peaux africaines
              </h2>
              <p className="text-[#6B6355] mb-8" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Chaque produit reference dans notre guide est soigneusement selectionne, teste par notre
                comite d'expertes et adapte aux specificites des peaux noires, metissees et mates.
              </p>

              <div className="space-y-4">
                {[
                  { icon: ShieldCheck, color: "#0066FF", title: "Produits testes", desc: "Par un comite de 12 dermatologues et estheticiennes" },
                  { icon: Leaf, color: "#10B981", title: "Ingredients naturels", desc: "85% de nos references sont certifiees bio ou naturelles" },
                  { icon: TrendingUp, color: "#F97316", title: "Resultats prouves", desc: "Avis verifies et retours d'experience de notre communaute" },
                  { icon: Sparkles, color: "#E91E8C", title: "Selection editoriale", desc: "Curatee par nos redactrices beaute avec exigence" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${item.color}12` }}
                    >
                      <item.icon size={16} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h4
                        className="m-0 mb-0.5 text-[#1A1A1A]"
                        style={{ fontSize: "14px", fontWeight: 700 }}
                      >
                        {item.title}
                      </h4>
                      <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA NEWSLETTER ══════════════════ */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Floating editorial – Two women */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 0.12, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block absolute left-6 bottom-0 pointer-events-none z-[1]"
        >
          <img src={figTwoWomen} alt="" className="w-[220px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center relative z-10">
          <Droplets size={24} className="text-[#0066FF] mx-auto mb-4" />
          <h2
            className="text-white m-0 mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(20px, 3vw, 30px)",
              letterSpacing: "0.04em",
            }}
          >
            Votre dose de beaute hebdomadaire
          </h2>
          <p
            className="text-white/35 max-w-md mx-auto mb-8"
            style={{ fontSize: "13px", lineHeight: 1.7 }}
          >
            Recevez nos meilleures recommandations produits, tutoriels exclusifs et
            offres speciales directement dans votre boite mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]"
            />
            <button
              className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity"
              style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#0066FF" }}
            >
              S'abonner
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════ LIEN CATALOGUE ══════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
          <Link
            to="/catalogue/cosmetique"
            className="group flex items-center justify-center gap-3 text-[#1A1A1A] hover:text-[#0066FF] transition-colors"
          >
            <span
              className="uppercase tracking-[0.15em]"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Voir la categorie cosmetique dans le catalogue complet
            </span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <BannerCTA
        variant="gradient"
        title="Votre routine beaut&eacute; sur mesure"
        subtitle="Diagnostic de peau gratuit et recommandations personnalis&eacute;es par nos experts beaut&eacute; IPPOO."
        buttonText="Commencer le diagnostic"
        buttonLink="/conseil-personnalise"
        secondaryText="Voir tous les produits"
        secondaryLink="/marketplace"
      />
    </div>
  );
}