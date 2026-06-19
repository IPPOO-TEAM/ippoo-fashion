import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Eye, Sun, Shield, Star, Glasses, Heart, ChevronRight, Clock, Lightbulb, ChevronDown, Gem, Palette, ShoppingBag, Check, Droplets, Sparkles, CircleDot, Ruler, Paintbrush } from "lucide-react";
import { lunettesCategories, getLunettesProductsByCategory } from "../data/lunettesProducts";
import { EditableSection } from "../components/cms/EditableSection";

// ─── IMAGES ──────────────────────────────────────────────────
const img = {
  hero: "https://images.unsplash.com/photo-1568782517100-09bf22d88c2d?w=400&q=80",
  faceShape: "https://images.unsplash.com/photo-1544714042-5c0a53d63ed5?w=400&q=80",
  acetate: "https://images.unsplash.com/photo-1532076904124-d4e8fe7fbbec?w=400&q=80",
  makeup: "https://images.unsplash.com/photo-1583994009785-37ec30bf9342?w=400&q=80",
  retro: "https://images.unsplash.com/photo-1519419691348-3b3433c4c20e?w=400&q=80",
  shopping: "https://images.unsplash.com/photo-1546728150-b3cbeddb6f6d?w=400&q=80",
  titanium: "https://images.unsplash.com/photo-1720343354552-dbcdba68f7d7?w=400&q=80",
  oversize: "https://images.unsplash.com/photo-1720343354398-89c6aa6d12a4?w=400&q=80",
  catEye: "https://images.unsplash.com/photo-1506306157100-14d5a344edf9?w=400&q=80",
  cleaning: "https://images.unsplash.com/photo-1728658443646-33488fac2c6c?w=400&q=80",
  boldLip: "https://images.unsplash.com/photo-1560412519-32d32d2e2670?w=400&q=80",
  portrait: "https://images.unsplash.com/photo-1560412519-0189dabe27dc?w=400&q=80",
  artisan: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80",
  soleil: "https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?w=400&q=80",
  collection: "https://images.unsplash.com/photo-1582738509941-360b28c941ea?w=400&q=80",
};

// ─── FORMES DU VISAGE ────────────────────────────────────────
const faceShapes = [
  { shape: "Ovale", icon: "\u2B2D", rec: "Presque toutes les formes conviennent", advice: "Vous avez le visage le plus polyvalent. Explorez les formes g\u00e9om\u00e9triques, les aviateurs, les wayfarer ou les cat-eye sans restriction. \u00c9vitez seulement les montures trop larges qui d\u00e9s\u00e9quilibreraient les proportions. Jouez les volumes pour \u00e9viter l'ennui.", frames: ["Aviateur", "Cat-eye", "Rectangulaire", "Wayfarer"], avoid: "Montures trop larges" },
  { shape: "Rond", icon: "\u25CB", rec: "Formes angulaires et g\u00e9om\u00e9triques", advice: "Misez sur des lignes droites et des angles marqu\u00e9s pour structurer et allonger visuellement. Les rectangulaires, les carr\u00e9es et les browline cr\u00e9ent un contraste fl atteur. Un pont haut affine le nez et \u00e9tire le visage. \u00c9vitez les rondes qui accentuent la rondeur.", frames: ["Rectangulaire", "Carr\u00e9e", "Browline", "Cat-eye angulaire"], avoid: "Rondes, oversize circulaires" },
  { shape: "Carr\u00e9", icon: "\u25A1", rec: "Formes rondes et courbes", advice: "Adoucissez une m\u00e2choire marqu\u00e9e et un front large avec des montures rondes, ovales ou papillon. Les lignes courbes att\u00e9nuent les angles et rendent l'ensemble plus doux. Privil\u00e9giez des branches fines et un pont fin pour \u00e9viter l'effet \u00ab bloc \u00bb.", frames: ["Ronde", "Ovale", "Papillon", "Aviateur"], avoid: "Carr\u00e9es, g\u00e9om\u00e9triques trop angulaires" },
  { shape: "Rectangulaire", icon: "\u25AD", rec: "Oversize et rondes g\u00e9n\u00e9reuses", advice: "Raccourcissez visuellement un visage allong\u00e9 avec des montures hautes, oversize ou rondes qui ajoutent de la largeur. Un pont bas aide \u00e0 cr\u00e9er un point focal central. Les couleurs vives attirent l'attention vers le centre du visage.", frames: ["Oversize", "Ronde large", "Aviateur grand", "Masque"], avoid: "Rectangulaires \u00e9troites et petites" },
  { shape: "C\u0153ur", icon: "\u2661", rec: "Montures plus larges en bas", advice: "\u00c9quilibrez un front large et un menton \u00e9troit avec des formes qui \u00e9largissent la partie inf\u00e9rieure : aviateur, rondes basses, cat-eye invers\u00e9. Branches l\u00e9g\u00e8res et couleurs claires en haut. \u00c9vitez les montures \u00e9paisses au niveau des tempes.", frames: ["Aviateur", "Ronde basse", "Browline fine", "Wayfarer arrondi"], avoid: "Cat-eye exag\u00e9r\u00e9, montures larges en haut" },
  { shape: "Diamant", icon: "\u25C7", rec: "Cat-eye et ovales", advice: "Des pommettes larges, un front et un menton \u00e9troits : privil\u00e9giez des formes qui \u00e9largissent le front et adoucissent les pommettes. Le cat-eye souligne la structure, l'ovale harmonise. \u00c9vitez les montures trop \u00e9troites qui accentuent les pommettes.", frames: ["Cat-eye", "Ovale", "Browline", "Sans monture"], avoid: "Montures \u00e9troites, rectangulaires petites" },
];

