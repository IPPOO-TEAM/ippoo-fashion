import React from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { RequireVendeur } from "../contexts/AuthContext";
import {
  Store, Scissors, Palette, ShoppingBag, ArrowRight, Check, Star, Users,
  TrendingUp, Shield, Package, Truck, BarChart3, Camera, MapPin, Phone,
  Mail, Instagram, Globe, Upload, Plus, X, ChevronRight, Heart, Eye,
  Sparkles, Award, Zap, Clock, CreditCard, CheckCircle, ChevronDown,
  Shirt, Gem, Footprints, Brush, Sofa, Briefcase
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1632991727906-8386e1388975?w=1200",
  tailor: "https://images.unsplash.com/photo-1637997840847-5e385c00a1a4?w=800",
  laptop: "https://images.unsplash.com/photo-1603208701974-f95cf7e80b7e?w=800",
  artisan: "https://images.unsplash.com/photo-1721508490084-1b1de5b230d4?w=800",
  boutique: "https://images.unsplash.com/photo-1765009433753-c7462637d21f?w=800",
  shipping: "https://images.unsplash.com/photo-1705579609365-5e0b857bd038?w=800",
  market: "https://images.unsplash.com/photo-1760681556225-35f9e030b6cf?w=800",
  salon: "https://images.unsplash.com/photo-1763048208932-cbe149724374?w=800",
};

// ── Types d'espaces vendeur ──
const shopTypes = [
  {
    id: "boutique",
    icon: Store,
    label: "Boutique",
    desc: "Vendez vos collections de pr\u00eat-\u00e0-porter, accessoires, bijoux ou cosm\u00e9tiques depuis votre espace en ligne personnalis\u00e9.",
    image: img.boutique,
    color: "#B86B5A",
    examples: ["Pr\u00eat-\u00e0-porter", "Accessoires", "Bijoux", "Cosm\u00e9tiques", "Chaussures"],
  },
  {
    id: "atelier",
    icon: Scissors,
    label: "Atelier / Couture",
    desc: "Pr\u00e9sentez vos cr\u00e9ations sur-mesure, proposez vos services de couture et recevez des commandes personnalis\u00e9es.",
    image: img.tailor,
    color: "#C9A84C",
    examples: ["Pr\u00eat \u00e0 porter de luxe", "Sur-mesure", "Retouches", "Cr\u00e9ations uniques", "Mariages"],
  },
  {
    id: "artisan",
    icon: Palette,
    label: "Artisan / Cr\u00e9ateur",
    desc: "Mettez en valeur votre savoir-faire artisanal : maroquinerie, tissage, teinture, bijoux faits main et plus.",
    image: img.artisan,
    color: "#10B981",
    examples: ["Maroquinerie", "Tissage", "Teinture", "Bijoux artisanaux", "Upcycling"],
  },
  {
    id: "friperie",
    icon: ShoppingBag,
    label: "Friperie / Seconde main",
    desc: "Ouvrez votre friperie en ligne et vendez vos trouvailles vintage, pi\u00e8ces de seconde main et lots de v\u00eatements.",
    image: img.market,
    color: "#8B5CF6",
    examples: ["Vintage", "Seconde main", "Lots", "Upcycling", "Grande taille"],
  },
];

// ── Plans tarifaires ──
const plans = [
  {
    id: "starter",
    name: "D\u00e9couverte",
    price: 0,
    period: "Gratuit",
    features: [
      "Jusqu'\u00e0 15 produits",
      "Page boutique personnalis\u00e9e",
      "Commission 12% par vente",
      "Support par email",
      "Statistiques de base",
    ],
    notIncluded: ["Badge vendeur v\u00e9rifi\u00e9", "Mise en avant homepage", "Rapport analytics avanc\u00e9"],
    cta: "Commencer gratuitement",
    popular: false,
    color: "#6B6355",
  },
  {
    id: "pro",
    name: "Professionnel",
    price: 15000,
    period: "/mois",
    features: [
      "Jusqu'\u00e0 100 produits",
      "Page boutique premium",
      "Commission 8% par vente",
      "Support prioritaire",
      "Analytics avanc\u00e9s",
      "Badge vendeur v\u00e9rifi\u00e9",
      "Mise en avant cat\u00e9gorie",
    ],
    notIncluded: ["Mise en avant homepage"],
    cta: "Essai gratuit 30 jours",
    popular: true,
    color: "#B86B5A",
  },
  {
    id: "premium",
    name: "Premium",
    price: 45000,
    period: "/mois",
    features: [
      "Produits illimit\u00e9s",
      "Page boutique luxe",
      "Commission 5% par vente",
      "Account manager d\u00e9di\u00e9",
      "Analytics en temps r\u00e9el",
      "Badge vendeur Premium",
      "Mise en avant homepage",
      "Shooting photo offert/an",
    ],
    notIncluded: [],
    cta: "Contacter l'\u00e9quipe",
    popular: false,
    color: "#C9A84C",
  },
];

