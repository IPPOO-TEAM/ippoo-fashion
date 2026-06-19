import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { BannerCTA } from "../components/CTASection";
import {
  Clock, ArrowRight, Eye, TrendingUp, Flame, ChevronRight, Sparkles,
} from "lucide-react";
import figLaughing from "figma:asset/811ed3ab626b9eeceb9e240822dadb5c4ff86f82.png";
import figBoubouBleu from "figma:asset/857a4a308725032063d6a9f5387b379ddb389cc6.png";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1708170236295-20ab8fbadcef?w=400&q=80",
  // ── Tendances radar (1 image unique par tendance) ──
  trendKente: "https://images.unsplash.com/photo-1687052093309-7a14efa58ecb?w=400&q=80",
  trendTerracotta: "https://images.unsplash.com/photo-1687052001151-316f9356dbc0?w=400&q=80",
  trendJewelry: "https://images.unsplash.com/photo-1599475211349-f4c81b3216bc?w=400&q=80",
  trendArchitectural: "https://images.unsplash.com/photo-1485570661444-73b3f0ff9d2f?w=400&q=80",
  trendUpcycling: "https://images.unsplash.com/photo-1696962701419-6f510910e838?w=400&q=80",
  trendDenim: "https://images.unsplash.com/photo-1773864930939-439578b10dd7?w=400&q=80",
  // ── Articles (5 images uniques) ──
  artColors: "https://images.unsplash.com/photo-1770777353033-e32b07f31a6e?w=400&q=80",
  artRunway: "https://images.unsplash.com/photo-1761370981036-a08246d32c7d?w=400&q=80",
  artStreet: "https://images.unsplash.com/photo-1521443331827-88ee11ea2706?w=400&q=80",
  artHeadwrap: "https://images.unsplash.com/photo-1770777352506-c36821bf7da8?w=400&q=80",
  artShopping: "https://images.unsplash.com/photo-1692689383138-c2df3476072c?w=400&q=80",
  // ── Tissus (6 images uniques) ──
  wax: "https://images.unsplash.com/photo-1774773134425-c6e772d58533?w=400&q=80",
  kente: "https://images.unsplash.com/photo-1775688425965-f5425ff758cc?w=400&q=80",
  bogolan: "https://images.unsplash.com/photo-1717454169727-faf491653536?w=400&q=80",
  indigo: "https://images.unsplash.com/photo-1763368160924-abab3611ea3e?w=400&q=80",
  ankara: "https://images.unsplash.com/photo-1770283553940-e72cbeeb9342?w=400&q=80",
  cotton: "https://images.unsplash.com/photo-1770283553885-bad1d6f7acd7?w=400&q=80",
  // ── Motifs (6 images uniques) ──
  geometric: "https://images.unsplash.com/photo-1763346757081-6db3e7f324cb?w=400&q=80",
  embroidery: "https://images.unsplash.com/photo-1618998584360-10a0c28eec0f?w=400&q=80",
  ndebele: "https://images.unsplash.com/photo-1772411535203-0cb08dad44f7?w=400&q=80",
  bogolanMotif: "https://images.unsplash.com/photo-1709883990439-2d9d65faeba2?w=400&q=80",
  kuba: "https://images.unsplash.com/photo-1644222786996-663361878750?w=400&q=80",
  floral: "https://images.unsplash.com/photo-1699724440719-b2db98859f0f?w=400&q=80",
  // ── Imprimes (6 images uniques, diff de tissus & motifs) ──
  impWax: "https://images.unsplash.com/photo-1768212565424-efa3a3852b81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBkdXRjaCUyMGZhYnJpYyUyMHJvbGxzJTIwbWFya2V0fGVufDF8fHx8MTc3MzgwOTc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  impAnkara: "https://images.unsplash.com/photo-1663044023244-fd0f2ec01a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhbmthcmElMjBwb3AlMjBhcnQlMjBib2xkJTIwcHJpbnQlMjBtb2Rlcm58ZW58MXx8fHwxNzczODEzNzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  impIndigo: "https://images.unsplash.com/photo-1714124731489-7eb16af0ac91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBibHVlJTIwaW5kaWdvJTIwZHJlc3MlMjBZb3J1YmElMjBOaWdlcmlhfGVufDF8fHx8MTc3MzgxMzczOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  impFloral: "https://images.unsplash.com/photo-1664151100543-831e51069d1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwZmxvcmFsJTIwdHJvcGljYWwlMjBwcmludCUyMGRyZXNzJTIwc3VtbWVyfGVufDF8fHx8MTc3MzgxMzczMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  impKente: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBrZW50ZSUyMHN0cmlwJTIwd292ZW4lMjBzaGF3bCUyMGVsZWdhbnR8ZW58MXx8fHwxNzczODEzNzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  impBogolan: "https://images.unsplash.com/photo-1686146711957-04aec031396b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFicmljJTIwbWFya2V0JTIwY29sb3JmdWwlMjByb2xscyUyMHZlbmRvciUyMEFjY3JhfGVufDF8fHx8MTc3MzgxMzcxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  // ── Divers (anciennes entr&eacute;es conserv&eacute;es, non r&eacute;p&eacute;t&eacute;es) ──
  mood: "https://images.unsplash.com/photo-1764305065980-9560baf91c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGFmcmljYW4lMjB3b21hbiUyMGNvbG9yZnVsJTIwYW5rYXJhJTIwZHJlc3MlMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzczODA5NzcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1764998113473-bae96c1c3072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1vZGVsJTIwaGF1dGUlMjBjb3V0dXJlJTIwc3R1ZGlvJTIwcG9ydHJhaXQlMjBkcmVzc3xlbnwxfHx8fDE3NzM4MDk4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegant: "https://images.unsplash.com/photo-1756485161657-e005fc9e4393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYWZyaWNhbiUyMGJsYWNrJTIwd29tYW4lMjBldmVuaW5nJTIwZ293biUyMGRyZXNzfGVufDF8fHx8MTc3MzgwOTc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  market: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFicmljJTIwbWFya2V0JTIwdmVuZG9yJTIwY29sb3JmdWwlMjByb2xscyUyMGRpc3BsYXl8ZW58MXx8fHwxNzczODA5Nzc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const trends = [
  { name: "Neo-Kente", status: "En hausse", heat: 95, desc: "Le kente traditionnel reinvente en coupes contemporaines, la tendance la plus forte de 2026.", color: "#F97316", image: img.trendKente },
  { name: "Terracotta Total Look", status: "Pic", heat: 88, desc: "Du monochrome terracotta des pieds a la tete, la couleur signature de la mode africaine.", color: "#B86B5A", image: img.trendTerracotta },
  { name: "Bijoux XXL", status: "En hausse", heat: 82, desc: "Les accessoires surdimensionnes prennent le pouvoir : colliers plastrons et boucles geantes.", color: "#E91E8C", image: img.trendJewelry },
  { name: "Coupe Architecturale", status: "Emergent", heat: 76, desc: "Epaules structurees, volumes asymetriques et lignes geometriques.", color: "#0066FF", image: img.trendArchitectural },
  { name: "Upcycling Luxe", status: "En hausse", heat: 71, desc: "Les createurs transforment des tissus vintage en pieces pr\u00eat \u00e0 porter de luxe.", color: "#10B981", image: img.trendUpcycling },
  { name: "Denim & Wax", status: "Emergent", heat: 65, desc: "Le melange inattendu du denim brut avec les imprimes wax explose.", color: "#EF4444", image: img.trendDenim },
];

