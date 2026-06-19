import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import {
  ArrowRight, ChevronRight, ChevronDown, Check, Star, Heart,
  Lightbulb, Droplets, Sun, Shield, Shirt, Footprints,
  Dumbbell, Timer, Sparkles, Eye, Paintbrush, Wind, Scissors,
  ShoppingBag, Ruler, CircleDot, Package, Palette
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

// ─── IMAGES ──────────────────────────────────────────────────
const img = {
  hero: "https://images.unsplash.com/photo-1607962252830-5d8891933517?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBydW5uaW5nJTIwYXRobGV0ZSUyMG91dGRvb3IlMjBmaXRuZXNzfGVufDF8fHx8MTc3MzgwMzQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  yoga: "https://images.unsplash.com/photo-1758521540204-d316501305da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIweW9nYSUyMG1lZGl0YXRpb24lMjBzdHVkaW8lMjBwZWFjZWZ1bHxlbnwxfHx8fDE3NzM4MDM0Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  shoes: "https://images.unsplash.com/photo-1655002812700-28f204cfa990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHJ1bm5pbmclMjBzaG9lcyUyMHNuZWFrZXJzJTIwZGlzcGxheSUyMG1vZGVybnxlbnwxfHx8fDE3NzM4MDM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  stretch: "https://images.unsplash.com/photo-1765226343530-e61c653a79ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBneW0lMjB3b3Jrb3V0JTIwc3Ryb25nJTIwYXRobGV0aWN8ZW58MXx8fHwxNzczODAzNDY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  bag: "https://images.unsplash.com/photo-1595909315417-2edd382a56dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMGd5bSUyMGR1ZmZlbCUyMGJhZyUyMGFjY2Vzc29yaWVzJTIwZmxhdGxheXxlbnwxfHx8fDE3NzM4MDM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  athleisure: "https://images.unsplash.com/photo-1767954928736-8f2bb8c99b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwYXRobGVpc3VyZSUyMHN0cmVldCUyMHN0eWxlJTIwdXJiYW4lMjBzcG9ydHl8ZW58MXx8fHwxNzczODAzNDcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  skincare: "https://images.unsplash.com/photo-1650702968824-ba576ef696ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc2tpbmNhcmUlMjBiZWF1dHklMjBmYWNlJTIwZ2xvdyUyMG5hdHVyYWx8ZW58MXx8fHwxNzczODAzNDczfDA&ixlib=rb-4.1.0&q=80&w=1080",
  hair: "https://images.unsplash.com/photo-1635863778621-0f114892cf97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyc3R5bGUlMjBzcG9ydCUyMGZpdG5lc3N8ZW58MXx8fHwxNzczODAzNDczfDA&ixlib=rb-4.1.0&q=80&w=1080",
  leggings: "https://images.unsplash.com/photo-1534585303565-6d632b1e13d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzcG9ydHN3ZWFyJTIwbGVnZ2luZ3MlMjBhY3RpdmV3ZWFyJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4MDM0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
};

// ─── TENUES DE SPORT ─────────────────────────────────────────
const tenuesPieces = [
  {
    name: "Leggings", desc: "La pi\u00e8ce centrale de toute garde-robe sportive.",
    types: [
      { type: "Compressif taille haute", use: "Course, HIIT, musculation", benefit: "Maintien maximal, effet gainant, \u00e9vite les glissements", price: "15 000 \u2013 35 000 FCFA" },
      { type: "Souple taille haute", use: "Yoga, pilates, marche", benefit: "Libert\u00e9 de mouvement totale, confort doux", price: "10 000 \u2013 25 000 FCFA" },
      { type: "Capri / 7/8\u00e8me", use: "Fitness, studio, chaleur", benefit: "Ventilation cheville, polyvalent, allonge la jambe", price: "12 000 \u2013 28 000 FCFA" },
    ],
    tips: ["Le taille-haute gainant est le plus flatteur pour la silhouette", "V\u00e9rifiez l'opacit\u00e9 en \u00e9tirant le tissu face \u00e0 la lumi\u00e8re", "Un gousset plat \u00e9vite les frottements lors des squats"],
  },
  {
    name: "Brassi\u00e8res de sport", desc: "Le maintien adapt\u00e9 change tout : confort, posture et confiance.",
    types: [
      { type: "Maintien l\u00e9ger", use: "Yoga, pilates, stretching", benefit: "Confort maximal, forme \u00e9l\u00e9gante, moins de compression", price: "8 000 \u2013 18 000 FCFA" },
      { type: "Maintien moyen", use: "Fitness, musculation, v\u00e9lo", benefit: "Bon compromis maintien/confort, convient \u00e0 la majorit\u00e9", price: "12 000 \u2013 25 000 FCFA" },
      { type: "Maintien fort", use: "Course, HIIT, danse, sauts", benefit: "Encapsulage et compression, r\u00e9duit les rebonds de 80%", price: "15 000 \u2013 35 000 FCFA" },
    ],
    tips: ["Essayez en sautant sur place 30 secondes : aucun mouvement = bonne taille", "Remplacez tous les 6 \u00e0 12 mois (l'\u00e9lasticit\u00e9 se perd)", "Bretelles larges et dos nageur pour les poitrines g\u00e9n\u00e9reuses"],
  },
  {
    name: "Hauts techniques", desc: "Tops, d\u00e9bardeurs, t-shirts respirants pour chaque intensit\u00e9.",
    types: [
      { type: "D\u00e9bardeur mesh", use: "Studio, chaleur, HIIT", benefit: "Ventilation maximale, s\u00e8che en minutes", price: "6 000 \u2013 15 000 FCFA" },
      { type: "T-shirt manches courtes", use: "Course, gym, polyvalent", benefit: "Prot\u00e8ge les \u00e9paules du soleil, polyvalent", price: "8 000 \u2013 20 000 FCFA" },
      { type: "Manche longue anti-UV", use: "Course ext\u00e9rieure, randonn\u00e9e", benefit: "Protection solaire UPF 50+, l\u00e9ger", price: "12 000 \u2013 28 000 FCFA" },
    ],
    tips: ["Mati\u00e8res synth\u00e9tiques (polyester, nylon) pour l'\u00e9vacuation de la transpiration", "\u00c9vitez le coton qui retient l'humidit\u00e9 et alourdit", "Les coutures plates r\u00e9duisent les irritations lors de l'effort"],
  },
];

const colorSilhouette = [
  { rule: "Monochrome fonc\u00e9 pour allonger", desc: "Un ensemble noir, bleu marine ou bordeaux de la t\u00eate aux pieds cr\u00e9e une ligne continue qui affine et allonge la silhouette." },
  { rule: "Bande lat\u00e9rale pour structurer", desc: "Une bande contrastante sur le c\u00f4t\u00e9 du legging dessine une verticale qui galbe la jambe et cr\u00e9e un effet sculptant." },
  { rule: "Haut color\u00e9 + bas fonc\u00e9", desc: "Attirez l'attention vers le haut du corps avec un top vif sur un legging sombre pour \u00e9quilibrer une silhouette en A." },
  { rule: "Imprim\u00e9 strat\u00e9gique", desc: "Les motifs g\u00e9om\u00e9triques ou tie-dye subtils cr\u00e9ent du mouvement visuel. \u00c9vitez les imprim\u00e9s trop gros sur les zones que vous ne voulez pas accentuer." },
];

// ─── CHAUSSURES & ACCESSOIRES ────────────────────────────────
const shoeGuide = [
  { activity: "Course / Running", feature: "Amorti renforc\u00e9, drop 8\u201312 mm, semelle flexible", tip: "Prenez une demi-pointure au-dessus (le pied gonfle \u00e0 l'effort)", budget: "25 000 \u2013 55 000 FCFA" },
  { activity: "Fitness / Musculation", feature: "Semelle plate et stable, peu d'amorti", tip: "La stabilit\u00e9 prime sur l'amorti pour les squats et soulev\u00e9s", budget: "18 000 \u2013 40 000 FCFA" },
  { activity: "HIIT / CrossFit", feature: "Amorti moyen, lat\u00e9ralement stable, grip", tip: "Polyvalente avec renfort lat\u00e9ral pour les mouvements multidirectionnels", budget: "22 000 \u2013 45 000 FCFA" },
  { activity: "Marche", feature: "Amorti confort, semelle \u00e9paisse, l\u00e9g\u00e8re", tip: "Privil\u00e9giez la l\u00e9g\u00e8ret\u00e9 et le maintien du talon", budget: "15 000 \u2013 35 000 FCFA" },
  { activity: "Yoga / Pilates", feature: "Pieds nus ou chaussettes antid\u00e9rapantes", tip: "Chaussettes grip avec orteils s\u00e9par\u00e9s pour le pilates reformer", budget: "3 000 \u2013 8 000 FCFA" },
];

const essentiels = [
  { item: "Gourde isotherme 750 ml", why: "Eau fra\u00eeche pendant 12h, pas de BPA, goulot large pour gla\u00e7ons", budget: "5 000 \u2013 12 000 FCFA" },
  { item: "Serviette microfibre", why: "S\u00e8che 3x plus vite que le coton, compacte, anti-bact\u00e9rienne", budget: "3 000 \u2013 8 000 FCFA" },
  { item: "Sac de sport compartiment\u00e9", why: "S\u00e9pare les chaussures, la tenue propre et la tenue sale", budget: "12 000 \u2013 30 000 FCFA" },
  { item: "Bandeau / \u00e9lastiques sport", why: "Absorbe la sueur, maintient les cheveux, \u00e9vite les distractions", budget: "2 000 \u2013 6 000 FCFA" },
  { item: "\u00c9couteurs sans fil sport", why: "Maintien auriculaire, r\u00e9sistants \u00e0 la sueur (IPX5+)", budget: "15 000 \u2013 45 000 FCFA" },
  { item: "Tapis yoga \u00e9pais (6 mm+)", why: "Amorti genoux, grip anti-glisse, facile \u00e0 nettoyer", budget: "8 000 \u2013 22 000 FCFA" },
];

// ─── ORGANISATION DRESSING ───────────────────────────────────
const miniGardeRobe = [
  { piece: "2 leggings performants", detail: "1 noir passe-partout + 1 couleur/imprim\u00e9 pour varier" },
  { piece: "2 brassi\u00e8res adapt\u00e9es", detail: "1 maintien moyen + 1 maintien fort selon l'activit\u00e9" },
  { piece: "3 hauts techniques", detail: "1 d\u00e9bardeur, 1 t-shirt, 1 manche longue" },
  { piece: "1 veste l\u00e9g\u00e8re zipp\u00e9e", detail: "Pour l'\u00e9chauffement et les transitions ext\u00e9rieur/int\u00e9rieur" },
  { piece: "1 short ou jupe-short", detail: "Pour la chaleur ou le confort personnel" },
  { piece: "1 sweat oversize", detail: "Post-s\u00e9ance, trajet, look athleisure" },
  { piece: "2 paires de chaussettes techniques", detail: "Anti-ampoules, respirantes, s\u00e9chage rapide" },
];

const orgaTips = [
  "Pr\u00e9parez votre sac de sport la veille au soir, tenue choisie et pli\u00e9e",
  "Lavez vos tenues techniques \u00e0 30\u00b0C \u00e0 l'envers, sans adoucissant (il bouche les fibres)",
  "S\u00e9chage \u00e0 l'air libre uniquement \u2014 jamais au s\u00e8che-linge qui d\u00e9truit l'\u00e9lasticit\u00e9",
  "Roulez les leggings au lieu de les plier pour gagner de la place dans le sac",
  "Gardez une tenue de secours au bureau ou dans la voiture",
  "Alternez les tenues pour laisser le temps aux fibres de retrouver leur \u00e9lasticit\u00e9",
];

// ─── BEAUT\u00c9 & SOIN SPORT ─────────────────────────────────────
const routinePre = [
  { step: "D\u00e9maquillez", detail: "Retirez tout maquillage avec une eau micellaire pour laisser les pores respirer pendant l'effort" },
  { step: "Hydratez l\u00e9g\u00e8rement", detail: "Un gel hydratant l\u00e9ger, non commod\u00e8ne, pour prot\u00e9ger sans \u00e9touffer la peau" },
  { step: "SPF si ext\u00e9rieur", detail: "Cr\u00e8me solaire SPF 50 r\u00e9sistante \u00e0 la sueur, formule l\u00e9g\u00e8re non grasse" },
  { step: "Baume \u00e0 l\u00e8vres SPF", detail: "Les l\u00e8vres s\u00e8chent vite \u00e0 l'effort, prot\u00e9gez-les avec un baume SPF 15+" },
  { step: "D\u00e9odorant efficace", detail: "Formule anti-transpirante longue dur\u00e9e, appliqu\u00e9e sur peau s\u00e8che" },
];

const routinePost = [
  { step: "Nettoyez imm\u00e9diatement", detail: "Double nettoyage : eau micellaire + nettoyant doux pour \u00e9liminer sueur et s\u00e9bum" },
  { step: "Tonifiez", detail: "Lotion tonique \u00e0 l'acide salicylique pour resserrer les pores dilat\u00e9s par la chaleur" },
  { step: "S\u00e9rum antioxydant", detail: "Vitamine C ou niacinamide pour combattre le stress oxydatif de l'effort" },
  { step: "Hydratez en profondeur", detail: "Cr\u00e8me riche ou masque hydratant si la peau tire apr\u00e8s la douche" },
  { step: "Anti-irritation", detail: "Baume r\u00e9parateur sur les zones de frottement (cuisses, sous les bras)" },
];

const makeupSport = [
  { zone: "Teint", tip: "BB cr\u00e8me teint\u00e9e SPF ou cr\u00e8me hydratante teint\u00e9e l\u00e9g\u00e8re \u2014 jamais de fond de teint couvrant qui coule" },
  { zone: "Sourcils", tip: "Gel fixant waterproof pour maintenir la forme sans bavure m\u00eame en transpirant" },
  { zone: "L\u00e8vres", tip: "Baume teint\u00e9 nourrissant avec SPF, renouveler toutes les 90 min en ext\u00e9rieur" },
  { zone: "Cils", tip: "Mascara waterproof ou recourbe-cils seulement \u2014 pas de faux cils en salle" },
];

const coiffuresSport = [
  { name: "Queue de cheval haute", desc: "Le classique universel. Fixez avec un \u00e9lastique spiral\u00e9 qui ne casse pas les cheveux.", type: "Tous cheveux" },
  { name: "Tresses coll\u00e9es (cornrows)", desc: "Z\u00e9ro mouvement, z\u00e9ro distraction. Id\u00e9al pour le HIIT, la course et les sports d'impact.", type: "Cheveux textur\u00e9s" },
  { name: "Chignon bas serr\u00e9", desc: "Discret et \u00e9l\u00e9gant. Parfait pour le yoga et le pilates, ne g\u00eane pas en position allong\u00e9e.", type: "Cheveux longs" },
  { name: "Bandeau + cheveux libres", desc: "Le bandeau absorbe la sueur et maintient les m\u00e8ches. Look d\u00e9contract\u00e9 pour la marche et le stretching.", type: "Tous cheveux" },
  { name: "Double tresse lat\u00e9rale", desc: "R\u00e9partit le poids, ne tire pas, reste en place. Passe du studio \u00e0 la ville sans ajustement.", type: "Cheveux mi-longs \u00e0 longs" },
  { name: "Prot\u00e9ger sous un foulard", desc: "Apr\u00e8s la s\u00e9ance, enveloppez vos cheveux dans un foulard en satin pour \u00e9viter la casse et les frisottis.", type: "Rituel post-s\u00e9ance" },
];

// ─── ATHLEISURE & TRANSITION ─────────────────────────────────
const looksAthleisure = [
  { name: "Legging + chemise oversize + veste structur\u00e9e", vibe: "Bureau d\u00e9contract\u00e9 / brunch", tip: "Rentrez la chemise \u00e0 l'avant pour marquer la taille. Ajoutez des mocassins et un sac structur\u00e9.", level: "Classique" },
  { name: "Sweat crop + jupe midi + sneakers", vibe: "Week-end / sortie d\u00e9contract\u00e9e", tip: "Le contraste sportif/f\u00e9minin cr\u00e9e un look moderne. Ajoutez des boucles d'oreilles statement.", level: "Cr\u00e9atif" },
  { name: "Ensemble monochrome + trench", vibe: "Chic minimal / courses", tip: "Tout ton sur ton (gris, beige ou noir) avec un trench qui structure. Baskets blanches minimalistes.", level: "Minimal" },
  { name: "Brassi\u00e8re sport visible + blazer ouvert + jean large", vibe: "Mode / soir\u00e9e casual", tip: "La brassi\u00e8re devient un crop top. Le blazer habille le tout. Ajoutez cha\u00eene et sac pochette.", level: "Mode" },
];

const marquesDecryptage = [
  { name: "Gymshark", force: "Coupes flatteuses, communaut\u00e9", budget: "15 000 \u2013 40 000 FCFA", note: "Excellent rapport qualit\u00e9/prix pour d\u00e9buter" },
  { name: "Nike Dri-FIT", force: "Technologie \u00e9prouv\u00e9e, style iconique", budget: "20 000 \u2013 55 000 FCFA", note: "R\u00e9f\u00e9rence en mati\u00e8re de respirabilit\u00e9" },
  { name: "Lululemon", force: "Tissus premium, durabilit\u00e9 exceptionnelle", budget: "45 000 \u2013 85 000 FCFA", note: "Investissement long terme, tient des ann\u00e9es" },
  { name: "Decathlon", force: "Prix imbattable, gamme compl\u00e8te", budget: "5 000 \u2013 25 000 FCFA", note: "Id\u00e9al pour commencer ou compl\u00e9ter sa garde-robe" },
];

// ─── CATALOGUE 13 CAT\u00c9GORIES ─────────────────────────────────
const sportCategories = [
  { id: "vetements", emoji: "\uD83D\uDC55", name: "V\u00eatements de sport", subs: ["T-shirts sport", "D\u00e9bardeurs", "Shorts", "Leggings", "Joggings", "Sweats / hoodies", "Vestes de sport", "Brassi\u00e8res sport", "Ensembles sport", "Maillots"], color: "#10B981", count: 48, image: "https://images.unsplash.com/photo-1765146487144-56678f4ca6f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzcG9ydHN3ZWFyJTIwZWRpdG9yaWFsJTIwbW9kZXJuJTIwY29uZmlkZW50fGVufDF8fHx8MTc3MzgwMzQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "chaussures", emoji: "\uD83D\uDC5F", name: "Chaussures de sport", subs: ["Running", "Training (fitness)", "Football", "Basketball", "Tennis", "Randonn\u00e9e", "Chaussures multisport"], color: "#B86B5A", count: 35, image: "https://images.unsplash.com/photo-1655002812700-28f204cfa990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHJ1bm5pbmclMjBzaG9lcyUyMHNuZWFrZXJzJTIwZGlzcGxheSUyMG1vZGVybnxlbnwxfHx8fDE3NzM4MDM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "accessoires", emoji: "\uD83C\uDFBD", name: "Accessoires de sport", subs: ["Casquettes sport", "Bandeaux", "Gants de sport", "Chaussettes sport", "Serviettes sport", "Gourdes", "Sacs de sport"], color: "#C9A84C", count: 42, image: "https://images.unsplash.com/photo-1595909315417-2edd382a56dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMGd5bSUyMGR1ZmZlbCUyMGJhZyUyMGFjY2Vzc29yaWVzJTIwZmxhdGxheXxlbnwxfHx8fDE3NzM4MDM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "fitness", emoji: "\uD83C\uDFC3", name: "Fitness & entra\u00eenement", subs: ["Tapis de sport", "Halt\u00e8res", "\u00c9lastiques de r\u00e9sistance", "Cordes \u00e0 sauter", "Roues abdominales", "Ceintures de musculation"], color: "#EF4444", count: 28, image: "https://images.unsplash.com/photo-1759882609566-cb5a7eff6813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdW1iYmVsbHMlMjByZXNpc3RhbmNlJTIwYmFuZHMlMjBmaXRuZXNzJTIwZXF1aXBtZW50JTIwaG9tZXxlbnwxfHx8fDE3NzM4MDE0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "collectifs", emoji: "\u26BD", name: "Sports collectifs", subs: ["Football", "Basketball", "Handball", "Volleyball", "Ballons", "Maillots", "Prot\u00e8ge-tibias"], color: "#0047AB", count: 22, image: "https://images.unsplash.com/photo-1760508737418-a7add7ee3871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwZm9vdGJhbGwlMjBzb2NjZXIlMjBqZXJzZXklMjBzcG9ydCUyMHN0YWRpdW18ZW58MXx8fHwxNzczODAzNDcyfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "individuels", emoji: "\uD83C\uDFBE", name: "Sports individuels", subs: ["Tennis", "Course \u00e0 pied", "Cyclisme", "Natation", "Arts martiaux"], color: "#9333EA", count: 18, image: "https://images.unsplash.com/photo-1762793195518-f8e1bcd6c6d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwY3ljbGluZyUyMGJpa2UlMjBzcG9ydCUyMG91dGRvb3J8ZW58MXx8fHwxNzczODAzNDcxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "bienetre", emoji: "\uD83E\uDDD8", name: "Bien-\u00eatre & relaxation", subs: ["Yoga", "Pilates", "M\u00e9ditation", "Tapis", "Briques de yoga", "Sangles"], color: "#8FBC8F", count: 15, image: "https://images.unsplash.com/photo-1758599881299-f1ce7ba35371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWF0JTIwYmxvY2tzJTIwYWNjZXNzb3JpZXMlMjBwdXJwbGUlMjBzdHVkaW8lMjB6ZW58ZW58MXx8fHwxNzczODAzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "outdoor", emoji: "\uD83D\uDEB4", name: "Outdoor & plein air", subs: ["Randonn\u00e9e", "Camping", "Trekking", "Sacs \u00e0 dos", "Vestes outdoor", "Chaussures randonn\u00e9e"], color: "#556B2F", count: 20, image: "https://images.unsplash.com/photo-1728296943774-8745342c7e37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBoaWtpbmclMjBuYXR1cmUlMjBiYWNrcGFjayUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzM4MDM0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "combat", emoji: "\uD83E\uDD4A", name: "Sports de combat", subs: ["Boxe", "MMA", "Karat\u00e9", "Taekwondo", "Gants", "Prot\u00e8ge-dents", "Tenues"], color: "#DC143C", count: 16, image: "https://images.unsplash.com/photo-1602067709055-e7fea19ddd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBib3hpbmclMjB0cmFpbmluZyUyMGd5bSUyMHBvd2VyZnVsfGVufDF8fHx8MTc3MzgwMzQ3MHww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "enfants", emoji: "\uD83D\uDC76", name: "Sport enfants", subs: ["V\u00eatements sport enfants", "Chaussures sport enfants", "Accessoires sport enfants"], color: "#D4568A", count: 24, image: "https://images.unsplash.com/photo-1761510192987-9cf515022e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwa2lkcyUyMGNoaWxkcmVuJTIwcGxheWluZyUyMHNwb3J0JTIwaGFwcHklMjBvdXRkb29yfGVufDF8fHx8MTc3MzgwMzQ3MXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "equipements", emoji: "\uD83C\uDFAF", name: "\u00c9quipements sp\u00e9cialis\u00e9s", subs: ["Protections (genoux, coudes)", "Casques", "Ceintures", "Lunettes sport"], color: "#6B6355", count: 12, image: "https://images.unsplash.com/photo-1643508298855-44b52d7a2791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMGhlbG1ldCUyMGtuZWUlMjBwYWRzJTIwcHJvdGVjdGl2ZSUyMGVxdWlwbWVudCUyMGdlYXJ8ZW58MXx8fHwxNzczODAzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "usage", emoji: "\uD83C\uDFC6", name: "Par usage", subs: ["Sport amateur", "Sport professionnel", "Entra\u00eenement \u00e0 domicile", "Comp\u00e9tition"], color: "#C9A84C", count: 0, image: "https://images.unsplash.com/photo-1607962252830-5d8891933517?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBydW5uaW5nJTIwYXRobGV0ZSUyMG91dGRvb3IlMjBmaXRuZXNzfGVufDF8fHx8MTc3MzgwMzQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "tendances", emoji: "\uD83C\uDF1F", name: "Tendances", subs: ["Athleisure (sport + mode)", "Vintage sport", "Streetwear sportif", "Seconde main premium"], color: "#E91E8C", count: 0, image: "https://images.unsplash.com/photo-1767954928736-8f2bb8c99b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwYXRobGVpc3VyZSUyMHN0cmVldCUyMHN0eWxlJTIwdXJiYW4lMjBzcG9ydHl8ZW58MXx8fHwxNzczODAzNDcwfDA&ixlib=rb-4.1.0&q=80&w=1080" },
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const featuredSportProducts = [
  { id: 31, name: "Legging Compression Taille Haute", brand: "AfroFit", price: 28000, oldPrice: 35000, rating: 4.8, reviews: 312, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1080&q=80", badge: "Best-seller", color: "#10B981" },
  { id: 32, name: "Brassi\u00e8re Maintien Fort Impact", brand: "AfroFit", price: 22000, rating: 4.9, reviews: 278, image: "https://images.unsplash.com/photo-1628970929344-2159ea6eb124?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc3BvcnRzJTIwYnJhJTIwd29ya291dCUyMGZpdG5lc3MlMjBzdHJvbmd8ZW58MXx8fHwxNzczODAzNDc1fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Top ventes", color: "#E91E8C" },
  { id: 33, name: "Running Amorti Pro", brand: "Dakar Run", price: 42000, oldPrice: 52000, rating: 4.7, reviews: 198, image: "https://images.unsplash.com/photo-1655002812700-28f204cfa990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHJ1bm5pbmclMjBzaG9lcyUyMHNuZWFrZXJzJTIwZGlzcGxheSUyMG1vZGVybnxlbnwxfHx8fDE3NzM4MDM0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "-19%", color: "#EF4444" },
  { id: 34, name: "Ensemble Sport 2 Pi\u00e8ces Harmony", brand: "AfroFit", price: 38000, rating: 4.8, reviews: 156, image: "https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc3BvcnQlMjBlbnNlbWJsZSUyMHR3byUyMHBpZWNlJTIwYWN0aXZld2VhcnxlbnwxfHx8fDE3NzM4MDM0NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Nouveau", color: "#C9A84C" },
  { id: 36, name: "Kit Yoga Premium Complet", brand: "Zen Afrique", price: 32000, rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1758599881299-f1ce7ba35371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWF0JTIwYmxvY2tzJTIwYWNjZXNzb3JpZXMlMjBwdXJwbGUlMjBzdHVkaW8lMjB6ZW58ZW58MXx8fHwxNzczODAzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Kit complet", color: "#9333EA" },
  { id: 40, name: "Gants de Boxe Pro 12 oz", brand: "Afri Fight Club", price: 28000, rating: 4.7, reviews: 134, image: "https://images.unsplash.com/photo-1602067709055-e7fea19ddd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBib3hpbmclMjB0cmFpbmluZyUyMGd5bSUyMHBvd2VyZnVsfGVufDF8fHx8MTc3MzgwMzQ3MHww&ixlib=rb-4.1.0&q=80&w=1080", badge: "Combat", color: "#DC143C" },
  { id: 39, name: "Chaussures Randonn\u00e9e Trek Pro", brand: "Sahel Outdoor", price: 48000, rating: 4.8, reviews: 76, image: "https://images.unsplash.com/photo-1728296943774-8745342c7e37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBoaWtpbmclMjBuYXR1cmUlMjBiYWNrcGFjayUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzM4MDM0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Outdoor", color: "#556B2F" },
  { id: 41, name: "Ensemble Sport Enfant Runner", brand: "AfriKids Sport", price: 15000, rating: 4.8, reviews: 215, image: "https://images.unsplash.com/photo-1761510192987-9cf515022e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwa2lkcyUyMGNoaWxkcmVuJTIwcGxheWluZyUyMHNwb3J0JTIwaGFwcHklMjBvdXRkb29yfGVufDF8fHx8MTc3MzgwMzQ3MXww&ixlib=rb-4.1.0&q=80&w=1080", badge: "Kids", color: "#D4568A" },
];

// ─── HELPERS ─────────────────────────────────────────────────
function SectionLabel({ accent, label, title, subtitle }: { accent: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <EditableSection pageId="sport" slotId="hero" />
      <div className="w-10 h-[2px]" style={{ backgroundColor: accent }} />
      <div>
        <span className="uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>{label}</span>
        <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", color: "#1A1A1A" }}>{title}</h2>
        {subtitle && <p className="text-[#6B6355] m-0 mt-1" style={{ fontSize: "13px" }}>{subtitle}</p>}
      </div>
    </div>
  );
}

function SectionCenter({ accent, label, title, subtitle }: { accent: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <span className="uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>{label}</span>
      <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>{title}</h2>
      {subtitle && <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{subtitle}</p>}
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────
export function Sport() {
  const [activePiece, setActivePiece] = React.useState(0);
  const [showAllLooks, setShowAllLooks] = React.useState(false);

  return (
    <div>
      {/* BREADCRUMB */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Sport</span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Sport & fitness" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-36 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#10B981" }}>Sport & Bien-&ecirc;tre</span>
              <span className="px-3 py-1.5 text-white/50 uppercase tracking-[0.15em] border border-white/10" style={{ fontSize: "9px", fontWeight: 700 }}>Guide complet</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 6vw, 54px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Performance, confort & allure
            </h1>
            <p className="text-white/45 mb-10 max-w-lg m-0" style={{ fontSize: "15px", lineHeight: 1.9 }}>
              Tenues techniques, chaussures adapt&eacute;es, soins peau et cheveux, looks athleisure&hellip; tout pour que le sport devienne un rituel qui soutient votre &eacute;nergie, votre posture et votre confiance.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Tenues", "Chaussures", "Beaut\u00e9 & soin", "Athleisure", "Organisation", "Catalogue"].map((s, i) => (
                <a key={s} href={`#sport-${i}`} className="px-4 py-2 text-white/60 border border-white/10 hover:border-[#10B981] hover:text-[#10B981] transition-all uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{s}</a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          1 · TENUES DE SPORT
          ═══════════════════════════════════════════════════════════ */}
      <section id="sport-0" className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabel accent="#10B981" label="Tenues" title="Choisir les bonnes pi&egrave;ces" subtitle="Coupes, mati&egrave;res, maintien et respirabilit&eacute; selon l'activit&eacute;" />

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 mb-16">
            {/* Selector */}
            <div className="space-y-2">
              {tenuesPieces.map((tp, i) => (
                <button key={tp.name} onClick={() => setActivePiece(i)}
                  className={`w-full text-left p-4 border transition-all ${activePiece === i ? "border-[#10B981] bg-[#F0FDF9]" : "border-black/5 hover:border-black/15"}`}>
                  <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{tp.name}</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>{tp.desc}</div>
                </button>
              ))}
            </div>

            {/* Detail */}
            <motion.div key={activePiece} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-6">
                <div>
                  <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>
                    {tenuesPieces[activePiece].name}
                  </h3>
                  <div className="space-y-3 mb-6">
                    {tenuesPieces[activePiece].types.map((t) => (
                      <div key={t.type} className="p-4 bg-[#FAF8F5] border border-black/5">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{t.type}</h4>
                          <span className="text-[#10B981]" style={{ fontSize: "10px", fontWeight: 700 }}>{t.price}</span>
                        </div>
                        <span className="text-[#B86B5A] uppercase tracking-[0.08em] block mb-1" style={{ fontSize: "9px", fontWeight: 700 }}>{t.use}</span>
                        <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.benefit}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-[#F0FDF9] border border-[#10B981]/15">
                    <Lightbulb size={14} className="text-[#10B981] mb-2" />
                    <ul className="m-0 p-0 list-none space-y-1.5">
                      {tenuesPieces[activePiece].tips.map((tip, ti) => (
                        <li key={ti} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                          <Check size={12} className="text-[#10B981] shrink-0 mt-0.5" /><span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="relative h-[350px] md:h-full overflow-hidden">
                  <ImageWithFallback src={activePiece === 0 ? img.leggings : activePiece === 1 ? img.yoga : img.stretch} alt={tenuesPieces[activePiece].name} className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Couleurs & silhouette */}
          <div className="pt-12 border-t border-black/5">
            <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Couleurs, imprim&eacute;s & silhouette</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {colorSilhouette.map((cs, i) => (
                <motion.div key={cs.rule} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="p-5 bg-[#FAF8F5] border border-black/5">
                  <Palette size={16} className="text-[#10B981] mb-2" />
                  <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{cs.rule}</h4>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{cs.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2 · CHAUSSURES & ACCESSOIRES
          ═══════════════════════════════════════════════════════════ */}
      <section id="sport-1" className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionLabel accent="#B86B5A" label="&Eacute;quipement" title="Chaussures & accessoires essentiels" subtitle="Choisir la bonne paire et les indispensables qui changent l'exp&eacute;rience" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 mb-16">
            <div>
              <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Guide chaussures par activit&eacute;</h3>
              <div className="space-y-3">
                {shoeGuide.map((s, i) => (
                  <motion.div key={s.activity} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="p-4 bg-white border border-black/5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{s.activity}</h4>
                      <span className="text-[#10B981]" style={{ fontSize: "10px", fontWeight: 700 }}>{s.budget}</span>
                    </div>
                    <p className="text-[#6B6355] m-0 mb-1" style={{ fontSize: "12px" }}>{s.feature}</p>
                    <span className="text-[#B86B5A]" style={{ fontSize: "11px", fontStyle: "italic" }}>{s.tip}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative h-[400px] lg:h-auto overflow-hidden">
              <ImageWithFallback src={img.shoes} alt="Chaussures de sport" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3">
                <p className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", fontStyle: "italic" }}>
                  Une paire adapt&eacute;e &agrave; votre activit&eacute; prot&egrave;ge vos articulations et am&eacute;liore la performance de 15 &agrave; 20%.
                </p>
              </div>
            </div>
          </div>

          {/* Essentiels */}
          <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Les essentiels du sac de sport</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {essentiels.map((e, i) => (
              <motion.div key={e.item} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white border border-black/5 p-5 flex items-start gap-3">
                <Package size={18} className="text-[#B86B5A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{e.item}</h4>
                  <p className="text-[#6B6355] m-0 mb-1" style={{ fontSize: "12px", lineHeight: 1.6 }}>{e.why}</p>
                  <span className="text-[#10B981]" style={{ fontSize: "10px", fontWeight: 700 }}>{e.budget}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Organisation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Mini garde-robe sport id&eacute;ale</h3>
              <div className="space-y-2">
                {miniGardeRobe.map((g, i) => (
                  <div key={g.piece} className="flex items-start gap-3 p-3 bg-white border border-black/5">
                    <div className="w-6 h-6 rounded-full bg-[#10B981]/10 flex items-center justify-center shrink-0">
                      <span className="text-[#10B981]" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700 }}>{g.piece}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{g.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Organisation & entretien</h3>
              <div className="space-y-2 mb-6">
                {orgaTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-white border border-black/5">
                    <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{tip}</p>
                  </div>
                ))}
              </div>
              <div className="relative h-[200px] overflow-hidden">
                <ImageWithFallback src={img.bag} alt="Sac de sport" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3 · BEAUT\u00c9 & SOIN SPORT
          ═══════════════════════════════════════════════════════════ */}
      <section id="sport-2" className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Beaut&eacute; & Soin</span>
            <h2 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>Peau, cheveux & maquillage sport</h2>
            <p className="text-white/40 max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>
              Routines adapt&eacute;es &agrave; l'effort, protection, r&eacute;cup&eacute;ration et coiffures pratiques
            </p>
          </div>

          {/* Routines pr\u00e9/post */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Timer size={16} className="text-[#10B981]" />
                <h3 className="m-0 text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Routine pr&eacute;-entra&icirc;nement</h3>
              </div>
              <div className="space-y-3">
                {routinePre.map((r, i) => (
                  <motion.div key={r.step} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 bg-white/5 border border-white/10 p-4">
                    <div className="w-7 h-7 rounded-full bg-[#10B981]/20 flex items-center justify-center shrink-0">
                      <span className="text-[#10B981]" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                    </div>
                    <div>
                      <span className="text-white block mb-0.5" style={{ fontSize: "13px", fontWeight: 700 }}>{r.step}</span>
                      <span className="text-white/50" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.detail}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Sparkles size={16} className="text-[#D4B68A]" />
                <h3 className="m-0 text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Routine post-entra&icirc;nement</h3>
              </div>
              <div className="space-y-3">
                {routinePost.map((r, i) => (
                  <motion.div key={r.step} initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 bg-white/5 border border-white/10 p-4">
                    <div className="w-7 h-7 rounded-full bg-[#D4B68A]/20 flex items-center justify-center shrink-0">
                      <span className="text-[#D4B68A]" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                    </div>
                    <div>
                      <span className="text-white block mb-0.5" style={{ fontSize: "13px", fontWeight: 700 }}>{r.step}</span>
                      <span className="text-white/50" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.detail}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Maquillage sport */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 mb-12">
            <div>
              <h3 className="m-0 mb-5 text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Maquillage discret adapt&eacute; &agrave; l'effort</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {makeupSport.map((m) => (
                  <div key={m.zone} className="bg-white/5 border border-white/10 p-4">
                    <h4 className="m-0 mb-1 text-[#D4B68A]" style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{m.zone}</h4>
                    <p className="text-white/55 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{m.tip}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[280px] lg:h-auto overflow-hidden">
              <ImageWithFallback src={img.skincare} alt="Soin post-sport" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>

          {/* Coiffures sport */}
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
            <div className="relative h-[300px] lg:h-auto overflow-hidden">
              <ImageWithFallback src={img.hair} alt="Coiffures sport" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div>
              <h3 className="m-0 mb-5 text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Coiffures pratiques & protection des cheveux</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {coiffuresSport.map((c) => (
                  <div key={c.name} className="bg-white/5 border border-white/10 p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="m-0 text-white" style={{ fontSize: "13px", fontWeight: 700 }}>{c.name}</h4>
                      <span className="text-[#10B981] uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700 }}>{c.type}</span>
                    </div>
                    <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4 · ATHLEISURE & TRANSITION
          ═══════════════════════════════════════════════════════════ */}
      <section id="sport-3" className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionCenter accent="#C9A84C" label="Athleisure" title="Du studio &agrave; la ville" subtitle="Comment transformer une tenue sportive en look urbain &eacute;l&eacute;gant" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 mb-16">
            <div className="space-y-4">
              {looksAthleisure.map((look, i) => (
                <motion.div key={look.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="p-5 bg-[#FAF8F5] border border-black/5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{look.name}</h4>
                    <span className="px-2 py-0.5 text-[#C9A84C] border border-[#C9A84C]/20 uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700 }}>{look.level}</span>
                  </div>
                  <span className="text-[#B86B5A] uppercase tracking-[0.08em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{look.vibe}</span>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{look.tip}</p>
                </motion.div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="relative h-[300px] overflow-hidden">
                <ImageWithFallback src={img.athleisure} alt="Look athleisure" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3">
                  <p className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", fontStyle: "italic" }}>
                    L'athleisure n'est pas du sport &laquo; d&eacute;guis&eacute; &raquo; : c'est un vrai style qui emprunte au sportswear sa fonctionnalit&eacute; et l'&eacute;l&egrave;ve avec des pi&egrave;ces structur&eacute;es.
                  </p>
                </div>
              </div>
              <div className="relative h-[300px] overflow-hidden">
                <ImageWithFallback src={img.stretch} alt="Post-s\u00e9ance" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Marques */}
          <div className="pt-12 border-t border-black/5" id="sport-4">
            <h3 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>D&eacute;cryptage marques & qualit&eacute;/prix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {marquesDecryptage.map((m, i) => (
                <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="p-5 bg-[#FAF8F5] border border-black/5">
                  <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{m.name}</h4>
                  <span className="text-[#10B981] block mb-2" style={{ fontSize: "11px", fontWeight: 700 }}>{m.budget}</span>
                  <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.6 }}><strong>Force :</strong> {m.force}</p>
                  <span className="text-[#B86B5A]" style={{ fontSize: "11px", fontStyle: "italic" }}>{m.note}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          5 · CATALOGUE SPORT — 13 CAT\u00c9GORIES
          ═══════════════════════════════════════════════════════════ */}
      <section id="sport-5" className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <SectionCenter accent="#10B981" label="Catalogue" title="13 cat&eacute;gories sport" subtitle="V&ecirc;tements, chaussures, &eacute;quipements, bien-&ecirc;tre, combat, outdoor et plus encore" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16">
            {sportCategories.map((cat, i) => (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="group bg-white border border-black/5 overflow-hidden hover:shadow-md transition-all cursor-pointer">
                <div className="relative h-[140px] overflow-hidden">
                  <ImageWithFallback src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 left-3 text-xl">{cat.emoji}</span>
                  {cat.count > 0 && <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 text-[#1A1A1A]" style={{ fontSize: "9px", fontWeight: 700 }}>{cat.count} articles</span>}
                  <h3 className="absolute bottom-3 left-3 right-3 text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.2 }}>{cat.name}</h3>
                </div>
                <div className="p-3">
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subs.slice(0, 5).map(sub => (
                      <span key={sub} className="px-2 py-0.5 bg-[#FAF8F5] text-[#6B6355] border border-black/5" style={{ fontSize: "9px" }}>{sub}</span>
                    ))}
                    {cat.subs.length > 5 && <span className="px-2 py-0.5 text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>+{cat.subs.length - 5}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Produits phares */}
          <SectionCenter accent="#C9A84C" label="S&eacute;lection" title="Nos mod&egrave;les phares" subtitle="Les pi&egrave;ces sport s&eacute;lectionn&eacute;es par la r&eacute;daction IPPOO" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredSportProducts.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                <Link to={`/produit/${item.id}`} className="block">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.color }}>{item.badge}</span>
                  </div>
                  <div className="p-4">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px" }}>{item.brand}</span>
                    <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#10B981] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{item.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }, (_, si) => (<Star key={si} size={10} className={si < Math.floor(item.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />))}
                      <span className="text-[#6B6355] ml-1" style={{ fontSize: "10px" }}>({item.reviews})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                      {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "11px" }}>{formatFCFA(item.oldPrice)}</span>}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA FINAL
          ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Dumbbell size={32} className="text-[#10B981] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Pr&ecirc;te &agrave; bouger avec style ?
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            D&eacute;couvrez notre s&eacute;lection de tenues techniques et d'accessoires sport dans le catalogue IPPOO.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/catalogue" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Catalogue activewear <ArrowRight size={14} />
            </Link>
            <Link to="/forme" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Guide Forme <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <StripCTA
        text="Sportswear africain &mdash; leggings, brassi&egrave;res, sneakers et accessoires"
        buttonText="Voir la collection"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ShopCatalogSection shopSlug="sport" />

      <BannerCTA
        variant="dark"
        title="Votre programme sport &amp; style personnalis&eacute;"
        subtitle="Tenues d'entra&icirc;nement, looks athleisure et conseils nutrition &mdash; tout pour une femme active et &eacute;l&eacute;gante."
        buttonText="D&eacute;couvrir nos guides"
        buttonLink="/blog"
        secondaryText="Voir le catalogue sport"
        secondaryLink="/catalogue"
      />
    </div>
  );
}