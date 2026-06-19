import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowRight, TrendingUp, Palette, Eye, BookOpen, Star, Sparkles, Clock,
  ChevronRight, Lightbulb, Shirt, Scissors, Droplets, Sun, Moon, Gem,
  Heart, Layers, Target, Check, X, ArrowUpRight, Ruler, Zap, Crown,
  Brush, CircleDot, Triangle, Square, Hexagon, Flame, Leaf, Wind,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1729508645378-85cd0620c785?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdHJlbmQlMjBmb3JlY2FzdCUyMG1vb2Rib2FyZCUyMHRleHRpbGUlMjBzd2F0Y2hlc3xlbnwxfHx8fDE3NzM3OTQzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  editorial: "https://images.unsplash.com/photo-1729232822237-3e35d7799ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHRlcnJhY290dGF8ZW58MXx8fHwxNzczNzk0MzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  palette: "https://images.unsplash.com/photo-1770970831074-6e88b6cc260b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvciUyMHBhbGV0dGUlMjBmYXNoaW9uJTIwZGVzaWduJTIwc3R1ZGlvJTIwc2FtcGxlc3xlbnwxfHx8fDE3NzM3OTQzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1771149873455-51752bfcb2a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN0cmVldCUyMHN0eWxlJTIwb3ZlcnNpemVkJTIwYmxhemVyJTIwdXJiYW4lMjBmYXNoaW9ufGVufDF8fHx8MTc3Mzc5NDM1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beauty: "https://images.unsplash.com/photo-1551945329-249a18a5ea8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBnbG93aW5nJTIwc2tpbiUyMGVkaXRvcmlhbCUyMGNsb3NldXB8ZW58MXx8fHwxNzczNzk0MzYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fabric: "https://images.unsplash.com/photo-1612863234179-7e51d74c28a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWJyaWMlMjB0ZXh0dXJlJTIwbHV4dXJ5JTIwc2lsayUyMHZlbHZldCUyMGNsb3NldXB8ZW58MXx8fHwxNzczNzk0MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wardrobe: "https://images.unsplash.com/photo-1656388479404-023fc70c0de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdhcmRyb2JlJTIwb3JnYW5pemVkJTIwY2xvdGhpbmclMjByYWNrJTIwbWluaW1hbHxlbnwxfHx8fDE3NzM3OTQzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1521722776011-39ec91e0c14b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWwlMjBzaWxob3VldHRlJTIwZHJhbWF0aWMlMjBsaWdodGluZ3xlbnwxfHx8fDE3NzM3OTQzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wax: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBjb2xvcmZ1bCUyMHRleHRpbGUlMjBwYXR0ZXJufGVufDF8fHx8MTc3Mzc5NDM3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mirror: "https://images.unsplash.com/photo-1768039376092-70e587cb7b94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvbmZpZGVudCUyMG91dGZpdCUyMG1pcnJvciUyMGRyZXNzaW5nJTIwcm9vbSUyMHN0eWxlfGVufDF8fHx8MTc3Mzc5NDM3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

function SectionHeading({ label, labelColor, title, subtitle }: { label: string; labelColor: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 lg:mb-14">
      <EditableSection pageId="cahier-tendances" slotId="hero" />
      <div className="flex items-center gap-4 mb-3">
        <div className="w-10 h-[2px]" style={{ backgroundColor: labelColor }} />
        <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: labelColor }}>{label}</span>
      </div>
      <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 34px)", color: "#1A1A1A", letterSpacing: "0.03em", lineHeight: 1.15 }}>
        {title}
      </h2>
      {subtitle && <p className="text-[#6B6355] m-0 max-w-2xl" style={{ fontSize: "14px", lineHeight: 1.8 }}>{subtitle}</p>}
    </div>
  );
}