const articles = [
  { id: 1, cat: "Previsions", title: "Couleurs printemps-ete 2026 : les teintes qui vont dominer", excerpt: "Terracotta profond, bleu electrique et fuchsia : le forecast des couleurs de la saison.", image: img.artColors, date: "15 Mars 2026", readTime: "8 min", views: 5670 },
  { id: 2, cat: "Defiles", title: "Fashion Week Dakar 2026 : les 10 collections a retenir", excerpt: "Les createurs africains qui ont marque les esprits avec des collections audacieuses.", image: img.artRunway, date: "14 Mars 2026", readTime: "10 min", views: 4320 },
  { id: 3, cat: "Street Style", title: "Lagos, Accra, Abidjan : les capitales du style urbain africain", excerpt: "Les looks captures dans les rues des metropoles les plus fashion du continent.", image: img.artStreet, date: "13 Mars 2026", readTime: "6 min", views: 3890 },
  { id: 4, cat: "Analyse", title: "Du runway au quotidien : comment adopter les tendances 2026", excerpt: "Traduire les silhouettes du podium en looks portables et accessibles.", image: img.artHeadwrap, date: "12 Mars 2026", readTime: "7 min", views: 2780 },
  { id: 5, cat: "Shopping", title: "Les 15 pieces tendance a shopper maintenant pour le printemps", excerpt: "Notre selection editee des indispensables a ajouter a votre garde-robe.", image: img.artShopping, date: "11 Mars 2026", readTime: "5 min", views: 4560 },
];

