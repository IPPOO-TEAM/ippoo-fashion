import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Clock, Star, Heart, ArrowRight, Eye, Gem, ShoppingBag, Watch,
  Sparkles, Award, Focus, Crown, Glasses, Shirt, Smartphone,
  Palette, Dumbbell, Gift, Briefcase, ChevronDown,
} from "lucide-react";
import figGeometric from "figma:asset/4d2d9782d05c2d5c1f820f7a785317f0290728d8.png";
import figLuxuryBags from "figma:asset/c1dc9400f81183975c1e070d77f14e446e0d6207.png";
import { DualCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1618998584360-10a0c28eec0f?w=400&q=80",
  sacs: "https://images.unsplash.com/photo-1660695828417-9cc2724bf656?w=400&q=80",
  bijoux: "https://images.unsplash.com/photo-1757140448469-b89958de834d?w=400&q=80",
  tete: "https://images.unsplash.com/photo-1667655966125-abae0f5823f7?w=400&q=80",
  lunettes: "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=400&q=80",
  textile: "https://images.unsplash.com/photo-1696962701419-6f510910e838?w=400&q=80",
  montres: "https://images.unsplash.com/photo-1660370678274-42bdb518c294?w=400&q=80",
  vetements: "https://images.unsplash.com/photo-1712876718948-e95fd738aeb6?w=400&q=80",
  beaute: "https://images.unsplash.com/photo-1774380543796-17324581a070?w=400&q=80",
  tech: "https://images.unsplash.com/photo-1742626181963-1244929d2fdb?w=400&q=80",
  ceremonie: "https://images.unsplash.com/photo-1660695767719-283af6b9cae2?w=400&q=80",
  culturel: "https://images.unsplash.com/photo-1660695828373-fc5d2536ed28?w=400&q=80",
  sport: "https://images.unsplash.com/photo-1724453637584-782ef648d70a?w=400&q=80",
  vintage: "https://images.unsplash.com/photo-1664662566408-ef40c502a66b?w=400&q=80",
  earrings: "https://images.unsplash.com/photo-1532332248682-206cc786359f?w=400&q=80",
  leather: "https://images.unsplash.com/photo-1739511917069-748e229f1783?w=400&q=80",
};