const tendancesSaison = [
  {
    saison: "Printemps / \u00c9t\u00e9 2026", color: "#F97316", icon: Sun,
    tendances: [
      { nom: "Terracotta Sunset", type: "Couleur forte", desc: "Les d\u00e9grad\u00e9s de terre br\u00fbl\u00e9e dominent, du rouille profond au sable dor\u00e9. \u00c0 porter en total look ou en touches sur accessoires.", conseil: "Associez avec du blanc cass\u00e9 ou du cr\u00e8me pour adoucir l\u2019intensit\u00e9." },
      { nom: "Wax N\u00e9o-G\u00e9om\u00e9trique", type: "Imprim\u00e9", desc: "Les motifs wax revisit\u00e9s avec des lignes \u00e9pur\u00e9es et des palettes pastel. Les pi\u00e8ces uniques sont plus d\u00e9sirables que jamais.", conseil: "Limitez \u00e0 une pi\u00e8ce wax par tenue pour un \u00e9quilibre moderne." },
      { nom: "Volume aux \u00e9paules", type: "Silhouette", desc: "Les \u00e9paules structur\u00e9es reviennent : blazers \u00e9paul\u00e9s, manches ballon, empowerment via la ligne haute.", conseil: "Compensez le volume haut par un bas ajust\u00e9 pour garder de la proportion." },
      { nom: "Crochet & Macram\u00e9", type: "Mati\u00e8re", desc: "Le fait-main artisanal explose : tops, sacs et accessoires en maille ajour\u00e9e. La valeur de l\u2019unique.", conseil: "Le crochet est un statement : le reste de la tenue doit rester neutre." },
      { nom: "Denim d\u00e9lav\u00e9 wide-leg", type: "Pi\u00e8ce cl\u00e9", desc: "Le jean vintage revient en force avec des coupes larges, des tailles hautes et des finitions brutes.", conseil: "Choisissez une taille haute pour structurer la silhouette et rentrez le haut." },
    ],
  },
  {
    saison: "Automne / Hiver 2026", color: "#0066FF", icon: Moon,
    tendances: [
      { nom: "Indigo Total Look", type: "Couleur forte", desc: "Du bleu nuit au bleu Klein, l\u2019indigo s\u2019impose en monochromie assum\u00e9e. Un rappel du teinturier africain.", conseil: "Le monochrome bleu fonctionne avec des textures vari\u00e9es : satin, laine, coton." },
      { nom: "Velours & textures tactiles", type: "Mati\u00e8re", desc: "Mati\u00e8res chaudes et sensuelles : velours c\u00f4tel\u00e9, laine boucl\u00e9e, faux-cuir grain\u00e9. Le toucher prime.", conseil: "M\u00e9langez deux textures maximum par tenue pour \u00e9viter la surcharge." },
      { nom: "Maximalisme Africain", type: "Imprim\u00e9", desc: "Superpositions, m\u00e9langes d\u2019imprim\u00e9s et accessoires statement. L\u2019audace est la nouvelle \u00e9l\u00e9gance.", conseil: "Gardez une palette de couleurs coh\u00e9rente dans le mix d\u2019imprim\u00e9s." },
      { nom: "Ligne taille haute", type: "Silhouette", desc: "Les tailles hautes dominent : pantalons, jupes midi, ceintures structurantes. La silhouette s\u2019allonge.", conseil: "La ceinture large est l\u2019accessoire cl\u00e9 pour marquer la taille haute." },
      { nom: "Or mat & bronze", type: "Accessoire", desc: "Les touches m\u00e9talliques chaudes r\u00e9chauffent les tenues : bijoux, boucles, sacs, d\u00e9tails dor\u00e9s.", conseil: "L\u2019or mat est plus polyvalent que l\u2019or brillant pour le quotidien." },
    ],
  },
];

const microTendances = [
  { nom: "Quiet luxury africain", icon: Crown, desc: "La discr\u00e9tion luxueuse rencontre le savoir-faire local : coupes parfaites, mati\u00e8res nobles, z\u00e9ro logo. Les pi\u00e8ces parlent par leur coupe.", duree: "Tendance durable", status: "adopt" as const },
  { nom: "Mesh & transparences", icon: Layers, desc: "Superpositions avec des \u00e9l\u00e9ments transparents, du mesh sportif au tulle d\u00e9licat. Le jeu de r\u00e9v\u00e9ler sans tout montrer.", duree: "Tendance saisonni\u00e8re", status: "adapt" as const },
  { nom: "Cherry Mocha", icon: Droplets, desc: "Le brun chaud teint\u00e9 de rouge cerise : l\u00e8vres, ongles, accessoires en cuir, lunettes. La couleur hybride du moment.", duree: "Micro-tendance", status: "adapt" as const },
  { nom: "Bag charms surdimensionn\u00e9s", icon: Gem, desc: "Les porte-cl\u00e9s et charms XXL sur les sacs. Ludique mais \u00e9ph\u00e9m\u00e8re.", duree: "Buzz", status: "skip" as const },
  { nom: "Le retour du gilet", icon: Shirt, desc: "Port\u00e9 seul sur peau nue, en layering sur chemise ou t-shirt. Le gilet en maille ou tailleur est la pi\u00e8ce de transition par excellence.", duree: "Tendance durable", status: "adopt" as const },
  { nom: "Chaussures \u00e0 bout carr\u00e9", icon: Square, desc: "L\u2019alternative au bout pointu qui allonge sans contraindre. Sandales, mules, escarpins : la forme la plus actuelle.", duree: "Tendance durable", status: "adopt" as const },
];

