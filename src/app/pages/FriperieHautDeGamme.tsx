import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import {
  ArrowRight, Star, Shield, Eye, Gem, Crown, Sparkles,
  CheckCircle, Globe, Award, TrendingUp, Heart, Package,
  ChevronRight, Shirt, ShoppingBag, Layers, MapPin, ExternalLink, Building2, Tag, SlidersHorizontal, Search, ChevronDown
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditableSection } from "../components/cms/EditableSection";

// ─── Images ─────────────────────────────────────────────────────────

const IMG = {
  hero: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80",
  handbag: "https://images.unsplash.com/photo-1583994009785-37ec30bf9342?w=400&q=80",
  blazer: "https://images.unsplash.com/photo-1720343354398-89c6aa6d12a4?w=400&q=80",
  coat: "https://images.unsplash.com/photo-1687052034884-391a9e5ea8dd?w=400&q=80",
  shoes: "https://images.unsplash.com/photo-1726986615735-a4c3969b27f7?w=400&q=80",
  sunglasses: "https://images.unsplash.com/photo-1532076904124-d4e8fe7fbbec?w=400&q=80",
  denim: "https://images.unsplash.com/photo-1536242851459-77de44f8b54c?w=400&q=80",
  vintage: "https://images.unsplash.com/photo-1664151104433-5880580513c6?w=400&q=80",
  couple: "https://images.unsplash.com/photo-1653242832879-d730d48617f9?w=400&q=80",
  silk: "https://images.unsplash.com/photo-1696962701419-6f510910e838?w=400&q=80",
  jewelry: "https://images.unsplash.com/photo-1687052001151-316f9356dbc0?w=400&q=80",
  // Produits
  prodTrench: "https://images.unsplash.com/photo-1717454169727-faf491653536?w=400&q=80",
  prodClutch: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=400&q=80",
  prodHeels: "https://images.unsplash.com/photo-1773858437929-60fbf3900bfc?w=400&q=80",
  prodAviator: "https://images.unsplash.com/photo-1615206036726-b7eba69bfb4c?w=400&q=80",
  prodScarf: "https://images.unsplash.com/photo-1628144029346-8a98676311b6?w=400&q=80",
  prodChino: "https://images.unsplash.com/photo-1718888646687-0e3d323a04f9?w=400&q=80",
  prodDress: "https://images.unsplash.com/photo-1773858440665-4703993388bc?w=400&q=80",
  prodBelt: "https://images.unsplash.com/photo-1665258918932-9e358bcfba0f?w=400&q=80",
  prodSweater: "https://images.unsplash.com/photo-1700912679829-bd525d1724a8?w=400&q=80",
  prodWatch: "https://images.unsplash.com/photo-1729744423745-46cbc707d6fc?w=400&q=80",
  prodSkirt: "https://images.unsplash.com/photo-1664542836576-7d6f20c76aa1?w=400&q=80",
  prodPolo: "https://images.unsplash.com/photo-1774773134425-c6e772d58533?w=400&q=80",
  prodLoafers: "https://images.unsplash.com/photo-1729744424887-d2228744e45b?w=400&q=80",
  prodLinen: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?w=400&q=80",
};

// ─── Cat&eacute;gories ──────────────────────────────────────────────────

const categories = [
  { icon: Shirt, label: "Vestes & Blazers", desc: "Coupes structur&eacute;es, mati&egrave;res nobles", image: IMG.blazer },
  { icon: Crown, label: "Sacs & Maroquinerie", desc: "Pi&egrave;ces de caract&egrave;re, cuir et finitions", image: IMG.handbag },
  { icon: Eye, label: "Lunettes & Accessoires", desc: "D&eacute;tails qui font la diff&eacute;rence", image: IMG.sunglasses },
  { icon: Gem, label: "Chaussures Premium", desc: "Cuir, daim, finitions soign&eacute;es", image: IMG.shoes },
  { icon: Sparkles, label: "Robes & Pi&egrave;ces f&eacute;minines", desc: "Coupes &eacute;l&eacute;gantes, tissus raffin&eacute;s", image: IMG.vintage },
  { icon: Layers, label: "Manteaux & Pardessus", desc: "Silhouettes affirm&eacute;es, pr&eacute;sence forte", image: IMG.coat },
];

