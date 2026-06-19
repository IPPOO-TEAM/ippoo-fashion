import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import {
  Package, Shirt, CreditCard, ArrowRight, ChevronRight, Star,
  Zap, Shield, TrendingUp, Clock, Heart, ShoppingBag, Users,
  CheckCircle, Layers, Eye, RefreshCw, Wallet
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditableSection } from "../components/cms/EditableSection";

// ─── Images ─────────────────────────────────────────────────────────

const IMG = {
  hero: "https://images.unsplash.com/photo-1531901599143-df5010ab9438?w=400&q=80",
  group: "https://images.unsplash.com/photo-1777115213645-3f332850460a?w=400&q=80",
  sneakers: "https://images.unsplash.com/photo-1594035795389-9363dd86b113?w=400&q=80",
  femme: "https://images.unsplash.com/photo-1774773134425-c6e772d58533?w=400&q=80",
  campus: "https://images.unsplash.com/photo-1620751660608-bbb9dd9abbbe?w=400&q=80",
  tshirt: "https://images.unsplash.com/photo-1769000066257-198761829e6e?w=400&q=80",
  jogger: "https://images.unsplash.com/photo-1659485104709-6a8c1fd91e60?w=400&q=80",
  moto: "https://images.unsplash.com/photo-1626478211161-9d7ef0c70d3f?w=400&q=80",
  bold: "https://images.unsplash.com/photo-1708170236295-20ab8fbadcef?w=400&q=80",
  smart: "https://images.unsplash.com/photo-1485570661444-73b3f0ff9d2f?w=400&q=80",
  sport: "https://images.unsplash.com/photo-1585311289599-43be5425e921?w=400&q=80",
  date: "https://images.unsplash.com/photo-1761790065883-46fa1087203c?w=400&q=80",
  denim: "https://images.unsplash.com/photo-1618842738491-7235639dfac0?w=400&q=80",
  cafe: "https://images.unsplash.com/photo-1624353656309-8be1a6c457be?w=400&q=80",
  relax: "https://images.unsplash.com/photo-1642929693273-63f9bd6ba2ba?w=400&q=80",
};

// ─── Packs ──────────────────────────────────────────────────────────

const packs = [
  {
    id: "quotidien",
    label: "Pack Quotidien",
    badge: "Essentiel",
    badgeColor: "#D4523A",
    image: IMG.tshirt,
    items: [
      "3 t-shirts basiques (noir, blanc, gris)",
      "1 jean slim coton stretch",
      "1 pantalon toile l&eacute;ger",
      "1 paire de baskets urbaines",
      "3 paires de chaussettes",
      "3 sous-v&ecirc;tements coton",
    ],
    price: "8 100",
    oldPrice: "11 200",
    usage: "D&eacute;placements, &eacute;tudes, quotidien",
    popular: true,
  },
  {
    id: "sortie",
    label: "Pack Sortie",
    badge: "Populaire",
    badgeColor: "#E8A830",
    image: IMG.date,
    items: [
      "1 chemisette imprim&eacute;e",
      "1 pantalon chino slim",
      "1 paire de chaussures de sortie",
      "1 ceinture simili cuir",
      "1 d&eacute;bardeur color&eacute;",
    ],
    price: "7 200",
    oldPrice: "9 900",
    usage: "Sorties, week-end, rencontres",
    popular: false,
  },
  {
    id: "sport",
    label: "Pack Sport & D&eacute;tente",
    badge: "Actif",
    badgeColor: "#10B981",
    image: IMG.jogger,
    items: [
      "1 ensemble jogging complet (veste + pantalon)",
      "2 t-shirts respirants",
      "1 short sport l&eacute;ger",
      "1 paire de baskets running",
      "3 paires de chaussettes sport",
    ],
    price: "8 900",
    oldPrice: "12 000",
    usage: "Sport, d&eacute;tente, terrain",
    popular: false,
  },
  {
    id: "complet",
    label: "Pack Complet",
    badge: "Meilleur choix",
    badgeColor: "#1A1A1A",
    image: IMG.denim,
    items: [
      "5 t-shirts basiques assortis",
      "2 jeans (slim + regular)",
      "1 pantalon toile l&eacute;ger",
      "1 chemisette casual",
      "1 veste l&eacute;g&egrave;re denim ou bomber",
      "2 paires de baskets (quotidien + sortie)",
      "1 paire de sandales d&eacute;tente",
      "5 sous-v&ecirc;tements coton",
      "5 paires de chaussettes",
    ],
    price: "17 400",
    oldPrice: "23 800",
    usage: "Garde-robe compl&egrave;te toutes occasions",
    popular: true,
  },
  {
    id: "smart",
    label: "Pack Smart Casual",
    badge: "Pro",
    badgeColor: "#2D3E8A",
    image: IMG.smart,
    items: [
      "2 chemises col mao",
      "1 polo basique uni",
      "1 pantalon habill&eacute; slim",
      "1 chino stretch",
      "1 paire de mocassins souples",
      "1 ceinture cuir tress&eacute;",
    ],
    price: "10 500",
    oldPrice: "14 500",
    usage: "Travail, entretiens, &eacute;v&eacute;nements",
    popular: false,
  },
  {
    id: "campus",
    label: "Pack Campus",
    badge: "&Eacute;tudiant",
    badgeColor: "#7C3AED",
    image: IMG.campus,
    items: [
      "3 t-shirts graphiques",
      "1 hoodie zip&eacute; l&eacute;ger",
      "1 jean confort",
      "1 bermuda cargo",
      "1 paire de baskets tendance",
      "1 sac &agrave; dos urbain",
    ],
    price: "9 600",
    oldPrice: "13 000",
    usage: "Campus, cours, sorties entre amis",
    popular: false,
  },
];

