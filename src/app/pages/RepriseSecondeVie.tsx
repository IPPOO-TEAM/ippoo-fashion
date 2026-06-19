import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import {
  Recycle, Camera, Tag, ShieldCheck, Sparkles, Heart, ChevronDown,
  CheckCircle, Upload, Star, ArrowRight, Search, SlidersHorizontal,
  ShoppingBag, Bell, TrendingDown, BarChart3, History, BadgeCheck,
  MessageSquare, RotateCcw, Eye, Users, BookOpen, Leaf, Globe,
  Award, Package, Filter, Clock, MapPin, Palette, Gem, Crown,
  ChevronRight, Quote, Shirt, Scissors
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const accent = "#D4523A";
const gold = "#E8A830";
const deepGreen = "#2D5F3A";
const Calendar = Clock;

const kenteStripe = "repeating-linear-gradient(90deg, #D4523A 0px, #D4523A 3px, #E8A830 3px, #E8A830 6px, #1B2A4A 6px, #1B2A4A 9px, #C8923A 9px, #C8923A 12px)";
const bogolanPattern = "radial-gradient(circle at 20px 20px, rgba(212,82,58,0.06) 2px, transparent 2px), radial-gradient(circle at 40px 40px, rgba(232,168,48,0.05) 2px, transparent 2px)";

const heroImg = "https://images.unsplash.com/photo-1770012117468-9b1ee7aba977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2xvdGhpbmclMjByYWNrJTIwY3VyYXRlZCUyMHRocmlmdCUyMGJvdXRpcXVlfGVufDF8fHx8MTc3NDMxMTkyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

/* ═══════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════ */

const tuneTypes = [
  "Traditionnelle", "C&eacute;r&eacute;monie", "Mariage", "Bapt&ecirc;me",
  "Dot", "Gala", "Cocktail", "Casual chic", "Boubou", "Agbada",
];

const etatOptions = [
  { label: "Neuf", desc: "Jamais port&eacute;, &eacute;tiquette encore pr&eacute;sente", color: deepGreen, pct: "100%" },
  { label: "Comme neuf", desc: "Port&eacute; une fois, aucun d&eacute;faut visible", color: gold, pct: "85-95%" },
  { label: "L&eacute;g&egrave;rement port&eacute;", desc: "Quelques utilisations, tr&egrave;s bon &eacute;tat", color: accent, pct: "60-85%" },
];

const catalogueFilters = [
  { icon: Shirt, label: "Type de tenue" },
  { icon: Calendar, label: "&Eacute;v&eacute;nement" },
  { icon: Globe, label: "Univers culturel" },
  { icon: SlidersHorizontal, label: "Morphologie" },
  { icon: Tag, label: "Taille" },
  { icon: TrendingDown, label: "Prix" },
];

/* Mock catalogue products */
const catalogueProducts = [
  {
    id: "rsv-001",
    name: "Robe de c&eacute;r&eacute;monie en wax",
    type: "C&eacute;r&eacute;monie",
    origin: "C&ocirc;te d'Ivoire",
    size: "M (38-40)",
    etat: "Comme neuf",
    prixOriginal: "185 000",
    prix: "68 000",
    image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsJTIwZHJlc3MlMjBjZXJlbW9ueSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MzExOTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    vendeur: "Ama K.",
    note: 4.8,
    verified: true,
  },
  {
    id: "rsv-002",
    name: "Agbada brod&eacute; bleu nuit",
    type: "Mariage",
    origin: "Nigeria",
    size: "L (42-44)",
    etat: "Neuf",
    prixOriginal: "220 000",
    prix: "95 000",
    image: "https://images.unsplash.com/photo-1765910083971-aa0e3688be46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBhZ2JhZGElMjBib3Vib3UlMjBlbGVnYW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzExOTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    vendeur: "Kofi M.",
    note: 5.0,
    verified: true,
  },
  {
    id: "rsv-003",
    name: "Ensemble pagne tiss&eacute; Kente",
    type: "Dot",
    origin: "Ghana",
    size: "S (34-36)",
    etat: "Comme neuf",
    prixOriginal: "150 000",
    prix: "52 000",
    image: "https://images.unsplash.com/photo-1660733101161-a3bc6e134f48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFicmljJTIwbWFya2V0JTIwd2F4JTIwcHJpbnQlMjByb2xscyUyMGNvbG9yZnVsfGVufDF8fHx8MTc3NDMxMTkyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    vendeur: "Fatou D.",
    note: 4.6,
    verified: true,
  },
  {
    id: "rsv-004",
    name: "Robe de mari&eacute;e traditionnelle",
    type: "Mariage",
    origin: "S&eacute;n&eacute;gal",
    size: "M (38-40)",
    etat: "L&eacute;g&egrave;rement port&eacute;",
    prixOriginal: "350 000",
    prix: "125 000",
    image: "https://images.unsplash.com/photo-1656413089283-f4fe0eb2147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMHRyYWRpdGlvbmFsJTIwb3V0Zml0JTIwY2VyZW1vbnklMjBjb3VwbGV8ZW58MXx8fHwxNzc0MzExOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    vendeur: "Nadia S.",
    note: 4.9,
    verified: true,
  },
];

const pricingExample = [
  { label: "Prix d'achat initial", value: "185 000 FCFA", color: "#9B9285" },
  { label: "&Eacute;tat de la pi&egrave;ce", value: "Comme neuf (90%)", color: gold },
  { label: "Raret&eacute; / demande", value: "&Eacute;lev&eacute;e", color: accent },
  { label: "Estimation seconde vie", value: "68 000 FCFA", color: deepGreen },
];

const trustFeatures = [
  { icon: Eye, title: "V&eacute;rification visuelle", desc: "Chaque article est inspect&eacute; visuellement avant publication. Photos haute r&eacute;solution et description d&eacute;taill&eacute;e obligatoires." },
  { icon: BadgeCheck, title: "Vendeurs not&eacute;s", desc: "Syst&egrave;me de notation transparent : chaque vendeur a un score bas&eacute; sur ses transactions pr&eacute;c&eacute;dentes." },
  { icon: RotateCcw, title: "Retour garanti", desc: "Si l'article ne correspond pas &agrave; la description, retour gratuit sous 7 jours. Votre satisfaction est prioritaire." },
  { icon: ShieldCheck, title: "Authenticit&eacute; contr&ocirc;l&eacute;e", desc: "V&eacute;rification des mat&eacute;riaux, de l'origine culturelle et de la qualit&eacute; de confection pour chaque pi&egrave;ce." },
];

const communityStories = [
  {
    name: "Mariam B.",
    city: "Abidjan",
    image: "https://images.unsplash.com/photo-1764145162259-04eaf2b3d86a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tZW4lMjBncm91cCUyMGhhcHB5JTIwY29tbXVuaXR5JTIwY2VsZWJyYXRpb24lMjBkcmVzc3xlbnwxfHx8fDE3NzQzMTE5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "Cette robe de dot a &eacute;t&eacute; confectionn&eacute;e par ma grand-m&egrave;re. Je l'ai port&eacute;e pour mon mariage. Aujourd'hui, elle a trouv&eacute; une nouvelle propri&eacute;taire qui la portera pour le sien. L'histoire continue.",
    piece: "Robe de dot en bazin",
  },
  {
    name: "Ousmane T.",
    city: "Dakar",
    image: "https://images.unsplash.com/photo-1635790073975-ac99496914e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGFpbG9yJTIwc2V3aW5nJTIwd29ya3Nob3AlMjBjcmFmdHNtYW5zaGlwfGVufDF8fHx8MTc3NDMxMTkyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "J'ai achet&eacute; un boubou magnifique pour 45 000 FCFA au lieu de 180 000. Port&eacute; une seule fois pour un bapt&ecirc;me. L'&eacute;tat &eacute;tait impeccable. J'ai r&eacute;duit mon budget et j'ai eu la qualit&eacute;.",
    piece: "Boubou brod&eacute; en bazin riche",
  },
  {
    name: "Awa D.",
    city: "Bamako",
    image: "https://images.unsplash.com/photo-1758273237062-0c1477dcca68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMHNob3BwaW5nJTIwb25saW5lJTIwbW9iaWxlJTIwc21pbGV8ZW58MXx8fHwxNzc0MzExOTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "J'avais 5 tenues de c&eacute;r&eacute;monie dans mon placard. En les proposant sur IPPOO, j'ai r&eacute;cup&eacute;r&eacute; 280 000 FCFA et lib&eacute;r&eacute; de l'espace. Et chaque acheteuse m'a remerci&eacute;e !",
    piece: "5 tenues de c&eacute;r&eacute;monie",
  },
];

const stats = [
  { value: "4 200+", label: "Pi&egrave;ces reprises" },
  { value: "92%", label: "Taux de satisfaction" },
  { value: "65%", label: "&Eacute;conomie moyenne" },
  { value: "1 800+", label: "Vendeurs actifs" },
];

const faqItems = [
  { q: "Comment proposer une tenue &agrave; la reprise ?", a: "Cr&eacute;ez votre annonce en quelques minutes : s&eacute;lectionnez le type de tenue, ajoutez des photos de qualit&eacute;, d&eacute;crivez l'&eacute;tat, les mat&eacute;riaux et l'origine culturelle. Choisissez entre vente ou donation, et votre pi&egrave;ce sera visible pour des milliers d'acheteurs." },
  { q: "Comment est estim&eacute; le prix de reprise ?", a: "Notre algorithme prend en compte l'&eacute;tat de la pi&egrave;ce, son prix d'achat initial, la raret&eacute; du mod&egrave;le, la qualit&eacute; des mat&eacute;riaux et la demande actuelle pour calculer un prix de seconde vie &eacute;quitable." },
  { q: "Puis-je donner ma tenue au lieu de la vendre ?", a: "Absolument. Lors de la cr&eacute;ation de votre annonce, vous pouvez choisir l'option &laquo; Donation &raquo;. Votre pi&egrave;ce sera propos&eacute;e gratuitement &agrave; la communaut&eacute;." },
  { q: "Que se passe-t-il si l'article ne correspond pas ?", a: "Notre politique de retour vous prot&egrave;ge. Si l'article re&ccedil;u ne correspond pas &agrave; la description, vous b&eacute;n&eacute;ficiez d'un retour gratuit sous 7 jours. Nous v&eacute;rifions chaque r&eacute;clamation." },
  { q: "Comment fonctionne la notation des vendeurs ?", a: "Apr&egrave;s chaque transaction, l'acheteur note le vendeur sur la qualit&eacute; de l'article, la conformit&eacute; de la description et la rapidit&eacute; de l'envoi. Un score global est visible sur chaque profil vendeur." },
  { q: "Quels types de tenues sont accept&eacute;s ?", a: "Toutes les tenues en bon &eacute;tat : traditionnelles, c&eacute;r&eacute;monie, mariage, bapt&ecirc;me, dot, gala, cocktail, casual chic, boubous, agbadas. Les articles endommag&eacute;s ou incomplets sont refus&eacute;s." },
];


/* ═══════════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-xl overflow-hidden" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left">
        <span style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: question }} />
        <ChevronDown size={18} color="#6B6355" className="flex-shrink-0 ml-3 transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: answer }} />
        </div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════ */

export function RepriseSecondeVie() {
  const [selectedType, setSelectedType] = React.useState("C&eacute;r&eacute;monie");
  const [selectedEtat, setSelectedEtat] = React.useState(1);
  const [activeModule, setActiveModule] = React.useState("all");

  const modules = [
    { id: "reprise", num: "01", label: "Reprise", icon: Upload },
    { id: "catalogue", num: "02", label: "Catalogue", icon: Search },
    { id: "prix", num: "03", label: "Prix", icon: Tag },
    { id: "securite", num: "04", label: "Confiance", icon: ShieldCheck },
    { id: "recommandations", num: "05", label: "Pour vous", icon: Sparkles },
    { id: "communaute", num: "06", label: "Impact", icon: Leaf },
  ];

  return (
    <div style={{ backgroundColor: "#FAF8F5" }}>
      <EditableSection pageId="reprise-seconde-vie" slotId="hero" />
      {/* ── HERO ── */}
      <div className="relative overflow-hidden" style={{ minHeight: "420px" }}>
        <ImageWithFallback src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-end" style={{ minHeight: "420px", paddingBottom: "48px" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 mb-4">
              
              
            </div>
            <h1 className="text-white mb-4" style={{ fontSize: "clamp(28px, 5vw, 48px)" }}>
              <span dangerouslySetInnerHTML={{ __html: "Ce v&ecirc;tement a encore " }} />
              <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "une histoire &agrave; vivre." }} />
            </h1>
            <p className="text-white/80 max-w-2xl" style={{ fontSize: "clamp(14px, 2vw, 17px)", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Robes de c&eacute;r&eacute;monie, boubous de mariage, tenues de dot, pi&egrave;ces traditionnelles confectionn&eacute;es sur mesure. Donnez-leur une seconde vie et offrez &agrave; quelqu'un d'autre l'occasion de briller. Vendez, achetez ou donnez dans un cadre de confiance." }} />
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white transition-opacity hover:opacity-90" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 600 }}>
                <Upload size={16} />
                <span dangerouslySetInnerHTML={{ __html: "Proposer une pi&egrave;ce" }} />
              </button>
              <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white transition-opacity hover:opacity-90" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)" }}>
                <Search size={16} />
                <span>Parcourir le catalogue</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── MODULE NAV (sticky) ── */}
      <div className="sticky top-0 z-30" style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E8E2D8" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
            <button
              onClick={() => setActiveModule("all")}
              className="rounded-full px-4 py-1.5 flex-shrink-0 transition-colors"
              style={{
                fontSize: "11px", fontWeight: 700,
                backgroundColor: activeModule === "all" ? accent : "transparent",
                color: activeModule === "all" ? "#FFFFFF" : "#6B6355",
                border: `1px solid ${activeModule === "all" ? accent : "#E8E2D8"}`,
              }}
            >
              6 modules
            </button>
            {modules.map(m => (
              <button
                key={m.id}
                onClick={() => setActiveModule(activeModule === m.id ? "all" : m.id)}
                className="rounded-full px-3 py-1.5 flex-shrink-0 transition-colors flex items-center gap-1.5"
                style={{
                  fontSize: "11px",
                  backgroundColor: activeModule === m.id ? accent : "transparent",
                  color: activeModule === m.id ? "#FFFFFF" : "#6B6355",
                  border: `1px solid ${activeModule === m.id ? accent : "#E8E2D8"}`,
                }}
              >
                <m.icon size={12} />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
         MODULE 1 — REPRISE DE TENUES
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "reprise") && (
        <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Reprise de " }} />
                <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "Tenues" }} />
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Proposez vos v&ecirc;tements &agrave; la reprise en quelques &eacute;tapes. S&eacute;lectionnez le type, ajoutez vos photos, d&eacute;crivez l'&eacute;tat et choisissez entre vente ou donation." }} />
            </motion.div>

            {/* Interactive form preview */}
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8", boxShadow: "0 8px 40px rgba(0,0,0,0.06)" }}>
              <div className="p-6 lg:p-10">
                {/* Step 1: Type */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="rounded-full w-7 h-7 flex items-center justify-center text-white" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>1</div>
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Type de tenue" }} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tuneTypes.map((t, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedType(t)}
                        className="rounded-full px-4 py-2 transition-all"
                        style={{
                          fontSize: "12px",
                          backgroundColor: selectedType === t ? accent : "transparent",
                          color: selectedType === t ? "#FFFFFF" : "#6B6355",
                          border: `1px solid ${selectedType === t ? accent : "#E8E2D8"}`,
                        }}
                        dangerouslySetInnerHTML={{ __html: t }}
                      />
                    ))}
                  </div>
                </div>

                {/* Step 2: Photos */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="rounded-full w-7 h-7 flex items-center justify-center text-white" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>2</div>
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Photos de qualit&eacute;" }} />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[0, 1, 2, 3].map(i => (
                      <div key={i} className="rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors hover:border-[#D4523A]" style={{ height: "120px", border: "2px dashed #E8E2D8", backgroundColor: "#FAF8F5" }}>
                        <Camera size={24} color="#9B9285" className="mb-2" />
                        <span style={{ fontSize: "10px", color: "#9B9285" }}>{i === 0 ? "Photo principale" : `Photo ${i + 1}`}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 3: État */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="rounded-full w-7 h-7 flex items-center justify-center text-white" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>3</div>
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "&Eacute;valuation de l'&eacute;tat" }} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {etatOptions.map((e, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedEtat(i)}
                        className="rounded-xl p-4 text-left transition-all"
                        style={{
                          border: selectedEtat === i ? `2px solid ${e.color}` : "1px solid #E8E2D8",
                          backgroundColor: selectedEtat === i ? `${e.color}08` : "#FFFFFF",
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: e.label }} />
                          <span className="rounded-full px-2 py-0.5" style={{ fontSize: "10px", fontWeight: 700, color: e.color, backgroundColor: `${e.color}15` }}>{e.pct}</span>
                        </div>
                        <span style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: e.desc }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 4: Description & Details */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="rounded-full w-7 h-7 flex items-center justify-center text-white" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>4</div>
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Description d&eacute;taill&eacute;e" }} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Mat&eacute;riaux" }} />
                      <input type="text" className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none transition-colors" style={{ fontSize: "13px", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5", color: "#1A1A1A" }} placeholder="Ex: Bazin riche, wax, soie..." />
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Taille</label>
                      <select className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none" style={{ fontSize: "13px", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5", color: "#1A1A1A" }}>
                        <option>Choisir...</option>
                        <option>XS (32-34)</option>
                        <option>S (34-36)</option>
                        <option>M (38-40)</option>
                        <option>L (42-44)</option>
                        <option>XL (46-48)</option>
                        <option>XXL (50+)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Origine culturelle</label>
                      <input type="text" className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none transition-colors" style={{ fontSize: "13px", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5", color: "#1A1A1A" }} placeholder="Ex: Kente ghanéen, Bazin malien..." />
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Option</label>
                      <div className="flex gap-3 mt-1.5">
                        <button className="flex-1 rounded-lg py-2.5 transition-colors" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: accent, color: "#FFFFFF" }}>Vente</button>
                        <button className="flex-1 rounded-lg py-2.5 transition-colors" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: "transparent", color: "#6B6355", border: "1px solid #E8E2D8" }}>Donation</button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Description</label>
                    <textarea className="w-full mt-1.5 px-4 py-3 rounded-lg outline-none resize-none" rows={3} style={{ fontSize: "13px", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5", color: "#1A1A1A" }} placeholder="Décrivez votre pièce, son histoire, les occasions pour lesquelles elle a été portée..." />
                  </div>
                </div>

                {/* Submit */}
                <button className="w-full rounded-xl py-3.5 text-white transition-opacity hover:opacity-90" style={{ backgroundColor: accent, fontSize: "14px", fontWeight: 700 }}>
                  <span dangerouslySetInnerHTML={{ __html: "Soumettre ma pi&egrave;ce &agrave; la reprise" }} />
                </button>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5 justify-center">
                  {["Traditionnelle", "C&eacute;r&eacute;monie", "Mariage", "Bapt&ecirc;me", "Dot", "Gala"].map((t, i) => (
                    <span key={i} className="rounded-full px-3 py-1" style={{ fontSize: "10px", color: "#9B9285", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5" }} dangerouslySetInnerHTML={{ __html: t }} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 2 — SECONDE VIE & VENTE (Catalogue)
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "catalogue") && (
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Seconde Vie &amp; " }} />
                <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "Vente" }} />
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Parcourez notre catalogue de pi&egrave;ces reprises avec des filtres avanc&eacute;s. Des tenues souvent port&eacute;es une seule fois, en &eacute;tat impeccable, &agrave; prix r&eacute;duit." }} />
            </motion.div>

            {/* Filters bar */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="flex flex-wrap gap-2 mb-8 justify-center">
              {catalogueFilters.map((f, i) => (
                <button key={i} className="rounded-full px-4 py-2 flex items-center gap-1.5 transition-colors hover:border-[#D4523A]" style={{ fontSize: "11px", color: "#6B6355", border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5" }}>
                  <f.icon size={13} />
                  <span dangerouslySetInnerHTML={{ __html: f.label }} />
                </button>
              ))}
            </motion.div>

            {/* Product grid (2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {catalogueProducts.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="rounded-2xl overflow-hidden group cursor-pointer" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFFFFF" }}>
                  <div className="relative overflow-hidden" style={{ height: "260px" }}>
                    <ImageWithFallback src={p.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="rounded-full px-2.5 py-1 text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: deepGreen }} dangerouslySetInnerHTML={{ __html: p.etat }} />
                      <span className="rounded-full px-2.5 py-1 text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: p.type }} />
                    </div>
                    {p.verified && (
                      <div className="absolute top-3 right-3 rounded-full w-7 h-7 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}>
                        <BadgeCheck size={16} color="#FFFFFF" />
                      </div>
                    )}
                    {/* Price overlay */}
                    <div className="absolute bottom-3 right-3 rounded-xl px-3 py-2 text-right" style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}>
                      <div className="text-white/50 line-through" style={{ fontSize: "10px" }}>{p.prixOriginal} FCFA</div>
                      <div className="text-white" style={{ fontSize: "16px", fontFamily: "'Playfair Display', serif" }}>{p.prix} <span style={{ fontSize: "10px" }}>FCFA</span></div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: p.name }} />
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin size={11} color="#9B9285" />
                        <span style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: p.origin }} />
                      </div>
                      <span style={{ fontSize: "11px", color: "#9B9285" }}>&bull;</span>
                      <span style={{ fontSize: "11px", color: "#9B9285" }}>{p.size}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: `${gold}15` }}>
                          <Star size={12} color={gold} />
                        </div>
                        <span style={{ fontSize: "11px", color: "#6B6355" }}>{p.vendeur} &bull; {p.note}/5</span>
                      </div>
                      <button className="rounded-full px-4 py-1.5 transition-colors hover:opacity-90" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: accent, color: "#FFFFFF" }}>
                        <span dangerouslySetInnerHTML={{ __html: "Voir la pi&egrave;ce" }} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Catalogue actions */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-wrap gap-3 justify-center mt-10">
              <span className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ fontSize: "11px", color: "#6B6355", border: "1px solid #E8E2D8" }}>
                <Bell size={13} />
                <span dangerouslySetInnerHTML={{ __html: "Alertes nouveaux arrivages" }} />
              </span>
              <span className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ fontSize: "11px", color: "#6B6355", border: "1px solid #E8E2D8" }}>
                <ShoppingBag size={13} />
                <span dangerouslySetInnerHTML={{ __html: "Panier group&eacute;" }} />
              </span>
              <span className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ fontSize: "11px", color: "#6B6355", border: "1px solid #E8E2D8" }}>
                <Clock size={13} />
                <span dangerouslySetInnerHTML={{ __html: "Suivi en temps r&eacute;el" }} />
              </span>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 3 — ACCESSIBILITÉ & PRIX
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "prix") && (
        <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Accessibilit&eacute; &amp; " }} />
                <span style={{ color: accent }}>Prix</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des tenues de qualit&eacute; &agrave; prix plus accessibles. Notre estimation automatique garantit un prix juste bas&eacute; sur l'&eacute;tat, la raret&eacute; et la qualit&eacute;." }} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pricing Estimator */}
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 size={20} color={accent} />
                  <h3 style={{ fontSize: "16px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Estimateur de prix" }} />
                </div>
                <div className="space-y-4">
                  {pricingExample.map((row, i) => (
                    <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < pricingExample.length - 1 ? "1px solid #F0EBE3" : "none" }}>
                      <span style={{ fontSize: "13px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: row.label }} />
                      <span style={{ fontSize: "14px", color: row.color, fontWeight: i === pricingExample.length - 1 ? 700 : 400, fontFamily: i === pricingExample.length - 1 ? "'Playfair Display', serif" : "inherit" }}>{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl p-4" style={{ backgroundColor: `${deepGreen}08`, border: `1px solid ${deepGreen}20` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown size={16} color={deepGreen} />
                    <span style={{ fontSize: "12px", fontWeight: 700, color: deepGreen }} dangerouslySetInnerHTML={{ __html: "&Eacute;conomie pour l'acheteur" }} />
                  </div>
                  <div style={{ fontSize: "clamp(24px, 3vw, 32px)", color: deepGreen, fontFamily: "'Playfair Display', serif" }}>
                    -63% <span style={{ fontSize: "13px", fontWeight: 400, color: "#6B6355" }}>soit 117 000 FCFA</span>
                  </div>
                </div>
              </motion.div>

              {/* How pricing works */}
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                <div className="space-y-4">
                  {[
                    { icon: Eye, title: "&Eacute;tat de la pi&egrave;ce", desc: "Neuf, comme neuf ou l&eacute;g&egrave;rement port&eacute;. L'&eacute;tat d&eacute;termine le pourcentage de valeur conserv&eacute;e (60% &agrave; 100%)." },
                    { icon: Gem, title: "Raret&eacute; et demande", desc: "Les pi&egrave;ces rares ou tr&egrave;s demand&eacute;es (tenues de dot, boubous brod&eacute;s) b&eacute;n&eacute;ficient d'une valorisation sup&eacute;rieure." },
                    { icon: Award, title: "Qualit&eacute; des mat&eacute;riaux", desc: "Bazin riche, soie, wax premium, broderies main. La qualit&eacute; des mat&eacute;riaux impacte directement l'estimation." },
                    { icon: History, title: "Historique de prix", desc: "Suivez l'&eacute;volution de la valeur de vos pi&egrave;ces reprises. Consultez les tendances du march&eacute; de seconde vie." },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.08 }}
                      className="rounded-xl p-5 flex gap-4" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                      <div className="rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${gold}15` }}>
                        <item.icon size={18} color={gold} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "13px", color: "#1A1A1A", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                        <p style={{ fontSize: "12px", color: "#9B9285", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 4 — SÉCURITÉ & CONFIANCE
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "securite") && (
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "S&eacute;curit&eacute; &amp; " }} />
                <span style={{ color: accent }}>Confiance</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque article est v&eacute;rifi&eacute;, chaque vendeur est not&eacute;, et votre satisfaction est prot&eacute;g&eacute;e par notre politique de retour." }} />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustFeatures.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl p-6" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                  <div className="rounded-xl w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: `${accent}12` }}>
                    <f.icon size={22} color={accent} />
                  </div>
                  <h3 className="mb-2" style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: f.title }} />
                  <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
                </motion.div>
              ))}
            </div>

            {/* Trust banner */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="mt-10 rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#1A1A1A" }}>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${gold}20` }}>
                  <ShieldCheck size={28} color={gold} />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-white mb-2" style={{ fontSize: "16px" }} dangerouslySetInnerHTML={{ __html: "Garantie IPPOO Seconde Vie" }} />
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "Chaque pi&egrave;ce publi&eacute;e est v&eacute;rifi&eacute;e pour son authenticit&eacute; et son &eacute;tat. En cas de non-conformit&eacute;, retour gratuit sous 7 jours. Notre &eacute;quipe intervient en cas de litige pour une r&eacute;solution rapide et &eacute;quitable." }} />
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Retour 7j", "Vendeurs not&eacute;s", "Support 24/7"].map((b, i) => (
                    <span key={i} className="rounded-full px-3 py-1.5 text-white" style={{ fontSize: "10px", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(255,255,255,0.08)" }} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 5 — RECOMMANDATIONS PERSONNALISÉES
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "recommandations") && (
        <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Recommandations " }} />
                <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "personnalis&eacute;es" }} />
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des suggestions automatiques de pi&egrave;ces de seconde vie adapt&eacute;es &agrave; votre morphologie, votre univers culturel et vos &eacute;v&eacute;nements &agrave; venir." }} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left: visual card */}
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
                <div className="relative" style={{ height: "320px" }}>
                  <ImageWithFallback src="https://images.unsplash.com/photo-1758273237062-0c1477dcca68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMHNob3BwaW5nJTIwb25saW5lJTIwbW9iaWxlJTIwc21pbGV8ZW58MXx8fHwxNzc0MzExOTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full px-3 py-1 text-white mb-2" style={{ fontSize: "10px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: "Recommand&eacute; pour vous" }} />
                    <h3 className="text-white" style={{ fontSize: "17px" }} dangerouslySetInnerHTML={{ __html: "Vos pi&egrave;ces id&eacute;ales, s&eacute;lectionn&eacute;es automatiquement" }} />
                  </div>
                </div>
                <div className="p-6" style={{ backgroundColor: "#FFFFFF" }}>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: SlidersHorizontal, label: "Morphologie", value: "Adapt&eacute;" },
                      { icon: Globe, label: "Culture", value: "Pr&eacute;f&eacute;r&eacute;e" },
                      { icon: Calendar, label: "&Eacute;v&eacute;nements", value: "&Agrave; venir" },
                    ].map((m, i) => (
                      <div key={i} className="text-center rounded-xl p-3" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                        <m.icon size={18} color={gold} className="mx-auto mb-1.5" />
                        <div style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: m.label }} />
                        <div style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: m.value }} />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: features */}
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                <div className="space-y-5">
                  {[
                    { icon: SlidersHorizontal, title: "Selon votre morphologie", desc: "Nous analysons vos mensurations et pr&eacute;f&eacute;rences de coupe pour ne vous montrer que les pi&egrave;ces qui vous iront parfaitement." },
                    { icon: Globe, title: "Selon votre univers culturel", desc: "Wax, bazin, kente, bogolan... Vos affinit&eacute;s culturelles guident nos suggestions pour des pi&egrave;ces qui vous ressemblent." },
                    { icon: Calendar, title: "Selon vos &eacute;v&eacute;nements", desc: "Un mariage, un bapt&ecirc;me, une dot &agrave; venir ? Nous vous sugg&eacute;rons les pi&egrave;ces les plus adapt&eacute;es &agrave; l'occasion." },
                    { icon: Palette, title: "Lookbooks personnalis&eacute;s", desc: "Int&eacute;grez des pi&egrave;ces de seconde vie dans des ensembles complets. Combinez avec des accessoires et des chaussures du catalogue." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}10` }}>
                        <item.icon size={18} color={accent} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "14px", color: "#1A1A1A", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                        <p style={{ fontSize: "12.5px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 6 — COMMUNAUTÉ & IMPACT DURABLE
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "communaute") && (
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Communaut&eacute; &amp; " }} />
                <span style={{ color: deepGreen }}>Impact Durable</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque pi&egrave;ce rachet&eacute;e, c'est du patrimoine pr&eacute;serv&eacute;, du gaspillage &eacute;vit&eacute; et une histoire qui continue. Partagez l'origine et les anecdotes li&eacute;es &agrave; vos v&ecirc;tements." }} />
            </motion.div>

            {/* Impact metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {[
                { icon: Recycle, label: "Pi&egrave;ces sauv&eacute;es", value: "4 200+", color: deepGreen },
                { icon: Leaf, label: "Impact CO2 &eacute;vit&eacute;", value: "12 tonnes", color: deepGreen },
                { icon: Heart, label: "Donations", value: "680+", color: accent },
                { icon: Globe, label: "Pays repr&eacute;sent&eacute;s", value: "18", color: gold },
              ].map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="rounded-2xl p-5 text-center" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                  <m.icon size={22} color={m.color} className="mx-auto mb-2" />
                  <div style={{ fontSize: "clamp(20px, 3vw, 28px)", color: m.color, fontFamily: "'Playfair Display', serif" }}>{m.value}</div>
                  <span style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: m.label }} />
                </motion.div>
              ))}
            </div>

            {/* Community stories */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {communityStories.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="rounded-2xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
                  <div className="relative" style={{ height: "200px" }}>
                    <ImageWithFallback src={s.image} alt={s.name} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-white" style={{ fontSize: "14px" }}>{s.name}</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <MapPin size={11} color={gold} />
                        <span className="text-white/70" style={{ fontSize: "11px" }}>{s.city}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5" style={{ backgroundColor: "#FFFFFF" }}>
                    <span className="inline-block rounded-full px-2.5 py-0.5 mb-3" style={{ fontSize: "9px", fontWeight: 700, color: deepGreen, backgroundColor: `${deepGreen}12` }} dangerouslySetInnerHTML={{ __html: s.piece }} />
                    <Quote size={16} color={gold} className="mb-2 opacity-40" />
                    <p style={{ fontSize: "12.5px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: s.text }} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Responsible practices */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="mt-12 rounded-2xl p-6 lg:p-8" style={{ backgroundColor: `${deepGreen}08`, border: `1px solid ${deepGreen}20` }}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { icon: Recycle, title: "Consommation durable", desc: "Chaque pi&egrave;ce de seconde vie r&eacute;duit l'empreinte carbone de la mode. Vous participez &agrave; un cycle vertueux." },
                  { icon: Award, title: "Patrimoine pr&eacute;serv&eacute;", desc: "Les tenues traditionnelles portent une valeur culturelle immense. En les transmettant, vous pr&eacute;servez ce patrimoine." },
                  { icon: BookOpen, title: "Histoires partag&eacute;es", desc: "Chaque pi&egrave;ce a une histoire. Partagez l'origine, la c&eacute;r&eacute;monie, le cr&eacute;ateur. Donnez de l'&acirc;me &agrave; votre vente." },
                ].map((p, i) => (
                  <div key={i} className="text-center">
                    <div className="rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${deepGreen}15` }}>
                      <p.icon size={22} color={deepGreen} />
                    </div>
                    <h4 className="mb-2" style={{ fontSize: "14px", color: "#1A1A1A" }}>{p.title}</h4>
                    <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── EDITORIAL ── */}
      <EditorialSection
        accentColor={accent}
        tag="&Eacute;ditorial"
        title="Un v&ecirc;tement n'est pas fait pour"
        titleAccent="dormir dans un placard."
        heroImage="https://images.unsplash.com/photo-1718128306989-a5bd41566cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBlY28lMjBjbG90aGluZyUyMHJlY3ljbGluZyUyMHRleHRpbGV8ZW58MXx8fHwxNzc0MzExOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        subtitle="Soyons honn&ecirc;tes : combien de fois avez-vous port&eacute; cette tenue de mariage ? Une fois. Peut-&ecirc;tre deux. Elle est l&agrave;, magnifique mais oubli&eacute;e. Donnez-lui une seconde chance."
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsJTIwZHJlc3MlMjBjZXJlbW9ueSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MzExOTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Pendant ce temps, quelqu'un quelque part pr&eacute;pare sa propre c&eacute;r&eacute;monie et cherche exactement ce type de pi&egrave;ce, sans avoir le budget pour du neuf. C'est cette connexion que nous rendons possible. Vous lib&eacute;rez de l'espace, vous r&eacute;cup&eacute;rez de la valeur, et quelqu'un d'autre vit son moment de fiert&eacute;.",
          },
          {
            type: "quote",
            quote: "Un v&ecirc;tement n'est pas fait pour dormir dans un placard. Il est fait pour &ecirc;tre port&eacute;, admir&eacute;, v&eacute;cu. Redonnez-lui cette chance.",
            quoteAuthor: "L'&eacute;quipe IPPOO FASHION",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1656413089283-f4fe0eb2147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMHRyYWRpdGlvbmFsJTIwb3V0Zml0JTIwY2VyZW1vbnklMjBjb3VwbGV8ZW58MXx8fHwxNzc0MzExOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Les tenues traditionnelles sont des tr&eacute;sors culturels. Leur donner une seconde vie, c'est aussi pr&eacute;server un patrimoine.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1635790073975-ac99496914e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGFpbG9yJTIwc2V3aW5nJTIwd29ya3Nob3AlMjBjcmFmdHNtYW5zaGlwfGVufDF8fHx8MTc3NDMxMTkyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Nos pi&egrave;ces de seconde vie sont souvent des tenues confectionn&eacute;es sur mesure, avec des finitions impeccables, port&eacute;es une seule fois pour une occasion unique. Vous obtenez une pi&egrave;ce d'exception &agrave; une fraction du prix.",
          },
          {
            type: "quote",
            quote: "Derri&egrave;re chaque pi&egrave;ce de seconde vie, il y a un souvenir, une c&eacute;r&eacute;monie, une histoire. En l'achetant, vous n'achetez pas un v&ecirc;tement, vous adoptez un morceau de vie.",
            quoteAuthor: "IPPOO FASHION",
          },
        ]}
      />

      {/* ── STATS ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center">
                <div style={{ fontSize: "clamp(28px, 4vw, 42px)", color: accent, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <p className="mt-1" style={{ fontSize: "12px", color: "#6B6355", letterSpacing: "0.06em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: s.label }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── FAQ ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Questions " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "fr&eacute;quentes" }} />
          </h2>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqItems.map((faq, i) => (
            <FaqItem key={i} question={faq.q} answer={faq.a} index={i} />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="rounded-3xl p-8 lg:p-12 text-center" style={{ backgroundColor: "#1A1A1A" }}>
          <Recycle size={28} color={gold} className="mx-auto mb-4" />
          <h2 className="text-white mb-3" style={{ fontSize: "clamp(20px, 3vw, 28px)" }} dangerouslySetInnerHTML={{ __html: "Vendez ce que vous ne portez plus. Trouvez ce que vous cherchez." }} />
          <p className="mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "D&eacute;couvrez aussi notre friperie et nos pi&egrave;ces haut de gamme. Chaque achat de seconde vie est un geste pour le patrimoine et pour la plan&egrave;te." }} />
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/friperie" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ backgroundColor: accent, fontSize: "13px" }}>
              <span>Friperie</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/mode-durable" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.25)" }}>
              <span>Mode Durable</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/traditions-dot" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.25)" }}>
              <span dangerouslySetInnerHTML={{ __html: "Traditions &amp; Dot" }} />
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