// ─── Provenances ────────────────────────────────────────────────────

const provenances = [
  { country: "Italie", flag: "IT", desc: "Cuir, coupes taill&eacute;es, finitions de haute facture" },
  { country: "France", flag: "FR", desc: "Chic parisien, mati&egrave;res nobles, &eacute;l&eacute;gance discr&egrave;te" },
  { country: "Europe", flag: "EU", desc: "Labels reconnus, qualit&eacute; textile sup&eacute;rieure" },
  { country: "Asie", flag: "AS", desc: "S&eacute;lection pointue, finitions d&eacute;taill&eacute;es" },
];

// ─── Engagements ────────────────────────────────────────────────────

const engagements = [
  { icon: Shield, title: "S&eacute;lection exigeante", desc: "Chaque pi&egrave;ce est retenue pour sa qualit&eacute;, sa coupe, sa finition et son potentiel de valorisation." },
  { icon: Globe, title: "Provenances reconnues", desc: "Des circuits v&eacute;rifi&eacute;s en Italie, France, Europe et Asie, pour un niveau sup&eacute;rieur de qualit&eacute;." },
  { icon: Award, title: "Valeur stylistique", desc: "Des pi&egrave;ces &agrave; forte pr&eacute;sence visuelle, adapt&eacute;es &agrave; une garde-robe affirm&eacute;e ou &agrave; la revente s&eacute;lective." },
  { icon: TrendingUp, title: "Accessibilit&eacute; avantageuse", desc: "Des tarifs plus avantageux que les circuits classiques du neuf, sans concession sur l'image et le style." },
  { icon: Star, title: "Raret&eacute; relative", desc: "Des pi&egrave;ces plus rares, plus soign&eacute;es et plus valorisantes, introuvables dans le circuit courant." },
  { icon: Heart, title: "Pour amateurs & pros", desc: "S'adresse aux amateurs de belles pi&egrave;ces, revendeurs sp&eacute;cialis&eacute;s, stylistes et cr&eacute;ateurs d'image." },
];

// ─── Articles / Produits ────────────────────────────────────────────

const catalogueFilters = ["Tous", "Manteaux", "Maroquinerie", "Chaussures", "Accessoires", "Pantalons", "Robes", "Hauts", "Vestes"];