const paletteSaison = [
  { nom: "Terres & Soleil", colors: ["#B86B5A", "#D4956B", "#E8C9A0", "#F5E6D0", "#FFF8F0"], desc: "La palette signature d\u2019IPPOO : terracotta, ambre, sable et ivoire. Les couleurs de la terre africaine, \u00e9l\u00e9gantes en toute saison.", associations: "S\u2019associe avec le blanc pur, le noir, le kaki et le bordeaux." },
  { nom: "Bleu Profond", colors: ["#0A1628", "#1E3A5F", "#2563EB", "#60A5FA", "#DBEAFE"], desc: "De l\u2019indigo au bleu ciel, en passant par le Klein. Le bleu est la couleur de la confiance et de l\u2019autorit\u00e9.", associations: "S\u2019associe avec le blanc, le camel, l\u2019or mat et le gris souris." },
  { nom: "For\u00eat Tropicale", colors: ["#0B3D2E", "#166534", "#22C55E", "#86EFAC", "#F0FDF4"], desc: "Les verts botaniques inspirent la saison : du vert \u00e9meraude au vert sauge. Naturel et apaisant.", associations: "S\u2019associe avec le rose poudr\u00e9, le brun, le blanc cass\u00e9 et le noir." },
  { nom: "Rose & Prune", colors: ["#4A0E2C", "#831843", "#DB2777", "#F9A8D4", "#FDF2F8"], desc: "Du magenta \u00e9lectrique au rose poudr\u00e9, la palette f\u00e9minine forte. Le prune en pi\u00e8ce forte, le rose en accessoire.", associations: "S\u2019associe avec le gris anthracite, le noir, le blanc et le camel." },
];

const silhouettes = [
  { nom: "Ligne \u00e9paul\u00e9e", icon: Triangle, desc: "Les \u00e9paules prennent du volume : blazers structur\u00e9s, manches bouffantes. Le haut du corps est l\u2019axe de pouvoir.", conseil: "Contrebalancez avec un bas ajust\u00e9 (slim, jupe droite) pour \u00e9viter l\u2019effet massif." },
  { nom: "Taille haute marqu\u00e9e", icon: Target, desc: "La ligne de taille remonte. Ceintures larges, pantalons taill\u00e9s, jupes structur\u00e9es au-dessus du nombril.", conseil: "Privil\u00e9giez les ceintures ton sur ton pour un effet all\u00e9g\u00e9 plut\u00f4t que contrastant." },
  { nom: "Volumes bas fluides", icon: Wind, desc: "Les pantalons palazzo, jupes longues et robes vaporeuses am\u00e8nent de la l\u00e9g\u00e8ret\u00e9 vers le sol.", conseil: "Un haut ajust\u00e9 (body, top moulant) \u00e9quilibre les volumes g\u00e9n\u00e9reux du bas." },
  { nom: "Longueur midi", icon: Ruler, desc: "La longueur sous le genou s\u2019impose comme la plus \u00e9l\u00e9gante : jupes, robes, manteaux. Ni trop court, ni trop long.", conseil: "Pour les petites tailles, optez pour la version juste sous le genou avec des talons." },
];

const matieres = [
  { nom: "Lin naturel", icon: Leaf, desc: "La mati\u00e8re reine de l\u2019\u00e9t\u00e9 2026. Froiss\u00e9 assum\u00e9, touch\u00e9 brut, \u00e9l\u00e9gance d\u00e9contract\u00e9e.", saison: "PE 2026", entretien: "Lavage \u00e0 froid, s\u00e9chage \u00e0 plat" },
  { nom: "Velours c\u00f4tel\u00e9", icon: Layers, desc: "Le velours c\u00f4tel\u00e9 large revient en force : pantalons, vestes, jupes. La texture qui r\u00e9chauffe le look.", saison: "AH 2026", entretien: "Brossage doux, nettoyage \u00e0 sec" },
  { nom: "Organza & voile", icon: Wind, desc: "Les mati\u00e8res a\u00e9riennes pour des superpositions po\u00e9tiques. Manches, cols, ourlets en transparence.", saison: "PE 2026", entretien: "Lavage \u00e0 la main, repassage doux" },
  { nom: "Cuir grain\u00e9 v\u00e9g\u00e9tal", icon: Flame, desc: "Le faux-cuir s\u2019am\u00e9liore : textures grain\u00e9es r\u00e9alistes, production \u00e9co-responsable, toucher luxueux.", saison: "AH 2026", entretien: "Chiffon humide, \u00e0 l\u2019abri du soleil" },
  { nom: "Raphia & fibres tress\u00e9es", icon: Sun, desc: "Les fibres naturelles africaines dans les accessoires : sacs, chapeaux, ceintures, bijoux.", saison: "PE 2026", entretien: "Prot\u00e9ger de l\u2019humidit\u00e9" },
  { nom: "Soie satin\u00e9e", icon: Sparkles, desc: "Le satin fluide pour chemisiers, jupes et robes. Brillance subtile qui capte la lumi\u00e8re.", saison: "Toute ann\u00e9e", entretien: "Nettoyage \u00e0 sec recommand\u00e9" },
];

