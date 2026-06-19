import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Crown, Star, Gift, Users, Sparkles, ArrowRight, Check, Lock,
  ChevronRight, Heart, ShieldCheck, Zap, BookOpen, Calendar,
  Target, Palette, Scissors, Eye, ShoppingBag, Gem,
  Shirt, Sun, Glasses, Brush, Play, Download, MessageCircle,
  ChevronDown, X, Award, Clock, TrendingUp, Layers, Coffee,
  CheckCircle, Feather, Flame, Lightbulb, ArrowDown
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1733322991133-2de13aa12c57?w=400&q=80",
  community: "https://images.unsplash.com/photo-1733322992706-1210ca79f4df?w=400&q=80",
  skincare: "https://images.unsplash.com/photo-1733322987267-f691d5be2bc6?w=400&q=80",
  blazer: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?w=400&q=80",
  headwrap: "https://images.unsplash.com/photo-1625646741211-711bdd65c570?w=400&q=80",
  wedding: "https://images.unsplash.com/photo-1733322987002-2d20ff6a527a?w=400&q=80",
  yoga: "https://images.unsplash.com/photo-1733322986999-2ce54a7c6d0d?w=400&q=80",
  sunglasses: "https://images.unsplash.com/photo-1765146487752-cd00fe1aaf50?w=400&q=80",
  makeup: "https://images.unsplash.com/photo-1741886419563-681e5da31b2c?w=400&q=80",
  capsule: "https://images.unsplash.com/photo-1733322987025-ab3d2d96e347?w=400&q=80",
  sport: "https://images.unsplash.com/photo-1733324961626-3f1d9763d271?w=400&q=80",
  perfume: "https://images.unsplash.com/photo-1747171551392-9d47576e6186?w=400&q=80",
  tablet: "https://images.unsplash.com/photo-1554882195-8cf792f9a571?w=400&q=80",
  transform: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=400&q=80",
  flatlay: "https://images.unsplash.com/photo-1687052093309-7a14efa58ecb?w=400&q=80",
  shopping: "https://images.unsplash.com/photo-1687052001151-316f9356dbc0?w=400&q=80",
  journal: "https://images.unsplash.com/photo-1723922967943-9d9fe2da5afd?w=400&q=80",
  swatches: "https://images.unsplash.com/photo-1692689383138-c2df3476072c?w=400&q=80",
  confident: "https://images.unsplash.com/photo-1747171503587-5e6c61fc56b5?w=400&q=80",
};

// ── Masterclass modules ──
const masterclasses = [
  { id: "morpho", title: "Morphologie & Proportions", desc: "Comprenez votre silhouette, identifiez vos points forts et apprenez les coupes qui subliment votre morphologie unique.", image: img.confident, lessons: 12, duration: "4h30", icon: Target, color: "#B86B5A" },
  { id: "couleurs", title: "Couleurs & Palettes", desc: "D\u00e9couvrez votre palette personnelle, les associations qui illuminent votre teint et les erreurs \u00e0 \u00e9viter.", image: img.swatches, lessons: 10, duration: "3h45", icon: Palette, color: "#C9A84C" },
  { id: "capsule", title: "Dressing Capsule", desc: "Construisez une garde-robe minimaliste et versatile avec 30 pi\u00e8ces strat\u00e9giques pour des centaines de looks.", image: img.capsule, lessons: 14, duration: "5h15", icon: Layers, color: "#10B981" },
  { id: "travail", title: "Style au Travail", desc: "Ma\u00eetrisez le power dressing africain : du bureau \u00e0 l'after-work, toujours \u00e9l\u00e9gante et professionnelle.", image: img.blazer, lessons: 8, duration: "3h", icon: Shirt, color: "#0066FF" },
  { id: "ceremonies", title: "\u00c9v\u00e9nements & C\u00e9r\u00e9monies", desc: "Mariages, bapt\u00eames, galas : les r\u00e8gles d'or pour briller sans en faire trop \u00e0 chaque occasion.", image: img.wedding, lessons: 10, duration: "3h30", icon: Crown, color: "#8B5CF6" },
  { id: "seduction", title: "S\u00e9duction & F\u00e9minit\u00e9", desc: "L'art de la pr\u00e9sence : confiance, allure, body language et les d\u00e9tails qui font la diff\u00e9rence.", image: img.headwrap, lessons: 8, duration: "2h45", icon: Heart, color: "#D4568A" },
  { id: "sport-chic", title: "Sport Chic", desc: "Du yoga au brunch : mixer sport et \u00e9l\u00e9gance avec les bonnes pi\u00e8ces et les bons accessoires.", image: img.sport, lessons: 6, duration: "2h", icon: Zap, color: "#F97316" },
  { id: "lunettes", title: "Lunettes & Accessoires", desc: "Choisir la monture parfaite pour votre visage et savoir accessoiriser un look en 3 pi\u00e8ces.", image: img.sunglasses, lessons: 8, duration: "2h30", icon: Glasses, color: "#6B6355" },
  { id: "beaute", title: "Beaut\u00e9 & Maquillage", desc: "Routines adapt\u00e9es aux peaux noires, maquillage longue tenue, skincare et signature parfum.", image: img.makeup, lessons: 14, duration: "5h", icon: Brush, color: "#E91E8C" },
];

