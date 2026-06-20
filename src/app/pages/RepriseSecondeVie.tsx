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
  "Traditionnelle", "Cérémonie", "Mariage", "Baptême",
  "Dot", "Gala", "Cocktail", "Casual chic", "Boubou", "Agbada",
];

const etatOptions = [
  { label: "Neuf", desc: "Jamais porté, étiquette encore présente", color: deepGreen, pct: "100%" },
  { label: "Comme neuf", desc: "Porté une fois, aucun défaut visible", color: gold, pct: "85-95%" },
  { label: "Légèrement porté", desc: "Quelques utilisations, très bon état", color: accent, pct: "60-85%" },
];

const catalogueFilters = [
  { icon: Shirt, label: "Type de tenue" },
  { icon: Calendar, label: "Événement" },
  { icon: Globe, label: "Univers culturel" },
  { icon: SlidersHorizontal, label: "Morphologie" },
  { icon: Tag, label: "Taille" },
  { icon: TrendingDown, label: "Prix" },
];

/* Mock catalogue products */
const catalogueProducts = [
  {
    id: "rsv-001",
    name: "Robe de cérémonie en wax",
    type: "Cérémonie",
    origin: "Côte d'Ivoire",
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
    name: "Agbada brodé bleu nuit",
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
    name: "Ensemble pagne tissé Kente",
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
    name: "Robe de mariée traditionnelle",
    type: "Mariage",
    origin: "Sénégal",
    size: "M (38-40)",
    etat: "Légèrement porté",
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
  { label: "État de la pièce", value: "Comme neuf (90%)", color: gold },
  { label: "Rareté / demande", value: "Élevée", color: accent },
  { label: "Estimation seconde vie", value: "68 000 FCFA", color: deepGreen },
];

const trustFeatures = [
  { icon: Eye, title: "Vérification visuelle", desc: "Chaque article est inspecté visuellement avant publication. Photos haute résolution et description détaillée obligatoires." },
  { icon: BadgeCheck, title: "Vendeurs notés", desc: "Système de notation transparent : chaque vendeur a un score basé sur ses transactions précédentes." },
  { icon: RotateCcw, title: "Retour garanti", desc: "Si l'article ne correspond pas à la description, retour gratuit sous 7 jours. Votre satisfaction est prioritaire." },
  { icon: ShieldCheck, title: "Authenticité contrôlée", desc: "Vérification des matériaux, de l'origine culturelle et de la qualité de confection pour chaque pièce." },
];

const communityStories = [
  {
    name: "Mariam B.",
    city: "Abidjan",
    image: "https://images.unsplash.com/photo-1764145162259-04eaf2b3d86a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tZW4lMjBncm91cCUyMGhhcHB5JTIwY29tbXVuaXR5JTIwY2VsZWJyYXRpb24lMjBkcmVzc3xlbnwxfHx8fDE3NzQzMTE5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "Cette robe de dot a été confectionnée par ma grand-mère. Je l'ai portée pour mon mariage. Aujourd'hui, elle a trouvé une nouvelle propriétaire qui la portera pour le sien. L'histoire continue.",
    piece: "Robe de dot en bazin",
  },
  {
    name: "Ousmane T.",
    city: "Dakar",
    image: "https://images.unsplash.com/photo-1635790073975-ac99496914e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGFpbG9yJTIwc2V3aW5nJTIwd29ya3Nob3AlMjBjcmFmdHNtYW5zaGlwfGVufDF8fHx8MTc3NDMxMTkyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "J'ai acheté un boubou magnifique pour 45 000 FCFA au lieu de 180 000. Porté une seule fois pour un baptême. L'état était impeccable. J'ai réduit mon budget et j'ai eu la qualité.",
    piece: "Boubou brodé en bazin riche",
  },
  {
    name: "Awa D.",
    city: "Bamako",
    image: "https://images.unsplash.com/photo-1758273237062-0c1477dcca68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMHNob3BwaW5nJTIwb25saW5lJTIwbW9iaWxlJTIwc21pbGV8ZW58MXx8fHwxNzc0MzExOTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "J'avais 5 tenues de cérémonie dans mon placard. En les proposant sur IPPOO, j'ai récupéré 280 000 FCFA et libéré de l'espace. Et chaque acheteuse m'a remerciée !",
    piece: "5 tenues de cérémonie",
  },
];

const stats = [
  { value: "4 200+", label: "Pièces reprises" },
  { value: "92%", label: "Taux de satisfaction" },
  { value: "65%", label: "Économie moyenne" },
  { value: "1 800+", label: "Vendeurs actifs" },
];

const faqItems = [
  { q: "Comment proposer une tenue à la reprise ?", a: "Créez votre annonce en quelques minutes : sélectionnez le type de tenue, ajoutez des photos de qualité, décrivez l'état, les matériaux et l'origine culturelle. Choisissez entre vente ou donation, et votre pièce sera visible pour des milliers d'acheteurs." },
  { q: "Comment est estimé le prix de reprise ?", a: "Notre algorithme prend en compte l'état de la pièce, son prix d'achat initial, la rareté du modèle, la qualité des matériaux et la demande actuelle pour calculer un prix de seconde vie équitable." },
  { q: "Puis-je donner ma tenue au lieu de la vendre ?", a: "Absolument. Lors de la création de votre annonce, vous pouvez choisir l'option &laquo; Donation &raquo;. Votre pièce sera proposée gratuitement à la communauté." },
  { q: "Que se passe-t-il si l'article ne correspond pas ?", a: "Notre politique de retour vous protège. Si l'article reçu ne correspond pas à la description, vous bénéficiez d'un retour gratuit sous 7 jours. Nous vérifions chaque réclamation." },
  { q: "Comment fonctionne la notation des vendeurs ?", a: "Après chaque transaction, l'acheteur note le vendeur sur la qualité de l'article, la conformité de la description et la rapidité de l'envoi. Un score global est visible sur chaque profil vendeur." },
  { q: "Quels types de tenues sont acceptés ?", a: "Toutes les tenues en bon état : traditionnelles, cérémonie, mariage, baptême, dot, gala, cocktail, casual chic, boubous, agbadas. Les articles endommagés ou incomplets sont refusés." },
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
  const [selectedType, setSelectedType] = React.useState("Cérémonie");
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
              <span dangerouslySetInnerHTML={{ __html: "Ce vêtement a encore " }} />
              <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "une histoire à vivre." }} />
            </h1>
            <p className="text-white/80 max-w-2xl" style={{ fontSize: "clamp(14px, 2vw, 17px)", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Robes de cérémonie, boubous de mariage, tenues de dot, pièces traditionnelles confectionnées sur mesure. Donnez-leur une seconde vie et offrez à quelqu'un d'autre l'occasion de briller. Vendez, achetez ou donnez dans un cadre de confiance." }} />
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white transition-opacity hover:opacity-90" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 600 }}>
                <Upload size={16} />
                <span dangerouslySetInnerHTML={{ __html: "Proposer une pièce" }} />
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
         MODULE 1 - REPRISE DE TENUES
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
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Proposez vos vêtements à la reprise en quelques étapes. Sélectionnez le type, ajoutez vos photos, décrivez l'état et choisissez entre vente ou donation." }} />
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
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Photos de qualité" }} />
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
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Évaluation de l'état" }} />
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
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Description détaillée" }} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Matériaux" }} />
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
                  <span dangerouslySetInnerHTML={{ __html: "Soumettre ma pièce à la reprise" }} />
                </button>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5 justify-center">
                  {["Traditionnelle", "Cérémonie", "Mariage", "Baptême", "Dot", "Gala"].map((t, i) => (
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
         MODULE 2 - SECONDE VIE & VENTE (Catalogue)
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
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Parcourez notre catalogue de pièces reprises avec des filtres avancés. Des tenues souvent portées une seule fois, en état impeccable, à prix réduit." }} />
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
                      <span style={{ fontSize: "11px", color: "#9B9285" }}>•</span>
                      <span style={{ fontSize: "11px", color: "#9B9285" }}>{p.size}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: `${gold}15` }}>
                          <Star size={12} color={gold} />
                        </div>
                        <span style={{ fontSize: "11px", color: "#6B6355" }}>{p.vendeur} • {p.note}/5</span>
                      </div>
                      <button className="rounded-full px-4 py-1.5 transition-colors hover:opacity-90" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: accent, color: "#FFFFFF" }}>
                        <span dangerouslySetInnerHTML={{ __html: "Voir la pièce" }} />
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
                <span dangerouslySetInnerHTML={{ __html: "Panier groupé" }} />
              </span>
              <span className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ fontSize: "11px", color: "#6B6355", border: "1px solid #E8E2D8" }}>
                <Clock size={13} />
                <span dangerouslySetInnerHTML={{ __html: "Suivi en temps réel" }} />
              </span>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════════════
         MODULE 3 - ACCESSIBILITÉ & PRIX
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "prix") && (
        <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Accessibilité &amp; " }} />
                <span style={{ color: accent }}>Prix</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des tenues de qualité à prix plus accessibles. Notre estimation automatique garantit un prix juste basé sur l'état, la rareté et la qualité." }} />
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
                    <span style={{ fontSize: "12px", fontWeight: 700, color: deepGreen }} dangerouslySetInnerHTML={{ __html: "Économie pour l'acheteur" }} />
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
                    { icon: Eye, title: "État de la pièce", desc: "Neuf, comme neuf ou légèrement porté. L'état détermine le pourcentage de valeur conservée (60% à 100%)." },
                    { icon: Gem, title: "Rareté et demande", desc: "Les pièces rares ou très demandées (tenues de dot, boubous brodés) bénéficient d'une valorisation supérieure." },
                    { icon: Award, title: "Qualité des matériaux", desc: "Bazin riche, soie, wax premium, broderies main. La qualité des matériaux impacte directement l'estimation." },
                    { icon: History, title: "Historique de prix", desc: "Suivez l'évolution de la valeur de vos pièces reprises. Consultez les tendances du marché de seconde vie." },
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
         MODULE 4 - SÉCURITÉ & CONFIANCE
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "securite") && (
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Sécurité &amp; " }} />
                <span style={{ color: accent }}>Confiance</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque article est vérifié, chaque vendeur est noté, et votre satisfaction est protégée par notre politique de retour." }} />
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
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "Chaque pièce publiée est vérifiée pour son authenticité et son état. En cas de non-conformité, retour gratuit sous 7 jours. Notre équipe intervient en cas de litige pour une résolution rapide et équitable." }} />
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Retour 7j", "Vendeurs notés", "Support 24/7"].map((b, i) => (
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
         MODULE 5 - RECOMMANDATIONS PERSONNALISÉES
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "recommandations") && (
        <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Recommandations " }} />
                <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "personnalisées" }} />
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des suggestions automatiques de pièces de seconde vie adaptées à votre morphologie, votre univers culturel et vos événements à venir." }} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left: visual card */}
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
                <div className="relative" style={{ height: "320px" }}>
                  <ImageWithFallback src="https://images.unsplash.com/photo-1758273237062-0c1477dcca68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMHNob3BwaW5nJTIwb25saW5lJTIwbW9iaWxlJTIwc21pbGV8ZW58MXx8fHwxNzc0MzExOTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full px-3 py-1 text-white mb-2" style={{ fontSize: "10px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: "Recommandé pour vous" }} />
                    <h3 className="text-white" style={{ fontSize: "17px" }} dangerouslySetInnerHTML={{ __html: "Vos pièces idéales, sélectionnées automatiquement" }} />
                  </div>
                </div>
                <div className="p-6" style={{ backgroundColor: "#FFFFFF" }}>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: SlidersHorizontal, label: "Morphologie", value: "Adapté" },
                      { icon: Globe, label: "Culture", value: "Préférée" },
                      { icon: Calendar, label: "Événements", value: "À venir" },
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
                    { icon: SlidersHorizontal, title: "Selon votre morphologie", desc: "Nous analysons vos mensurations et préférences de coupe pour ne vous montrer que les pièces qui vous iront parfaitement." },
                    { icon: Globe, title: "Selon votre univers culturel", desc: "Wax, bazin, kente, bogolan... Vos affinités culturelles guident nos suggestions pour des pièces qui vous ressemblent." },
                    { icon: Calendar, title: "Selon vos événements", desc: "Un mariage, un baptême, une dot à venir ? Nous vous suggérons les pièces les plus adaptées à l'occasion." },
                    { icon: Palette, title: "Lookbooks personnalisés", desc: "Intégrez des pièces de seconde vie dans des ensembles complets. Combinez avec des accessoires et des chaussures du catalogue." },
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
         MODULE 6 - COMMUNAUTÉ & IMPACT DURABLE
         ═══════════════════════════════════════════════════════════ */}
      {(activeModule === "all" || activeModule === "communaute") && (
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Communauté &amp; " }} />
                <span style={{ color: deepGreen }}>Impact Durable</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque pièce rachetée, c'est du patrimoine préservé, du gaspillage évité et une histoire qui continue. Partagez l'origine et les anecdotes liées à vos vêtements." }} />
            </motion.div>

            {/* Impact metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {[
                { icon: Recycle, label: "Pièces sauvées", value: "4 200+", color: deepGreen },
                { icon: Leaf, label: "Impact CO2 évité", value: "12 tonnes", color: deepGreen },
                { icon: Heart, label: "Donations", value: "680+", color: accent },
                { icon: Globe, label: "Pays représentés", value: "18", color: gold },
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
                  { icon: Recycle, title: "Consommation durable", desc: "Chaque pièce de seconde vie réduit l'empreinte carbone de la mode. Vous participez à un cycle vertueux." },
                  { icon: Award, title: "Patrimoine préservé", desc: "Les tenues traditionnelles portent une valeur culturelle immense. En les transmettant, vous préservez ce patrimoine." },
                  { icon: BookOpen, title: "Histoires partagées", desc: "Chaque pièce a une histoire. Partagez l'origine, la cérémonie, le créateur. Donnez de l'âme à votre vente." },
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
        tag="Éditorial"
        title="Un vêtement n'est pas fait pour"
        titleAccent="dormir dans un placard."
        heroImage="https://images.unsplash.com/photo-1718128306989-a5bd41566cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBlY28lMjBjbG90aGluZyUyMHJlY3ljbGluZyUyMHRleHRpbGV8ZW58MXx8fHwxNzc0MzExOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        subtitle="Soyons honnêtes : combien de fois avez-vous porté cette tenue de mariage ? Une fois. Peut-être deux. Elle est là, magnifique mais oubliée. Donnez-lui une seconde chance."
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsJTIwZHJlc3MlMjBjZXJlbW9ueSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MzExOTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Pendant ce temps, quelqu'un quelque part prépare sa propre cérémonie et cherche exactement ce type de pièce, sans avoir le budget pour du neuf. C'est cette connexion que nous rendons possible. Vous libérez de l'espace, vous récupérez de la valeur, et quelqu'un d'autre vit son moment de fierté.",
          },
          {
            type: "quote",
            quote: "Un vêtement n'est pas fait pour dormir dans un placard. Il est fait pour être porté, admiré, vécu. Redonnez-lui cette chance.",
            quoteAuthor: "L'équipe IPPOO FASHION",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1656413089283-f4fe0eb2147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMHRyYWRpdGlvbmFsJTIwb3V0Zml0JTIwY2VyZW1vbnklMjBjb3VwbGV8ZW58MXx8fHwxNzc0MzExOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Les tenues traditionnelles sont des trésors culturels. Leur donner une seconde vie, c'est aussi préserver un patrimoine.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1635790073975-ac99496914e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGFpbG9yJTIwc2V3aW5nJTIwd29ya3Nob3AlMjBjcmFmdHNtYW5zaGlwfGVufDF8fHx8MTc3NDMxMTkyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            text: "Nos pièces de seconde vie sont souvent des tenues confectionnées sur mesure, avec des finitions impeccables, portées une seule fois pour une occasion unique. Vous obtenez une pièce d'exception à une fraction du prix.",
          },
          {
            type: "quote",
            quote: "Derrière chaque pièce de seconde vie, il y a un souvenir, une cérémonie, une histoire. En l'achetant, vous n'achetez pas un vêtement, vous adoptez un morceau de vie.",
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
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "fréquentes" }} />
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
          <p className="mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Découvrez aussi notre friperie et nos pièces haut de gamme. Chaque achat de seconde vie est un geste pour le patrimoine et pour la planète." }} />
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