const beautyDirections = [
  { categorie: "Teint", tendance: "Glass skin africain", desc: "Peau lumineuse et hydrat\u00e9e, glow naturel sans effet gras. Fond de teint l\u00e9ger, highlighter cr\u00e8me sur les points hauts du visage.", icon: Droplets, color: "#F97316" },
  { categorie: "L\u00e8vres", tendance: "Brun chaud & berry", desc: "Les finis mats reviennent avec des nuances chaudes : brun caf\u00e9, berry fonc\u00e9, terracotta. Le liner visible est de retour.", icon: Heart, color: "#DB2777" },
  { categorie: "Sourcils", tendance: "Sourcils naturels d\u00e9finis", desc: "L\u2019\u00e8re des sourcils trop travaill\u00e9s est termin\u00e9e. On recherche un arc naturel, bross\u00e9 vers le haut, l\u00e9g\u00e8rement structur\u00e9.", icon: Brush, color: "#92400E" },
  { categorie: "Yeux", tendance: "Regard m\u00e9tallique chaud", desc: "Fards bronze, cuivre et or sur les paupi\u00e8res. L\u2019inner corner highlight fait briller le regard. Le mascara reste roi.", icon: Eye, color: "#C9A84C" },
  { categorie: "Coiffure", tendance: "Textures naturelles sculpt\u00e9es", desc: "Tresses plaqu\u00e9es \u00e9labor\u00e9es, twists d\u00e9finis, afros sculpt\u00e9es. Le cheveu naturel est sublim\u00e9, pas cach\u00e9.", icon: Crown, color: "#0066FF" },
  { categorie: "Peau", tendance: "Skinimalism", desc: "Moins de produits, mieux choisis. La peau comme un canvas lumineux. S\u00e9rums vitamin\u00e9s, SPF quotidien, hydratation profonde.", icon: Sun, color: "#10B981" },
];

const moodboards = [
  { title: "Urban Sahel", keywords: ["Sable", "Oversize", "Layering", "Beige", "Lin"], color: "#C9A84C", image: img.street, desc: "L\u2019\u00e9l\u00e9gance d\u00e9sertique adapt\u00e9e \u00e0 la ville. Des volumes g\u00e9n\u00e9reux, des mati\u00e8res naturelles et des tons neutres." },
  { title: "Lagos After Dark", keywords: ["Noir", "Sequins", "N\u00e9on", "Vinyl", "Statement"], color: "#D4568A", image: img.runway, desc: "La nuit africaine comme terrain de jeu stylistique. Brillance, contrastes forts et pi\u00e8ces qui captent la lumi\u00e8re." },
  { title: "Jardin Tropical", keywords: ["Vert", "Floral", "Fluide", "Organza", "Naturel"], color: "#10B981", image: img.wax, desc: "La luxuriance de la nature africaine traduite en mode. Des imprim\u00e9s botaniques et des mati\u00e8res a\u00e9riennes." },
  { title: "Abidjan R\u00e9tro", keywords: ["70s", "Pattes d\u2019eph", "Crochet", "Frange", "Vinyle"], color: "#F97316", image: img.editorial, desc: "L\u2019Afrique de l\u2019Ouest des ann\u00e9es 70 revisit\u00e9e. Coupes r\u00e9tro, couleurs vives, joie de vivre." },
];

const guideDecision = {
  adopter: [
    { piece: "Le blazer oversize \u00e9paul\u00e9", raison: "Pi\u00e8ce de transition par excellence. Se porte 3 saisons sur 4, habille instantan\u00e9ment n\u2019importe quelle tenue." },
    { piece: "Le pantalon large taille haute", raison: "La coupe la plus flatteuse et confortable. Remplace le slim en toute \u00e9l\u00e9gance." },
    { piece: "Le sac en mati\u00e8res naturelles", raison: "Raphia, paille, osier : l\u2019accessoire qui ancre une tenue dans l\u2019air du temps sans effort." },
    { piece: "Les bijoux en or mat", raison: "Investissement durable, s\u2019associent avec tout, traversent les tendances." },
  ],
  adapter: [
    { piece: "Le total look monochrome", raison: "Adoptez-le avec votre couleur f\u00e9tiche plut\u00f4t qu\u2019avec la couleur Pantone de l\u2019ann\u00e9e." },
    { piece: "Les transparences", raison: "En superposition sur un fond de couleur plut\u00f4t qu\u2019\u00e0 m\u00eame la peau si ce n\u2019est pas votre style." },
    { piece: "Le crochet", raison: "Un seul \u00e9l\u00e9ment en crochet par tenue : sac, top ou accessoire, jamais en total look." },
  ],
  laisser: [
    { piece: "Les charms XXL sur sacs", raison: "Effet buzz temporaire qui date une pi\u00e8ce. Le sac lui-m\u00eame doit parler." },
    { piece: "La ceinture ultra basse", raison: "Revient p\u00e9riodiquement mais ne flatte aucune silhouette. Restez en taille haute ou naturelle." },
    { piece: "L\u2019imprim\u00e9 total logo", raison: "Oppos\u00e9 \u00e0 l\u2019esprit quiet luxury qui s\u2019installe durablement. Choisissez la qualit\u00e9 au logo." },
  ],
};