const adjustmentTips = [
  { title: "Largeur de la monture", desc: "La monture doit correspondre exactement \u00e0 la largeur du visage : le bord ext\u00e9rieur s'aligne avec les tempes. Trop large, elle \u00e9crase les traits ; trop \u00e9troite, elle serre et marque." },
  { title: "Hauteur des verres", desc: "Les verres doivent couvrir du sourcil au haut de la pommette. Trop hauts, ils mangent le visage ; trop bas, ils cr\u00e9ent un effet de lunettes tomb\u00e9es." },
  { title: "Pont et \u00e9cart pupillaire", desc: "Le pont doit reposer naturellement sans pincer. Un pont trop \u00e9troit marque le nez, trop large fait glisser les lunettes. V\u00e9rifiez que les pupilles sont centr\u00e9es dans les verres." },
  { title: "Ligne des sourcils", desc: "Le haut de la monture doit suivre ou \u00eatre l\u00e9g\u00e8rement en dessous de la ligne des sourcils, jamais les couper en plein milieu. C'est le d\u00e9tail qui fait la diff\u00e9rence entre \u00ab port\u00e9 \u00bb et \u00ab pos\u00e9 \u00bb." },
  { title: "Poids et pression", desc: "Un poids id\u00e9al se situe entre 15 et 28 g pour un port confortable toute la journ\u00e9e. V\u00e9rifiez la pression derri\u00e8re les oreilles et sur l'ar\u00eate du nez apr\u00e8s 20 min d'essai." },
  { title: "Anti-glissement", desc: "Plaquettes silicone ajustables, branches \u00e0 ressort et embouts antid\u00e9rapants sont les trois alli\u00e9s d'une monture qui tient. Demandez un ajustement en boutique apr\u00e8s l'achat." },
];

// ─── COULEURS & MATI\u00c8RES ──────────────────────────────────────
const materiaux = [
  { name: "Ac\u00e9tate", desc: "Riche en couleurs, l\u00e9ger, hypoallerg\u00e9nique. Le mat\u00e9riau favori pour les montures \u00e9paisses et les imprim\u00e9s \u00e9caille, marbre ou bicolores. Offre la plus grande vari\u00e9t\u00e9 de finitions.", weight: "24\u201332 g", durability: 4, style: "Statement" },
  { name: "M\u00e9tal", desc: "Fin, discret, \u00e9l\u00e9gant. Id\u00e9al pour les montures minimalistes, les dor\u00e9es, les argent\u00e9es et les bicolores. Se d\u00e9forme l\u00e9g\u00e8rement mais se r\u00e8gle facilement.", weight: "15\u201325 g", durability: 3, style: "Classique" },
  { name: "Titane", desc: "Ultra-l\u00e9ger, flexible, quasi indestructible. Le choix haut de gamme pour un port quotidien intensif. R\u00e9siste \u00e0 la corrosion et aux allergies. Investissement durable.", weight: "12\u201318 g", durability: 5, style: "Premium" },
  { name: "Mix mati\u00e8res", desc: "Combinaison ac\u00e9tate + m\u00e9tal pour le meilleur des deux mondes : la l\u00e9g\u00e8ret\u00e9 du m\u00e9tal, la couleur de l'ac\u00e9tate. Effet bic\u00e9phale tr\u00e8s tendance.", weight: "18\u201328 g", durability: 4, style: "Contemporain" },
];