const products = [
  { id: "fhg-01", name: "Trench-coat camel coupe longue", brand: "MAX&MARA", origin: "Italie", cat: "Manteaux", price: 18500, oldPrice: 45000, image: IMG.prodTrench, badge: "Premium", rating: 4.8, reviews: 24, etat: "Excellent" },
  { id: "fhg-02", name: "Pochette cuir grain&eacute; noir", brand: "Furla", origin: "France", cat: "Maroquinerie", price: 8200, oldPrice: 22000, image: IMG.prodClutch, badge: "Rare", rating: 4.6, reviews: 18, etat: "Tr&egrave;s bon" },
  { id: "fhg-03", name: "Escarpins cuir verni talon 8cm", brand: "Massimo Dutti", origin: "Italie", cat: "Chaussures", price: 12900, oldPrice: 35000, image: IMG.prodHeels, badge: null, rating: 4.5, reviews: 31, etat: "Excellent" },
  { id: "fhg-04", name: "Lunettes aviator monture dor&eacute;e", brand: "Calvin Klein", origin: "Europe", cat: "Accessoires", price: 6800, oldPrice: 18500, image: IMG.prodAviator, badge: "Tendance", rating: 4.7, reviews: 42, etat: "Neuf" },
  { id: "fhg-05", name: "Foulard soie imprim&eacute; floral", brand: "Sandro", origin: "France", cat: "Accessoires", price: 5400, oldPrice: 14000, image: IMG.prodScarf, badge: null, rating: 4.4, reviews: 15, etat: "Tr&egrave;s bon" },
  { id: "fhg-06", name: "Chino taill&eacute; coton premium", brand: "Hugo Boss", origin: "Europe", cat: "Pantalons", price: 9700, oldPrice: 26000, image: IMG.prodChino, badge: "Bestseller", rating: 4.9, reviews: 56, etat: "Excellent" },
  { id: "fhg-07", name: "Robe cocktail satin&eacute;e noire", brand: "Maje", origin: "Italie", cat: "Robes", price: 14500, oldPrice: 38000, image: IMG.prodDress, badge: "Premium", rating: 4.8, reviews: 29, etat: "Excellent" },
  { id: "fhg-08", name: "Ceinture cuir pleine fleur", brand: "Reiss", origin: "Italie", cat: "Accessoires", price: 4900, oldPrice: 12500, image: IMG.prodBelt, badge: null, rating: 4.3, reviews: 22, etat: "Bon" },
  { id: "fhg-09", name: "Pull cachemire col rond beige", brand: "COS", origin: "Europe", cat: "Hauts", price: 11200, oldPrice: 32000, image: IMG.prodSweater, badge: "Premium", rating: 4.7, reviews: 37, etat: "Excellent" },
  { id: "fhg-10", name: "Montre automatique acier bross&eacute;", brand: "Tommy Hilfiger", origin: "Europe", cat: "Accessoires", price: 22800, oldPrice: 55000, image: IMG.prodWatch, badge: "Rare", rating: 4.9, reviews: 14, etat: "Tr&egrave;s bon" },
  { id: "fhg-11", name: "Jupe crayon laine stretch", brand: "Claudie Pierlot", origin: "France", cat: "Robes", price: 7600, oldPrice: 19500, image: IMG.prodSkirt, badge: null, rating: 4.5, reviews: 20, etat: "Excellent" },
  { id: "fhg-12", name: "Polo pima coton ajust&eacute;", brand: "Ted Baker", origin: "Royaume-Uni", cat: "Hauts", price: 6200, oldPrice: 16000, image: IMG.prodPolo, badge: "Tendance", rating: 4.6, reviews: 33, etat: "Neuf" },
  { id: "fhg-13", name: "Mocassins cuir souple cognac", brand: "Massimo Dutti", origin: "Italie", cat: "Chaussures", price: 15400, oldPrice: 38000, image: IMG.prodLoafers, badge: "Bestseller", rating: 4.8, reviews: 47, etat: "Excellent" },
  { id: "fhg-14", name: "Chemise lin premium coupe ample", brand: "Sandro", origin: "France", cat: "Hauts", price: 8900, oldPrice: 24000, image: IMG.prodLinen, badge: null, rating: 4.4, reviews: 26, etat: "Tr&egrave;s bon" },
  { id: "fhg-15", name: "Blazer crois&eacute; laine vierge", brand: "Hugo Boss", origin: "Italie", cat: "Vestes", price: 19800, oldPrice: 52000, image: IMG.blazer, badge: "Premium", rating: 4.9, reviews: 38, etat: "Excellent" },
  { id: "fhg-16", name: "Pardessus droit cachemire gris", brand: "MAX&MARA", origin: "Italie", cat: "Manteaux", price: 24500, oldPrice: 65000, image: IMG.coat, badge: "Rare", rating: 4.8, reviews: 12, etat: "Excellent" },
];

const formatFCFA = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// ─── Marques r&eacute;f&eacute;renc&eacute;es ──────────────────────────────────────

const marques = [
  { name: "Massimo Dutti", origin: "Espagne", segment: "Pr&ecirc;t-&agrave;-porter &eacute;l&eacute;gant" },
  { name: "COS", origin: "Su&egrave;de", segment: "Minimalisme contemporain" },
  { name: "Sandro", origin: "France", segment: "Casual chic parisien" },
  { name: "Maje", origin: "France", segment: "F&eacute;minin sophistiqu&eacute;" },
  { name: "Hugo Boss", origin: "Allemagne", segment: "Tailoring & pr&ecirc;t-&agrave;-porter" },
  { name: "Ted Baker", origin: "Royaume-Uni", segment: "Style britannique raffin&eacute;" },
  { name: "MAX&MARA", origin: "Italie", segment: "Manteaux & coupes structur&eacute;es" },
  { name: "Reiss", origin: "Royaume-Uni", segment: "Mode urbaine premium" },
  { name: "Furla", origin: "Italie", segment: "Maroquinerie & accessoires" },
  { name: "Claudie Pierlot", origin: "France", segment: "Chic d&eacute;contract&eacute;" },
  { name: "Tommy Hilfiger", origin: "&Eacute;tats-Unis", segment: "Sportswear premium" },
  { name: "Calvin Klein", origin: "&Eacute;tats-Unis", segment: "Minimalisme moderne" },
];