const formulesLooks = [
  { nom: "Bureau chic", pieces: ["Blazer oversize camel", "Pantalon droit cr\u00e8me", "Top en soie terracotta", "Mocassins cuir", "Boucles d\u2019oreilles or mat"], contexte: "R\u00e9union, client, pr\u00e9sentation", image: img.mirror },
  { nom: "Weekend Dakar", pieces: ["Robe midi wax", "Sandales en raphia", "Sac cabas paille", "Lunettes de soleil cat-eye", "Bracelet jonc dor\u00e9"], contexte: "Brunch, march\u00e9, balade", image: img.editorial },
  { nom: "Soir\u00e9e Lagos", pieces: ["Combinaison noire satin\u00e9e", "Talons \u00e0 bout carr\u00e9 dor\u00e9s", "Clutch m\u00e9tallis\u00e9e", "Boucles chandelier", "L\u00e8vres berry mat"], contexte: "D\u00eener, galerie, \u00e9v\u00e9nement", image: img.runway },
  { nom: "Casual \u00e9lev\u00e9", pieces: ["Jean wide-leg d\u00e9lav\u00e9", "Gilet maille sur t-shirt blanc", "Sneakers blanches", "Sac bandouli\u00e8re cuir", "Montre vintage"], contexte: "Quotidien, courses, caf\u00e9", image: img.wardrobe },
];

const piecesInvestissement = [
  { piece: "Un blazer parfaitement coup\u00e9", prix: "15 000 - 35 000 FCFA", duree: "5+ saisons", icon: Shirt },
  { piece: "Un sac en cuir de qualit\u00e9", prix: "20 000 - 50 000 FCFA", duree: "10+ ans", icon: Gem },
  { piece: "Une paire de boucles en or", prix: "8 000 - 25 000 FCFA", duree: "Intemporel", icon: Sparkles },
  { piece: "Un pantalon tailleur noir", prix: "10 000 - 25 000 FCFA", duree: "5+ saisons", icon: Scissors },
  { piece: "Une paire de chaussures cuir", prix: "15 000 - 40 000 FCFA", duree: "5+ ans", icon: Star },
  { piece: "Un foulard en soie", prix: "5 000 - 15 000 FCFA", duree: "Intemporel", icon: Wind },
];

const articles = [
  { id: 1, cat: "Forecast", title: "Les 5 macro-tendances qui vont d\u00e9finir la mode africaine en 2027", excerpt: "Au-del\u00e0 des saisons : les mouvements de fond qui transforment le paysage fashion du continent.", image: img.palette, date: "16 Mars 2026", readTime: "10 min", views: 8920 },
  { id: 2, cat: "Analyse", title: "Terracotta : pourquoi cette couleur domine la mode africaine", excerpt: "Des terres ocres du Sahel aux podiums de Paris, analyse d\u2019une couleur devenue signature continentale.", image: img.editorial, date: "14 Mars 2026", readTime: "7 min", views: 6340 },
  { id: 3, cat: "Guide", title: "Comment cr\u00e9er son propre moodboard style en 5 \u00e9tapes", excerpt: "L\u2019outil indispensable pour affiner sa vision esth\u00e9tique et guider ses achats avec intention.", image: img.hero, date: "11 Mars 2026", readTime: "6 min", views: 5120 },
  { id: 4, cat: "D\u00e9cryptage", title: "Du podium au dressing : traduire les tendances en looks portables", excerpt: "Les tendances des d\u00e9fil\u00e9s peuvent sembler inaccessibles. Comment les adapter \u00e0 la vraie vie.", image: img.street, date: "9 Mars 2026", readTime: "8 min", views: 4560 },
  { id: 5, cat: "Beaut\u00e9", title: "Glass skin et l\u00e8vres berry : les directions beaut\u00e9 de la saison", excerpt: "Maquillage, coiffure, soin. Les tendances beaut\u00e9 qui accompagnent la mode printemps/\u00e9t\u00e9 2026.", image: img.beauty, date: "7 Mars 2026", readTime: "6 min", views: 3890 },
];

const fauxPas = [
  { erreur: "M\u00e9langer trop de volumes", correction: "Un volume fort en haut OU en bas, jamais les deux. L\u2019\u00e9quilibre est la cl\u00e9 de la silhouette.", icon: Ruler },
  { erreur: "N\u00e9gliger les proportions", correction: "Un haut court appelle un bas long. Un haut ample appelle un bas ajust\u00e9. Les contraires s\u2019attirent.", icon: Target },
  { erreur: "Trop de mati\u00e8res diff\u00e9rentes", correction: "Deux textures par tenue maximum. Le m\u00e9lange velours + satin + lin + cuir est rarement r\u00e9ussi.", icon: Layers },
  { erreur: "Suivre toutes les tendances", correction: "Choisissez 2-3 tendances par saison qui correspondent \u00e0 votre identit\u00e9 et ignorez le reste.", icon: Target },
];

