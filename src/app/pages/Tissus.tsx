import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA } from "../components/CTASection";
import { ArrowRight, Clock, Droplets, Wind, Sun, Sparkles, ThermometerSun, Leaf, X, ChevronDown, Scissors, Gem } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

// ─── Figma asset imports ────────────────────────────────────────
import imgPatchwork from "figma:asset/33b746f0533221a050794825365e08e316729fee.png";
import imgFloralWax from "figma:asset/470c2e8d5c0f86730b123a3ecc43714f63112e22.png";
import imgEditorialModel from "figma:asset/53c81f8fba7dc5bdf57ef6234d24feac21671381.png";
import imgGeoDots from "figma:asset/49ec1d7bdffef0584715ecb57a09216c4277bbf4.png";
import imgPrintGrid from "figma:asset/62f9ef52bfc2ab4aed00b4e74f33fb55d25a7537.png";
import imgNeonPatchwork from "figma:asset/6eff40bbd1c17bae8e35300ad52aee3c5771b84b.png";
import imgBogolan from "figma:asset/97d7ec5c7d2a355c531052aa1bdcac1dc215e28c.png";

const img = {
  wax: imgFloralWax,
  kente: "https://images.unsplash.com/photo-1628690570318-9d1e75e4f590?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwd2VhdmluZyUyMGgoYW5hJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzczNjA1MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bogolan: imgBogolan,
  indigo: imgGeoDots,
  market: imgPatchwork,
  ankara: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmthcmElMjBmYWJyaWMlMjBmYXNoaW9uJTIwZHJlc3MlMjB3b21hbiUyMGFmcmljYW58ZW58MXx8fHwxNzczNjA1MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cotton: "https://images.unsplash.com/photo-1601241773118-9e67091e199e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBsaW5lbiUyMG5hdHVyYWwlMjBmYWJyaWMlMjB0ZXh0dXJlJTIwd2VhdmV8ZW58MXx8fHwxNzczNjA1MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  silk: "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2F0aW4lMjBmYWJyaWMlMjBsdXh1cnklMjBkcmFwZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzczNjA1MDc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  embroidery: "https://images.unsplash.com/photo-1558642843-d6351b0ccf51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwZGV0YWlsJTIwdHJhZGl0aW9uYWwlMjBhZnJpY2FuJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA1MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  batik: imgNeonPatchwork,
  asoOke: "https://images.unsplash.com/photo-1714124731489-7eb16af0ac91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc28lMjBva2UlMjB5b3J1YmElMjBoYW5kd292ZW4lMjB0ZXh0aWxlfGVufDF8fHx8MTc3MzYxNTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lace: "https://images.unsplash.com/photo-1559284594-6bd13e107a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbGFjZSUyMGZhYnJpYyUyMGVtYnJvaWRlcnklMjBlbGVnYW50fGVufDF8fHx8MTc3MzYxNTQ0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  tieDye: "https://images.unsplash.com/photo-1698755681090-b18793ba9849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWUlMjBkeWUlMjBmYWJyaWMlMjBjb2xvcmZ1bCUyMGhhbmRtYWRlfGVufDF8fHx8MTc3MzYxNTQ0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sequins: "https://images.unsplash.com/photo-1758354079539-b69446a3f0a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXF1aW4lMjBmYWJyaWMlMjBzcGFya2xlJTIwZmFzaGlvbiUyMHRleHRpbGV8ZW58MXx8fHwxNzczNjE1NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ─── Filter tabs ─────────────────────────────────────────────
const filterTabs = ["Tous", "Traditionnels", "Modernes", "Specialises"] as const;
type FilterTab = typeof filterTabs[number];

type Fabric = {
  id: number;
  name: string;
  origin: string;
  section: "Traditionnels" | "Modernes" | "Specialises";
  image: string;
  desc: string;
  technique: string;
  usage: string;
  properties: { icon: typeof Droplets; label: string; value: string }[];
  care: string;
  occasions: string[];
};

// ═══════════════════════════════════════════════════════════════
// 1. Tissus traditionnels a base de coton ou de fibre naturelle
// ═══════════════════════════════════════════════════════════════
const traditionnels: Fabric[] = [
  {
    id: 1, name: "Wax / Java Wax", origin: "Afrique de l'Ouest",
    section: "Traditionnels", image: img.wax,
    desc: "Imprime a la cire, tres colore, motifs geometriques ou symboliques. Le wax est le tissu emblematique de la mode africaine, reconnaissable a son impression recto-verso identique obtenue par un procede de cire chaude.",
    technique: "Impression a la cire sur coton : la cire est appliquee sur le tissu avant la teinture, creant des motifs par resistance.",
    usage: "Tres utilise pour les robes, pagnes, chemises et accessoires.",
    properties: [
      { icon: Droplets, label: "Absorption", value: "Excellente" },
      { icon: Wind, label: "Respirabilite", value: "Bonne" },
      { icon: Sun, label: "Tenue couleur", value: "Tres bonne" },
      { icon: ThermometerSun, label: "Saison", value: "Toutes saisons" },
    ],
    care: "Lavage a 30°C, sechage a l'ombre, repassage a temperature moyenne sur l'envers.",
    occasions: ["Quotidien", "Ceremonies", "Soirees", "Pret-a-porter"],
  },
  {
    id: 2, name: "Batik Africain", origin: "Afrique de l'Ouest / Est",
    section: "Traditionnels", image: img.batik,
    desc: "Methode traditionnelle de teinture a la cire appliquee a la main ou a la machine. Le batik africain se distingue par des motifs souvent plus subtils et organiques que le wax, avec des nuances de couleurs obtenues par bains successifs.",
    technique: "Teinture a la cire : la cire est appliquee manuellement avec un outil (tjanting) ou un tampon, puis le tissu est trempe dans des bains de teinture.",
    usage: "Souvent plus subtil que le wax, utilise pour les vetements et decorations.",
    properties: [
      { icon: Leaf, label: "Fabrication", value: "Artisanale" },
      { icon: Droplets, label: "Teinture", value: "Bains successifs" },
      { icon: Wind, label: "Texture", value: "Douce" },
      { icon: Sun, label: "Motifs", value: "Organiques" },
    ],
    care: "Lavage delicat a la main ou machine 30°C. Eviter les detergents agressifs pour preserver les nuances.",
    occasions: ["Casual chic", "Decoration", "Vetements", "Art textile"],
  },
  {
    id: 3, name: "Kente", origin: "Ghana (Ashanti)",
    section: "Traditionnels", image: img.kente,
    desc: "Tissu tisse a la main, raye ou a motifs geometriques colores. Le kente est une etoffe royale, chaque motif et couleur porte un nom et une signification culturelle profonde liee a des proverbes, des evenements historiques ou des valeurs spirituelles.",
    technique: "Tissage manuel sur metier a tisser etroit en bandes de 10 cm, assemblees ensuite. Fils de soie et coton entrelaces.",
    usage: "Symbolique : chaque motif et couleur a une signification culturelle.",
    properties: [
      { icon: Sparkles, label: "Finesse", value: "Exceptionnelle" },
      { icon: Sun, label: "Eclat", value: "Soyeux" },
      { icon: Leaf, label: "Composition", value: "Soie & Coton" },
      { icon: ThermometerSun, label: "Prestige", value: "Royal" },
    ],
    care: "Nettoyage a sec recommande. Conserver a plat, emballe dans un tissu clair. Ne jamais essorer.",
    occasions: ["Mariages", "Ceremonies royales", "Evenements culturels", "Graduations"],
  },
  {
    id: 4, name: "Adire", origin: "Nigeria (Yoruba)",
    section: "Traditionnels", image: img.indigo,
    desc: "Tissu teint a la main avec motifs resistants a la teinture. L'adire est une tradition millenaire yoruba utilisant l'indigo naturel pour creer des motifs d'un bleu profond et envoutant sur coton blanc.",
    technique: "Technique d'indigo pour motifs traditionnels sur coton. Les motifs sont obtenus par ligature (adire oniko), couture (adire alabere) ou pate d'amidon (adire eleko).",
    usage: "Tissu de prestige pour vetements, foulards et art mural.",
    properties: [
      { icon: Droplets, label: "Teinture", value: "Indigo vegetal" },
      { icon: Leaf, label: "Ecologie", value: "100% naturel" },
      { icon: Sun, label: "Couleur", value: "Bleu profond" },
      { icon: Wind, label: "Texture", value: "Coton brut" },
    ],
    care: "Premier lavage separe (degorge). Lavage froid ensuite. Sechage a l'ombre pour preserver l'intensite du bleu.",
    occasions: ["Mode ethique", "Art textile", "Casual", "Decoration"],
  },
  {
    id: 5, name: "Bogolan / Mudcloth", origin: "Mali (Bamana)",
    section: "Traditionnels", image: img.bogolan,
    desc: "Tissu en coton teinte a l'argile et a l'indigo, orne de motifs tribaux symboliques. Chaque signe du bogolan raconte une histoire, fertilite, bravoure, chasseur ou mariage, transmise de generation en generation.",
    technique: "Le coton tisse est trempe dans une decoction de feuilles puis peint a la boue fermentee. Les zones non peintes sont blanchies au savon.",
    usage: "Utilise pour vetements, accessoires et decoration interieure.",
    properties: [
      { icon: Leaf, label: "Ecologie", value: "100% naturel" },
      { icon: Droplets, label: "Teinture", value: "Boue & argile" },
      { icon: Wind, label: "Texture", value: "Rustique" },
      { icon: Sun, label: "Durabilite", value: "Tres solide" },
    ],
    care: "Lavage delicat a la main, sechage a plat. Les couleurs s'adoucissent naturellement avec le temps.",
    occasions: ["Decoration", "Mode ethique", "Accessoires", "Vestes"],
  },
  {
    id: 6, name: "Aso-Oke", origin: "Nigeria (Yoruba)",
    section: "Traditionnels", image: img.asoOke,
    desc: "Tissu tisse a la main avec fil de coton ou fil metallise, l'aso-oke (litteralement « tissu du dessus ») est reserve aux grandes occasions. Ses trois variantes, etu (bleu fonce), sanyan (brun) et alaari (rouge), marquent le statut social.",
    technique: "Tissage manuel sur metier a pedale, en bandes etroites assemblees. Peut integrer des fils metallises pour un effet brillant.",
    usage: "Souvent pour ceremonies et vetements traditionnels.",
    properties: [
      { icon: Sparkles, label: "Finition", value: "Fils metallises" },
      { icon: Sun, label: "Prestige", value: "Ceremoniel" },
      { icon: Leaf, label: "Composition", value: "Coton & metal" },
      { icon: Wind, label: "Tenue", value: "Structuree" },
    ],
    care: "Nettoyage a sec pour les versions metallisees. Lavage delicat pour le coton pur.",
    occasions: ["Ceremonies", "Mariages yoruba", "Baptemes", "Funerailles"],
  },
];

// ══════════════════════════════════════════════════════════════
// 2. Tissus modernes inspires de l'Afrique
// ═══════════════════════════════════════════════════════════════
const modernes: Fabric[] = [
  {
    id: 7, name: "Super Wax / Hitarget", origin: "Production industrielle",
    section: "Modernes", image: img.market,
    desc: "Version industrielle du wax avec motifs vifs et uniformes. Le Super Wax est produit en grande quantite avec des techniques d'impression modernes, offrant un excellent rapport qualite-prix tout en conservant l'esthetique africaine.",
    technique: "Impression industrielle par rouleaux sur coton. Motifs uniformes et couleurs standardisees.",
    usage: "Large diffusion commerciale, pour vetements et accessoires.",
    properties: [
      { icon: Sun, label: "Couleurs", value: "Vives & uniformes" },
      { icon: Droplets, label: "Entretien", value: "Facile" },
      { icon: ThermometerSun, label: "Prix", value: "Accessible" },
      { icon: Wind, label: "Disponibilite", value: "Large" },
    ],
    care: "Lavage machine a 30°C. Couleurs stables apres plusieurs lavages.",
    occasions: ["Pret-a-porter", "Quotidien", "Accessoires", "Mode enfant"],
  },
  {
    id: 8, name: "Vlisco", origin: "Pays-Bas / Afrique",
    section: "Modernes", image: img.wax,
    desc: "Wax de haute qualite, couleurs durables et motifs tres travailles. Vlisco est la reference mondiale du wax premium depuis 1846, chaque dessin est cree par des designers et produit avec un procede unique de double impression a la cire.",
    technique: "Double impression a la cire sur coton premium 100%. Chaque motif est un design original nomme et numerote.",
    usage: "Tres prise pour tenues ceremonielles et mariage.",
    properties: [
      { icon: Sparkles, label: "Qualite", value: "Premium" },
      { icon: Sun, label: "Couleurs", value: "Durables" },
      { icon: Leaf, label: "Coton", value: "100% premium" },
      { icon: Gem, label: "Prestige", value: "Reference" },
    ],
    care: "Lavage a 30°C a la main ou machine delicate. Les couleurs deviennent plus belles avec le temps.",
    occasions: ["Mariages", "Ceremonies", "Pr\u00eat \u00e0 porter de luxe", "Collections"],
  },
  {
    id: 9, name: "African Print / Ankara", origin: "Nigeria / Ghana",
    section: "Modernes", image: img.ankara,
    desc: "Motifs africains modernes, souvent imprimes sur coton ou polyester. L'ankara designe aujourd'hui un style vestimentaire entier, audacieux, colore et fier, adopte par la mode nigeriane contemporaine et la diaspora mondiale.",
    technique: "Impression numerique ou par rouleaux sur coton ou melange coton-polyester. Motifs pop, geometriques et abstraits.",
    usage: "Utilise pour robes, jupes, chemises, sacs et accessoires.",
    properties: [
      { icon: Sun, label: "Couleurs", value: "Vibrantes" },
      { icon: Droplets, label: "Entretien", value: "Facile" },
      { icon: Wind, label: "Confort", value: "Tres bon" },
      { icon: ThermometerSun, label: "Saison", value: "Toutes" },
    ],
    care: "Lavage machine a 30°C, retourner le vetement. Eviter le sechoir.",
    occasions: ["Pret-a-porter", "Evenements", "Casual", "Tenues de soiree"],
  },
  {
    id: 10, name: "Bazin / Bazin Riche", origin: "Mali, Senegal, Guinee",
    section: "Modernes", image: img.embroidery,
    desc: "Tissu brillant, lourd, souvent pour ceremonies et mariages. Le bazin riche est un damasse de coton brocart, amidonne et lustre pour obtenir cet aspect brillant et rigide si caracteristique de l'elegance ouest-africaine.",
    technique: "Tissu damasse amidonne, souvent brode a la main avec des motifs geometriques ou floraux. Peut etre teint a la main pour des couleurs uniques.",
    usage: "Peut etre brode ou teint a la main pour un effet luxueux.",
    properties: [
      { icon: Sparkles, label: "Brillance", value: "Elevee" },
      { icon: Wind, label: "Tenue", value: "Structuree" },
      { icon: Sun, label: "Prestige", value: "Ceremoniel" },
      { icon: Leaf, label: "Composition", value: "Coton broche" },
    ],
    care: "Nettoyage professionnel recommande. Repassage avec amidon pour maintenir la brillance.",
    occasions: ["Ceremonies", "Mariages", "Baptemes", "Fetes religieuses"],
  },
];

// ═══════════════════════════════════════════════════════════════
// 3. Tissus specialises ou decoratifs
// ═══════════════════════════════════════════════════════════════
const specialises: Fabric[] = [
  {
    id: 11, name: "Ghana Lace / Broderie africaine", origin: "Ghana, Nigeria",
    section: "Specialises", image: img.lace,
    desc: "Tissus en dentelle, brodes a la main ou machine. La dentelle africaine se distingue par ses motifs luxuriants, souvent en relief, et ses couleurs riches. Elle est indissociable des grandes celebrations ouest-africaines.",
    technique: "Broderie sur tulle ou organza, a la main (lace suisse) ou machine (cord lace, guipure). Incrustation de pierres ou perles pour les versions premium.",
    usage: "Tres utilises pour robes de fete et ceremonies.",
    properties: [
      { icon: Sparkles, label: "Finition", value: "Broderie relief" },
      { icon: Gem, label: "Luxe", value: "Haute gamme" },
      { icon: Sun, label: "Eclat", value: "Lumineux" },
      { icon: Wind, label: "Legerete", value: "Aerien" },
    ],
    care: "Lavage a la main delicat ou nettoyage a sec. Repassage basse temperature sur l'envers.",
    occasions: ["Mariages", "Galas", "Ceremonies", "Mode cocktail"],
  },
  {
    id: 12, name: "Tie & Dye Africain", origin: "Afrique de l'Ouest",
    section: "Specialises", image: img.tieDye,
    desc: "Technique de nouage et teinture manuelle creant des motifs uniques et irrepetibles sur coton ou soie. Chaque piece est un exemplaire unique, entre art et mode, avec des degradees de couleurs hypnotiques.",
    technique: "Le tissu est noue, plie ou cousu puis trempe dans des bains de teinture. Les zones liees resistent a la couleur, creant des motifs en reserve.",
    usage: "Creation de motifs uniques sur coton ou soie.",
    properties: [
      { icon: Leaf, label: "Unicite", value: "Piece unique" },
      { icon: Droplets, label: "Teinture", value: "Manuelle" },
      { icon: Sun, label: "Couleurs", value: "Degradees" },
      { icon: Wind, label: "Texture", value: "Souple" },
    ],
    care: "Premier lavage separe. Lavage delicat a froid. Les couleurs evoluent naturellement avec le temps.",
    occasions: ["Mode boheme", "Casual chic", "Art textile", "Decoration"],
  },
  {
    id: 13, name: "Sequins / Paillettes africains", origin: "Nigeria, Ghana",
    section: "Specialises", image: img.sequins,
    desc: "Tissus modernes ornes de sequins, paillettes ou pierres pour tenues festives ou pr\u00eat \u00e0 porter de luxe. Le sequin africain se decline en versions all-over ou en broderies partielles pour des effets spectaculaires.",
    technique: "Application de paillettes, sequins ou pierres sur un support de tulle, organza ou velours. Peut etre brode a la main pour les creations pr\u00eat \u00e0 porter de luxe.",
    usage: "Sequins et paillettes pour tenues festives ou pr\u00eat \u00e0 porter de luxe.",
    properties: [
      { icon: Sparkles, label: "Eclat", value: "Spectaculaire" },
      { icon: Gem, label: "Style", value: "Statement" },
      { icon: Sun, label: "Impact", value: "Maximum" },
      { icon: Wind, label: "Poids", value: "Variable" },
    ],
    care: "Nettoyage a sec uniquement. Conserver sur cintre matelasse. Eviter le contact avec des surfaces rugueuses.",
    occasions: ["Soirees", "Galas", "Red carpet", "Pr\u00eat \u00e0 porter de luxe"],
  },
];

const allFabrics = [...traditionnels, ...modernes, ...specialises];

const sectionMeta = {
  Traditionnels: {
    title: "Tissus traditionnels",
    subtitle: "A base de coton ou de fibre naturelle",
    icon: Leaf,
    color: "#B86B5A",
    count: traditionnels.length,
  },
  Modernes: {
    title: "Tissus modernes",
    subtitle: "Inspires de l'Afrique",
    icon: Scissors,
    color: "#0066FF",
    count: modernes.length,
  },
  Specialises: {
    title: "Tissus specialises",
    subtitle: "Decoratifs & pr\u00eat \u00e0 porter de luxe",
    icon: Gem,
    color: "#E91E8C",
    count: specialises.length,
  },
};

const guides = [
  { title: "Reconnaitre un vrai wax", tips: ["Verifier l'impression recto-verso identique", "Toucher la cire en leger relief", "Observer la regularite des motifs", "Sentir l'odeur legerement cireuse"] },
  { title: "Choisir selon la saison", tips: ["Coton leger et batik pour l'ete", "Bazin et soie pour les ceremonies", "Bogolan et aso-oke pour l'hiver", "Ankara et tie & dye pour le printemps"] },
  { title: "Entretenir ses tissus", tips: ["Toujours lire l'etiquette d'abord", "Laver les couleurs vives separement", "Secher a l'ombre pour preserver les teintes", "Repasser sur l'envers du tissu"] },
];

export function Tissus() {
  const [filter, setFilter] = React.useState<FilterTab>("Tous");
  const [selected, setSelected] = React.useState<Fabric | null>(null);
  const [expandedSection, setExpandedSection] = React.useState<string | null>(null);

  const getFiltered = (): Fabric[] => {
    if (filter === "Tous") return allFabrics;
    return allFabrics.filter(f => f.section === filter);
  };
  const filtered = getFiltered();

  // Group fabrics by section for display
  const sections = filter === "Tous"
    ? (["Traditionnels", "Modernes", "Specialises"] as const)
    : [filter as "Traditionnels" | "Modernes" | "Specialises"];

  return (
    <div>
      <EditableSection pageId="tissus" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Tissus</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.market} alt="Tissus africains" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        {/* Floating editorial portrait */}
        <motion.div
          className="absolute right-4 lg:right-[8%] bottom-0 hidden md:block pointer-events-none z-[5]"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.35, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <img src={imgEditorialModel} alt="" className="h-[340px] lg:h-[420px] object-contain drop-shadow-2xl" style={{ filter: "brightness(1.1)" }} />
        </motion.div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-28 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Encyclopedie</span>
              <Link to="/motifs" className="text-white/50 hover:text-white/80 uppercase tracking-[0.12em] transition-colors" style={{ fontSize: "9px", fontWeight: 700 }}>Motifs →</Link>
              <Link to="/imprimes" className="text-white/50 hover:text-white/80 uppercase tracking-[0.12em] transition-colors" style={{ fontSize: "9px", fontWeight: 700 }}>Imprimes →</Link>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Catalogue des Tissus
            </h1>
            <p className="text-white/50 mb-6 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Encyclopedie complete des tissus africains : traditionnels, modernes et specialises. Origines, techniques, entretien et occasions pour chaque textile.
            </p>
            <div className="flex items-center gap-6 text-white/30">
              <span style={{ fontSize: "12px" }}><strong className="text-white" style={{ fontWeight: 700 }}>{allFabrics.length}</strong> tissus references</span>
              <span style={{ fontSize: "12px" }}><strong className="text-white" style={{ fontWeight: 700 }}>3</strong> categories</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section summary cards */}
      <section className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(["Traditionnels", "Modernes", "Specialises"] as const).map((key, i) => {
              const meta = sectionMeta[key];
              return (
                <motion.button
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  onClick={() => { setFilter(key); setSelected(null); }}
                  className={`group text-left p-5 border transition-all ${filter === key ? "border-black/20 shadow-md" : "border-black/6 hover:border-black/15 hover:shadow-sm"}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: meta.color + "15" }}>
                      <meta.icon size={16} style={{ color: meta.color }} />
                    </div>
                    <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{meta.title}</span>
                  </div>
                  <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{meta.subtitle}</p>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: meta.color }}>{meta.count} tissus</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="border-b border-black/8 sticky top-[62px] lg:top-[108px] z-30 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {filterTabs.map(tab => (
              <button key={tab} onClick={() => { setFilter(tab); setSelected(null); }}
                className={`px-4 py-2 whitespace-nowrap transition-all uppercase tracking-wider ${
                  filter === tab ? "bg-[#1A1A1A] text-white" : "text-[#6B6355] hover:bg-[#F5F0EB]"
                }`} style={{ fontSize: "11px", fontWeight: 700 }}>
                {tab} {tab !== "Tous" && <span className="ml-1 opacity-50">({sectionMeta[tab as keyof typeof sectionMeta]?.count})</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main */}
          <div className="lg:col-span-8">
            {sections.map(sectionKey => {
              const meta = sectionMeta[sectionKey];
              const sectionFabrics = allFabrics.filter(f => f.section === sectionKey);
              return (
                <div key={sectionKey} className="mb-12 last:mb-0">
                  {/* Section header */}
                  <div className="flex items-center gap-3 mb-6 pb-3 border-b-2" style={{ borderColor: meta.color }}>
                    <meta.icon size={18} style={{ color: meta.color }} />
                    <div>
                      <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", letterSpacing: "0.03em" }}>
                        {meta.title}
                      </h2>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{meta.subtitle} · {meta.count} tissus</span>
                    </div>
                  </div>

                  {/* Fabric cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {sectionFabrics.map((fabric, i) => (
                      <motion.div
                        key={fabric.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06, duration: 0.4 }}
                        className={`group cursor-pointer border transition-all ${
                          selected?.id === fabric.id ? "border-[#B86B5A] shadow-md" : "border-black/5 hover:shadow-md hover:border-black/15"
                        }`}
                        onClick={() => setSelected(selected?.id === fabric.id ? null : fabric)}
                      >
                        <div className="aspect-[4/3] overflow-hidden relative">
                          <ImageWithFallback src={fabric.image} alt={fabric.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <div className="absolute top-3 left-3">
                            <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: meta.color }}>{fabric.section}</span>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[#6B6355]/50 uppercase tracking-wider" style={{ fontSize: "9px" }}>{fabric.origin}</span>
                          </div>
                          <h4 className="group-hover:text-[#B86B5A] transition-colors m-0 mb-1.5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>
                            {fabric.name}
                          </h4>
                          <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>{fabric.desc}</p>
                          <p className="text-[#1A1A1A] m-0 mb-3" style={{ fontSize: "11px", lineHeight: 1.5, fontStyle: "italic" }}>{fabric.usage}</p>
                          <div className="flex gap-1.5 flex-wrap">
                            {fabric.occasions.slice(0, 3).map(o => (
                              <span key={o} className="bg-[#F5F0EB] text-[#6B6355] px-2 py-0.5" style={{ fontSize: "9px" }}>{o}</span>
                            ))}
                            {fabric.occasions.length > 3 && (
                              <span className="text-[#6B6355]/40" style={{ fontSize: "9px" }}>+{fabric.occasions.length - 3}</span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Selected fabric detail */}
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#1A1A1A] text-white p-5 lg:p-6 mb-6 sticky top-[120px] lg:top-[170px]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[#D4B68A] uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 700 }}>Fiche Technique</span>
                    <button onClick={() => setSelected(null)} className="text-white/30 hover:text-white/60 transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                  <h4 className="text-[#D4B68A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                    {selected.name}
                  </h4>
                  <p className="text-white/40 mb-4" style={{ fontSize: "11px" }}>{selected.origin}</p>

                  {/* Technique */}
                  <div className="bg-white/5 p-3 mb-4">
                    <h5 className="text-[#D4B68A] uppercase tracking-wider m-0 mb-1.5" style={{ fontSize: "9px", fontWeight: 700 }}>Technique</h5>
                    <p className="text-white/60 m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{selected.technique}</p>
                  </div>

                  {/* Properties grid */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {selected.properties.map(p => (
                      <div key={p.label} className="bg-white/5 p-3">
                        <p.icon size={14} className="text-[#D4B68A] mb-1.5" />
                        <span className="text-white/40 block" style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.1em" }}>{p.label}</span>
                        <span className="text-white" style={{ fontSize: "12px", fontWeight: 700 }}>{p.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Care */}
                  <div className="border-t border-white/10 pt-4 mb-4">
                    <h5 className="text-[#D4B68A] uppercase tracking-wider m-0 mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Entretien</h5>
                    <p className="text-white/60 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{selected.care}</p>
                  </div>

                  {/* Usage */}
                  <div className="border-t border-white/10 pt-4 mb-4">
                    <h5 className="text-[#D4B68A] uppercase tracking-wider m-0 mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Utilisation</h5>
                    <p className="text-white/60 m-0" style={{ fontSize: "12px", lineHeight: 1.6, fontStyle: "italic" }}>{selected.usage}</p>
                  </div>

                  {/* Occasions */}
                  <div className="border-t border-white/10 pt-4">
                    <h5 className="text-[#D4B68A] uppercase tracking-wider m-0 mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Occasions</h5>
                    <div className="flex gap-2 flex-wrap">
                      {selected.occasions.map(o => (
                        <span key={o} className="border border-[#D4B68A]/30 text-[#D4B68A] px-2.5 py-1" style={{ fontSize: "10px" }}>{o}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!selected && (
              <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6 text-center sticky top-[120px] lg:top-[170px]">
                <Leaf size={24} className="text-[#B86B5A] mx-auto mb-3" />
                <p className="text-[#6B6355] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>
                  Fiche technique
                </p>
                <p className="text-[#6B6355]/60 m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                  Cliquez sur un tissu pour afficher ses details : technique, proprietes, entretien et occasions.
                </p>
              </div>
            )}

            {/* Guides */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] m-0 mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>
                Guides Pratiques
              </h4>
              <div className="space-y-5">
                {guides.map((g) => (
                  <div key={g.title} className="border-b border-black/5 pb-4 last:border-0 last:pb-0">
                    <h5 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{g.title}</h5>
                    <ul className="space-y-1.5 m-0 p-0 list-none">
                      {g.tips.map((t, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="w-1 h-1 rounded-full bg-[#B86B5A] mt-2 shrink-0" />
                          <span className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }}>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross links */}
            <div className="space-y-3">
              <Link to="/motifs" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 700 }}>Decouvrir</span>
                  <h5 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Les Motifs Africains</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/imprimes" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 700 }}>Explorer</span>
                  <h5 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Les Imprimes Tendances</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <ProductsSection seed="tissus-catalogue" accentColor="#D4B68A" title="Shopping tissus" subtitle="Textiles premium" />

      <ShopCatalogSection shopSlug="tissus" />

      {/* Fabric mosaic banner */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <span className="text-[#B86B5A] uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>Inspiration</span>
            <h2 className="m-0 mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>
              La richesse des imprimes africains
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: imgFloralWax, label: "Wax floral" },
              { src: imgGeoDots, label: "Geometrique" },
              { src: imgNeonPatchwork, label: "Batik contemporain" },
              { src: imgBogolan, label: "Bogolan" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative aspect-square overflow-hidden group"
              >
                <img src={item.src} alt={item.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute bottom-3 left-3 text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 700 }}>{item.label}</span>
              </motion.div>
            ))}
          </div>
          {/* Full-width print grid panorama */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 relative overflow-hidden aspect-[3/1] md:aspect-[4/1]"
          >
            <img src={imgPrintGrid} alt="Collection de wax africains" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0EB] via-transparent to-[#F5F0EB]" style={{ opacity: 0.3 }} />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Leaf size={24} className="text-[#D4B68A] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", letterSpacing: "0.04em" }}>Le guide textile IPPOO</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Nouveaux tissus, techniques artisanales et conseils d'entretien dans votre boite mail.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#B86B5A" }}>S'abonner</button>
          </div>
        </div>
      </section>

      <BannerCTA
        variant="gradient"
        title="Achetez vos tissus africains en ligne"
        subtitle="Wax, bogolan, kente, basin et aso-oke &mdash; livr&eacute;s au m&egrave;tre ou en coupon partout en Afrique."
        buttonText="Voir le catalogue tissus"
        buttonLink="/catalogue"
        secondaryText="Trouver un tailleur"
        secondaryLink="/boutiques"
      />
    </div>
  );
}