const colorHarmony = [
  { teint: "Peaux chaudes (sous-ton dor\u00e9)", colors: ["Dor\u00e9", "Havane / \u00e9caille", "Miel", "Caramel", "Olive"], hex: ["#D4A017", "#8B6914", "#C19A6B", "#A0522D", "#6B8E23"] },
  { teint: "Peaux froides (sous-ton ros\u00e9)", colors: ["Argent\u00e9", "Noir profond", "Bleu acier", "Gris fumé", "Bordeaux"], hex: ["#C0C0C0", "#1A1A1A", "#4682B4", "#696969", "#800020"] },
  { teint: "Peaux neutres", colors: ["Transparent", "Or rose", "Havane clair", "Nude", "Vert for\u00eat"], hex: ["#E8E8E8", "#B76E79", "#D2B48C", "#F5E6D3", "#228B22"] },
];

// ─── STYLES & TENDANCES ──────────────────────────────────────
const stylesTendances = [
  { name: "Cat-eye \u00e9l\u00e9gant", trend: 95, image: img.catEye, desc: "La forme qui structure, f\u00e9minise et ajoute du caract\u00e8re. Intemporelle depuis les ann\u00e9es 50, elle revient chaque saison dans de nouvelles proportions.", look: "Robe midi, escarpins, boucles d'oreilles pendantes, chignon d\u00e9structur\u00e9, liner fin", morpho: "Rond, Ovale, Diamant" },
  { name: "Oversize glamour", trend: 90, image: img.oversize, desc: "Protection maximale, effet Diva garanti. Les oversize cachent, prot\u00e8gent et dramatisent. Elles fonctionnent mieux avec un look \u00e9pur\u00e9 qui les laisse briller.", look: "Tailleur fluide, sandales plates, sac structur\u00e9, cheveux libres, bouche nude", morpho: "Carr\u00e9, Rectangulaire, Ovale" },
  { name: "Ronde r\u00e9tro", trend: 82, image: img.retro, desc: "L'esprit boh\u00e8me et intellectuel. Les rondes adoucissent un visage anguleux et apportent une touche po\u00e9tique. Parfaites pour un style d\u00e9contract\u00e9-chic.", look: "Jean ample, blazer, baskets blanches, collier superpos\u00e9, cheveux au naturel", morpho: "Carr\u00e9, Rectangle, Diamant" },
  { name: "Aviateur revisit\u00e9", trend: 78, image: img.soleil, desc: "Le classique universel qui convient \u00e0 presque tous les visages. En version dor\u00e9e, argent\u00e9e ou verres miroir, il s'adapte du casual au habill\u00e9.", look: "Perfecto cuir, t-shirt blanc, jean slim, bottines, montre", morpho: "Ovale, Carr\u00e9, C\u0153ur" },
  { name: "Rectangulaire affirm\u00e9e", trend: 72, image: img.acetate, desc: "La monture qui dit \u00ab je sais ce que je veux \u00bb. Stricte, professionnelle mais jamais ennuyeuse. Un incontournable pour le bureau.", look: "Chemise blanche, pantalon cigarette, mocassins, pochette, maquillage minimal", morpho: "Rond, Ovale" },
  { name: "Micro-monture mode", trend: 65, image: img.collection, desc: "Le choix le plus mode et le plus risqu\u00e9. Les micro-montures sont un accessoire de d\u00e9fil\u00e9, pas une protection. \u00c0 r\u00e9server aux looks \u00e9ditoriaux et aux photos.", look: "Total look monochrome, boucles d'oreilles statement, coiffure plaqu\u00e9e", morpho: "Ovale, Diamant" },
];