// ── Rendez-vous r\u00e9guliers ──
const rendezvous = [
  { icon: TrendingUp, title: "S\u00e9lection Tendances", frequency: "Chaque mois", desc: "Les tendances du moment traduites en looks concrets, faciles \u00e0 reproduire avec votre garde-robe.", image: img.flatlay },
  { icon: Calendar, title: "Formules Tenues de la Semaine", frequency: "Chaque lundi", desc: "5 tenues cl\u00e9 en main pour la semaine, adapt\u00e9es aux saisons et \u00e0 votre style de vie.", image: img.capsule },
  { icon: Layers, title: "Challenge Dressing", frequency: "Trimestriel", desc: "30 jours pour remettre de l'ordre : tri, organisation, redcouverte de pi\u00e8ces oubli\u00e9es.", image: img.journal },
  { icon: MessageCircle, title: "Session Q&R", frequency: "2x par mois", desc: "Posez vos questions sur une tenue, une couleur, un achat, et recevez des conseils personnalis\u00e9s.", image: img.community },
];

// ── Ateliers th\u00e9matiques ──
const ateliers = [
  { title: "Composer sa garde-robe de travail", icon: Shirt, color: "#0066FF" },
  { title: "Pr\u00e9parer une valise \u00e9l\u00e9gante", icon: ShoppingBag, color: "#F97316" },
  { title: "Choisir sa paire de lunettes", icon: Glasses, color: "#6B6355" },
  { title: "Maquillage longue tenue", icon: Brush, color: "#E91E8C" },
  { title: "Trouver sa signature parfum", icon: Feather, color: "#8B5CF6" },
  { title: "R\u00e9ussir ses looks de c\u00e9r\u00e9monie", icon: Crown, color: "#C9A84C" },
  { title: "Acheter malin en seconde main", icon: Gift, color: "#10B981" },
  { title: "Ma routine beaut\u00e9 saisonni\u00e8re", icon: Sun, color: "#D4568A" },
];