const categories = [
  {
    id: "sacs",
    name: "Sacs & Bagagerie",
    icon: ShoppingBag,
    color: "#B86B5A",
    image: img.sacs,
    count: 9,
    desc: "Sacs \u00e0 main, sacs \u00e0 dos, bandouli\u00e8res, tote bags, pochettes, valises, portefeuilles et porte-monnaie.",
    items: ["Sacs \u00e0 main", "Sacs \u00e0 dos", "Bandouli\u00e8res", "Tote bags", "Pochettes", "Valises", "Sacs de voyage", "Portefeuilles", "Porte-monnaie"],
  },
  {
    id: "bijoux",
    name: "Bijoux",
    icon: Gem,
    color: "#C9A84C",
    image: img.bijoux,
    count: 9,
    desc: "Colliers, bracelets, bagues, boucles d'oreilles, cha\u00eenes, broches, parures et bijoux artisanaux.",
    items: ["Colliers", "Bracelets", "Bagues", "Boucles d'oreilles", "Cha\u00eenes", "Broches", "Parures", "Bijoux fantaisie", "Bijoux artisanaux"],
  },
  {
    id: "tete",
    name: "Accessoires de t\u00eate",
    icon: Crown,
    color: "#D4568A",
    image: img.tete,
    count: 7,
    desc: "Chapeaux, casquettes, bonnets, foulards, turbans, bandeaux et serre-t\u00eates pour sublimer chaque look.",
    items: ["Chapeaux", "Casquettes", "Bonnets", "Foulards", "Turbans", "Bandeaux", "Serre-t\u00eates"],
  },
  {
    id: "lunettes",
    name: "Lunettes & Vision",
    icon: Glasses,
    color: "#1A1A1A",
    image: img.lunettes,
    count: 3,
    desc: "Lunettes de soleil tendance, lunettes de vue d'occasion et \u00e9tuis \u00e9l\u00e9gants.",
    items: ["Lunettes de soleil", "Lunettes de vue (occasion)", "\u00c9tuis \u00e0 lunettes"],
  },
  {
    id: "textile",
    name: "Accessoires textile",
    icon: Sparkles,
    color: "#6B4A8A",
    image: img.textile,
    count: 5,
    desc: "\u00c9charpes en soie, ch\u00e2les en cachemire, foulards imprim\u00e9s, gants et mitaines pour chaque saison.",
    items: ["\u00c9charpes", "Foulards", "Ch\u00e2les", "Gants", "Mitaines"],
  },
  {
    id: "montres",
    name: "Montres & Temps",
    icon: Watch,
    color: "#8B6B4A",
    image: img.montres,
    count: 4,
    desc: "Montres classiques, montres sport, bracelets de montre interchangeables et coffrets de rangement.",
    items: ["Montres classiques", "Montres sport", "Bracelets de montre", "Bo\u00eetiers / coffrets"],
  },
  {
    id: "vetements",
    name: "Accessoires de v\u00eatements",
    icon: Shirt,
    color: "#0066FF",
    image: img.vetements,
    count: 6,
    desc: "Ceintures, bretelles, boutons d\u00e9coratifs, broches, pin's et patchs pour personnaliser vos tenues.",
    items: ["Ceintures", "Bretelles", "Boutons d\u00e9coratifs", "Broches", "Pin's", "Patchs"],
  },
  {
    id: "beaute",
    name: "Beaut\u00e9 & Petits accessoires",
    icon: Palette,
    color: "#E91E8C",
    image: img.beaute,
    count: 4,
    desc: "Trousses de maquillage, miroirs de poche, pinceaux et accessoires cheveux pour la touche finale.",
    items: ["Trousses de maquillage", "Miroirs de poche", "Pinceaux", "Accessoires cheveux"],
  },
  {
    id: "tech",
    name: "Tech & Modernes",
    icon: Smartphone,
    color: "#374151",
    image: img.tech,
    count: 4,
    desc: "Coques de t\u00e9l\u00e9phone styl\u00e9es, \u00e9couteurs, sacs pour ordinateur et montres connect\u00e9es d'occasion.",
    items: ["Coques de t\u00e9l\u00e9phone", "\u00c9couteurs", "Sacs pour ordinateur", "Montres connect\u00e9es"],
  },
  {
    id: "ceremonie",
    name: "C\u00e9r\u00e9monie & Luxe",
    icon: Award,
    color: "#C9A84C",
    image: img.ceremonie,
    count: 4,
    desc: "Bijoux de mariage, accessoires de soir\u00e9e, couronnes, diad\u00e8mes et pochettes \u00e9l\u00e9gantes.",
    items: ["Bijoux de mariage", "Accessoires de soir\u00e9e", "Couronnes / diad\u00e8mes", "Pochettes \u00e9l\u00e9gantes"],
  },
  {
    id: "culturel",
    name: "Culturels & Artisanaux",
    icon: Heart,
    color: "#F97316",
    image: img.culturel,
    count: 4,
    desc: "Perles africaines, bracelets traditionnels, tissus nou\u00e9s (headwrap) et objets faits main.",
    items: ["Perles africaines", "Bracelets traditionnels", "Tissus nou\u00e9s", "Objets faits main"],
  },
  {
    id: "sport",
    name: "Sport & Lifestyle",
    icon: Dumbbell,
    color: "#10B981",
    image: img.sport,
    count: 4,
    desc: "Casquettes sport, bandeaux, sacs de sport et brassards pour allier performance et style.",
    items: ["Casquettes sport", "Bandeaux", "Sacs de sport", "Brassards"],
  },
  {
    id: "divers",
    name: "Divers & Tendances",
    icon: Gift,
    color: "#EF4444",
    image: img.vintage,
    count: 4,
    desc: "Articles vintage, pi\u00e8ces uniques, upcycling cr\u00e9atif et accessoires personnalis\u00e9s sur mesure.",
    items: ["Articles vintage", "Pi\u00e8ces uniques", "Upcycling", "Accessoires personnalis\u00e9s"],
  },
];