// ─── MAQUILLAGE & LUNETTES ───────────────────────────────────
const makeupTips = [
  { zone: "Teint & base", icon: Droplets, tips: ["Utilisez un primer longue tenue sous la zone du pont pour \u00e9viter que le fond de teint ne glisse", "Appliquez l'anti-cernes en tapotant (pas en \u00e9tirant) pour qu'il r\u00e9siste \u00e0 la pression de la monture", "Fixez avec une poudre libre translucide l\u00e0 o\u00f9 la monture repose : ar\u00eate du nez et pommettes"] },
  { zone: "Regard & yeux", icon: Eye, tips: ["Intensifiez le maquillage des yeux : les verres att\u00e9nuent les couleurs de 20 \u00e0 40%", "Privil\u00e9giez un liner fin avec des montures \u00e9paisses, un liner marqu\u00e9 avec des montures fines", "Mascara waterproof indispensable : les verres amplifient la moindre trace de bavure"] },
  { zone: "Sourcils", icon: Paintbrush, tips: ["Structurez bien les sourcils : ils encadrent le regard au-dessus de la monture", "Avec une monture \u00e9paisse, gardez des sourcils groom\u00e9s mais pas trop fins", "Avec une monture invisible, les sourcils deviennent le cadre principal : soignez-les"] },
  { zone: "Bouche & blush", icon: Sparkles, tips: ["Monture forte = bouche discr\u00e8te, ou inversement : choisissez un point focal", "Placez le blush l\u00e9g\u00e8rement plus haut que d'habitude pour qu'il reste visible", "L'highlighter sur l'arc de Cupidon et les pommettes hautes \u00e9quilibre une monture imposante"] },
];

// ─── MARQUES & S\u00c9LECTION SHOPPING ─────────────────────────────
const marques = [
  { name: "Kya Eyewear", origin: "Nigeria", specialty: "Montures en bois et corne africaine", price: "25 000 \u2013 85 000 FCFA", quality: "Artisanale, pi\u00e8ces uniques", image: img.artisan },
  { name: "Loza Mal\u00e9ombho", origin: "C\u00f4te d'Ivoire", specialty: "Designs afro-futuristes audacieux", price: "35 000 \u2013 120 000 FCFA", quality: "Cr\u00e9ateur, \u00e9ditions limit\u00e9es", image: img.portrait },
  { name: "Kente Frames", origin: "Ghana", specialty: "Branches en tissu kente int\u00e9gr\u00e9", price: "30 000 \u2013 75 000 FCFA", quality: "Artisanale, identitaire", image: img.oversize },
  { name: "Solo Eyewear", origin: "Afrique du Sud", specialty: "Lunettes \u00e9co-responsables recycl\u00e9es", price: "18 000 \u2013 45 000 FCFA", quality: "\u00c9co-responsable, abordable", image: img.soleil },
];

const budgetGuide = [
  { usage: "Paire du quotidien", budget: "25 000 \u2013 45 000 FCFA", conseil: "Privil\u00e9giez la solidit\u00e9, la l\u00e9g\u00e8ret\u00e9 et un style passe-partout. Ac\u00e9tate ou m\u00e9tal classique.", icon: Glasses },
  { usage: "Paire statement", budget: "45 000 \u2013 80 000 FCFA", conseil: "Osez la couleur, la forme originale ou le cr\u00e9ateur. C'est l'accessoire qui fait parler.", icon: Sparkles },
  { usage: "Solaire chic", budget: "30 000 \u2013 65 000 FCFA", conseil: "Verres polaris\u00e9s UV400 obligatoires. Forme intemporelle (aviateur, cat-eye, wayfarer).", icon: Sun },
  { usage: "Monture de travail", budget: "20 000 \u2013 40 000 FCFA", conseil: "L\u00e9g\u00e8re (titane ou m\u00e9tal), anti-lumi\u00e8re bleue, confortable pour 8h+ de port.", icon: Shield },
  { usage: "Monture premium", budget: "80 000+ FCFA", conseil: "Investissement long terme : titane, cr\u00e9ateur, finitions irr\u00e9prochables. Portez-la des ann\u00e9es.", icon: Gem },
];