// ── Plans ──
const plans = [
  {
    id: "essentiel",
    name: "Essentiel",
    price: 4900,
    period: "/mois",
    annual: 3900,
    color: "#6B6355",
    popular: false,
    features: [
      "Acc\u00e8s \u00e0 tous les cours & masterclass",
      "Formules tenues de la semaine",
      "Guides saisonniers (4/an)",
      "S\u00e9lection tendances mensuelle",
      "Communaut\u00e9 & \u00e9changes",
      "Supports t\u00e9l\u00e9chargeables (PDF)",
    ],
    notIncluded: [
      "Sessions Q&R personnalis\u00e9es",
      "Ateliers th\u00e9matiques en direct",
      "Coaching individuel",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 9900,
    period: "/mois",
    annual: 7900,
    color: "#B86B5A",
    popular: true,
    features: [
      "Tout le plan Essentiel +",
      "Sessions Q&R personnalis\u00e9es (2x/mois)",
      "Ateliers th\u00e9matiques en direct",
      "Challenges dressing trimestriels",
      "Listes d'achats prioritaires",
      "Acc\u00e8s anticip\u00e9 aux nouveaut\u00e9s",
      "R\u00e9ductions partenaires -15%",
    ],
    notIncluded: [
      "Coaching individuel",
    ],
  },
  {
    id: "prestige",
    name: "VIP Prestige",
    price: 24900,
    period: "/mois",
    annual: 19900,
    color: "#C9A84C",
    popular: false,
    features: [
      "Tout le plan Premium +",
      "Coaching style individuel (1h/mois)",
      "Plan d'achat personnalis\u00e9",
      "Audit dressing annuel",
      "Acc\u00e8s groupe WhatsApp VIP",
      "Invitations \u00e9v\u00e9nements priv\u00e9s",
      "Box surprise saisonni\u00e8re",
      "Early access collections partenaires",
    ],
    notIncluded: [],
  },
];

// ── T\u00e9moignages ──
const testimonials = [
  { name: "Awa Diop", city: "Dakar", plan: "Premium", text: "Le Club a transform\u00e9 ma relation au style. Je ne perds plus 20 minutes chaque matin devant mon dressing. Les formules tenues me sauvent la vie au quotidien.", rating: 5, image: img.headwrap, since: "Membre depuis 8 mois" },
  { name: "Chidinma O.", city: "Lagos", plan: "VIP Prestige", text: "Le coaching individuel vaut \u00e0 lui seul l'abonnement. Mon armoire est devenue coh\u00e9rente, j'ach\u00e8te moins mais mieux, et je re\u00e7ois des compliments chaque jour.", rating: 5, image: img.blazer, since: "Membre depuis 14 mois" },
  { name: "Fatoumata K.", city: "Abidjan", plan: "Essentiel", text: "Les masterclass sur les couleurs et la morphologie m'ont ouvert les yeux. Je comprends enfin pourquoi certaines tenues me vont et d'autres non.", rating: 5, image: img.community, since: "Membre depuis 4 mois" },
  { name: "Ndeye S.", city: "Bamako", plan: "Premium", text: "Les challenges dressing sont g\u00e9niaux. J'ai red\u00e9couvert des pi\u00e8ces oubli\u00e9es et cr\u00e9\u00e9 15 nouveaux looks sans rien acheter. C'est exactement ce qu'il me fallait.", rating: 5, image: img.confident, since: "Membre depuis 11 mois" },
];

// ── FAQ ──
const faqs = [
  { q: "\u00c0 qui s'adresse le Club IPPOO ?", a: "Le Club s'adresse \u00e0 toutes les femmes qui souhaitent progresser dans leur style avec m\u00e9thode, gagner du temps, faire de meilleurs choix d'achat et se sentir bien dans leur image au quotidien. Que vous soyez d\u00e9butante ou confirm\u00e9e, chaque module est structur\u00e9 pour un apprentissage progressif." },
  { q: "Puis-je acc\u00e9der aux contenus \u00e0 mon rythme ?", a: "Absolument. Tous les cours, masterclass et guides sont disponibles en permanence dans votre biblioth\u00e8que. Vous avancez \u00e0 votre rythme, revisionnez autant que vous voulez. Seuls les ateliers et sessions Q&R sont en direct (avec replay disponible)." },
  { q: "Y a-t-il un engagement de dur\u00e9e ?", a: "Aucun engagement. Vous pouvez r\u00e9silier \u00e0 tout moment depuis votre espace membre. L'abonnement annuel offre une r\u00e9duction mais reste sans engagement apr\u00e8s la p\u00e9riode pay\u00e9e." },
  { q: "Comment fonctionnent les sessions Q&R ?", a: "Deux fois par mois (plans Premium et Prestige), vous pouvez envoyer vos questions en avance ou les poser en direct lors de la session vid\u00e9o. Les replays sont archiv\u00e9s pour les absentes." },
  { q: "Les contenus sont-ils adapt\u00e9s aux femmes noires ?", a: "100%. Tous les contenus — couleurs, morphologie, beaut\u00e9, maquillage, soins — sont pens\u00e9s sp\u00e9cifiquement pour les femmes noires et m\u00e9tiss\u00e9es, avec des exemples concrets et des produits adapt\u00e9s." },
  { q: "Puis-je changer de plan en cours de route ?", a: "Oui, vous pouvez upgrader ou downgrader votre plan \u00e0 tout moment. La diff\u00e9rence est calcul\u00e9e au prorata." },
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function ClubIPPOO() {
  const [billing, setBilling] = React.useState<"monthly" | "annual">("monthly");
  const [faqOpen, setFaqOpen] = React.useState<number | null>(null);
  const [activeModule, setActiveModule] = React.useState(0);

  return (
    <div>
      <EditableSection pageId="club-ippoo" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Club IPPOO Fashion</span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          HERO — immersive full-bleed
      ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]" style={{ minHeight: "85vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Club IPPOO Fashion" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/60 to-[#1A1A1A]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 relative z-10 flex items-end lg:items-center" style={{ minHeight: "85vh" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl pb-16 lg:pb-0 lg:py-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 uppercase tracking-[0.2em] text-[#1A1A1A] bg-[#C9A84C]" style={{ fontSize: "9px", fontWeight: 700 }}>
                Club Exclusif
              </span>
              <span className="text-white/30 uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                Votre parenth&egrave;se premium
              </span>
            </div>
            <h1 className="text-white m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 60px)", lineHeight: 1.05, letterSpacing: "0.02em" }}>
              Club IPPOO<br />Fashion
            </h1>
            <p className="text-white/50 m-0 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.9 }}>
              Un espace membre o&ugrave; le style, la beaut&eacute; et l'organisation du dressing se travaillent avec m&eacute;thode, r&eacute;gularit&eacute; et douceur. Progressez sans dispersion, avec des r&eacute;sultats visibles.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a href="#plans" className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] text-[#1A1A1A] px-8 py-4 hover:bg-[#D4B68A] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                <Crown size={16} /> Rejoindre le Club
              </a>
              <a href="#masterclass" className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 hover:border-white/40 transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                D&eacute;couvrir le programme <ArrowDown size={14} />
              </a>
            </div>

            <div className="flex items-center gap-10">
              {[
                { v: "2 400+", l: "Membres actives" },
                { v: "9", l: "Masterclass" },
                { v: "100+", l: "Cours & exercices" },
                { v: "4.9/5", l: "Satisfaction" },
              ].map(s => (
                <div key={s.l}>
                  <div className="text-[#C9A84C]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700 }}>{s.v}</div>
                  <div className="text-white/25 uppercase tracking-[0.12em] mt-0.5" style={{ fontSize: "8px", fontWeight: 700 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PHILOSOPHY — Ce qu'est le Club
      ═══════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-4" style={{ fontSize: "10px", fontWeight: 700 }}>Philosophie</span>
              <h2 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)", color: "#1A1A1A", lineHeight: 1.15 }}>
                Une exp&eacute;rience plus intime, plus structur&eacute;e, plus accompagn&eacute;e
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.9 }}>
                Le Club rassemble l'essentiel d'IPPOO Fashion dans un cadre qui vous aide &agrave; avancer avec m&eacute;thode. Gagner du temps, prendre de meilleures d&eacute;cisions d'achat, construire une allure coh&eacute;rente et se sentir bien dans son image &mdash; chaque jour.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Target, text: "Des contenus exclusifs et des routines guid\u00e9es qui installent une dynamique stable" },
                  { icon: Lightbulb, text: "Des rendez-vous r\u00e9guliers qui donnent du rythme et renforcent la motivation" },
                  { icon: Heart, text: "Un espace d'\u00e9change bienveillant o\u00f9 l'on partage inspirations et victoires" },
                  { icon: ShoppingBag, text: "Un shopping intelligent : acheter avec intention, \u00e9viter les doublons, investir au bon endroit" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={i} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#C9A84C]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={14} className="text-[#C9A84C]" />
                      </div>
                      <p className="text-[#1A1A1A] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-3">
                <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={img.transform} alt="Transformation style" className="w-full h-full object-cover" />
                </div>
                <div className="overflow-hidden" style={{ aspectRatio: "1" }}>
                  <ImageWithFallback src={img.skincare} alt="Routine beaut\u00e9" className="w-full h-full object-cover" />
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="space-y-3 pt-8">
                <div className="overflow-hidden" style={{ aspectRatio: "1" }}>
                  <ImageWithFallback src={img.community} alt="Communaut\u00e9" className="w-full h-full object-cover" />
                </div>
                <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={img.journal} alt="Planning" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MASTERCLASS — 9 modules
      ═══════════════════════════════════════════ */}
      <section id="masterclass" className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Biblioth&egrave;que de cours</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)", color: "#1A1A1A" }}>
              9 masterclass th&eacute;matiques
            </h2>
            <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Chaque module propose une m&eacute;thode pas &agrave; pas, des exemples concrets, des exercices pratiques et des supports &agrave; t&eacute;l&eacute;charger.
            </p>
          </div>

          {/* Featured module */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div key={activeModule} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative overflow-hidden bg-[#1A1A1A]" style={{ aspectRatio: "16/10" }}>
              <ImageWithFallback src={masterclasses[activeModule].image} alt={masterclasses[activeModule].title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <div className="flex items-center gap-2 mb-3">
                  {React.createElement(masterclasses[activeModule].icon, { size: 16, style: { color: masterclasses[activeModule].color } })}
                  <span className="text-white/40 uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700 }}>Module {activeModule + 1}/9</span>
                </div>
                <h3 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
                  {masterclasses[activeModule].title}
                </h3>
                <p className="text-white/50 m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {masterclasses[activeModule].desc}
                </p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-white/40" style={{ fontSize: "11px" }}><Play size={12} /> {masterclasses[activeModule].lessons} le&ccedil;ons</span>
                  <span className="flex items-center gap-1 text-white/40" style={{ fontSize: "11px" }}><Clock size={12} /> {masterclasses[activeModule].duration}</span>
                  <span className="flex items-center gap-1 text-white/40" style={{ fontSize: "11px" }}><Download size={12} /> Supports PDF</span>
                </div>
              </div>
            </motion.div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2">
              {masterclasses.map((mc, i) => {
                const Icon = mc.icon;
                const isActive = i === activeModule;
                return (
                  <button key={mc.id} onClick={() => setActiveModule(i)}
                    className={`w-full text-left flex items-center gap-4 p-4 transition-all ${isActive ? "bg-white border border-[#C9A84C]/30 shadow-sm" : "bg-white/60 border border-transparent hover:bg-white"}`}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: isActive ? `${mc.color}15` : "#F5F0EB" }}>
                      <Icon size={16} style={{ color: isActive ? mc.color : "#6B6355" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`m-0 mb-0.5 ${isActive ? "text-[#1A1A1A]" : "text-[#6B6355]"}`} style={{ fontSize: "13px", fontWeight: 700 }}>{mc.title}</h4>
                      <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px" }}>
                        <span>{mc.lessons} le&ccedil;ons</span>
                        <span>&bull;</span>
                        <span>{mc.duration}</span>
                      </div>
                    </div>
                    {isActive && <ChevronRight size={14} className="text-[#C9A84C]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GUIDES SAISONNIERS
      ═══════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Saison S\u00e8che", sub: "Oct \u2013 Mars", color: "#C9A84C", img: img.flatlay },
                  { label: "Saison des Pluies", sub: "Avr \u2013 Sept", color: "#0066FF", img: img.capsule },
                  { label: "F\u00eates & C\u00e9r\u00e9monies", sub: "D\u00e9c \u2013 Jan", color: "#D4568A", img: img.wedding },
                  { label: "Rentr\u00e9e & Travail", sub: "Sept \u2013 Oct", color: "#10B981", img: img.blazer },
                ].map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="relative overflow-hidden group" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={s.img} alt={s.label} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: s.color }} />
                      <h4 className="text-white m-0" style={{ fontSize: "13px", fontWeight: 700 }}>{s.label}</h4>
                      <span className="text-white/40" style={{ fontSize: "10px" }}>{s.sub}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-4" style={{ fontSize: "10px", fontWeight: 700 }}>Guides saisonniers</span>
              <h2 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 34px)", color: "#1A1A1A" }}>
                Pr&eacute;parez chaque saison avec s&eacute;r&eacute;nit&eacute;
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.9 }}>
                Chaque saison apporte ses d&eacute;fis et ses opportunit&eacute;s. Nos guides vous aident &agrave; pr&eacute;parer la transition, actualiser vos silhouettes, et identifier les pi&egrave;ces pertinentes &agrave; ajouter &mdash; sans accumulation.
              </p>
              <ul className="space-y-3 p-0 m-0 list-none">
                {[
                  "Checklist de transition saisonni\u00e8re",
                  "Pi\u00e8ces cl\u00e9s \u00e0 ajouter par saison",
                  "Looks pr\u00eats \u00e0 reproduire",
                  "Conseils entretien et rangement",
                  "Shopping list par budget (15K, 30K, 50K FCFA)",
                ].map(f => (
                  <li key={f} className="flex items-start gap-2 text-[#1A1A1A]" style={{ fontSize: "13px" }}>
                    <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          RENDEZ-VOUS RÉGULIERS
      ═══════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Rendez-vous r&eacute;guliers</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)" }}>
              Le rythme qui cr&eacute;e la transformation
            </h2>
            <p className="text-white/40 m-0 max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Des rendez-vous qui donnent du rythme, renforcent la motivation et cr&eacute;ent une dynamique de progression visible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {rendezvous.map((rdv, i) => {
              const Icon = rdv.icon;
              return (
                <motion.div key={rdv.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <ImageWithFallback src={rdv.image} alt={rdv.title} className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={14} className="text-[#C9A84C]" />
                      <span className="px-2 py-0.5 bg-[#C9A84C]/20 text-[#C9A84C] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{rdv.frequency}</span>
                    </div>
                    <h3 className="text-white m-0 mb-1" style={{ fontSize: "18px", fontWeight: 700 }}>{rdv.title}</h3>
                    <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{rdv.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ATELIERS THÉMATIQUES
      ═══════════════════════════════════════════ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Ateliers en direct</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 32px)", color: "#1A1A1A" }}>
              Des ateliers pour passer &agrave; l'action
            </h2>
            <p className="text-[#6B6355] m-0 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Sessions pratiques en petit groupe, avec replay disponible pour les membres Premium et Prestige.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ateliers.map((at, i) => {
              const Icon = at.icon;
              return (
                <motion.div key={at.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="bg-white p-5 border border-black/5 text-center hover:border-black/15 hover:shadow-sm transition-all">
                  <div className="w-11 h-11 mx-auto rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${at.color}12` }}>
                    <Icon size={18} style={{ color: at.color }} />
                  </div>
                  <h4 className="text-[#1A1A1A] m-0" style={{ fontSize: "12px", fontWeight: 700, lineHeight: 1.4 }}>{at.title}</h4>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SHOPPING INTELLIGENT
      ═══════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-4" style={{ fontSize: "10px", fontWeight: 700 }}>Shopping intelligent</span>
              <h2 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 34px)", color: "#1A1A1A" }}>
                Acheter avec intention, construire avec strat&eacute;gie
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.9 }}>
                Plus de craquages impulsifs, plus de doublons. Le Club vous apprend &agrave; reconna&icirc;tre une bonne mati&egrave;re, une coupe r&eacute;ussie et une finition durable, pour investir au bon endroit.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Target, title: "S\u00e9lections par budget", desc: "Looks complets \u00e0 15K, 30K, 50K et 100K FCFA" },
                  { icon: Gift, title: "Recommandations seconde main", desc: "Les meilleures pi\u00e8ces vintage et friperie" },
                  { icon: CheckCircle, title: "Checklists qualit\u00e9", desc: "Crit\u00e8res pour reconna\u00eetre une pi\u00e8ce durable" },
                  { icon: Calendar, title: "Plans d'achat", desc: "Strat\u00e9gie r\u00e9aliste sur 4 \u00e0 8 semaines" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={item.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                      className="bg-[#FAF8F5] p-4 border border-black/5">
                      <Icon size={16} className="text-[#C9A84C] mb-2" />
                      <h4 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>{item.title}</h4>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{item.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative">
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <ImageWithFallback src={img.shopping} alt="Shopping intelligent" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-5 border border-black/5 shadow-lg max-w-[250px]">
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>
                  <Flame size={12} className="inline text-[#F97316] mr-1" /> Capsule Essentielle
                </h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "10px", lineHeight: 1.6 }}>30 pi&egrave;ces &rarr; 200+ looks possibles</p>
                <div className="flex gap-1">
                  {["#1A1A1A", "#F5F0EB", "#B86B5A", "#C9A84C", "#6B6355", "#0066FF"].map(c => (
                    <div key={c} className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ÉNERGIE & BIEN-ÊTRE
      ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.yoga} alt="Bien-\u00eatre" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/70 to-[#1A1A1A]/40" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="max-w-xl">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-4" style={{ fontSize: "10px", fontWeight: 700 }}>&Eacute;nergie &amp; bien-&ecirc;tre</span>
            <h2 className="text-white m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)" }}>
              Le style commence de l'int&eacute;rieur
            </h2>
            <p className="text-white/50 m-0 mb-8" style={{ fontSize: "14px", lineHeight: 1.9 }}>
              Le Club int&egrave;gre des contenus autour de l'image de soi, des rituels beaut&eacute; qui apaisent, et d'une relation au style plus sereine. Parce que la confiance est le plus bel accessoire.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Heart, title: "Image de soi", desc: "Contenus sur la confiance, le body positive et l'acceptation" },
                { icon: Coffee, title: "Rituels beaut\u00e9", desc: "Moments self-care pour ralentir et prendre soin de soi" },
                { icon: Users, title: "Communaut\u00e9", desc: "Partage, inspirations, avant/apr\u00e8s et soutien bienveillant" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/10 p-5">
                    <Icon size={18} className="text-[#C9A84C] mb-3" />
                    <h4 className="text-white m-0 mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{item.title}</h4>
                    <p className="text-white/40 m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TÉMOIGNAGES
      ═══════════════════════════════════════════ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>T&eacute;moignages</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 34px)", color: "#1A1A1A" }}>
              Elles ont transform&eacute; leur style
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white p-6 border border-black/5">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: 5 }, (_, si) => <Star key={si} size={12} className="text-[#C9A84C] fill-[#C9A84C]" />)}
                </div>
                <p className="text-[#1A1A1A] m-0 mb-5" style={{ fontSize: "14px", lineHeight: 1.8, fontStyle: "italic" }}>
                  &laquo;&nbsp;{t.text}&nbsp;&raquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                    <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{t.name}</div>
                    <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>{t.city} &bull; {t.since}</div>
                  </div>
                  <span className="px-2 py-0.5 uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: plans.find(p => p.name === t.plan || p.name.includes(t.plan.split(" ")[0]))?.color ? `${plans.find(p => p.name === t.plan || p.name.includes(t.plan.split(" ")[0]))?.color}15` : "#F5F0EB", color: plans.find(p => p.name === t.plan || p.name.includes(t.plan.split(" ")[0]))?.color || "#6B6355" }}>
                    {t.plan}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PLANS TARIFAIRES
      ═══════════════════════════════════════════ */}
      <section id="plans" className="bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Rejoindre le Club</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)" }}>
              Choisissez votre formule
            </h2>
            <p className="text-white/40 m-0 mb-6 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Sans engagement. R&eacute;siliez &agrave; tout moment. Changez de plan quand vous voulez.
            </p>

            {/* Billing toggle */}
            <div className="inline-flex items-center bg-white/10 p-1">
              <button onClick={() => setBilling("monthly")} className={`px-5 py-2 uppercase tracking-[0.1em] transition-all ${billing === "monthly" ? "bg-[#C9A84C] text-[#1A1A1A]" : "text-white/50 hover:text-white"}`} style={{ fontSize: "10px", fontWeight: 700 }}>
                Mensuel
              </button>
              <button onClick={() => setBilling("annual")} className={`px-5 py-2 uppercase tracking-[0.1em] transition-all flex items-center gap-1.5 ${billing === "annual" ? "bg-[#C9A84C] text-[#1A1A1A]" : "text-white/50 hover:text-white"}`} style={{ fontSize: "10px", fontWeight: 700 }}>
                Annuel <span className="px-1.5 py-0.5 bg-[#10B981] text-white rounded-full" style={{ fontSize: "7px" }}>-20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.map((plan, i) => (
              <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className={`relative p-6 lg:p-7 border ${plan.popular ? "border-[#C9A84C] bg-white" : "border-white/10 bg-white/5"}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-[#1A1A1A] px-4 py-1 uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700 }}>
                    Le plus populaire
                  </span>
                )}
                <div className="w-10 h-[3px] mb-4" style={{ backgroundColor: plan.color }} />
                <h3 className="m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: plan.popular ? "#1A1A1A" : "#fff" }}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-5">
                  <span style={{ fontSize: "32px", fontWeight: 700, color: plan.popular ? "#1A1A1A" : "#fff" }}>
                    {formatFCFA(billing === "monthly" ? plan.price : plan.annual)}
                  </span>
                  <span style={{ fontSize: "12px", color: plan.popular ? "#6B6355" : "rgba(255,255,255,0.4)" }}>{plan.period}</span>
                </div>
                {billing === "annual" && (
                  <div className="mb-4 px-2 py-1 bg-[#10B981]/10 text-[#10B981] inline-block" style={{ fontSize: "10px", fontWeight: 700 }}>
                    &Eacute;conomie : {formatFCFA((plan.price - plan.annual) * 12)}/an
                  </div>
                )}
                <ul className="m-0 p-0 list-none space-y-2.5 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2" style={{ fontSize: "12px", color: plan.popular ? "#1A1A1A" : "rgba(255,255,255,0.7)" }}>
                      <Check size={13} className="text-[#10B981] shrink-0 mt-0.5" /><span>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map(f => (
                    <li key={f} className="flex items-start gap-2 opacity-30" style={{ fontSize: "12px", color: plan.popular ? "#6B6355" : "rgba(255,255,255,0.3)" }}>
                      <X size={13} className="shrink-0 mt-0.5" /><span className="line-through">{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3.5 uppercase tracking-[0.12em] transition-all ${plan.popular ? "bg-[#C9A84C] text-[#1A1A1A] hover:bg-[#D4B68A]" : "border border-white/20 text-white hover:border-white/40"}`} style={{ fontSize: "11px", fontWeight: 700 }}>
                  {plan.id === "prestige" ? "Contacter l'\u00e9quipe" : "Rejoindre maintenant"}
                </button>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-white/20 mt-6" style={{ fontSize: "11px" }}>
            Paiement s&eacute;curis&eacute; par Mobile Money, carte bancaire ou virement. Facture disponible.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          INCLUS DANS TOUS LES PLANS
      ═══════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Inclus dans chaque plan</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 32px)", color: "#1A1A1A" }}>
              Tout pour progresser, rien de superflu
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: BookOpen, color: "#B86B5A", title: "9 masterclass compl\u00e8tes", desc: "100+ le\u00e7ons vid\u00e9o, exercices et supports t\u00e9l\u00e9chargeables pour passer de l'inspiration \u00e0 l'action." },
              { icon: Calendar, color: "#0066FF", title: "Formules tenues hebdo", desc: "5 looks par semaine, adapt\u00e9s aux saisons, avec les pi\u00e8ces de votre dressing." },
              { icon: Download, color: "#10B981", title: "Guides & templates", desc: "Capsules, plans d'achat, checklists qualit\u00e9, listes de pi\u00e8ces cl\u00e9s en PDF." },
              { icon: Users, color: "#C9A84C", title: "Communaut\u00e9 bienveillante", desc: "Espace d'\u00e9change pour partager looks, avant/apr\u00e8s, inspirations et victoires." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="text-center p-6 border border-black/5 hover:border-black/15 transition-all">
                  <div className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${item.color}12` }}>
                    <Icon size={20} style={{ color: item.color }} />
                  </div>
                  <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{item.title}</h4>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GALERIE — Images du Club
      ═══════════════════════════════════════════ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[img.confident, img.blazer, img.makeup, img.wedding, img.sport, img.sunglasses, img.headwrap, img.skincare, img.capsule, img.perfume, img.tablet, img.community].map((photo, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="overflow-hidden" style={{ aspectRatio: "1" }}>
                <ImageWithFallback src={photo} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[800px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Questions fr&eacute;quentes</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 30px)", color: "#1A1A1A" }}>
              Tout savoir sur le Club
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-black/5">
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF8F5]/50 transition-colors">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 600 }}>{faq.q}</span>
                  <ChevronDown size={16} className={`text-[#6B6355] shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="text-[#6B6355] m-0 px-5 pb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA FINAL
      ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-[#1A1A1A]/80" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-28 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Crown size={32} className="text-[#C9A84C] mx-auto mb-5" />
            <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 5vw, 40px)" }}>
              Pr&ecirc;te &agrave; transformer votre style&nbsp;?
            </h2>
            <p className="text-white/40 m-0 mb-8 max-w-md mx-auto" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              Rejoignez le Club IPPOO Fashion et commencez &agrave; construire une allure coh&eacute;rente, avec m&eacute;thode et douceur.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#plans" className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#1A1A1A] px-10 py-4 hover:bg-[#D4B68A] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                <Sparkles size={16} /> Rejoindre le Club
              </a>
              <Link to="/formation-stylisme" className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 hover:border-white/40 transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                Voir nos formations <ChevronRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