// ─── Usages / Moments ──────────────────────────────────────────────

const usages = [
  { icon: TrendingUp, label: "D&eacute;placements", desc: "Confort et style en mouvement", image: IMG.moto },
  { icon: Clock, label: "&Eacute;tudes & Campus", desc: "Looks pratiques et actuels", image: IMG.campus },
  { icon: Users, label: "Sorties & Social", desc: "Pr&eacute;sentation soign&eacute;e sans exc&egrave;s", image: IMG.cafe },
  { icon: Zap, label: "Sport & D&eacute;tente", desc: "Tenues techniques accessibles", image: IMG.sport },
  { icon: Shield, label: "Travail & Pro", desc: "Smart casual, propre et adapt&eacute;", image: IMG.smart },
  { icon: Heart, label: "Rencontres", desc: "Look confiant et bien pens&eacute;", image: IMG.date },
];

// ─── Avantages ───────────────────────────────────────────��─────────

const avantages = [
  { icon: Package, title: "Packs pr&ecirc;ts &agrave; porter", desc: "Des ensembles compos&eacute;s pour &eacute;viter la prise de t&ecirc;te et les achats isol&eacute;s non coordonn&eacute;s." },
  { icon: Wallet, title: "Prix pack r&eacute;duit", desc: "Chaque pack b&eacute;n&eacute;ficie d'un tarif global inf&eacute;rieur &agrave; l'achat pi&egrave;ce par pi&egrave;ce." },
  { icon: CreditCard, title: "Paiement &eacute;chelonn&eacute;", desc: "Selon les offres, possibilit&eacute; de r&eacute;gler en 2 ou 3 fois sans frais." },
  { icon: Layers, title: "Pi&egrave;ces combinables", desc: "Toutes les pi&egrave;ces sont pens&eacute;es pour s'associer entre elles facilement." },
  { icon: RefreshCw, title: "Rotation facile", desc: "Assez de pi&egrave;ces pour assurer une rotation vestimentaire propre sur la semaine." },
  { icon: Eye, title: "Style sans exc&egrave;s", desc: "Un look soign&eacute; et actuel, sans forcer sur le budget ni sur l'extravagance." },
];

// ─── Component ──────────────────────────────────────────────────────