const featuredItems = [
  { id: 1, name: "Boucles d'oreilles Soleil d'Or", brand: "Maison Loza", price: 35000, rating: 4.9, reviews: 78, image: img.earrings, badge: "Coup de coeur", color: "#F97316", cat: "Bijoux" },
  { id: 2, name: "Sac en cuir tress\u00e9 Sahel", brand: "Atelier Cuir Bamako", price: 48000, oldPrice: 62000, rating: 4.8, reviews: 145, image: img.sacs, badge: "-22%", color: "#EF4444", cat: "Sacs" },
  { id: 3, name: "Montre Classique Lagos", brand: "Chrono Heritage", price: 78000, rating: 4.7, reviews: 203, image: img.montres, badge: "Best-seller", color: "#8B6B4A", cat: "Montres" },
  { id: 4, name: "Turban Wax Royal Collection", brand: "Headwrap Queen", price: 12000, rating: 4.9, reviews: 312, image: img.tete, badge: "Populaire", color: "#10B981", cat: "T\u00eate" },
  { id: 5, name: "Lunettes Soleil Abidjan", brand: "Afrosun Optics", price: 25000, rating: 4.8, reviews: 67, image: img.lunettes, badge: "Nouveau", color: "#1A1A1A", cat: "Lunettes" },
  { id: 6, name: "Pochette artisanale en cuir", brand: "Atelier Cuir Bamako", price: 22000, rating: 4.6, reviews: 98, image: img.leather, badge: "Artisanal", color: "#F97316", cat: "Sacs" },
];

const articles = [
  { id: 1, cat: "Guide", title: "Les 10 bijoux incontournables de la mode africaine", excerpt: "Du bracelet manchette aux boucles statement, les pi\u00e8ces qui subliment chaque tenue.", image: img.hero, date: "14 Mars 2026", readTime: "7 min", views: 3890 },
  { id: 2, cat: "Tendance", title: "Maroquinerie africaine : les artisans qui rivalisent avec le luxe", excerpt: "Comment le cuir travaill\u00e9 \u00e0 la main du Sahel conquiert les fashionistas.", image: img.leather, date: "13 Mars 2026", readTime: "6 min", views: 2450 },
  { id: 3, cat: "Style", title: "L'art du headwrap : 8 fa\u00e7ons de nouer votre turban", excerpt: "Techniques ancestrales et styles modernes pour un accessoire iconique.", image: img.tete, date: "12 Mars 2026", readTime: "5 min", views: 5120 },
  { id: 4, cat: "D\u00e9couverte", title: "Perles africaines : entre tradition ancestrale et cr\u00e9ation contemporaine", excerpt: "Du Ghana au Cameroun, l'art des perles qui traverse les si\u00e8cles.", image: img.culturel, date: "11 Mars 2026", readTime: "8 min", views: 1980 },
];

const stylingTips = [
  { title: "La r\u00e8gle du 3", desc: "Ne portez pas plus de 3 accessoires statement \u00e0 la fois. \u00c9quilibrez un gros bijou avec des pi\u00e8ces discr\u00e8tes.", Icon: Sparkles },
  { title: "Harmoniser les m\u00e9taux", desc: "Or chaud avec terracotta, argent froid avec indigo. Restez coh\u00e9rent dans les tons m\u00e9talliques.", Icon: Award },
  { title: "Le point focal", desc: "Choisissez un seul accessoire comme point d'attention : boucles XXL ou sac color\u00e9, pas les deux.", Icon: Focus },
  { title: "L'art du turban", desc: "Un headwrap transforme n'importe quelle tenue basique en look \u00e9ditorial. Investissez dans de beaux tissus.", Icon: Crown },
];

const filters = ["Tous", "Homme", "Femme", "Unisexe", "Vintage", "Luxe", "Streetwear", "Africain", "Travail", "Mariage", "Sport"];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const accessoiresIdMap: Record<number, number> = { 1: 3, 2: 5, 3: 7, 4: 9, 5: 13, 6: 14 };