// ── Cat\u00e9gories de produits ──
const productCategories = [
  { id: "mode-femme", label: "Mode Femme", icon: Shirt },
  { id: "mode-homme", label: "Mode Homme", icon: Shirt },
  { id: "bijoux", label: "Bijoux & Accessoires", icon: Gem },
  { id: "chaussures", label: "Chaussures", icon: Footprints },
  { id: "beaute", label: "Beaut\u00e9 & Cosm\u00e9tiques", icon: Brush },
  { id: "maison", label: "Maison & D\u00e9co", icon: Sofa },
  { id: "maroquinerie", label: "Maroquinerie & Sacs", icon: Briefcase },
  { id: "enfants", label: "Mode Enfants", icon: Heart },
];

// ── T\u00e9moignages de vendeurs ──
const testimonials = [
  {
    name: "Aminata Diallo",
    shop: "Maison Loza",
    city: "Abidjan",
    image: img.tailor,
    text: "Gr\u00e2ce \u00e0 IPPOO, j'ai doubl\u00e9 mes commandes en 3 mois. La plateforme met vraiment en valeur le savoir-faire africain.",
    rating: 5,
    revenue: "2.4M FCFA/mois",
  },
  {
    name: "Ousmane Sow",
    shop: "Sahel Leather",
    city: "Bamako",
    image: img.artisan,
    text: "L'espace vendeur est tr\u00e8s intuitif. J'y pr\u00e9sente mes cr\u00e9ations en cuir et je re\u00e7ois des commandes de toute l'Afrique de l'Ouest.",
    rating: 5,
    revenue: "890K FCFA/mois",
  },
  {
    name: "Fatou Ndiaye",
    shop: "Frip' Chic Dakar",
    city: "Dakar",
    image: img.shipping,
    text: "Ma friperie en ligne sur IPPOO g\u00e9n\u00e8re autant que mon point de vente physique. Les outils de gestion sont excellents.",
    rating: 5,
    revenue: "1.6M FCFA/mois",
  },
];