const entretienTips = [
  "Nettoyez chaque jour avec un chiffon microfibre et un spray optique d\u00e9di\u00e9",
  "Rangez toujours vos lunettes dans un \u00e9tui rigide, verres vers le haut",
  "Ne posez jamais vos lunettes verres vers le bas sur une surface dure",
  "Rincez \u00e0 l'eau ti\u00e8de avant d'essuyer pour \u00e9liminer les particules abrasives",
  "\u00c9vitez les mouchoirs en papier, les v\u00eatements et les serviettes qui rayent les verres",
  "Faites r\u00e9gler vos lunettes chez l'opticien tous les 3 mois pour maintenir l'ajustement",
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const featuredProducts = [
  { id: 23, name: "Solaires Cat-Eye Abidjan", brand: "Loza Mal\u00e9ombho", price: 65000, rating: 4.9, reviews: 142, image: "https://images.unsplash.com/photo-1711699645605-95b61e684eaa?w=400&q=80", badge: "Best-seller", color: "#E91E8C" },
  { id: 24, name: "Monture Optique Lagos Vintage", brand: "Kya Eyewear", price: 45000, oldPrice: 58000, rating: 4.8, reviews: 87, image: "https://images.unsplash.com/photo-1763301531293-c8ee26993927?w=400&q=80", badge: "-22%", color: "#EF4444" },
  { id: 25, name: "Aviateur Dakar Gold", brand: "Afrosun Optics", price: 38000, rating: 4.7, reviews: 234, image: "https://images.unsplash.com/photo-1629172015687-c446c28cb858?w=400&q=80", badge: "Populaire", color: "#10B981" },
  { id: 29, name: "Kente Premium Oversize", brand: "Kente Frames", price: 75000, rating: 4.9, reviews: 45, image: "https://images.unsplash.com/photo-1624188327913-e0c59aaaa3ae?w=400&q=80", badge: "\u00c9dition limit\u00e9e", color: "#D4B68A" },
];

// ─── SECTION LABEL ───────────────────────────────────────────
function SectionLabel({ accent, label, title, subtitle }: { accent: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <EditableSection pageId="lunettes" slotId="hero" />
      <div className="w-10 h-[2px]" style={{ backgroundColor: accent }} />
      <div>
        <span className="uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>{label}</span>
        <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", color: "#1A1A1A" }}>{title}</h2>
        {subtitle && <p className="text-[#6B6355] m-0 mt-1" style={{ fontSize: "13px" }}>{subtitle}</p>}
      </div>
    </div>
  );
}

function SectionLabelCenter({ accent, label, title, subtitle }: { accent: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <span className="uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>{label}</span>
      <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>{title}</h2>
      {subtitle && <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{subtitle}</p>}
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────
export function Lunettes() {
  const [activeShape, setActiveShape] = React.useState(0);
  const [showAllStyles, setShowAllStyles] = React.useState(false);
  const [liked, setLiked] = React.useState<Set<number>>(new Set());

  const toggleLike = (id: number) => setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const visibleStyles = showAllStyles ? stylesTendances : stylesTendances.slice(0, 4);

  return (
    <div>
      {/* BREADCRUMB */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Lunettes</span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Lunettes" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-36 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#C9A84C" }}>Guide complet</span>
              <span className="px-3 py-1.5 text-white/50 uppercase tracking-[0.15em] border border-white/10" style={{ fontSize: "9px", fontWeight: 700 }}>Magazine</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 6vw, 54px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'accessoire qui change tout
            </h1>
            <p className="text-white/45 mb-10 max-w-lg m-0" style={{ fontSize: "15px", lineHeight: 1.9 }}>
              Choisir la bonne monture, c'est choisir comment le monde vous voit. Forme du visage, couleurs, mati&egrave;res, maquillage, budget&hellip; le guide d&eacute;finitif pour porter ses lunettes comme un accessoire de mode.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Forme du visage", "Couleurs & mati\u00e8res", "Styles", "Maquillage", "Shopping"].map((s, i) => (
                <a key={s} href={`#section-${i}`} className="px-4 py-2 text-white/60 border border-white/10 hover:border-[#C9A84C] hover:text-[#D4B68A] transition-all uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{s}</a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          1 · FORME DU VISAGE
          ═══════════════════════════════════════════════════════════ */}
      <section id="section-0" className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabel accent="#C9A84C" label="Morphologie" title="Quelle monture pour votre visage ?" subtitle="Six formes de visage, six strat&eacute;gies pour trouver l'&eacute;quilibre parfait" />

          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
            {/* Selector */}
            <div className="space-y-2">
              {faceShapes.map((fs, i) => (
                <button key={fs.shape} onClick={() => setActiveShape(i)}
                  className={`w-full text-left p-4 border transition-all flex items-center gap-3 ${activeShape === i ? "border-[#C9A84C] bg-[#FAF8F5]" : "border-black/5 hover:border-black/15"}`}>
                  <span style={{ fontSize: "24px" }}>{fs.icon}</span>
                  <div className="flex-1">
                    <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Visage {fs.shape}</div>
                    <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>{fs.rec}</div>
                  </div>
                  {activeShape === i && <ChevronRight size={14} className="text-[#C9A84C]" />}
                </button>
              ))}
            </div>

            {/* Detail */}
            <motion.div key={activeShape} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span style={{ fontSize: "36px" }}>{faceShapes[activeShape].icon}</span>
                  <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#1A1A1A" }}>
                    Visage {faceShapes[activeShape].shape}
                  </h3>
                </div>
                <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                  {faceShapes[activeShape].advice}
                </p>
                <div className="mb-5">
                  <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Montures recommand&eacute;es</span>
                  <div className="flex flex-wrap gap-2">
                    {faceShapes[activeShape].frames.map(f => (
                      <span key={f} className="px-3 py-1.5 bg-[#FAF8F5] border border-[#C9A84C]/20 text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-[#FEF2F2] border border-[#EF4444]/10">
                  <span className="text-[#EF4444] block mb-1" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>&Agrave; &eacute;viter</span>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>{faceShapes[activeShape].avoid}</p>
                </div>
              </div>
              <div className="relative h-[350px] md:h-full overflow-hidden">
                <ImageWithFallback src={img.faceShape} alt="Forme du visage" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </motion.div>
          </div>

          {/* Ajustement & confort */}
          <div className="mt-16 pt-12 border-t border-black/5">
            <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Ajustement & confort</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {adjustmentTips.map((t, i) => (
                <motion.div key={t.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="p-5 bg-[#FAF8F5] border border-black/5">
                  <Ruler size={16} className="text-[#C9A84C] mb-2" />
                  <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{t.title}</h4>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{t.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2 · COULEURS & MATI\u00c8RES
          ═══════════════════════════════════════════════════════════ */}
      <section id="section-1" className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabel accent="#B86B5A" label="Mat&eacute;riaux" title="Couleurs & mati&egrave;res" subtitle="Choisir ce qui illumine votre teint et exprime votre personnalit&eacute;" />

          {/* Mat\u00e9riaux */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {materiaux.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white border border-black/5 p-5">
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{m.name}</h4>
                <span className="text-[#C9A84C] uppercase tracking-[0.1em] block mb-3" style={{ fontSize: "9px", fontWeight: 700 }}>{m.style}</span>
                <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "12px", lineHeight: 1.7 }}>{m.desc}</p>
                <div className="flex items-center justify-between text-[#6B6355] mb-2" style={{ fontSize: "11px" }}>
                  <span>Poids</span><span style={{ fontWeight: 700 }}>{m.weight}</span>
                </div>
                <div className="flex items-center justify-between text-[#6B6355] mb-2" style={{ fontSize: "11px" }}>
                  <span>Durabilit&eacute;</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, si) => (
                      <div key={si} className="w-3 h-3 rounded-full" style={{ backgroundColor: si < m.durability ? "#C9A84C" : "#E8E0D4" }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Harmonie couleurs-teint */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
            <div>
              <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Harmoniser monture, teint & dressing</h3>
              <div className="space-y-4">
                {colorHarmony.map((ch) => (
                  <div key={ch.teint} className="bg-white border border-black/5 p-5">
                    <h4 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{ch.teint}</h4>
                    <div className="flex flex-wrap items-center gap-3">
                      {ch.colors.map((c, ci) => (
                        <div key={c} className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full border border-black/10" style={{ backgroundColor: ch.hex[ci] }} />
                          <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-5 bg-white border border-[#C9A84C]/20">
                <Lightbulb size={16} className="text-[#C9A84C] mb-2" />
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  <strong className="text-[#1A1A1A]">R&egrave;gle d'or :</strong> monture forte + look minimaliste, ou monture discr&egrave;te + personnalit&eacute; via le rouge &agrave; l&egrave;vres, les bijoux ou les accessoires. Choisissez un point focal, jamais deux qui se concurrencent.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-auto overflow-hidden">
              <ImageWithFallback src={img.acetate} alt="Mati\u00e8res" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3">
                <p className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", fontStyle: "italic" }}>
                  L'ac&eacute;tate offre la plus grande richesse de couleurs et de textures, du noir profond &agrave; l'&eacute;caille subtile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3 · STYLES & TENDANCES
          ═══════════════════════════════════════════════════════════ */}
      <section id="section-2" className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabelCenter accent="#C9A84C" label="Tendances" title="Styles phares & looks complets" subtitle="Chaque forme de monture raconte une histoire. Trouvez celle qui vous ressemble." />

          <div className="space-y-6">
            {visibleStyles.map((style, i) => (
              <motion.div key={style.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className={`grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-0 overflow-hidden border border-black/5 hover:shadow-md transition-shadow ${i % 2 !== 0 ? "lg:grid-cols-[1fr_380px]" : ""}`}>
                {i % 2 !== 0 && (
                  <div className="p-6 lg:p-8 flex flex-col justify-center order-2 lg:order-1">
                    <StyleContent style={style} />
                  </div>
                )}
                <div className={`relative overflow-hidden h-[260px] lg:h-auto ${i % 2 !== 0 ? "order-1 lg:order-2" : ""}`}>
                  <ImageWithFallback src={style.image} alt={style.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#1A1A1A]/80 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                    Tendance {style.trend}%
                  </div>
                </div>
                {i % 2 === 0 && (
                  <div className="p-6 lg:p-8 flex flex-col justify-center">
                    <StyleContent style={style} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {!showAllStyles && stylesTendances.length > 4 && (
            <div className="text-center mt-8">
              <button onClick={() => setShowAllStyles(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white uppercase tracking-[0.12em] hover:bg-[#333] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
                Voir tous les styles <ChevronDown size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4 · LUNETTES & MAQUILLAGE
          ═══════════════════════════════════════════════════════════ */}
      <section id="section-3" className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Beaut&eacute;</span>
            <h2 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>Lunettes & maquillage</h2>
            <p className="text-white/40 max-w-lg mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>
              Comment ajuster teint, regard, sourcils et bouche quand la monture entre en jeu
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {makeupTips.map((mt, i) => {
                const Icon = mt.icon;
                return (
                  <motion.div key={mt.zone} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="bg-white/5 border border-white/10 p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Icon size={16} className="text-[#D4B68A]" />
                      <h4 className="m-0 text-white" style={{ fontSize: "14px", fontWeight: 700 }}>{mt.zone}</h4>
                    </div>
                    <ul className="m-0 p-0 list-none space-y-2">
                      {mt.tips.map((tip, ti) => (
                        <li key={ti} className="flex items-start gap-2 text-white/55" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                          <Check size={12} className="text-[#D4B68A] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-4">
              <div className="relative h-[250px] overflow-hidden">
                <ImageWithFallback src={img.makeup} alt="Maquillage et lunettes" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="relative h-[250px] overflow-hidden">
                <ImageWithFallback src={img.boldLip} alt="Lunettes et rouge \u00e0 l\u00e8vres" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 bg-white/10 backdrop-blur-sm p-3 border border-white/10">
                  <p className="text-white/80 m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", fontStyle: "italic" }}>
                    Monture forte + bouche nude, ou monture discr&egrave;te + rouge statement : la r&egrave;gle du point focal unique.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4b · CATALOGUE LUNETTES
          ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabelCenter accent="#C9A84C" label="Catalogue" title="700 mod&egrave;les &agrave; d&eacute;couvrir" subtitle="7 cat&eacute;gories, 100 mod&egrave;les chacune. Cliquez pour explorer la collection compl&egrave;te." />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
            {lunettesCategories.map((cat, ci) => (
              <motion.div key={cat.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.08 }}>
                <Link to={`/lunettes/${cat.slug}`} className="group block relative overflow-hidden bg-[#1A1A1A]" style={{ aspectRatio: ci < 3 ? "3/4" : "1" }}>
                  <ImageWithFallback src={cat.image} alt={cat.label} className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="px-2 py-0.5 bg-[#C9A84C]/20 text-[#C9A84C] uppercase tracking-[0.1em] mb-2 inline-block" style={{ fontSize: "8px", fontWeight: 700 }}>100 mod&egrave;les</span>
                    <h3 className="text-white m-0 mb-1 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{cat.label}</h3>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {cat.subcategories.slice(0, 3).map(s => (
                        <span key={s} className="text-white/40" style={{ fontSize: "9px" }}>{s}</span>
                      ))}
                      {cat.subcategories.length > 3 && <span className="text-white/25" style={{ fontSize: "9px" }}>+{cat.subcategories.length - 3}</span>}
                    </div>
                    <span className="flex items-center gap-1 text-white/40 group-hover:text-[#D4B68A] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                      Explorer <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Featured products per category */}
          {lunettesCategories.slice(0, 3).map(cat => {
            const prods = getLunettesProductsByCategory(cat.slug).slice(0, 4);
            return (
              <div key={cat.slug} className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1A1A1A" }}>{cat.label}</h3>
                  <Link to={`/lunettes/${cat.slug}`} className="text-[#C9A84C] flex items-center gap-1 hover:underline" style={{ fontSize: "11px", fontWeight: 700 }}>
                    Voir les 100 mod&egrave;les <ChevronRight size={12} />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {prods.map((item, pi) => (
                    <motion.div key={item.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: pi * 0.06 }}
                      className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                      <Link to={`/lunettes/produit/${item.id}`} className="block">
                        <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                          <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          {item.badge && <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}>{item.badge}</span>}
                          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(item.id); }}
                            className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm">
                            <Heart size={12} className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                          </button>
                        </div>
                        <div className="p-3">
                          <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>{item.brand}</span>
                          <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#C9A84C] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>{item.name}</h4>
                          <div className="flex items-center gap-1 mb-1">
                            {Array.from({ length: 5 }, (_, si) => (<Star key={si} size={8} className={si < Math.floor(item.rating) ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#E8DCCB]"} />))}
                            <span className="text-[#6B6355] ml-0.5" style={{ fontSize: "9px" }}>({item.reviews})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                            {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "10px" }}>{formatFCFA(item.oldPrice)}</span>}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="section-4" className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          {/* Marques africaines */}
          <div className="mb-16">
            <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Marques africaines d'eyewear</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {marques.map((m, i) => (
                <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex gap-0 bg-white border border-black/5 overflow-hidden hover:shadow-sm transition-shadow">
                  <div className="w-[140px] h-[160px] shrink-0 overflow-hidden">
                    <ImageWithFallback src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-center">
                    <h4 className="m-0 mb-0.5 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{m.name}</h4>
                    <span className="text-[#C9A84C] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{m.origin}</span>
                    <p className="text-[#6B6355] m-0 mb-1" style={{ fontSize: "12px", lineHeight: 1.5 }}>{m.specialty}</p>
                    <span className="text-[#6B6355] block mb-1" style={{ fontSize: "10px" }}>{m.quality}</span>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{m.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Guide par budget */}
          <div className="mb-16">
            <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Choisir par budget & usage</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {budgetGuide.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div key={b.usage} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="bg-white border border-black/5 p-5 text-center">
                    <Icon size={20} className="text-[#C9A84C] mx-auto mb-3" />
                    <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{b.usage}</h4>
                    <span className="text-[#C9A84C] block mb-3" style={{ fontSize: "12px", fontWeight: 700 }}>{b.budget}</span>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{b.conseil}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Entretien */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
            <div>
              <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Entretenir ses lunettes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {entretienTips.map((tip, i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 p-4 bg-white border border-black/5">
                    <div className="w-6 h-6 rounded-full bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                      <span className="text-[#C9A84C]" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                    </div>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{tip}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative h-[300px] lg:h-auto overflow-hidden">
              <ImageWithFallback src={img.cleaning} alt="Entretien lunettes" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA FINAL
          ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Glasses size={32} className="text-[#C9A84C] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Pr&ecirc;te &agrave; trouver la monture parfaite ?
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Explorez notre catalogue complet de lunettes et d&eacute;couvrez les cr&eacute;ateurs africains qui r&eacute;inventent l'eyewear.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/lunettes/solaires-femme" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Explorer le catalogue (700 mod&egrave;les) <ArrowRight size={14} />
            </Link>
            <Link to="/catalogue" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Catalogue <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── STYLE CONTENT SUB-COMPONENT ─────────────────────────────
function StyleContent({ style }: { style: typeof stylesTendances[0] }) {
  return (
    <>
      <h3 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>{style.name}</h3>
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-1.5 bg-black/5 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} whileInView={{ width: `${style.trend}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-[#C9A84C]" />
        </div>
        <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>{style.trend}%</span>
      </div>
      <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{style.desc}</p>
      <div className="mb-3">
        <span className="text-[#1A1A1A] block mb-1" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Look complet sugg&eacute;r&eacute;</span>
        <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6, fontStyle: "italic" }}>{style.look}</p>
      </div>
      <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>Visages : {style.morpho}</span>
    </>
  );
}