const colorForecast = [
  { name: "Terre de Sienne", hex: "#A0522D", usage: "Pret-a-porter, accessoires" },
  { name: "Bleu Lagune", hex: "#0066FF", usage: "Robes cocktail, bijoux" },
  { name: "Fuchsia Diva", hex: "#E91E8C", usage: "Pieces statement, levres" },
  { name: "Or Ashanti", hex: "#D4A017", usage: "Bijoux, broderies, details" },
  { name: "Vert Sahel", hex: "#10B981", usage: "Accessoires, mode durable" },
  { name: "Ivoire Pur", hex: "#F5F0EB", usage: "Basiques, ceremonies" },
];

// ─── Tissus tendance ─────────────────────────────────────────────
const tissusTendance = [
  { id: 1, name: "Wax Hollandais", origin: "Afrique de l'Ouest", image: img.wax, trend: "Incontournable", heat: 97, desc: "Le tissu emblematique de la mode africaine, reinvente chaque saison par les createurs contemporains.", usage: "Robes, jupes, blazers, accessoires" },
  { id: 2, name: "Kente Royal", origin: "Ghana (Ashanti)", image: img.kente, trend: "En hausse", heat: 89, desc: "Tisse a la main avec des fils de soie et coton, le kente revient en force sur les podiums internationaux.", usage: "Pr\u00eat \u00e0 porter de luxe, ceremonies, etoles" },
  { id: 3, name: "Bogolan Malien", origin: "Mali", image: img.bogolan, trend: "Tendance", heat: 78, desc: "Le mudcloth artisanal aux motifs symboliques seduit les designers contemporains pour sa texture brute.", usage: "Vestes, sacs, decoration, mode durable" },
  { id: 4, name: "Indigo Yoruba", origin: "Nigeria", image: img.indigo, trend: "Emergent", heat: 72, desc: "La teinture traditionnelle a l'indigo connait un renouveau spectaculaire dans la mode ethique.", usage: "Denim artisanal, chemises, foulards" },
  { id: 5, name: "Ankara Moderne", origin: "Nigeria / Ghana", image: img.ankara, trend: "Incontournable", heat: 94, desc: "L'evolution contemporaine du wax avec des motifs plus graphiques et des couleurs pop.", usage: "Pret-a-porter, costumes, tenues de soiree" },
  { id: 6, name: "Coton Bio Africain", origin: "Burkina Faso", image: img.cotton, trend: "En hausse", heat: 68, desc: "Le coton biologique africain s'impose comme le choix eco-responsable pour une mode durable.", usage: "Basiques, mode ethique, layering" },
];