// ── Statistiques globales ──
const stats = [
  { label: "Vendeurs actifs", value: "2 340+", icon: Users },
  { label: "Produits en ligne", value: "45 000+", icon: Package },
  { label: "Commandes/mois", value: "12 800+", icon: ShoppingBag },
  { label: "Pays couverts", value: "18", icon: Globe },
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

type ViewMode = "landing" | "create";
type CreateStep = 1 | 2 | 3 | 4 | 5;

function EspaceVendeurInner() {
  const navigate = useNavigate();
  const [view, setView] = React.useState<ViewMode>("landing");
  const [step, setStep] = React.useState<CreateStep>(1);
  const [selectedPlan, setSelectedPlan] = React.useState("pro");

  // Form state
  const [shopName, setShopName] = React.useState("");
  const [shopType, setShopType] = React.useState("");
  const [shopDesc, setShopDesc] = React.useState("");
  const [shopCity, setShopCity] = React.useState("");
  const [shopCountry, setShopCountry] = React.useState("S\u00e9n\u00e9gal");
  const [shopPhone, setShopPhone] = React.useState("");
  const [shopEmail, setShopEmail] = React.useState("");
  const [shopInsta, setShopInsta] = React.useState("");
  const [shopWebsite, setShopWebsite] = React.useState("");
  const [shopCategories, setShopCategories] = React.useState<string[]>([]);
  const [shopTags, setShopTags] = React.useState("");
  const [shopHours, setShopHours] = React.useState("Lun-Sam 9h-19h");
  const [acceptTerms, setAcceptTerms] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [faqOpen, setFaqOpen] = React.useState<number | null>(null);

  const toggleCategory = (id: string) => {
    setShopCategories(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const canProceed = (s: CreateStep): boolean => {
    switch (s) {
      case 1: return shopType !== "";
      case 2: return shopName.length >= 3 && shopCity !== "" && shopEmail !== "";
      case 3: return shopCategories.length > 0 && shopDesc.length >= 20;
      case 4: return selectedPlan !== "";
      case 5: return acceptTerms;
      default: return false;
    }
  };

  const countries = [
    "S\u00e9n\u00e9gal", "C\u00f4te d'Ivoire", "Mali", "Burkina Faso", "Guin\u00e9e",
    "Togo", "B\u00e9nin", "Niger", "Cameroun", "Nig\u00e9ria", "Ghana", "R\u00e9publique D\u00e9mocratique du Congo",
    "Congo", "Gabon", "Tchad", "Madagascar", "Maroc", "Tunisie",
  ];

  const faqs = [
    { q: "Combien co\u00fbte l'inscription ?", a: "L'inscription est enti\u00e8rement gratuite avec le plan D\u00e9couverte. Vous pouvez lister jusqu'\u00e0 15 produits sans frais mensuel, avec une commission de 12% uniquement sur les ventes effectu\u00e9es." },
    { q: "Comment sont g\u00e9r\u00e9s les paiements ?", a: "Les paiements sont s\u00e9curis\u00e9s via Mobile Money (Orange Money, Wave, MTN Money), carte bancaire et virement. Les fonds sont transf\u00e9r\u00e9s sur votre compte chaque semaine." },
    { q: "Puis-je vendre depuis n'importe quel pays ?", a: "Oui, IPPOO est ouvert aux vendeurs de 18 pays africains. La livraison est g\u00e9r\u00e9e par nos partenaires logistiques locaux et r\u00e9gionaux." },
    { q: "Qui s'occupe de la livraison ?", a: "Vous pouvez g\u00e9rer vos propres livraisons ou utiliser notre r\u00e9seau de partenaires logistiques (tarifs n\u00e9goci\u00e9s). Le suivi est int\u00e9gr\u00e9 au tableau de bord." },
    { q: "Comment mettre mes produits en valeur ?", a: "Avec les plans Pro et Premium, vos produits b\u00e9n\u00e9ficient d'une mise en avant dans les cat\u00e9gories concern\u00e9es. Le plan Premium inclut un shooting photo professionnel annuel." },
  ];

  // ═══════════════════════════════════════════════
  // CREATE FLOW
  // ═══════════════════════════════════════════════
  if (view === "create") {
    if (submitted) {
      return (
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4">
          <EditableSection pageId="espace-vendeur" slotId="hero" />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg w-full text-center py-16">
            <div className="w-20 h-20 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-[#10B981]" />
            </div>
            <h1 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1A1A1A" }}>
              F&eacute;licitations, {shopName}&nbsp;!
            </h1>
            <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              Votre espace vendeur a &eacute;t&eacute; cr&eacute;&eacute; avec succ&egrave;s. Notre &eacute;quipe va v&eacute;rifier vos informations
              sous 24 &agrave; 48 heures. Vous recevrez un email de confirmation &agrave; <strong>{shopEmail}</strong>.
            </p>
            <div className="bg-white border border-black/5 p-5 mb-6 text-left">
              <h3 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>R&eacute;capitulatif</h3>
              <div className="space-y-2" style={{ fontSize: "12px" }}>
                <div className="flex justify-between text-[#6B6355]"><span>Boutique</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{shopName}</span></div>
                <div className="flex justify-between text-[#6B6355]"><span>Type</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{shopTypes.find(t => t.id === shopType)?.label}</span></div>
                <div className="flex justify-between text-[#6B6355]"><span>Ville</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{shopCity}, {shopCountry}</span></div>
                <div className="flex justify-between text-[#6B6355]"><span>Plan</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{plans.find(p => p.id === selectedPlan)?.name}</span></div>
                <div className="flex justify-between text-[#6B6355]"><span>Cat&eacute;gories</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{shopCategories.length}</span></div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/vendeur/dashboard" className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 uppercase tracking-[0.12em] hover:bg-[#333] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
                Acc&eacute;der au dashboard <ArrowRight size={14} />
              </Link>
              <Link to="/marketplace" className="inline-flex items-center justify-center gap-2 border border-black/15 text-[#1A1A1A] px-6 py-3 uppercase tracking-[0.12em] hover:border-black/30 transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
                Retour Marketplace
              </Link>
            </div>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        {/* Header */}
        <div className="bg-white border-b border-black/5">
          <div className="max-w-[900px] mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
            <Link to="/espace-vendeur" onClick={(e) => { e.preventDefault(); setView("landing"); }} className="flex items-center gap-2 text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px" }}>
              <X size={16} /> Annuler
            </Link>
            <span className="text-[#1A1A1A] uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Cr&eacute;er mon espace &mdash; &Eacute;tape {step}/5
            </span>
            <div style={{ width: 60 }} />
          </div>
        </div>

        {/* Progress */}
        <div className="max-w-[900px] mx-auto px-4 lg:px-8 pt-6">
          <div className="flex items-center gap-1 mb-8">
            {[1, 2, 3, 4, 5].map(s => (
              <div key={s} className="flex-1 h-1.5 rounded-full transition-all" style={{ backgroundColor: s <= step ? "#B86B5A" : "#E8DCCB" }} />
            ))}
          </div>
        </div>

        <div className="max-w-[900px] mx-auto px-4 lg:px-8 pb-20">
          <AnimatePresence mode="wait">
            {/* STEP 1 — Type de boutique */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#1A1A1A" }}>
                  Quel type d'espace souhaitez-vous cr&eacute;er&nbsp;?
                </h2>
                <p className="text-[#6B6355] m-0 mb-8" style={{ fontSize: "13px" }}>
                  Choisissez le format qui correspond le mieux &agrave; votre activit&eacute;.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {shopTypes.map(t => {
                    const Icon = t.icon;
                    const selected = shopType === t.id;
                    return (
                      <button key={t.id} onClick={() => setShopType(t.id)}
                        className={`text-left p-5 border-2 transition-all relative overflow-hidden ${selected ? "border-[#B86B5A] bg-white shadow-[0_4px_20px_rgba(184,107,90,0.12)]" : "border-black/8 bg-white hover:border-black/20"}`}>
                        {selected && <div className="absolute top-3 right-3 w-6 h-6 bg-[#B86B5A] rounded-full flex items-center justify-center"><Check size={12} className="text-white" /></div>}
                        <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${t.color}15` }}>
                          <Icon size={20} style={{ color: t.color }} />
                        </div>
                        <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>{t.label}</h3>
                        <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.desc}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {t.examples.map(ex => (
                            <span key={ex} className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 600 }}>{ex}</span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2 — Informations */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#1A1A1A" }}>
                  Informations de votre espace
                </h2>
                <p className="text-[#6B6355] m-0 mb-8" style={{ fontSize: "13px" }}>
                  Ces informations seront visibles sur votre page boutique.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Nom de la boutique *</label>
                    <input type="text" value={shopName} onChange={e => setShopName(e.target.value)} placeholder="Ex: Maison Loza, Atelier Cuir Bamako..."
                      className="w-full px-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Ville *</label>
                    <div className="relative">
                      <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="text" value={shopCity} onChange={e => setShopCity(e.target.value)} placeholder="Dakar, Abidjan, Bamako..."
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Pays *</label>
                    <select value={shopCountry} onChange={e => setShopCountry(e.target.value)}
                      className="w-full px-4 py-3 border border-black/10 bg-white text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }}>
                      {countries.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Email *</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="email" value={shopEmail} onChange={e => setShopEmail(e.target.value)} placeholder="contact@maboutique.com"
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>T&eacute;l&eacute;phone</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="tel" value={shopPhone} onChange={e => setShopPhone(e.target.value)} placeholder="+221 77 000 00 00"
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Instagram</label>
                    <div className="relative">
                      <Instagram size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="text" value={shopInsta} onChange={e => setShopInsta(e.target.value)} placeholder="@maboutique"
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Site web</label>
                    <div className="relative">
                      <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="url" value={shopWebsite} onChange={e => setShopWebsite(e.target.value)} placeholder="https://maboutique.com"
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Horaires d'ouverture</label>
                    <div className="relative">
                      <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
                      <input type="text" value={shopHours} onChange={e => setShopHours(e.target.value)}
                        className="w-full pl-9 pr-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                    </div>
                  </div>

                  {/* Photo upload placeholder */}
                  <div className="sm:col-span-2">
                    <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Photo / Logo de la boutique</label>
                    <div className="border-2 border-dashed border-black/10 hover:border-[#B86B5A]/40 transition-colors p-8 text-center cursor-pointer">
                      <Upload size={24} className="text-[#6B6355]/40 mx-auto mb-2" />
                      <p className="text-[#6B6355] m-0 mb-1" style={{ fontSize: "12px" }}>Glissez une image ou cliquez pour parcourir</p>
                      <p className="text-[#6B6355]/50 m-0" style={{ fontSize: "10px" }}>JPG, PNG ou WebP &bull; Max 5 Mo &bull; 800&times;800 px recommand&eacute;</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3 — Produits & Description */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#1A1A1A" }}>
                  Vos produits &amp; sp&eacute;cialit&eacute;s
                </h2>
                <p className="text-[#6B6355] m-0 mb-8" style={{ fontSize: "13px" }}>
                  S&eacute;lectionnez vos cat&eacute;gories de produits et d&eacute;crivez votre activit&eacute;.
                </p>

                <div className="mb-6">
                  <label className="block text-[#1A1A1A] mb-3" style={{ fontSize: "12px", fontWeight: 700 }}>Cat&eacute;gories de produits * (min. 1)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {productCategories.map(cat => {
                      const Icon = cat.icon;
                      const selected = shopCategories.includes(cat.id);
                      return (
                        <button key={cat.id} onClick={() => toggleCategory(cat.id)}
                          className={`flex items-center gap-2 p-3 border transition-all ${selected ? "border-[#B86B5A] bg-[#B86B5A]/5 text-[#B86B5A]" : "border-black/8 text-[#6B6355] hover:border-black/20"}`}>
                          <Icon size={14} />
                          <span style={{ fontSize: "11px", fontWeight: 600 }}>{cat.label}</span>
                          {selected && <Check size={12} className="ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Description de votre espace * (min. 20 caract&egrave;res)</label>
                  <textarea value={shopDesc} onChange={e => setShopDesc(e.target.value)}
                    placeholder="D&eacute;crivez votre boutique, votre histoire, vos sp&eacute;cialit&eacute;s, ce qui vous rend unique..."
                    className="w-full px-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none resize-none"
                    rows={5} style={{ fontSize: "13px" }} />
                  <span className="text-[#6B6355] mt-1 block" style={{ fontSize: "10px" }}>{shopDesc.length} caract&egrave;res</span>
                </div>

                <div>
                  <label className="block text-[#1A1A1A] mb-1.5" style={{ fontSize: "12px", fontWeight: 700 }}>Tags / Mots-cl&eacute;s (optionnel)</label>
                  <input type="text" value={shopTags} onChange={e => setShopTags(e.target.value)}
                    placeholder="wax, ankara, sur-mesure, vintage, bio..."
                    className="w-full px-4 py-3 border border-black/10 bg-white text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                  <span className="text-[#6B6355] mt-1 block" style={{ fontSize: "10px" }}>S&eacute;parez les tags par des virgules</span>
                </div>
              </motion.div>
            )}

            {/* STEP 4 — Plan tarifaire */}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#1A1A1A" }}>
                  Choisissez votre plan
                </h2>
                <p className="text-[#6B6355] m-0 mb-8" style={{ fontSize: "13px" }}>
                  Vous pourrez changer de plan &agrave; tout moment depuis votre tableau de bord.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {plans.map(plan => {
                    const selected = selectedPlan === plan.id;
                    return (
                      <button key={plan.id} onClick={() => setSelectedPlan(plan.id)}
                        className={`text-left p-5 border-2 transition-all relative ${selected ? "border-[#B86B5A] bg-white shadow-[0_4px_20px_rgba(184,107,90,0.12)]" : "border-black/8 bg-white hover:border-black/20"}`}>
                        {plan.popular && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B86B5A] text-white px-3 py-0.5 uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700 }}>
                            Populaire
                          </span>
                        )}
                        {selected && <div className="absolute top-3 right-3 w-6 h-6 bg-[#B86B5A] rounded-full flex items-center justify-center"><Check size={12} className="text-white" /></div>}
                        <h3 className="m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700, color: plan.color }}>{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-4">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "28px", fontWeight: 700 }}>{plan.price === 0 ? "Gratuit" : formatFCFA(plan.price)}</span>
                          {plan.price > 0 && <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{plan.period}</span>}
                        </div>
                        <ul className="m-0 p-0 list-none space-y-2 mb-3">
                          {plan.features.map(f => (
                            <li key={f} className="flex items-start gap-2 text-[#1A1A1A]" style={{ fontSize: "11px" }}>
                              <Check size={12} className="text-[#10B981] shrink-0 mt-0.5" /><span>{f}</span>
                            </li>
                          ))}
                          {plan.notIncluded.map(f => (
                            <li key={f} className="flex items-start gap-2 text-[#6B6355]/40" style={{ fontSize: "11px" }}>
                              <X size={12} className="shrink-0 mt-0.5" /><span className="line-through">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 5 — R\u00e9capitulatif & Validation */}
            {step === 5 && (
              <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#1A1A1A" }}>
                  R&eacute;capitulatif &amp; validation
                </h2>
                <p className="text-[#6B6355] m-0 mb-8" style={{ fontSize: "13px" }}>
                  V&eacute;rifiez vos informations avant de cr&eacute;er votre espace vendeur.
                </p>

                <div className="bg-white border border-black/5 p-6 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8" style={{ fontSize: "13px" }}>
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>TYPE D'ESPACE</span><span className="text-[#1A1A1A]">{shopTypes.find(t => t.id === shopType)?.label}</span></div>
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>NOM</span><span className="text-[#1A1A1A]">{shopName}</span></div>
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>LOCALISATION</span><span className="text-[#1A1A1A]">{shopCity}, {shopCountry}</span></div>
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>EMAIL</span><span className="text-[#1A1A1A]">{shopEmail}</span></div>
                    {shopPhone && <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>T&Eacute;L&Eacute;PHONE</span><span className="text-[#1A1A1A]">{shopPhone}</span></div>}
                    {shopInsta && <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>INSTAGRAM</span><span className="text-[#1A1A1A]">{shopInsta}</span></div>}
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>PLAN</span><span className="text-[#1A1A1A]">{plans.find(p => p.id === selectedPlan)?.name} &mdash; {selectedPlan === "starter" ? "Gratuit" : formatFCFA(plans.find(p => p.id === selectedPlan)?.price || 0) + "/mois"}</span></div>
                    <div><span className="text-[#6B6355] block" style={{ fontSize: "10px", fontWeight: 700 }}>CAT&Eacute;GORIES</span><span className="text-[#1A1A1A]">{shopCategories.map(c => productCategories.find(pc => pc.id === c)?.label).join(", ")}</span></div>
                    <div className="sm:col-span-2"><span className="text-[#6B6355] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>DESCRIPTION</span><span className="text-[#1A1A1A]" style={{ fontSize: "12px", lineHeight: 1.6 }}>{shopDesc}</span></div>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer mb-4 p-4 border border-black/5 bg-white">
                  <input type="checkbox" checked={acceptTerms} onChange={e => setAcceptTerms(e.target.checked)} className="mt-0.5 accent-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    J'accepte les <strong className="text-[#B86B5A]">conditions g&eacute;n&eacute;rales de vente</strong> et la <strong className="text-[#B86B5A]">charte vendeur IPPOO Fashion</strong>.
                    Je certifie que toutes les informations fournies sont exactes.
                  </span>
                </label>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/5">
            <button onClick={() => setStep(s => Math.max(1, s - 1) as CreateStep)} disabled={step === 1}
              className="px-6 py-3 border border-black/15 text-[#1A1A1A] uppercase tracking-[0.12em] hover:border-black/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              style={{ fontSize: "11px", fontWeight: 700 }}>
              Pr&eacute;c&eacute;dent
            </button>
            {step < 5 ? (
              <button onClick={() => setStep(s => Math.min(5, s + 1) as CreateStep)} disabled={!canProceed(step)}
                className="px-8 py-3 bg-[#1A1A1A] text-white uppercase tracking-[0.12em] hover:bg-[#333] disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                style={{ fontSize: "11px", fontWeight: 700 }}>
                Suivant <ArrowRight size={14} />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!canProceed(5)}
                className="px-8 py-3 bg-[#B86B5A] text-white uppercase tracking-[0.12em] hover:bg-[#9A5548] disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                style={{ fontSize: "11px", fontWeight: 700 }}>
                <CheckCircle size={14} /> Cr&eacute;er mon espace vendeur
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════
  // LANDING PAGE
  // ═══════════════════════════════════════════════
  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Espace Vendeur</span>
        </div>
      </div>

      {/* ══ HERO ══ */}
      <section className="relative bg-[#1A1A1A] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-28 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="inline-block px-3 py-1.5 bg-[#B86B5A] text-white uppercase tracking-[0.15em] mb-6" style={{ fontSize: "9px", fontWeight: 700 }}>
              Espace Vendeur IPPOO
            </span>
            <h1 className="text-white m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 48px)", lineHeight: 1.1 }}>
              Cr&eacute;ez votre boutique, atelier ou espace de vente en ligne
            </h1>
            <p className="text-white/50 m-0 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Rejoignez plus de 2&nbsp;300 vendeurs africains sur la premi&egrave;re plateforme de mode africaine. Vendez vos cr&eacute;ations, g&eacute;rez vos commandes et d&eacute;veloppez votre marque.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => { setView("create"); window.scrollTo(0, 0); }}
                className="inline-flex items-center justify-center gap-2 bg-[#B86B5A] text-white px-8 py-4 hover:bg-[#9A5548] transition-colors uppercase tracking-[0.12em]"
                style={{ fontSize: "12px", fontWeight: 700 }}>
                <Store size={16} /> Cr&eacute;er mon espace gratuitement
              </button>
              <a href="#plans"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 hover:border-white/40 transition-colors uppercase tracking-[0.12em]"
                style={{ fontSize: "12px", fontWeight: 700 }}>
                Voir les plans <ChevronDown size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ Stats banner ══ */}
      <section className="bg-[#B86B5A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="text-center">
                  <Icon size={20} className="text-white/40 mx-auto mb-2" />
                  <div className="text-white mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/50 uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700 }}>{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ Types d'espaces ══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>4 formats disponibles</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", color: "#1A1A1A" }}>
              Choisissez votre type d'espace
            </h2>
            <p className="text-[#6B6355] m-0 max-w-xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Que vous soyez cr&eacute;ateur, commer&ccedil;ant, artisan ou revendeur, IPPOO a un espace adapt&eacute; &agrave; votre activit&eacute;.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {shopTypes.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" onClick={() => { setShopType(t.id); setView("create"); window.scrollTo(0, 0); }}>
                  <div className="relative" style={{ aspectRatio: "4/5" }}>
                    <ImageWithFallback src={t.image} alt={t.label} className="w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${t.color}30` }}>
                        <Icon size={18} style={{ color: t.color }} />
                      </div>
                      <h3 className="text-white m-0 mb-2 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{t.label}</h3>
                      <p className="text-white/50 m-0 mb-3" style={{ fontSize: "11px", lineHeight: 1.6 }}>{t.desc}</p>
                      <div className="flex items-center gap-1 text-white/40 group-hover:text-[#D4B68A] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                        <span className="uppercase tracking-[0.1em]">Cr&eacute;er cet espace</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ Avantages ══ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Pourquoi vendre sur IPPOO</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", color: "#1A1A1A" }}>
              Tout ce qu'il vous faut pour r&eacute;ussir
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, color: "#B86B5A", title: "Visibilit\u00e9 maximale", desc: "Acc\u00e9dez \u00e0 une communaut\u00e9 de +500 000 passionn\u00e9s de mode africaine dans 18 pays." },
              { icon: Shield, color: "#10B981", title: "Paiements s\u00e9curis\u00e9s", desc: "Mobile Money, carte bancaire, virement — paiements prot\u00e9g\u00e9s et virements hebdomadaires." },
              { icon: BarChart3, color: "#0066FF", title: "Analytics d\u00e9taill\u00e9s", desc: "Suivez vos ventes, visites, taux de conversion et produits les plus performants en temps r\u00e9el." },
              { icon: Truck, color: "#F97316", title: "Logistique simplifi\u00e9e", desc: "R\u00e9seau de partenaires logistiques dans toute l'Afrique de l'Ouest avec tarifs n\u00e9goci\u00e9s." },
              { icon: Camera, color: "#8B5CF6", title: "Shooting photo offert", desc: "Plan Premium : un shooting professionnel par an pour sublimer vos produits." },
              { icon: Award, color: "#C9A84C", title: "Badge v\u00e9rifi\u00e9", desc: "Gagnez en cr\u00e9dibilit\u00e9 avec le badge vendeur v\u00e9rifi\u00e9 IPPOO, gage de confiance pour vos clients." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white p-6 border border-black/5">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${item.color}10` }}>
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{item.title}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ T\u00e9moignages ══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>T&eacute;moignages</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", color: "#1A1A1A" }}>
              Ils vendent d&eacute;j&agrave; sur IPPOO
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#FAF8F5] p-6 border border-black/5 relative">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: 5 }, (_, si) => (<Star key={si} size={12} className="text-[#D4B68A] fill-[#D4B68A]" />))}
                </div>
                <p className="text-[#1A1A1A] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.7, fontStyle: "italic" }}>
                  &laquo;&nbsp;{t.text}&nbsp;&raquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{t.name}</div>
                    <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>{t.shop} &bull; {t.city}</div>
                  </div>
                  <span className="ml-auto px-2 py-0.5 bg-[#10B981]/10 text-[#10B981]" style={{ fontSize: "9px", fontWeight: 700 }}>{t.revenue}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Plans tarifaires ══ */}
      <section id="plans" className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Tarifs transparents</span>
            <h2 className="m-0 text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)" }}>
              Choisissez le plan qui vous convient
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className={`relative p-6 border ${plan.popular ? "border-[#B86B5A] bg-white" : "border-white/10 bg-white/5"}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B86B5A] text-white px-4 py-1 uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700 }}>
                    Recommand&eacute;
                  </span>
                )}
                <h3 className="m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700, color: plan.popular ? plan.color : "#fff" }}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-5">
                  <span style={{ fontSize: "32px", fontWeight: 700, color: plan.popular ? "#1A1A1A" : "#fff" }}>
                    {plan.price === 0 ? "0" : formatFCFA(plan.price)}
                  </span>
                  <span style={{ fontSize: "12px", color: plan.popular ? "#6B6355" : "rgba(255,255,255,0.5)" }}>{plan.period}</span>
                </div>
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
                <button onClick={() => { setSelectedPlan(plan.id); setView("create"); window.scrollTo(0, 0); }}
                  className={`w-full py-3 uppercase tracking-[0.12em] transition-colors ${plan.popular ? "bg-[#B86B5A] text-white hover:bg-[#9A5548]" : "border border-white/20 text-white hover:border-white/40"}`}
                  style={{ fontSize: "11px", fontWeight: 700 }}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Comment \u00e7a marche ══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Simple &amp; rapide</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", color: "#1A1A1A" }}>
              Lancez-vous en 4 &eacute;tapes
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Cr\u00e9ez votre espace", desc: "Remplissez le formulaire en 5 minutes avec vos informations et le type de boutique souhait\u00e9.", icon: Store },
              { step: "02", title: "Ajoutez vos produits", desc: "Photographiez et d\u00e9crivez vos articles. Notre \u00e9quipe vous aide \u00e0 optimiser vos fiches produits.", icon: Package },
              { step: "03", title: "Recevez des commandes", desc: "Vos produits sont visibles par +500 000 acheteurs. Notification instantan\u00e9e \u00e0 chaque commande.", icon: ShoppingBag },
              { step: "04", title: "Exp\u00e9diez et gagnez", desc: "G\u00e9rez vos exp\u00e9ditions et recevez vos paiements chaque semaine sur votre compte.", icon: CreditCard },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.step} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="text-[#E8DCCB] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "48px", fontWeight: 700, lineHeight: 1 }}>{s.step}</div>
                  <div className="w-10 h-10 rounded-full bg-[#B86B5A]/10 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-[#B86B5A]" />
                  </div>
                  <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{s.title}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[800px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Questions fr&eacute;quentes</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 30px)", color: "#1A1A1A" }}>
              Tout savoir avant de se lancer
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-black/5">
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 600 }}>{faq.q}</span>
                  <ChevronDown size={16} className={`text-[#6B6355] shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="text-[#6B6355] m-0 px-5 pb-5" style={{ fontSize: "13px", lineHeight: 1.7 }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA final ══ */}
      <section className="bg-[#B86B5A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-20 text-center">
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)" }}>
            Pr&ecirc;t &agrave; lancer votre boutique&nbsp;?
          </h2>
          <p className="text-white/60 m-0 mb-8 max-w-md mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Cr&eacute;ez votre espace vendeur gratuitement en moins de 5 minutes et commencez &agrave; vendre d&egrave;s aujourd'hui.
          </p>
          <button onClick={() => { setView("create"); window.scrollTo(0, 0); }}
            className="inline-flex items-center gap-2 bg-white text-[#B86B5A] px-10 py-4 hover:bg-[#FAF8F5] transition-colors uppercase tracking-[0.12em]"
            style={{ fontSize: "12px", fontWeight: 700 }}>
            <Zap size={16} /> Cr&eacute;er mon espace maintenant
          </button>
        </div>
      </section>
    </div>
  );
}

export function EspaceVendeur() {
  return (
    <RequireVendeur>
      <EspaceVendeurInner />
    </RequireVendeur>
  );
}
