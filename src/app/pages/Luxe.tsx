import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowRight, Clock, Crown, Gem, Sparkles, Eye, ShieldCheck, Heart, Star, Award,
} from "lucide-react";
import figTurquoise from "figma:asset/7e9d9331953ef3b392c1b8c7f94b8fab51e773e3.png";
import figLuxuryBags from "figma:asset/c1dc9400f81183975c1e070d77f14e446e0d6207.png";
import { ProductsSection } from "../components/ProductsSection";
import { DualCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const ACCENT = "#C9A84C";
const ACCENT_DARK = "#1A1A1A";

const img = {
  hero: "https://images.unsplash.com/photo-1712196053033-d35490ace1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwbHV4dXJ5JTIwZXZlbmluZyUyMGdvd258ZW58MXx8fHwxNzczNjEyNzE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  jewelry: "https://images.unsplash.com/photo-1673710672680-944563ff9cce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZ29sZCUyMGpld2VscnklMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzczNjEyNzE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  handbag: "https://images.unsplash.com/photo-1760624294582-5341f33f9fa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkZXNpZ25lciUyMGhhbmRiYWclMjBsZWF0aGVyJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzM2MTI3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  runway: "https://images.unsplash.com/photo-1760893107459-083fc58dee41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwcnVud2F5JTIwaGF1dGUlMjBjb3V0dXJlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM2MTI3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  perfume: "https://images.unsplash.com/photo-1663274424477-57f1e62ecc12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlcyUyMGdvbGQlMjBwcmVtaXVtJTIwY29zbWV0aWNzfGVufDF8fHx8MTc3MzYxMjcxOHww&ixlib=rb-4.1.0&q=80&w=1080",
  watch: "https://images.unsplash.com/photo-1636289026470-cb40ece1ebc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGRpYW1vbmQlMjBhY2Nlc3NvcmllcyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzczNjEyNzE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  silk: "https://images.unsplash.com/photo-1630961680574-158007a1fb73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaWxrJTIwZmFicmljJTIwdGV4dGlsZSUyMGRyYXBpbmclMjBnb2xkfGVufDF8fHx8MTc3MzYxMjcxOXww&ixlib=rb-4.1.0&q=80&w=1080",
  atelier: "https://images.unsplash.com/photo-1637997840847-5e385c00a1a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGRlc2lnbmVyJTIwYXRlbGllciUyMHNld2luZyUyMGx1eHVyeXxlbnwxfHx8fDE3NzM2MTI3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  shoes: "https://images.unsplash.com/photo-1673377441728-23e984e70521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaG9lcyUyMGhlZWxzJTIwc3RpbGV0dG8lMjBjb2xsZWN0aW9uJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM2MTI3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  boutique: "https://images.unsplash.com/photo-1755514838747-adfd34197d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib3V0aXF1ZSUyMGludGVyaW9uJTIwZWxlZ2FudCUyMHNob3dyb29tJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM2MTI3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
};

// Luxury universe categories
const luxeUnivers = [
  {
    icon: Crown,
    title: "Pr\u00eat \u00e0 porter de luxe",
    desc: "Pieces uniques et sur-mesure des plus grands ateliers africains",
    image: img.runway,
    count: 24,
  },
  {
    icon: Gem,
    title: "Haute Joaillerie",
    desc: "Or, diamants et pierres precieuses signees par des maitres artisans",
    image: img.jewelry,
    count: 18,
  },
  {
    icon: Award,
    title: "Maroquinerie d'Exception",
    desc: "Sacs, pochettes et accessoires en cuirs rares et finitions main",
    image: img.handbag,
    count: 15,
  },
  {
    icon: Sparkles,
    title: "Parfums de Prestige",
    desc: "Fragrances exclusives aux essences africaines les plus rares",
    image: img.perfume,
    count: 12,
  },
  {
    icon: Eye,
    title: "Horlogerie & Bijoux",
    desc: "Montres de collection et bijoux signatures pour chaque occasion",
    image: img.watch,
    count: 10,
  },
  {
    icon: ShieldCheck,
    title: "Textiles Precieux",
    desc: "Soie, cachemire et tissus brodes a la main, heritage vivant",
    image: img.silk,
    count: 14,
  },
];

// Premium products
const premiumProducts = [
  {
    id: 1,
    name: "Collier Reine Nzinga, Or 18 carats",
    brand: "Maison Adama Joaillerie",
    price: 1250000,
    image: img.jewelry,
    badge: "Piece unique",
    rating: 5.0,
    reviews: 12,
    material: "Or 18K, diamants",
  },
  {
    id: 2,
    name: "Sac Sahel Signature, Cuir d'autruche",
    brand: "Atelier Cuir Bamako",
    price: 890000,
    oldPrice: 1100000,
    image: img.handbag,
    badge: "Edition limitee",
    rating: 4.9,
    reviews: 34,
    material: "Cuir d'autruche, or mat",
  },
  {
    id: 3,
    name: "Montre Heritage Dakar, Automatique",
    brand: "Horloge Africaine",
    price: 2400000,
    image: img.watch,
    badge: "Numerotee",
    rating: 5.0,
    reviews: 8,
    material: "Acier, verre saphir",
  },
  {
    id: 4,
    name: "Parfum Nuit de Lagos, Eau de Parfum 100ml",
    brand: "Maison Osun",
    price: 185000,
    image: img.perfume,
    badge: "Exclusif",
    rating: 4.8,
    reviews: 67,
    material: "Oud, ylang-ylang, vanille",
  },
  {
    id: 5,
    name: "Escarpins Abuja Gold, Cuir italien",
    brand: "NKlass Atelier",
    price: 345000,
    image: img.shoes,
    badge: "Fait main",
    rating: 4.9,
    reviews: 42,
    material: "Cuir verni, dorure 24K",
  },
  {
    id: 6,
    name: "Etole Ceremoniale, Soie brodee main",
    brand: "Tisserands du Faso",
    price: 520000,
    image: img.silk,
    badge: "Artisanal",
    rating: 5.0,
    reviews: 19,
    material: "Soie naturelle, fil d'or",
  },
];

// Editorial articles
const articles = [
  {
    image: img.runway,
    cat: "Pr\u00eat \u00e0 porter de luxe",
    title: "Les 10 maisons africaines qui redefinissent le luxe mondial",
    excerpt: "De Dakar a Lagos, ces ateliers rivalisent avec les plus grandes maisons parisiennes par leur excellence et leur creativite.",
    date: "15 Mars 2026",
    readTime: "12 min",
  },
  {
    image: img.atelier,
    cat: "Savoir-faire",
    title: "Dans les coulisses des ateliers : l'art de la broderie Zardozi africaine",
    excerpt: "Un heritage textile seculaire sublimant or, argent et pierres dans des creations d'exception.",
    date: "13 Mars 2026",
    readTime: "9 min",
  },
  {
    image: img.boutique,
    cat: "Shopping",
    title: "Guide des adresses luxe : les concept-stores les plus exclusifs d'Afrique",
    excerpt: "Nos adresses secretes a Abidjan, Marrakech, Johannesburg et Kigali.",
    date: "11 Mars 2026",
    readTime: "7 min",
  },
  {
    image: img.jewelry,
    cat: "Tendances",
    title: "Joaillerie africaine : quand les diamants rencontrent les motifs ancestraux",
    excerpt: "La fusion entre techniques traditionnelles et design contemporain.",
    date: "9 Mars 2026",
    readTime: "8 min",
  },
];

// Key numbers
const keyNumbers = [
  { value: "87", suffix: "%", label: "des pieces faites a la main" },
  { value: "24K", suffix: "", label: "or utilise en joaillerie" },
  { value: "150+", suffix: "", label: "artisans partenaires" },
  { value: "12", suffix: "", label: "pays representes" },
];

// Maisons de luxe
const maisons = [
  { name: "Maison Adama", city: "Dakar", specialty: "Pr\u00eat \u00e0 porter de luxe", image: img.atelier, since: "2008" },
  { name: "Atelier Cuir Bamako", city: "Bamako", specialty: "Maroquinerie", image: img.handbag, since: "2012" },
  { name: "NKlass Atelier", city: "Abuja", specialty: "Chaussures", image: img.shoes, since: "2015" },
  { name: "Maison Osun", city: "Lagos", specialty: "Parfumerie", image: img.perfume, since: "2018" },
];

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

const luxeIdMap: Record<number, number> = { 1: 19, 2: 22, 3: 20, 4: 21, 5: 7, 6: 11 };

export function Luxe() {
  const [liked, setLiked] = React.useState<Set<number>>(new Set());

  return (
    <div>
      <EditableSection pageId="luxe" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Luxe</span>
        </div>
      </div>

      {/* HERO — Immersive fullscreen */}
      <section className="relative overflow-hidden" style={{ minHeight: "520px" }}>
        <ImageWithFallback
          src={img.hero}
          alt="Luxe Africain"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

        {/* Gold line decoration */}
        <div className="absolute top-0 left-0 w-full h-[2px]" style={{ background: `linear-gradient(90deg, transparent 0%, ${ACCENT} 30%, ${ACCENT} 70%, transparent 100%)` }} />

        {/* Editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.18, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figTurquoise} alt="" className="w-[280px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <Crown size={16} style={{ color: ACCENT }} />
              <span
                className="uppercase tracking-[0.3em]"
                style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}
              >
                Collection Prestige
              </span>
            </div>

            <h1
              className="text-white uppercase m-0 mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 6vw, 58px)",
                letterSpacing: "0.08em",
                lineHeight: 1.05,
              }}
            >
              L'Art du Luxe
              <br />
              <span style={{ color: ACCENT }}>Africain</span>
            </h1>

            <p
              className="text-white/60 mb-8 max-w-lg"
              style={{ fontSize: "15px", lineHeight: 1.8 }}
            >
              Decouvrez l'excellence artisanale du continent : pr\u00eat \u00e0 porter de luxe, joaillerie,
              maroquinerie et parfumerie d'exception signes par les plus grands maitres africains.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/catalogue/luxe"
                className="inline-flex items-center gap-2 px-6 py-3 uppercase tracking-[0.12em] text-[#1A1A1A] hover:scale-[1.02] transition-transform"
                style={{ fontSize: "11px", fontWeight: 700, backgroundColor: ACCENT }}
              >
                Explorer la collection <ArrowRight size={14} />
              </Link>
              <Link
                to="/boutiques"
                className="inline-flex items-center gap-2 border px-6 py-3 uppercase tracking-[0.12em] text-white/80 hover:text-white hover:border-white transition-colors"
                style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.25)" }}
              >
                Nos ateliers
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom gold line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px]" style={{ background: `linear-gradient(90deg, transparent 0%, ${ACCENT} 30%, ${ACCENT} 70%, transparent 100%)` }} />
      </section>

      {/* KEY NUMBERS — Animated counters */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {keyNumbers.map((n, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div
                  className="mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    fontWeight: 700,
                    color: ACCENT,
                    lineHeight: 1,
                  }}
                >
                  {n.value}
                  <span style={{ fontSize: "0.6em" }}>{n.suffix}</span>
                </div>
                <p className="text-white/40 uppercase tracking-[0.1em]" style={{ fontSize: "10px" }}>
                  {n.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERS DU LUXE — 6 categories */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="text-center mb-10 lg:mb-14">
          <span
            className="uppercase tracking-[0.3em] block mb-2"
            style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}
          >
            Les univers
          </span>
          <h2
            className="m-0 mb-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(24px, 3.5vw, 36px)",
              letterSpacing: "0.05em",
              color: "#1A1A1A",
            }}
          >
            L'Univers du Luxe Africain
          </h2>
          <p className="text-[#6B6355] max-w-xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Six categories d'exception pour explorer le meilleur du savoir-faire artisanal du continent.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {luxeUnivers.map((u, i) => {
            const Icon = u.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "4/5" }}>
                  <ImageWithFallback
                    src={u.image}
                    alt={u.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  {/* Gold corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16">
                    <div className="absolute top-0 right-0 w-[1px] h-10" style={{ backgroundColor: ACCENT, opacity: 0.4 }} />
                    <div className="absolute top-0 right-0 h-[1px] w-10" style={{ backgroundColor: ACCENT, opacity: 0.4 }} />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                    <Icon size={20} style={{ color: ACCENT }} className="mb-3" />
                    <h3
                      className="text-white m-0 mb-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "20px",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {u.title}
                    </h3>
                    <p className="text-white/50 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      {u.desc}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/30" style={{ fontSize: "10px", fontWeight: 700 }}>
                        {u.count} pieces
                      </span>
                      <span
                        className="uppercase tracking-[0.1em] group-hover:tracking-[0.15em] transition-all"
                        style={{ fontSize: "9px", fontWeight: 700, color: ACCENT }}
                      >
                        Decouvrir <ArrowRight size={10} className="inline ml-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PIECES D'EXCEPTION — Premium product grid */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span
                className="uppercase tracking-[0.3em] block mb-1"
                style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}
              >
                Selection prestige
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 30px)",
                  letterSpacing: "0.04em",
                }}
              >
                Pieces d'Exception
              </h2>
            </div>
            <Link
              to="/catalogue/luxe"
              className="hidden sm:flex items-center gap-2 hover:gap-3 transition-all"
              style={{ color: ACCENT }}
            >
              <span className="uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                Tout voir
              </span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {premiumProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="group bg-white border border-black/6 hover:border-[#C9A84C]/30 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                  <Link to={`/produit/${luxeIdMap[p.id] || p.id}`} className="block">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {p.badge && (
                      <span
                        className="absolute top-3 left-3 px-3 py-1 text-[#1A1A1A] uppercase tracking-[0.12em]"
                        style={{ fontSize: "8px", fontWeight: 700, backgroundColor: ACCENT }}
                      >
                        {p.badge}
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setLiked((prev) => {
                          const n = new Set(prev);
                          n.has(p.id) ? n.delete(p.id) : n.add(p.id);
                          return n;
                        });
                      }}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors"
                    >
                      <Heart
                        size={14}
                        className={liked.has(p.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"}
                      />
                    </button>
                  </div>

                  <div className="p-4 lg:p-5">
                    <span className="text-[#6B6355] uppercase tracking-[0.12em] block mb-1" style={{ fontSize: "9px" }}>
                      {p.brand}
                    </span>
                    <h4
                      className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.35 }}
                    >
                      {p.name}
                    </h4>

                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>
                        {p.material}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }, (_, j) => (
                        <Star
                          key={j}
                          size={10}
                          className={j < Math.floor(p.rating) ? "fill-[#C9A84C] text-[#C9A84C]" : "text-[#E8DCCB]"}
                        />
                      ))}
                      <span className="text-[#6B6355] ml-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                        ({p.reviews})
                      </span>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-black/5">
                      <span style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A1A" }}>
                        {formatFCFA(p.price)}
                      </span>
                      {p.oldPrice && (
                        <span className="text-[#6B6355] line-through" style={{ fontSize: "11px" }}>
                          {formatFCFA(p.oldPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MAISONS — Luxury brands */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Floating luxury editorial image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 0.15, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden xl:block absolute left-8 bottom-0 pointer-events-none z-[1]"
        >
          <img src={figLuxuryBags} alt="" className="w-[300px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="text-center mb-10 lg:mb-14">
            <span
              className="uppercase tracking-[0.3em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}
            >
              Nos partenaires
            </span>
            <h2
              className="text-white m-0 mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                letterSpacing: "0.05em",
              }}
            >
              Les Grandes Maisons
            </h2>
            <p className="text-white/40 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Les ateliers et maisons de luxe africains avec lesquels nous collaborons pour vous proposer l'excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {maisons.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to="/boutiques" className="group block">
                  <div className="relative overflow-hidden mb-4" style={{ aspectRatio: "1/1" }}>
                    <ImageWithFallback
                      src={m.image}
                      alt={m.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Gold border accent */}
                    <div className="absolute inset-2 border opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ borderColor: `${ACCENT}40` }} />

                    <div className="absolute bottom-3 left-3 right-3">
                      <span style={{ fontSize: "9px", fontWeight: 700, color: ACCENT }} className="uppercase tracking-[0.15em]">
                        Depuis {m.since}
                      </span>
                    </div>
                  </div>

                  <h4
                    className="text-white m-0 mb-1 group-hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}
                  >
                    {m.name}
                  </h4>
                  <div className="flex items-center gap-2 text-white/40" style={{ fontSize: "11px" }}>
                    <span>{m.city}</span>
                    <span className="text-white/15">|</span>
                    <span style={{ color: ACCENT }}>{m.specialty}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES EDITORIAL — Magazine layout */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="flex items-center justify-between mb-8 border-b-2 border-[#1A1A1A] pb-3">
          <div className="flex items-center gap-3">
            <span
              className="text-white px-3 py-1 uppercase tracking-[0.1em]"
              style={{ fontSize: "10px", backgroundColor: ACCENT, color: "#1A1A1A", fontWeight: 700 }}
            >
              Editorial
            </span>
            <h2
              className="uppercase m-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(18px, 2.5vw, 24px)",
                letterSpacing: "0.03em",
              }}
            >
              Monde du Luxe
            </h2>
          </div>
          <Link
            to="/blog"
            className="flex items-center gap-1 uppercase tracking-wider shrink-0 hover:gap-2 transition-all"
            style={{ fontSize: "11px", color: ACCENT, fontWeight: 700 }}
          >
            Tout lire <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured article */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link to="/blog" className="group block">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback
                    src={articles[0].image}
                    alt={articles[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                    <span
                      className="px-2.5 py-1 uppercase tracking-wider text-[#1A1A1A]"
                      style={{ fontSize: "9px", fontWeight: 700, backgroundColor: ACCENT }}
                    >
                      {articles[0].cat}
                    </span>
                    <h3
                      className="text-white mt-3 mb-2 max-w-xl"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(20px, 2.5vw, 28px)",
                        lineHeight: 1.25,
                      }}
                    >
                      {articles[0].title}
                    </h3>
                    <p className="text-white/60 max-w-md hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                      {articles[0].excerpt}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-white/40" style={{ fontSize: "11px" }}>
                      <span>{articles[0].date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Side articles */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {articles.slice(1).map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link to="/blog" className="group flex gap-4 items-start">
                  <div className="w-[120px] h-[85px] lg:w-[140px] lg:h-[100px] shrink-0 overflow-hidden">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="uppercase tracking-wider" style={{ fontSize: "9px", fontWeight: 700, color: ACCENT }}>
                      {a.cat}
                    </span>
                    <h4
                      className="mt-1 mb-1 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.4 }}
                    >
                      {a.title}
                    </h4>
                    <div className="flex items-center gap-3 text-[#6B6355]/60" style={{ fontSize: "10px" }}>
                      <span>{a.date}</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products section */}
      <ProductsSection
        seed="luxe"
        accentColor={ACCENT}
        title="Shopping prestige"
        subtitle="Selection or"
        bgColor="bg-[#FAF8F5]"
      />

      {/* CTA Newsletter luxe */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, ${ACCENT} 0, ${ACCENT} 1px, transparent 0, transparent 50%)`,
            backgroundSize: "30px 30px",
          }} />
        </div>

        <div className="max-w-[700px] mx-auto px-4 py-14 lg:py-20 text-center relative z-10">
          <Crown size={28} style={{ color: ACCENT }} className="mx-auto mb-4" />
          <h2
            className="text-white m-0 mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(22px, 3vw, 32px)",
              letterSpacing: "0.05em",
            }}
          >
            Le Cercle Prestige IPPOO
          </h2>
          <p className="text-white/45 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Rejoignez notre cercle exclusif et recevez en avant-premiere nos selections luxe,
            invitations privees et acces aux ventes privilegiees.
          </p>
          <div className="flex gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="bg-white/8 border border-white/15 border-r-0 px-5 py-3.5 text-white placeholder-white/25 flex-1"
              style={{ fontSize: "13px" }}
            />
            <button
              className="px-6 py-3.5 uppercase tracking-[0.12em] text-[#1A1A1A] hover:brightness-110 transition-all shrink-0"
              style={{ fontSize: "11px", fontWeight: 700, backgroundColor: ACCENT }}
            >
              Rejoindre
            </button>
          </div>
          <p className="text-white/20 mt-4" style={{ fontSize: "10px" }}>
            Acces reserve · Contenu exclusif chaque semaine
          </p>
        </div>
      </section>

      <DualCTA
        leftTitle="Shopping prestige"
        leftDesc="Explorez notre s&eacute;lection de pi&egrave;ces de cr&eacute;ateurs africains haut de gamme, livr&eacute;es avec certificat d'authenticit&eacute;."
        leftButton="Voir le catalogue luxe"
        leftLink="/catalogue"
        rightTitle="Service conciergerie"
        rightDesc="Un personal shopper IPPOO d&eacute;di&eacute; pour vos achats prestige. Sourcing, essayage priv&eacute; et livraison premium."
        rightButton="Contacter un conseiller"
        rightLink="/conseil-personnalise"
      />
    </div>
  );
}