// ─── Motifs tendance ──────────────────────────────────────────────
const motifsTendance = [
  { id: 1, name: "Geometrie Ashanti", type: "Geometrique", image: img.geometric, colors: ["#D4B68A", "#1A1A1A", "#B86B5A", "#E8DCCB"], meaning: "Symboles Adinkra tisses dans le kente : resilience, sagesse et unite.", trend: "Classique revisite" },
  { id: 2, name: "Broderie Haoussa", type: "Figuratif", image: img.embroidery, colors: ["#FFFFFF", "#C9A84C", "#1A1A1A"], meaning: "Broderies delicates symbolisant le statut social et l'artisanat d'excellence.", trend: "En hausse" },
  { id: 3, name: "Zigzag Ndebele", type: "Geometrique", image: img.ndebele, colors: ["#EF4444", "#0066FF", "#F5F0EB", "#1A1A1A"], meaning: "Motifs triangulaires et lineaires expriment les etapes de la vie et la joie.", trend: "Emergent" },
  { id: 4, name: "Symboles Bogolan", type: "Abstrait", image: img.bogolanMotif, colors: ["#8B7355", "#E8DCCB", "#1A1A1A", "#6B4226"], meaning: "Chaque forme du mudcloth raconte une histoire : fertilite, bravoure, nature.", trend: "Tendance forte" },
  { id: 5, name: "Spirales Kuba", type: "Organique", image: img.kuba, colors: ["#D4B68A", "#B86B5A", "#6B4226"], meaning: "Les motifs spirales du Royaume Kuba evoquent le mouvement, l'infini et la royaute.", trend: "Incontournable" },
  { id: 6, name: "Florals Tropicaux", type: "Naturaliste", image: img.floral, colors: ["#E91E8C", "#10B981", "#F97316", "#F5F0EB"], meaning: "Inspirations botaniques africaines : hibiscus, baobab et fleurs tropicales stylisees.", trend: "Tendance 2026" },
];

// ─── Imprimes tendance ────────────────────────────────────────────
const imprimesTendance = [
  { id: 1, name: "Wax Block Print", type: "Traditionnel", image: img.impWax, trend: "Incontournable", heat: 96, desc: "L'imprime wax reste le roi inconteste. En 2026, les motifs XXL et les couleurs saturees dominent.", tips: ["Piece unique avec basiques neutres", "Total look pour les audacieuses", "En accessoire pour decouvrir"] },
  { id: 2, name: "Ankara Pop Art", type: "Moderne", image: img.impAnkara, trend: "Tendance", heat: 88, desc: "Les motifs ankara s'inspirent du pop art et de la culture urbaine pour une esthetique contemporaine.", tips: ["Robe cocktail pour evenements", "Veste over-size sur look monochrome", "Mix deux motifs pour un effet maximaliste"] },
  { id: 3, name: "Tie & Dye Indigo", type: "Artisanal", image: img.impIndigo, trend: "En hausse", heat: 82, desc: "La technique ancestrale du shibori africain revient avec des degradees d'indigo hypnotiques.", tips: ["Chemise fluide en mode casual chic", "Foulard en soie pour une touche subtle", "Pantalon large pour un look boheme"] },
  { id: 4, name: "Floral Tropical", type: "Contemporain", image: img.impFloral, trend: "Tendance", heat: 75, desc: "Les motifs floraux tropicaux africains, hibiscus et frangipanier, explosent sur les podiums cette saison.", tips: ["Robe midi pour l'ete", "Haut imprime + jupe unie", "Bomber imprime en piece statement"] },
  { id: 5, name: "Kente Deconstructe", type: "Avant-garde", image: img.impKente, trend: "Emergent", heat: 70, desc: "Le kente est deconstruit, fragmente et reassemble dans des creations pr\u00eat \u00e0 porter de luxe innovantes.", tips: ["Pieces pr\u00eat \u00e0 porter de luxe evenementielles", "Accessoires structurees (sac, ceinture)", "Patchwork avec des tissus unis"] },
  { id: 6, name: "Bogolan Minimaliste", type: "Moderne", image: img.impBogolan, trend: "En hausse", heat: 67, desc: "Le mudcloth est epure pour un rendu minimaliste qui plait aux amateurs de design contemporain.", tips: ["Veste non-structuree pour le bureau", "Coussin et deco pour l'interieur", "Sac a main artisanal"] },
];