export function Accessoires() {
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [showAllCats, setShowAllCats] = React.useState(false);
  const [activeFilter, setActiveFilter] = React.useState("Tous");
  const catalogueRef = React.useRef<HTMLDivElement>(null);

  const totalItems = categories.reduce((sum, c) => sum + c.count, 0);
  const visibleCats = showAllCats ? categories : categories.slice(0, 6);

  const scrollToCatalogue = (catName: string) => {
    setActiveFilter(catName);
    setShowAllCats(true);
    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <EditableSection pageId="accessoires" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Accessoires</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Accessoires" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)" }} />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figGeometric} alt="" className="w-[260px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#F97316" }}>Accessoires</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}><strong>13</strong> cat&eacute;gories &bull; <strong>{totalItems}</strong> sous-cat&eacute;gories</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'univers complet de l'accessoire
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Sacs, bijoux, montres, lunettes, foulards, tech, sport, c&eacute;r&eacute;monie&hellip; 13 cat&eacute;gories pour accessoiriser chaque moment de votre vie avec style.
            </p>
            <div className="flex items-center gap-8 lg:gap-12">
              {[{ value: "13", label: "Cat\u00e9gories" }, { value: String(totalItems), label: "Types" }, { value: "350+", label: "Articles" }].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 13 Cat&eacute;gories - Grandes cartes visuelles */}
      <section className="bg-[#FAF8F5]" ref={catalogueRef}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Explorer par cat&eacute;gorie</span>
            <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 34px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>
              13 univers d'accessoires
            </h2>
            <p className="text-[#6B6355] max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.6 }}>
              Cliquez sur une cat&eacute;gorie pour d&eacute;couvrir tous les articles disponibles
            </p>
          </div>

          {/* Filtres rapides */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 border transition-all"
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  backgroundColor: activeFilter === f ? "#1A1A1A" : "white",
                  color: activeFilter === f ? "white" : "#6B6355",
                  borderColor: activeFilter === f ? "#1A1A1A" : "rgba(0,0,0,0.08)",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grille de cat&eacute;gories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCats.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="group cursor-pointer bg-white border border-black/6 hover:border-black/15 overflow-hidden transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                  onClick={() => scrollToCatalogue(cat.name)}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {/* Badge count */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: cat.color }}>
                      {cat.count} types
                    </div>
                    {/* Icon + Title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                          <Icon size={14} className="text-white" />
                        </div>
                        <h3 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>
                          {cat.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Description + sous-cat&eacute;gories */}
                  <div className="p-4 lg:p-5">
                    <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      {cat.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.slice(0, 5).map((item) => (
                        <span key={item} className="px-2 py-0.5 bg-[#FAF8F5] text-[#6B6355] border border-black/5" style={{ fontSize: "9px" }}>
                          {item}
                        </span>
                      ))}
                      {cat.items.length > 5 && (
                        <span className="px-2 py-0.5 text-[#B86B5A]" style={{ fontSize: "9px", fontWeight: 700 }}>
                          +{cat.items.length - 5} autres
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Voir plus / moins */}
          {!showAllCats && (
            <div className="text-center mt-8">
              <button
                onClick={() => setShowAllCats(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white uppercase tracking-[0.12em] hover:bg-[#333] transition-colors"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Voir les {categories.length - 6} autres cat&eacute;gories
                <ChevronDown size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Items */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>S&eacute;lection curat&eacute;e</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Pi&egrave;ces d'exception</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredItems.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                <Link to={`/produit/${accessoiresIdMap[item.id] || item.id}`} className="block">
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.color }}>{item.badge}</span>
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked(prev => { const n = new Set(prev); n.has(item.id) ? n.delete(item.id) : n.add(item.id); return n; }); }}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm">
                    <Heart size={14} className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                  </button>
                </div>
                <div className="p-4 lg:p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "9px" }}>{item.brand}</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "8px" }}>&bull;</span>
                    <span className="uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, color: item.color }}>{item.cat}</span>
                  </div>
                  <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#F97316] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.3 }}>{item.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, si) => (<Star key={si} size={10} className={si < Math.floor(item.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />))}
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{item.rating} ({item.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                    {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "12px" }}>{formatFCFA(item.oldPrice)}</span>}
                  </div>
                </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Styling Tips */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 0.12, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden xl:block absolute left-4 bottom-0 pointer-events-none z-[1]"
        >
          <img src={figLuxuryBags} alt="" className="w-[280px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Conseils de style</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>L'art d'accessoiriser</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stylingTips.map((tip, i) => (
              <motion.div key={tip.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-white/5 border border-white/8 hover:border-white/20 p-5 transition-all hover:bg-white/8">
                <tip.Icon size={28} className="text-[#D4B68A]" />
                <h3 className="text-white m-0 mb-2 mt-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{tip.title}</h3>
                <p className="text-white/40 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>&Agrave; lire aussi</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all cursor-pointer hover:shadow-sm">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 px-2 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}>{a.cat}</span>
                </div>
                <div className="p-4">
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DualCTA
        leftTitle="Personnalisez vos accessoires"
        leftDesc="Gravure, choix des mat&eacute;riaux et design sur mesure &mdash; nos artisans cr&eacute;ent des pi&egrave;ces uniques pour vous."
        leftButton="Demander un devis"
        leftLink="/conseil-personnalise"
        rightTitle="Ouvrez votre boutique"
        rightDesc="Vous &ecirc;tes artisan ou cr&eacute;ateur d'accessoires ? Vendez vos cr&eacute;ations sur IPPOO."
        rightButton="Devenir vendeur"
        rightLink="/espace-vendeur"
      />
    </div>
  );
}