export function CahierTendances() {
  const [activeTab, setActiveTab] = React.useState<"adopter" | "adapter" | "laisser">("adopter");

  return (
    <div>
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Cahier des Tendances</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Cahier des Tendances" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)" }} />
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#F97316" }}>Cahier des Tendances</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Edition 2026 / 2027</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Le radar des tendances
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Veille, analyse et traduction des mouvements de la mode en id&eacute;es r&eacute;ellement exploitables. Tendances de saison, palettes couleurs, silhouettes, mati&egrave;res et directions beaut&eacute; : tout pour construire une allure actuelle sans perdre son identit&eacute;.
            </p>
            <div className="flex items-center gap-8 lg:gap-12">
              {[
                { value: "10", label: "Tendances cl\u00e9s" },
                { value: "4", label: "Palettes" },
                { value: "6", label: "Directions beaut\u00e9" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionHeading label="Forecast saisonnier" labelColor="#F97316" title="Tendances de saison" subtitle={"Les mouvements forts qui fa\u00e7onnent la mode africaine. Pour chaque tendance, un conseil concret pour l'adopter avec justesse."} />
          <div className="space-y-12">
            {tendancesSaison.map((s, si) => (
              <motion.div key={s.saison} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: si * 0.1 }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${s.color}12` }}>
                    <s.icon size={18} style={{ color: s.color }} />
                  </div>
                  <div>
                    <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>{s.saison}</h3>
                    <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{s.tendances.length} tendances identifi&eacute;es</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
                  {s.tendances.map((t) => (
                    <div key={t.nom} className="border border-black/6 p-5 hover:border-black/15 hover:shadow-sm transition-all group">
                      <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "8px", fontWeight: 700 }}>{t.type}</span>
                      <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{t.nom}</h4>
                      <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "11px", lineHeight: 1.6 }}>{t.desc}</p>
                      <div className="flex items-start gap-2 bg-[#F5F0EB] p-2.5">
                        <Lightbulb size={12} className="text-[#B86B5A] shrink-0 mt-0.5" />
                        <p className="text-[#6B6355] m-0" style={{ fontSize: "10px", lineHeight: 1.5 }}>{t.conseil}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionHeading label="Radar" labelColor="#D4568A" title="Micro-tendances : adopter, adapter ou laisser passer" subtitle={"Chaque tendance est class\u00e9e selon sa dur\u00e9e de vie estim\u00e9e et notre recommandation pour vous."} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {microTendances.map((t, i) => (
              <motion.div key={t.nom} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-white border border-black/6 p-5 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <t.icon size={16} className="text-[#B86B5A]" />
                    <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{t.duree}</span>
                  </div>
                  <span className={`px-2 py-0.5 uppercase tracking-[0.1em] ${t.status === "adopt" ? "bg-[#10B981]/10 text-[#10B981]" : t.status === "adapt" ? "bg-[#F97316]/10 text-[#F97316]" : "bg-[#EF4444]/10 text-[#EF4444]"}`} style={{ fontSize: "8px", fontWeight: 700 }}>
                    {t.status === "adopt" ? "Adopter" : t.status === "adapt" ? "Adapter" : "Laisser passer"}
                  </span>
                </div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{t.nom}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading label="Couleurs" labelColor="#C9A84C" title="Les palettes du moment" subtitle={"Les couleurs qui dominent la saison, les combinaisons les plus \u00e9l\u00e9gantes et les contrastes qui structurent la silhouette."} />
              <div className="space-y-6">
                {paletteSaison.map((p, i) => (
                  <motion.div key={p.nom} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="border border-black/6 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex gap-1">{p.colors.map((c) => (<div key={c} className="w-7 h-7 rounded-full border border-black/5" style={{ backgroundColor: c }} />))}</div>
                      <h4 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{p.nom}</h4>
                    </div>
                    <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>{p.desc}</p>
                    <div className="flex items-center gap-2 text-[#B86B5A]"><Palette size={12} /><span style={{ fontSize: "11px", fontWeight: 700 }}>{p.associations}</span></div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="sticky top-24">
              <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}><ImageWithFallback src={img.palette} alt="Palette couleurs mode" className="w-full h-full object-cover" /></div>
              <div className="bg-[#1A1A1A] p-5 mt-[-1px]">
                <Palette size={16} className="text-[#D4B68A] mb-2" />
                <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>Les couleurs ne se portent pas seules. Chaque palette prend vie dans les associations, les proportions et les textures qui l'accompagnent.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="mb-10 lg:mb-14">
            <div className="flex items-center gap-4 mb-3"><div className="w-10 h-[2px] bg-[#D4B68A]" /><span className="text-[#D4B68A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>Silhouettes</span></div>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 34px)", letterSpacing: "0.03em" }}>L'&eacute;volution des volumes et des lignes</h2>
            <p className="text-white/40 m-0 max-w-2xl" style={{ fontSize: "14px", lineHeight: 1.8 }}>Les silhouettes changent. Voici les directions qui comptent et comment les adapter selon votre morphologie.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {silhouettes.map((s, i) => (
              <motion.div key={s.nom} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white/5 border border-white/10 p-6 hover:border-white/20 transition-colors">
                <s.icon size={20} className="text-[#D4B68A] mb-4" />
                <h4 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{s.nom}</h4>
                <p className="text-white/50 m-0 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>{s.desc}</p>
                <div className="flex items-start gap-2 bg-white/5 p-3 rounded"><Lightbulb size={12} className="text-[#D4B68A] shrink-0 mt-0.5" /><p className="text-white/60 m-0" style={{ fontSize: "10px", lineHeight: 1.5 }}>{s.conseil}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-4">
              <div className="overflow-hidden mb-5" style={{ aspectRatio: "3/4" }}><ImageWithFallback src={img.fabric} alt={"Mati\u00e8res et textures"} className="w-full h-full object-cover" /></div>
              <SectionHeading label={"Mati\u00e8res"} labelColor="#10B981" title="Les textures qui comptent" subtitle={"Les mati\u00e8res d\u00e9finissent le toucher, le tomb\u00e9 et l'allure d'une tenue. Voici celles qui marquent la saison."} />
            </motion.div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matieres.map((m, i) => (
                  <motion.div key={m.nom} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="border border-black/6 p-5 hover:border-black/15 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2"><m.icon size={16} className="text-[#10B981]" /><h4 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{m.nom}</h4></div>
                      <span className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355] uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700 }}>{m.saison}</span>
                    </div>
                    <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>{m.desc}</p>
                    <div className="flex items-center gap-1.5 text-[#6B6355]"><Scissors size={10} /><span style={{ fontSize: "10px" }}>{m.entretien}</span></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionHeading label={"Mode & Beaut\u00e9"} labelColor="#DB2777" title={"Les directions beaut\u00e9 qui accompagnent les tendances"} subtitle={"La tenue, les accessoires et la mise en beaut\u00e9 racontent la m\u00eame intention. Voici les directions maquillage et coiffure de la saison."} />
              <div className="space-y-4">
                {beautyDirections.map((b, i) => (
                  <motion.div key={b.categorie} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-white border border-black/6 p-4 flex gap-4 hover:shadow-sm transition-all">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${b.color}12` }}><b.icon size={16} style={{ color: b.color }} /></div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{b.categorie}</span>
                        <span className="text-[#6B6355]" style={{ fontSize: "8px" }}>&bull;</span>
                        <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{b.tendance}</span>
                      </div>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}><ImageWithFallback src={img.beauty} alt={"Directions beaut\u00e9"} className="w-full h-full object-cover" /></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Inspirations</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 34px)", color: "#1A1A1A" }}>Moodboards &eacute;ditoriaux</h2>
            <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>Quatre univers stylistiques &agrave; explorer selon votre humeur, votre occasion et votre personnalit&eacute;.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moodboards.map((m, i) => (
              <motion.div key={m.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group cursor-pointer overflow-hidden border border-black/6 hover:shadow-lg transition-all">
                <div className="grid grid-cols-12">
                  <div className="col-span-5 overflow-hidden" style={{ aspectRatio: "3/4" }}><ImageWithFallback src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
                  <div className="col-span-7 p-6 flex flex-col justify-center">
                    <div className="w-8 h-[3px] mb-3" style={{ backgroundColor: m.color }} />
                    <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>{m.title}</h3>
                    <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>{m.desc}</p>
                    <div className="flex flex-wrap gap-1.5">{m.keywords.map((k) => (<span key={k} className="px-2.5 py-1 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>{k}</span>))}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionHeading label={"Guide de d\u00e9cision"} labelColor="#0066FF" title="Quoi adopter, quoi adapter, quoi laisser passer" subtitle={"Pour chaque tendance, votre guide personnel selon vos pr\u00e9f\u00e9rences et votre mode de vie."} />
          <div className="flex gap-3 mb-8 flex-wrap">
            {([
              { key: "adopter" as const, label: "Adopter", icon: Check, color: "#10B981" },
              { key: "adapter" as const, label: "Adapter", icon: Zap, color: "#F97316" },
              { key: "laisser" as const, label: "Laisser passer", icon: X, color: "#EF4444" },
            ]).map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center gap-2 px-5 py-2.5 border transition-all ${activeTab === tab.key ? "text-white" : "bg-white text-[#1A1A1A] border-black/10 hover:border-black/20"}`} style={{ fontSize: "11px", fontWeight: 700, ...(activeTab === tab.key ? { backgroundColor: tab.color, borderColor: tab.color } : {}) }}>
                <tab.icon size={14} />{tab.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {guideDecision[activeTab].map((item, i) => (
              <motion.div key={item.piece} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white border border-black/6 p-5">
                <div className="flex items-center gap-2 mb-3">
                  {activeTab === "adopter" && <Check size={14} className="text-[#10B981]" />}
                  {activeTab === "adapter" && <Zap size={14} className="text-[#F97316]" />}
                  {activeTab === "laisser" && <X size={14} className="text-[#EF4444]" />}
                  <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{item.piece}</h4>
                </div>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{item.raison}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionHeading label="Formules" labelColor="#B86B5A" title={"Looks pr\u00eats \u00e0 reproduire"} subtitle={"Des combinaisons test\u00e9es et \u00e9prouv\u00e9es, organis\u00e9es par contexte. Chaque look peut \u00eatre compos\u00e9 avec des pi\u00e8ces d\u00e9j\u00e0 dans votre dressing, de la seconde main ou du neuf."} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {formulesLooks.map((f, i) => (
              <motion.div key={f.nom} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group border border-black/6 overflow-hidden hover:shadow-md transition-all">
                <div className="grid grid-cols-12">
                  <div className="col-span-4 overflow-hidden"><ImageWithFallback src={f.image} alt={f.nom} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ minHeight: "220px" }} /></div>
                  <div className="col-span-8 p-5">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{f.contexte}</span>
                    <h4 className="m-0 mb-4 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{f.nom}</h4>
                    <ol className="m-0 p-0 list-none space-y-1.5">
                      {f.pieces.map((p, pi) => (
                        <li key={pi} className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B86B5A] shrink-0" style={{ fontSize: "9px", fontWeight: 700 }}>{pi + 1}</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "12px" }}>{p}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Pi&egrave;ges &agrave; &eacute;viter</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Les faux pas de proportion et de mati&egrave;re</h2>
            <p className="text-white/40 m-0 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>Les erreurs les plus courantes et comment les corriger pour une allure toujours juste.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {fauxPas.map((f, i) => (
              <motion.div key={f.erreur} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white/5 border border-white/10 p-5">
                <f.icon size={18} className="text-[#EF4444] mb-3" />
                <div className="flex items-center gap-2 mb-2"><X size={12} className="text-[#EF4444]" /><h4 className="text-white m-0" style={{ fontSize: "13px", fontWeight: 700 }}>{f.erreur}</h4></div>
                <div className="flex items-start gap-2 mt-3"><Check size={12} className="text-[#10B981] shrink-0 mt-0.5" /><p className="text-white/60 m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{f.correction}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionHeading label="Investissement" labelColor="#C9A84C" title={"Les pi\u00e8ces qui traversent les saisons"} subtitle={"Investir dans des \u00e9l\u00e9ments de qualit\u00e9 qui restent actuels au fil du temps. Neufs, seconde main ou vintage : la qualit\u00e9 avant tout."} />
              <div className="space-y-3">
                {piecesInvestissement.map((p, i) => (
                  <motion.div key={p.piece} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex items-center gap-4 border border-black/6 p-4 hover:border-black/15 transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center shrink-0"><p.icon size={16} className="text-[#C9A84C]" /></div>
                    <div className="flex-1 min-w-0">
                      <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{p.piece}</h4>
                      <div className="flex items-center gap-3 mt-1"><span className="text-[#B86B5A]" style={{ fontSize: "11px", fontWeight: 700 }}>{p.prix}</span><span className="text-[#6B6355]" style={{ fontSize: "10px" }}>{p.duree}</span></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}><ImageWithFallback src={img.wardrobe} alt={"Garde-robe organis\u00e9e"} className="w-full h-full object-cover" /></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionHeading label="Magazine" labelColor="#F97316" title={"Analyses et d\u00e9cryptages"} subtitle={"Articles \u00e9ditoriaux pour comprendre les tendances en profondeur et les int\u00e9grer avec intention."} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}>{articles[0].cat}</span>
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }}>{articles[0].title}</h3>
                  <p className="text-white/50 mb-3 hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>{articles[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-white" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                    <span>{articles[0].date}</span>
                    <span className="flex items-center gap-1"><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden"><ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#F97316] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <TrendingUp size={32} className="text-[#F97316] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Une garde-robe qui &eacute;volue avec le temps</h3>
          <p className="text-[#6B6355] m-0 mb-8 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>Une allure moderne, une relation &agrave; la tendance libre, ma&icirc;tris&eacute;e et personnelle.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/tendances" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>Tendances <ArrowRight size={14} /></Link>
            <Link to="/couleurs" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>Couleurs <Palette size={14} /></Link>
            <Link to="/friperie" className="inline-flex items-center gap-2 border border-[#10B981] text-[#10B981] px-6 py-3 hover:bg-[#10B981] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>Seconde main <Leaf size={14} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