export function Tendances() {
  return (
    <div>
      <EditableSection pageId="tendances" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Tendances</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Tendances" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)" }} />

        {/* Editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figLaughing} alt="" className="w-[260px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#EF4444" }}>Tendances</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Printemps-Ete 2026</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Radar tendances
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Le barometre des tendances mode africaine. Defiles, street style, couleurs et silhouettes qui definissent la saison.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trend Radar */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#EF4444]" />
            <div>
              <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Barometre</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Top tendances 2026</h2>
            </div>
          </div>

          <div className="space-y-4">
            {trends.map((trend, i) => (
              <motion.div key={trend.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group border border-black/6 hover:border-black/15 p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center gap-4 transition-all hover:shadow-sm cursor-pointer">
                {/* Rank + thumbnail */}
                <div className="flex items-center gap-4 lg:w-32 shrink-0">
                  <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-16 h-16 shrink-0 overflow-hidden hidden sm:block">
                    <ImageWithFallback src={trend.image} alt={trend.name} className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="m-0 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{trend.name}</h3>
                    <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: trend.color }}>{trend.status}</span>
                  </div>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.5 }}>{trend.desc}</p>
                </div>

                {/* Heat bar */}
                <div className="lg:w-48 shrink-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-1 text-[#6B6355]" style={{ fontSize: "10px" }}><Flame size={12} style={{ color: trend.color }} /> Popularite</span>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{trend.heat}%</span>
                  </div>
                  <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${trend.heat}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-full" style={{ backgroundColor: trend.color }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Forecast */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Floating boubou bleu editorial */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 0.15, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden xl:block absolute right-8 bottom-0 pointer-events-none z-[1]"
        >
          <img src={figBoubouBleu} alt="" className="w-[260px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Forecast couleurs</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>
              La palette de la saison
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {colorForecast.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="text-center">
                <div className="w-full aspect-square rounded-sm mb-3 border border-white/10" style={{ backgroundColor: c.hex }} />
                <h4 className="text-white m-0 mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>{c.name}</h4>
                <span className="text-white/40 block" style={{ fontSize: "10px" }}>{c.hex}</span>
                <span className="text-white/25 block mt-1" style={{ fontSize: "9px" }}>{c.usage}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Articles tendances</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#EF4444" }}>{articles[0].cat}</span>
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }}>{articles[0].title}</h3>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={11} /> {articles[0].readTime}</span>
                    <span style={{ fontSize: "10px", fontWeight: 700 }}>{articles[0].date}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 4).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#EF4444] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TISSUS TENDANCE ═══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#B86B5A]" />
              <div>
                <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Textiles</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Tissus tendance 2026</h2>
              </div>
            </div>
            <Link to="/tissus" className="text-[#B86B5A] hover:text-[#9A5548] transition-colors flex items-center gap-1 uppercase tracking-wider shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>
              Explorer <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tissusTendance.map((tissu, i) => (
              <motion.div key={tissu.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
                <Link to="/tissus" className="group block border border-black/6 hover:border-black/15 hover:shadow-md transition-all overflow-hidden">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <ImageWithFallback src={tissu.image} alt={tissu.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: tissu.trend === "Incontournable" ? "#EF4444" : tissu.trend === "En hausse" ? "#F97316" : tissu.trend === "Tendance" ? "#B86B5A" : "#0066FF" }}>{tissu.trend}</span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[#1A1A1A]" style={{ fontSize: "10px", fontWeight: 700 }}>{tissu.heat}%</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="m-0 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{tissu.name}</h3>
                    </div>
                    <span className="text-[#6B6355]/60 block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{tissu.origin}</span>
                    <p className="text-[#6B6355] m-0 mb-3 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{tissu.desc}</p>
                    <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{tissu.usage}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MOTIFS TENDANCE ═══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4B68A]" />
              <div>
                <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Patterns</span>
                <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", letterSpacing: "0.03em" }}>Motifs qui marquent la saison</h2>
              </div>
            </div>
            <Link to="/motifs" className="text-[#D4B68A] hover:text-white transition-colors flex items-center gap-1 uppercase tracking-wider shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>
              Decouvrir <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {motifsTendance.map((motif, i) => (
              <motion.div key={motif.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
                <Link to="/motifs" className="group block bg-white/5 border border-white/8 hover:border-white/20 hover:bg-white/8 transition-all overflow-hidden">
                  <div className="relative overflow-hidden aspect-[3/2]">
                    <ImageWithFallback src={motif.image} alt={motif.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white/60 uppercase tracking-wider" style={{ fontSize: "9px" }}>{motif.type}</span>
                        <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "7px", fontWeight: 700, backgroundColor: "#D4B68A" }}>{motif.trend}</span>
                      </div>
                      <h3 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>{motif.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-white/50 m-0 mb-3 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{motif.meaning}</p>
                    <div className="flex items-center gap-1.5">
                      <span className="text-white/30 uppercase tracking-wider" style={{ fontSize: "9px" }}>Palette</span>
                      <div className="flex gap-1 ml-1">
                        {motif.colors.map((c, ci) => (
                          <div key={ci} className="w-4 h-4 rounded-full border border-white/15" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ IMPRIMES TENDANCE ═══ */}
      <section className="bg-[#E8DCCB]/30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#EF4444]" />
              <div>
                <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Imprimes</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Les imprimes phares de la saison</h2>
              </div>
            </div>
            <Link to="/imprimes" className="text-[#EF4444] hover:text-[#DC2626] transition-colors flex items-center gap-1 uppercase tracking-wider shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>
              Tout voir <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {imprimesTendance.map((imp, i) => (
              <motion.div key={imp.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                <Link to="/imprimes" className="group flex flex-col sm:flex-row gap-0 bg-white border border-black/6 hover:border-black/15 hover:shadow-md transition-all overflow-hidden">
                  <div className="relative overflow-hidden sm:w-48 lg:w-56 shrink-0 aspect-[4/3] sm:aspect-auto">
                    <ImageWithFallback src={imp.image} alt={imp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: imp.trend === "Incontournable" ? "#EF4444" : imp.trend === "Tendance" ? "#F97316" : imp.trend === "En hausse" ? "#B86B5A" : "#0066FF" }}>{imp.trend}</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[#6B6355]/50 uppercase tracking-wider" style={{ fontSize: "9px" }}>{imp.type}</span>
                      <div className="flex items-center gap-1">
                        <Flame size={11} className="text-[#EF4444]" />
                        <span className="text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 700 }}>{imp.heat}%</span>
                      </div>
                    </div>
                    <h3 className="m-0 mb-2 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>{imp.name}</h3>
                    <p className="text-[#6B6355] m-0 mb-3 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{imp.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {imp.tips.map((tip, ti) => (
                        <span key={ti} className="bg-[#F5F0EB] text-[#6B6355] px-2 py-0.5" style={{ fontSize: "9px" }}>{tip}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <EditorialSection
        accentColor="#EF4444"
        tag="Tendances contemporaines"
        title="Quand le pass&eacute; &eacute;claire le"
        titleAccent="pr&eacute;sent de la mode"
        heroImage="https://images.unsplash.com/photo-1767036840849-4e8f68fa58ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBzdHJlZXR3ZWFyJTIwdXJiYW4lMjBmYXNoaW9uJTIwYmxhY2t8ZW58MXx8fHwxNzc0MzAwMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Mode urbaine contemporaine"
        subtitle="Du rap &agrave; l'afrobeat, les dynamiques culturelles d'aujourd'hui prolongent une longue cha&icirc;ne de transmissions."
        topics={["Rap", "RnB", "Pop urbaine", "Afrobeat nig&eacute;rian", "Styles d'aujourd'hui", "Continuit&eacute; pass&eacute;-pr&eacute;sent"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1700912679829-bd525d1724a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMGRlc2lnbmVyJTIwZmFicmljJTIwdGV4dGlsZXxlbnwxfHx8fDE3NzQzMDAyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Designer africain",
            text: "Aujourd'hui encore, les dynamiques culturelles contemporaines prolongent cette histoire. Le rap, le RnB, certaines formes de pop urbaine, l'afrobeat nig&eacute;rian et d'autres courants mondiaux influencent tr&egrave;s fortement les mani&egrave;res de s'habiller, de se coiffer, de se montrer et de se d&eacute;finir. Chaque nouvelle vague musicale charrie avec elle un vocabulaire vestimentaire in&eacute;dit, des codes visuels que la rue s'approprie avant m&ecirc;me que les podiums ne les consacrent.",
          },
          {
            type: "quote",
            quote: "Ces nouveaut&eacute;s ne naissent jamais de nulle part : elles s'inscrivent dans une longue cha&icirc;ne de transmissions, de reprises, de d&eacute;tournements et de renaissances. Le vintage n'est pas un retour en arri&egrave;re : c'est un dialogue avec le futur.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBydW53YXklMjBtb2RlbCUyMHdhbGtpbmd8ZW58MXx8fHwxNzc0MzAxMTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "D&eacute;fil&eacute; de mode africain",
            text: "Les podiums du continent dictent d&eacute;sormais les tendances mondiales : une r&eacute;volution silencieuse mais inexorable.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1701974833100-2c31f9b18d2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMGNvbG9yZnVsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzc0MzAwMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "C&eacute;r&eacute;monie traditionnelle",
            text: "En d&eacute;finitive, le v&ecirc;tement est bien plus qu'un simple accessoire de mode. Il est un instrument de m&eacute;moire, de distinction, de transmission, de communication, de protection et parfois m&ecirc;me de gu&eacute;rison. Il accompagne la musique, les mouvements sociaux, les appartenances collectives, les r&eacute;voltes politiques, les th&eacute;rapies personnelles et les grandes transformations du monde.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1770012117468-9b1ee7aba977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2xvdGhpbmclMjByYWNrJTIwdGhyaWZ0JTIwc3RvcmV8ZW58MXx8fHwxNzc0MzAwMjkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "V&ecirc;tements vintage",
            text: "Ainsi, parler de v&ecirc;tements, de vintage, de friperie ou de style ne devrait jamais se limiter &agrave; une question de go&ucirc;t. C'est aussi parler de circulation des m&eacute;moires, d'archives populaires, de r&eacute;sistances culturelles et de r&eacute;cits humains. Chaque pi&egrave;ce de seconde main porte en elle l'&eacute;cho d'une vie ant&eacute;rieure, d'un geste, d'un moment.",
          },
        ]}
      />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <TrendingUp size={24} className="text-[#EF4444] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", letterSpacing: "0.04em" }}>Ne ratez aucune tendance</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Le trend report IPPOO dans votre boite mail chaque vendredi.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#EF4444" }}>S'abonner</button>
          </div>
        </div>
      </section>

      <BannerCTA
        variant="gradient"
        title="Restez &agrave; la pointe des tendances"
        subtitle="Explorez notre catalogue et d&eacute;couvrez les pi&egrave;ces tendance avant tout le monde. Livraison partout en Afrique."
        buttonText="Explorer le catalogue"
        buttonLink="/catalogue"
        secondaryText="Voir les nouveaut&eacute;s"
        secondaryLink="/nouveautes"
      />
    </div>
  );
}