// ─── Enseignes partenaires ──────────────────────────────────────────

const enseignes = [
  { name: "Vestiaire Collective", location: "Paris, France", type: "Plateforme seconde main luxe", desc: "Leader europ&eacute;en de la revente de pi&egrave;ces de cr&eacute;ateurs et marques premium v&eacute;rifi&eacute;es." },
  { name: "Kilo Shop", location: "Paris & Milan", type: "Friperie au kilo premium", desc: "S&eacute;lection tri&eacute;e au poids, avec un segment haut de gamme tri&eacute; et pr&eacute;sent&eacute; avec soin." },
  { name: "Episode", location: "Amsterdam, Pays-Bas", type: "Vintage haut de gamme", desc: "R&eacute;f&eacute;rence europ&eacute;enne du vintage s&eacute;lectionn&eacute;, avec des pi&egrave;ces des ann&eacute;es 70 &agrave; 2000." },
  { name: "Beyond Retro", location: "Londres, Royaume-Uni", type: "Vintage curated", desc: "Friperie londonienne reconnue pour ses pi&egrave;ces vintage tri&eacute;es et ses collaborations mode." },
  { name: "Humana Vintage", location: "Berlin, Allemagne", type: "Seconde main &eacute;thique", desc: "Cha&icirc;ne europ&eacute;enne &agrave; vocation sociale avec un segment premium soigneusement s&eacute;lectionn&eacute;." },
  { name: "East Market Milano", location: "Milan, Italie", type: "March&eacute; vintage italien", desc: "March&eacute; mensuel milanais r&eacute;unissant les meilleures pi&egrave;ces vintage italiennes et europ&eacute;ennes." },
];

// ─── Component ──────────────────────────────────────────────────────