export function ModeJeune() {
  const [activePack, setActivePack] = React.useState<string | null>(null);

  return (
    <div>
      <EditableSection pageId="mode-jeune" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Mode Jeune</span>
        </div>
      </div>

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "80vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.hero} alt="Mode jeune urbaine africaine" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        </div>
        {/* Floating mood images (desktop) */}
        <div className="hidden lg:block absolute right-10 bottom-14 z-10">
          <div className="flex gap-3">
            {[IMG.bold, IMG.group, IMG.sneakers].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.2 }}
                className="w-28 border-2 border-white/20 overflow-hidden"
                style={{ aspectRatio: "3/4" }}
              >
                <ImageWithFallback src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-20" style={{ minHeight: "80vh" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 60px)", lineHeight: 1.05 }}>
              Le style urbain africain,<br />en version <span className="text-[#E8A830]">accessible</span>
            </h1>
            <p className="text-white/70 max-w-xl mb-8 m-0" style={{ fontSize: "16px", lineHeight: 1.8 }}>
              Des packs pens&eacute;s pour la vraie vie, avec une approche moderne, pratique et adapt&eacute;e au rythme, aux envies et aux usages de la jeunesse.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.a
                href="#packs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D4523A] text-white uppercase tracking-[0.15em] hover:bg-[#C04030] transition-colors no-underline"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                <Package size={16} />
                D&eacute;couvrir les packs
              </motion.a>
              <motion.a
                href="#argumentaire"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white uppercase tracking-[0.15em] hover:bg-white/10 transition-colors no-underline"
                style={{ fontSize: "12px", fontWeight: 700 }}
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
              
              <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.15 }}>
                S'habiller avec <span className="text-[#D4523A]">coh&eacute;rence</span>, sans pression budg&eacute;taire
              </h2>
              <div className="text-[#6B6355] space-y-4" style={{ fontSize: "14.5px", lineHeight: 1.85 }}>
                <p className="m-0">
                  La page Mode jeune s'adresse &agrave; une g&eacute;n&eacute;ration qui veut soigner son image, affirmer son style et s'habiller avec plus de coh&eacute;rence sans devoir supporter une d&eacute;pense importante en une seule fois. Elle propose des s&eacute;lections et des packs construits autour des essentiels du quotidien, avec des t-shirts, jeans, pantalons toile, baskets, ensembles de jogging, chemisettes, sandales, chaussures de sortie, d&eacute;bardeurs et sous-v&ecirc;tements pens&eacute;s pour accompagner les r&eacute;alit&eacute;s de la vie urbaine.
                </p>
                <p className="m-0">
                  Chaque ensemble est con&ccedil;u pour r&eacute;pondre &agrave; des usages concrets, entre d&eacute;placement, &eacute;tudes, travail, d&eacute;tente, sorties et pr&eacute;sence sociale, avec une attention port&eacute;e &agrave; la praticit&eacute;, au style, &agrave; la r&eacute;gularit&eacute; vestimentaire et &agrave; la ma&icirc;trise du budget.
                </p>
                
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.femme} alt="Mode jeune femme africaine" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                  </div>
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.moto} alt="Mobilit&eacute; urbaine" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                  </div>
                </div>
                <div className="space-y-3 pt-8">
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.cafe} alt="Jeunesse et sociabilit&eacute;" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                  </div>
                  <div className="overflow-hidden">
                    <ImageWithFallback src={IMG.sneakers} alt="Style urbain sneakers" className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                  </div>
                </div>
              </div>
              {/* Floating stat */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-[#1A1A1A] text-white px-5 py-4 shadow-xl"
              >
                <span className="text-[#E8A830] block" style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>6</span>
                <span className="text-white/60" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Packs disponibles</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ USAGES / MOMENTS ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 38px)", lineHeight: 1.15 }}>
              Un style adapt&eacute; &agrave; chaque <span className="text-[#D4523A]">usage</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Les packs couvrent les moments cl&eacute;s de la vie urbaine, des d&eacute;placements quotidiens aux sorties, en passant par le sport et le cadre professionnel.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {usages.map((u, i) => {
              const Icon = u.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={u.image} alt={u.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={12} className="text-[#E8A830]" />
                        <span className="text-white" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: u.label }} />
                      </div>
                      <span className="text-white/50" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: u.desc }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ PACKS GRID ═══ */}
      <section id="packs" className="py-20 lg:py-28 bg-white scroll-mt-10">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.15 }}>
              Choisissez votre <span className="text-[#E8A830]">pack</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Des packs complets, coordonn&eacute;s et accessibles pour couvrir tous les besoins vestimentaires de la semaine.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {packs.map((pack, i) => {
              const isOpen = activePack === pack.id;
              return (
                <motion.div
                  key={pack.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`bg-white border transition-all group overflow-hidden ${
                    pack.popular ? "border-[#E8A830]/30 shadow-md" : "border-black/5 hover:border-[#E8A830]/20 hover:shadow-sm"
                  }`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    <ImageWithFallback src={pack.image} alt={pack.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    {/* Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1.5 text-white" style={{ backgroundColor: pack.badgeColor, fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}
                      dangerouslySetInnerHTML={{ __html: pack.badge }}
                    />
                    {pack.popular && (
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#E8A830] flex items-center justify-center">
                        <Star size={14} className="text-white" fill="white" />
                      </div>
                    )}
                    {/* Price overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div>
                        <span className="text-white/50 line-through block" style={{ fontSize: "11px" }}>{pack.oldPrice} FCFA</span>
                        <span className="text-white" style={{ fontSize: "22px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{pack.price}</span>
                        <span className="text-[#E8A830] ml-1" style={{ fontSize: "11px", fontWeight: 700 }}>FCFA</span>
                      </div>
                      <span className="text-white/50 uppercase" style={{ fontSize: "8px", fontWeight: 600, letterSpacing: "0.1em" }}>
                        -{Math.round((1 - parseInt(pack.price.replace(/\s/g, "")) / parseInt(pack.oldPrice.replace(/\s/g, ""))) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-[#1A1A1A] mb-1 m-0" style={{ fontSize: "16px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: pack.label }} />
                    <span className="text-[#6B6355] block mb-4" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: pack.usage }} />

                    {/* Items list (toggle) */}
                    <button
                      onClick={() => setActivePack(isOpen ? null : pack.id)}
                      className="flex items-center gap-2 text-[#D4523A] mb-3 hover:text-[#C04030] transition-colors"
                      style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}
                    >
                      <ChevronRight size={12} className={`transition-transform ${isOpen ? "rotate-90" : ""}`} />
                      {isOpen ? "Masquer le contenu" : `Voir les ${pack.items.length} pi\u00e8ces`}
                    </button>

                    {isOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="m-0 mb-4 pl-0 space-y-1.5 list-none"
                      >
                        {pack.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <CheckCircle size={12} className="text-[#10B981] mt-0.5 shrink-0" />
                            <span className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </motion.ul>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 mt-auto">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#D4523A] text-white uppercase tracking-[0.1em] hover:bg-[#C04030] transition-colors"
                        style={{ fontSize: "10px", fontWeight: 700 }}
                      >
                        <ShoppingBag size={14} />
                        Ajouter
                      </motion.button>
                      <button className="px-3 py-3 bg-[#F5F0EB] text-[#6B6355] hover:text-[#D4523A] transition-colors">
                        <Heart size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Payment note */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex items-center justify-center gap-3 p-4 bg-[#E8A830]/8 border border-[#E8A830]/15 max-w-2xl mx-auto"
          >
            <CreditCard size={18} className="text-[#E8A830] shrink-0" />
            <span className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
              <strong className="text-[#1A1A1A]">Paiement &eacute;chelonn&eacute; disponible</strong> &mdash; Selon les offres, r&eacute;glez en 2 ou 3 fois sans frais suppl&eacute;mentaires.
            </span>
          </motion.div>
        </div>
      </section>

      {/* ═══ ARGUMENTAIRE SPLIT ═══ */}
      <section id="argumentaire" className="py-0 bg-[#1A1A1A] scroll-mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden" style={{ minHeight: "550px" }}>
            <ImageWithFallback src={IMG.group} alt="Jeunesse africaine urbaine" className="w-full h-full object-cover absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 left-8 bg-white/10 backdrop-blur-md px-5 py-4 max-w-[260px]"
            >
              
              <span className="text-white" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                Des prix &eacute;tudi&eacute;s pour permettre &agrave; chacun de se constituer une garde-robe compl&egrave;te.
              </span>
            </motion.div>
          </div>
          <div className="flex items-center px-8 lg:px-16 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 36px)", lineHeight: 1.2 }}>
                Une garde-robe <span className="text-[#E8A830]">coh&eacute;rente</span>, fond&eacute;e sur les habitudes r&eacute;elles
              </h2>
              <div className="text-white/60 space-y-4" style={{ fontSize: "14px", lineHeight: 1.85 }}>
                <p className="m-0">
                  Les packs permettent de construire une garde-robe coh&eacute;rente, fond&eacute;e sur les habitudes r&eacute;elles de la jeunesse urbaine et sur des pi&egrave;ces faciles &agrave; porter au quotidien.
                </p>
                <p className="m-0">
                  L'offre privil&eacute;gie des ensembles simples &agrave; associer, adapt&eacute;s &agrave; plusieurs moments de la journ&eacute;e et pens&eacute;s pour r&eacute;pondre &agrave; des besoins imm&eacute;diats en mati&egrave;re de pr&eacute;sentation, de confort et de style.
                </p>
                <p className="m-0">
                  Selon les offres disponibles, certaines formules peuvent &eacute;galement int&eacute;grer un paiement &eacute;chelonn&eacute;, afin de rendre l'acc&egrave;s plus souple et plus compatible avec les r&eacute;alit&eacute;s budg&eacute;taires du public vis&eacute;.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { num: "32 500", label: "FCFA d\u00e8s" },
                  { num: "2-3x", label: "Sans frais" },
                  { num: "100%", label: "Coordonn\u00e9" },
                ].map((s, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 px-4 py-3 text-center">
                    <span className="text-[#E8A830] block" style={{ fontSize: "18px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{s.num}</span>
                    <span className="text-white/40" style={{ fontSize: "8px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ AVANTAGES ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 38px)", lineHeight: 1.15 }}>
              Pourquoi choisir les <span className="text-[#E8A830]">packs</span> Mode Jeune
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {avantages.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white p-7 border border-black/5 hover:border-[#E8A830]/30 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#D4523A]/8 flex items-center justify-center mb-5 group-hover:bg-[#D4523A]/15 transition-colors">
                    <Icon size={20} className="text-[#D4523A]" />
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2 m-0" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: a.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ GALERIE LIFESTYLE ═══ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)", lineHeight: 1.15 }}>
              L'&eacute;nergie de la <span className="text-[#D4523A]">jeunesse urbaine</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[IMG.bold, IMG.sport, IMG.relax, IMG.denim, IMG.tshirt, IMG.femme, IMG.jogger, IMG.campus].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative overflow-hidden group cursor-pointer"
              >
                <div style={{ aspectRatio: i % 3 === 0 ? "3/4" : "1/1" }}>
                  <ImageWithFallback src={src} alt="Mode jeune africaine" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-[#D4523A]/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.group} alt="Jeunesse africaine" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            
            <h2 className="text-white mb-6 mx-auto" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4.5vw, 46px)", lineHeight: 1.1, maxWidth: "750px" }}>
              Choisissez votre pack et composez un style qui vous <span className="text-[#E8A830]">ressemble</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-10 m-0" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Dans un esprit actuel, pratique et accessible. Parce que bien s'habiller ne devrait jamais &ecirc;tre un luxe.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="#packs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-10 py-4 bg-[#D4523A] text-white uppercase tracking-[0.15em] hover:bg-[#C04030] transition-colors no-underline"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                <Package size={16} />
                Voir les packs
              </motion.a>
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 px-10 py-4 border border-white/30 text-white uppercase tracking-[0.15em] hover:bg-white/10 transition-colors no-underline"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                <ArrowRight size={16} />
                Explorer le Marketplace
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}