export function FriperieHautDeGamme() {
  const [activeFilter, setActiveFilter] = React.useState("Tous");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [liked, setLiked] = React.useState<Set<string>>(new Set());
  const [showAll, setShowAll] = React.useState(false);
  const catalogueRef = React.useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter(p => {
    const matchCat = activeFilter === "Tous" || p.cat === activeFilter;
    const matchSearch = searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

  const toggleLike = (id: string) => {
    setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  return (
    <div>
      <EditableSection pageId="friperie-haut" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/friperie" className="hover:text-[#D4523A] transition-colors">Friperie</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Haut de gamme</span>
        </div>
      </div>

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "85vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.hero} alt="Friperie haut de gamme africaine" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
        </div>
        {/* Floating premium vignettes (desktop) */}
        <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 z-10 flex-col gap-3">
          {[IMG.sunglasses, IMG.shoes, IMG.handbag].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.25 }}
              className="w-24 border border-white/15 overflow-hidden"
              style={{ aspectRatio: "1/1" }}
            >
              <ImageWithFallback src={src} alt="" className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-24" style={{ minHeight: "85vh" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="max-w-2xl">
            
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 56px)", lineHeight: 1.05 }}>
              La friperie haut de gamme,{" "}
              <span className="text-[#E8A830]">s&eacute;lectionn&eacute;e &agrave; la source</span>
            </h1>
            <p className="text-white/65 max-w-xl mb-10 m-0" style={{ fontSize: "15.5px", lineHeight: 1.85 }}>
              Des pi&egrave;ces choisies avec exigence, issues de circuits reconnus et pens&eacute;es pour une allure plus distinctive, plus soign&eacute;e et plus affirm&eacute;e.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.a
                href="#categories"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E8A830] text-[#1A1A1A] uppercase tracking-[0.15em] hover:bg-[#D49A20] transition-colors no-underline"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                <Gem size={15} />
                D&eacute;couvrir la s&eacute;lection
              </motion.a>
              <motion.a
                href="#argumentaire"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white uppercase tracking-[0.15em] hover:bg-white/10 transition-colors no-underline"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                En savoir plus
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ INTRODUCTION ═══ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="inline-block text-[#E8A830] uppercase tracking-[0.2em] mb-4" style={{ fontSize: "10px", fontWeight: 700 }}>L'exigence de la s&eacute;lection</span>
              <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 38px)", lineHeight: 1.15 }}>
                Quand la seconde main atteint un <span className="text-[#D4523A]">niveau sup&eacute;rieur</span>
              </h2>
              <div className="text-[#6B6355] space-y-4" style={{ fontSize: "14.5px", lineHeight: 1.85 }}>
                <p className="m-0">
                  La friperie haut de gamme r&eacute;v&egrave;le toute la valeur d'un v&ecirc;tement de seconde vie lorsque la s&eacute;lection, la provenance, la qualit&eacute; des mati&egrave;res et la pr&eacute;sentation sont trait&eacute;es avec exigence. Cette rubrique met en avant des pi&egrave;ces issues de circuits reconnus en Italie, en France, en Europe ou en Asie, o&ugrave; le pr&ecirc;t-&agrave;-porter, les accessoires et certaines finitions atteignent un niveau sup&eacute;rieur en mati&egrave;re de coupe, de tenue, de style et d'image.
                </p>
                
                <p className="m-0">
                  Cette s&eacute;lection s'adresse aux amateurs de belles pi&egrave;ces, aux revendeurs sp&eacute;cialis&eacute;s, aux stylistes, aux cr&eacute;ateurs d'image et &agrave; toutes les personnes qui souhaitent acc&eacute;der &agrave; une friperie plus raffin&eacute;e, plus expressive et plus forte visuellement. Elle permet d'inscrire la seconde main dans un registre o&ugrave; la qualit&eacute;, la singularit&eacute; et la valeur stylistique prennent une place centrale.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.blazer} alt="Blazer premium" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                  </div>
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.shoes} alt="Chaussures cuir" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                  </div>
                </div>
                <div className="space-y-3 pt-8">
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.sunglasses} alt="Lunettes premium" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                  </div>
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.coat} alt="Manteau &eacute;l&eacute;gant" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-[#1A1A1A] text-white px-5 py-4 shadow-xl"
              >
                <span className="text-[#E8A830] block" style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>HG</span>
                <span className="text-white/60" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Haut de gamme</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CAT&Eacute;GORIES ═══ */}
      <section id="categories" className="py-20 lg:py-28 bg-[#FAF8F5] scroll-mt-10">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", lineHeight: 1.15 }}>
              Des pi&egrave;ces &agrave; forte <span className="text-[#D4523A]">pr&eacute;sence visuelle</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Vestes, sacs, lunettes, chaussures, robes et manteaux, s&eacute;lectionn&eacute;s pour leur coupe, leurs mati&egrave;res et leur potentiel de valorisation.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-7 h-7 rounded-full bg-[#E8A830]/20 flex items-center justify-center">
                          <Icon size={13} className="text-[#E8A830]" />
                        </div>
                        <span className="text-white" style={{ fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: cat.label }} />
                      </div>
                      <span className="text-white/50" style={{ fontSize: "10px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: cat.desc }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ PROVENANCES ═══ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <ImageWithFallback src={IMG.couple} alt="Couple africain mode premium" className="w-full h-full object-cover" />
              </div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-3 -right-3 lg:right-8 bg-white shadow-xl border border-black/5 px-5 py-4"
              >
                
                <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700 }}>4 zones d'approvisionnement</span>
                <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>Italie, France, Europe, Asie</span>
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 36px)", lineHeight: 1.15 }}>
                Des circuits <span className="text-[#D4523A]">reconnus</span> et v&eacute;rifi&eacute;s
              </h2>
              <div className="space-y-4">
                {provenances.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-[#FAF8F5] border border-black/5 hover:border-[#E8A830]/20 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#E8A830]/10 flex items-center justify-center shrink-0">
                      <Globe size={16} className="text-[#E8A830]" />
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] block mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{p.country}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "12.5px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ ARGUMENTAIRE SPLIT ═══ */}
      <section id="argumentaire" className="py-0 bg-[#1A1A1A] scroll-mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden" style={{ minHeight: "550px" }}>
            <ImageWithFallback src={IMG.denim} alt="Style premium africain" className="w-full h-full object-cover absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 left-8 bg-white/10 backdrop-blur-md px-5 py-4 max-w-[280px]"
            >
              <span className="text-white" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                L'&eacute;l&eacute;gance, la qualit&eacute; per&ccedil;ue, la raret&eacute; relative et une accessibilit&eacute; plus avantageuse.
              </span>
            </motion.div>
          </div>
          <div className="flex items-center px-8 lg:px-16 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 34px)", lineHeight: 1.2 }}>
                Une offre plus <span className="text-[#E8A830]">rare</span>, plus soign&eacute;e, plus <span className="text-[#E8A830]">valorisante</span>
              </h2>
              <div className="text-white/60 space-y-4" style={{ fontSize: "14px", lineHeight: 1.85 }}>
                <p className="m-0">
                  Cette s&eacute;lection repose sur des provenances reconnues et sur des pi&egrave;ces retenues pour leur qualit&eacute;, leur coupe, leur finition et leur potentiel de valorisation. Elle rassemble des articles &agrave; forte pr&eacute;sence visuelle, adapt&eacute;s aussi bien &agrave; une garde-robe plus affirm&eacute;e qu'&agrave; une revente s&eacute;lective.
                </p>
                <p className="m-0">
                  L'ensemble permet d'associer l'&eacute;l&eacute;gance, la qualit&eacute; per&ccedil;ue, la raret&eacute; relative et une accessibilit&eacute; plus avantageuse que les circuits classiques du neuf, tout en conservant une exigence forte sur l'image et le style.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { num: "100%", label: "S\u00e9lectionn\u00e9" },
                  { num: "4", label: "Provenances" },
                  { num: "HG", label: "Haut de gamme" },
                ].map((s, i) => (
                  null
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ ENGAGEMENTS ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", lineHeight: 1.15 }}>
              Pourquoi choisir la <span className="text-[#E8A830]">friperie haut de gamme</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {engagements.map((e, i) => {
              const Icon = e.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white p-7 border border-black/5 hover:border-[#E8A830]/30 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#E8A830]/8 flex items-center justify-center mb-5 group-hover:bg-[#E8A830]/15 transition-colors">
                    <Icon size={20} className="text-[#E8A830]" />
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2 m-0" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: e.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: e.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ CATALOGUE PRODUITS ═══ */}
      <section id="produits" className="py-16 lg:py-24 bg-white scroll-mt-10" ref={catalogueRef}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="inline-block text-[#E8A830] uppercase tracking-[0.2em] mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", lineHeight: 1.15 }}>
              Nos <span className="text-[#D4523A]">articles</span> haut de gamme
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              {filteredProducts.length} pi&egrave;ce{filteredProducts.length > 1 ? "s" : ""} tri&eacute;e{filteredProducts.length > 1 ? "s" : ""} sur le volet, avec provenance v&eacute;rifi&eacute;e et prix en FCFA.
            </p>
          </motion.div>

          {/* Barre de recherche */}
          <div className="max-w-xl mx-auto mb-6">
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6355]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowAll(true); }}
                placeholder="Rechercher par article ou marque..."
                className="w-full py-3 pl-11 pr-4 border border-black/10 bg-[#FAF8F5] text-[#1A1A1A] placeholder-[#6B6355]/50 focus:outline-none focus:border-[#E8A830]/40 transition-colors"
                style={{ fontSize: "13px" }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6355] hover:text-[#1A1A1A]" style={{ fontSize: "12px" }}>
                  Effacer
                </button>
              )}
            </div>
          </div>

          {/* Filtres cat&eacute;gories */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <div className="flex items-center gap-1.5 mr-2 text-[#6B6355]">
              <SlidersHorizontal size={13} />
              <span style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Filtrer</span>
            </div>
            {catalogueFilters.map((f) => (
              <button
                key={f}
                onClick={() => { setActiveFilter(f); setShowAll(false); }}
                className="px-3.5 py-1.5 border transition-all"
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
                {f !== "Tous" && (
                  <span className="ml-1.5 opacity-50">({products.filter(p => p.cat === f).length})</span>
                )}
              </button>
            ))}
          </div>

          {/* Grille produits 2 colonnes */}
          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleProducts.map((prod, i) => {
                const discount = Math.round((1 - prod.price / prod.oldPrice) * 100);
                return (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="group bg-white border border-black/5 hover:border-[#E8A830]/25 overflow-hidden transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
                      <ImageWithFallback src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {/* Badge */}
                      {prod.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 bg-[#E8A830] text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                          {prod.badge}
                        </span>
                      )}
                      {/* Discount */}
                      <span className="absolute top-3 right-12 px-2 py-1 bg-[#D4523A] text-white uppercase tracking-[0.05em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                        -{discount}%
                      </span>
                      {/* Like */}
                      <button
                        onClick={() => toggleLike(prod.id)}
                        className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors"
                      >
                        <Heart size={14} className={liked.has(prod.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                      </button>
                      {/* Provenance */}
                      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 flex items-center gap-1.5">
                        <Globe size={10} className="text-[#E8A830]" />
                        <span className="text-[#1A1A1A]" style={{ fontSize: "9px", fontWeight: 700 }}>{prod.origin}</span>
                      </div>
                      {/* &Eacute;tat */}
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1">
                        <span className="text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: prod.etat }} />
                      </div>
                    </div>

                    {/* Infos */}
                    <div className="p-4 lg:p-5">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "9px" }}>{prod.brand}</span>
                        <span className="text-[#6B6355]" style={{ fontSize: "8px" }}>&bull;</span>
                        <span className="text-[#E8A830] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: prod.cat }} />
                      </div>
                      <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#D4523A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: prod.name }} />
                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }, (_, si) => (
                            <Star key={si} size={10} className={si < Math.floor(prod.rating) ? "text-[#E8A830] fill-[#E8A830]" : "text-[#E8DCCB]"} />
                          ))}
                        </div>
                        <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{prod.rating} ({prod.reviews})</span>
                      </div>
                      {/* Prix */}
                      <div className="flex items-end gap-2">
                        <span className="text-[#D4523A]" style={{ fontSize: "18px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                          {formatFCFA(prod.price)} <span style={{ fontSize: "10px" }}>FCFA</span>
                        </span>
                        <span className="text-[#6B6355] line-through" style={{ fontSize: "11px" }}>
                          {formatFCFA(prod.oldPrice)}
                        </span>
                      </div>
                      {/* Footer */}
                      <div className="mt-3 pt-3 border-t border-black/5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle size={11} className="text-[#22C55E]" />
                          <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>Seconde main v&eacute;rifi&eacute;e</span>
                        </div>
                        <button className="flex items-center gap-1.5 text-[#E8A830] hover:text-[#D49A20] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                          Voir <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search size={40} className="mx-auto text-[#E8DCCB] mb-4" />
              <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Aucun article ne correspond &agrave; votre recherche.</p>
              <button onClick={() => { setActiveFilter("Tous"); setSearchQuery(""); }} className="mt-4 text-[#E8A830] hover:text-[#D49A20] uppercase tracking-[0.1em] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
                R&eacute;initialiser les filtres
              </button>
            </div>
          )}

          {/* Voir plus */}
          {!showAll && filteredProducts.length > 8 && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1A1A1A] text-white uppercase tracking-[0.12em] hover:bg-[#333] transition-colors"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Voir les {filteredProducts.length - 8} autres articles
                <ChevronDown size={14} />
              </button>
            </div>
          )}

          {/* Stats r&eacute;sum&eacute; */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: String(products.length), label: "Articles" },
              { value: String(catalogueFilters.length - 1), label: "Cat&eacute;gories" },
              { value: "12", label: "Marques" },
              { value: "-60%", label: "Vs. prix neuf" },
            ].map((s, i) => (
              <div key={i} className="text-center py-5 bg-[#FAF8F5] border border-black/5">
                <div className="text-[#E8A830]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: s.value }} />
                <div className="text-[#6B6355] uppercase tracking-[0.12em] mt-1" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: s.label }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NOS MARQUES ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", lineHeight: 1.15 }}>
              Nos <span className="text-[#E8A830]">marques</span> r&eacute;f&eacute;renc&eacute;es
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Des labels reconnus pour leur qualit&eacute;, leur coupe et leur positionnement premium dans le pr&ecirc;t-&agrave;-porter international.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {marques.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="bg-white border border-black/5 p-5 hover:border-[#E8A830]/25 hover:shadow-md transition-all text-center group"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#1A1A1A] flex items-center justify-center mb-4 group-hover:bg-[#E8A830] transition-colors">
                  <span className="text-white" style={{ fontSize: "16px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                    {m.name.charAt(0)}
                  </span>
                </div>
                <h4 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{m.name}</h4>
                <span className="text-[#6B6355] block mb-1" style={{ fontSize: "10px" }} dangerouslySetInnerHTML={{ __html: m.origin }} />
                <span className="text-[#E8A830]" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: m.segment }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ENSEIGNES PARTENAIRES ═══ */}
      <section className="py-20 lg:py-28 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", lineHeight: 1.15 }}>
              Enseignes <span className="text-[#E8A830]">partenaires</span>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Les circuits d'approvisionnement et plateformes avec lesquelles nous collaborons pour garantir la qualit&eacute; et l'authenticit&eacute; de chaque pi&egrave;ce.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {enseignes.map((ens, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 p-6 hover:border-[#E8A830]/30 hover:bg-white/8 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#E8A830]/15 flex items-center justify-center shrink-0 group-hover:bg-[#E8A830]/25 transition-colors">
                    <Building2 size={20} className="text-[#E8A830]" />
                  </div>
                  <div>
                    <h4 className="text-white m-0 mb-1" style={{ fontSize: "15px", fontWeight: 700 }}>{ens.name}</h4>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={10} className="text-[#E8A830]" />
                      <span className="text-white/40" style={{ fontSize: "10px" }}>{ens.location}</span>
                    </div>
                  </div>
                </div>
                <span className="inline-block bg-[#E8A830]/10 text-[#E8A830] px-3 py-1 mb-3 uppercase tracking-[0.08em]" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: ens.type }} />
                <p className="text-white/50 m-0" style={{ fontSize: "12.5px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: ens.desc }} />
                <div className="mt-4 pt-3 border-t border-white/8">
                  <button className="flex items-center gap-1.5 text-[#E8A830] hover:text-white transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <ExternalLink size={11} /> En savoir plus
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GALERIE LIFESTYLE ═══ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", lineHeight: 1.15 }}>
              L'allure <span className="text-[#D4523A]">haut de gamme</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[IMG.blazer, IMG.vintage, IMG.silk, IMG.couple, IMG.jewelry, IMG.coat, IMG.denim, IMG.handbag].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative overflow-hidden group cursor-pointer"
              >
                <div style={{ aspectRatio: i % 3 === 0 ? "3/4" : "1/1" }}>
                  <ImageWithFallback src={src} alt="Friperie haut de gamme" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-[#E8A830]/15 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.jewelry} alt="Mode premium africaine" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Crown size={20} className="text-[#E8A830]" />
              
            </div>
            <h2 className="text-white mb-6 mx-auto" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4.5vw, 44px)", lineHeight: 1.1, maxWidth: "750px" }}>
              D&eacute;couvrez une s&eacute;lection haut de gamme pens&eacute;e pour aller plus loin dans le <span className="text-[#E8A830]">style</span>, la <span className="text-[#E8A830]">qualit&eacute;</span> et la <span className="text-[#E8A830]">distinction</span>
            </h2>
            <p className="text-white/55 max-w-2xl mx-auto mb-10 m-0" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Parce que la seconde main, quand elle est trait&eacute;e avec exigence, peut produire une allure de niveau sup&eacute;rieur.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="#categories"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-10 py-4 bg-[#E8A830] text-[#1A1A1A] uppercase tracking-[0.15em] hover:bg-[#D49A20] transition-colors no-underline"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                <Gem size={15} />
                Explorer la s&eacute;lection
              </motion.a>
              <Link
                to="/friperie"
                className="inline-flex items-center gap-2 px-10 py-4 border border-white/25 text-white uppercase tracking-[0.15em] hover:bg-white/10 transition-colors no-underline"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                <ArrowRight size={15} />
                Retour &agrave; la Friperie
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}