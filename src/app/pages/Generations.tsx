import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowRight, Users, Clock, Star, TrendingUp, Heart, Sparkles, Eye,
  Lightbulb, ChevronRight, Crown, Gem, Shirt, Palette, Scissors,
  Sun, Briefcase, Baby, Dumbbell, RefreshCw, Layers, CheckCircle,
  Zap, Target, BookOpen, Flower2, Shield,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ═══════════════════════════════════════════════════════════════
   IMAGES
   ═══════════════════════════════════════════════════════════════ */
const img = {
  hero: "https://images.unsplash.com/photo-1694286080811-e5e416f4fdb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tZW4lMjBtdWx0aWdlbmVyYXRpb25hbCUyMGZhbWlseSUyMHBvcnRyYWl0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4MTAwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  professional: "https://images.unsplash.com/photo-1686628101920-990fec5e6fbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFmcmljYW4lMjB3b21hbiUyMHByb2Zlc3Npb25hbCUyMGJ1c2luZXNzJTIwb3V0Zml0JTIwb2ZmaWNlfGVufDF8fHx8MTc3MzgxMDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  maternity: "https://images.unsplash.com/photo-1700912679829-bd525d1724a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJlZ25hbnQlMjB3b21hbiUyMGVsZWdhbnQlMjBtYXRlcm5pdHklMjBkcmVzcyUyMHN0eWxlfGVufDF8fHx8MTc3MzgxMDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mature: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBhZnJpY2FuJTIwd29tYW4lMjBtYXR1cmUlMjBzb3BoaXN0aWNhdGVkJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4MTAwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  power: "https://images.unsplash.com/photo-1769107621516-2f3792dabf6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXJlZXIlMjBwb3dlciUyMHN1aXQlMjBwcm9mZXNzaW9uYWwlMjBlbXBvd2VyZWR8ZW58MXx8fHwxNzczODEwMDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  skincare: "https://images.unsplash.com/photo-1769696843434-0b3fa51e5209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzZWxmJTIwY2FyZSUyMHNraW5jYXJlJTIwYmVhdXR5JTIwcm91dGluZSUyMGdsb3d8ZW58MXx8fHwxNzczODEwMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1765146488707-28ca911a2953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJsYWNrJTIwd29tYW4lMjBzdHJlZXR3ZWFyJTIwdHJlbmR5JTIwdXJiYW4lMjBMYWdvcyUyMHN0eWxlfGVufDF8fHx8MTc3MzgxMDA3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vintage: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB2aW50YWdlJTIwcmV0cm8lMjBmYXNoaW9uJTIwZ2xhbW91ciUyMGVsZWdhbnR8ZW58MXx8fHwxNzczODEwMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  minimalist: "https://images.unsplash.com/photo-1663044023988-6682a5e55a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtaW5pbWFsaXN0JTIwY2Fwc3VsZSUyMHdhcmRyb2JlJTIwbmV1dHJhbCUyMHRvbmVzfGVufDF8fHx8MTc3MzgxMDA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  grandmother: "https://images.unsplash.com/photo-1559154352-06e29e1e11aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZ3JhbmRtb3RoZXIlMjBlbGVnYW50JTIwdHJhZGl0aW9uYWwlMjBib3Vib3UlMjBkaWduaWZpZWR8ZW58MXx8fHwxNzczODEwMDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mirror: "https://images.unsplash.com/photo-1728296944282-b63727064e15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtaXJyb3IlMjBjb25maWRlbnQlMjByZWZsZWN0aW9uJTIwbW9ybmluZyUyMHN0eWxlfGVufDF8fHx8MTc3MzgxMDA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1720944518547-93ae4d5f90b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhY2Nlc3NvcmllcyUyMGpld2VscnklMjBnb2xkJTIwc3RhdGVtZW50JTIwZWFycmluZ3N8ZW58MXx8fHwxNzczODEwMDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  event: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3ZWRkaW5nJTIwZ3Vlc3QlMjBldmVudCUyMG91dGZpdCUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MzgxMDA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  braids: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=1080&q=80",
  sport: "https://images.unsplash.com/photo-1635863840074-4f967862da03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3b3Jrb3V0JTIwZml0bmVzcyUyMGFjdGl2ZXdlYXIlMjBzcG9ydHl8ZW58MXx8fHwxNzczODEwMDc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  luxury: "https://images.unsplash.com/photo-1757140448109-2f9c9f59ab7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBsdXh1cnklMjBoYW5kYmFnJTIwc2hvcHBpbmclMjBwcmVtaXVtJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4MTAwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

/* ═══════════════════════════════════════════════════════════════
   DATA : Étapes de vie
   ═══════════════════════════════════════════════════════════════ */
const etapesVie = [
  {
    id: 1, title: "Entrée dans la vie pro", subtitle: "22-28 ans &middot; Premiers pas, grande allure",
    icon: Briefcase, color: "#0066FF", image: img.professional,
    desc: "Construire une garde-robe professionnelle sans se ruiner : les basiques qui crédibilisent, les coupes qui structurent la silhouette, et les petits détails qui créent une première impression mémorable.",
    essentials: ["Blazer structuré coupe droite", "Pantalon tailleur fluide", "Chemise en coton égyptien", "Escarpins confortables", "Sac cabas professionnel"],
    conseil: "Investissez dans 5 pièces fondatrices de qualité plutôt que 20 pièces jetables. Un blazer bien coupé transforme n'importe quel look basique en tenue de pouvoir.",
  },
  {
    id: 2, title: "Maternité &amp; renouveau", subtitle: "Un corps qui change, un style qui s'adapte",
    icon: Baby, color: "#D4568A", image: img.maternity,
    desc: "Rester élégante pendant et après la grossesse. Des coupes qui accompagnent le corps, des matières douces, et des pièces polyvalentes qui transitionnent de la maternité au post-partum avec grâce.",
    essentials: ["Robe portefeuille extensible", "Blazer oversize non-boutonné", "Legging confort premium", "Tunique en wax fluide", "Ballerines pliables"],
    conseil: "Privilégiez les pièces à taille empire et les tissus extensibles qui accompagnent chaque trimestre sans serrer. Le wrap dress est votre meilleur allié.",
  },
  {
    id: 3, title: "Montée en gamme", subtitle: "35-45 ans &middot; Affirmer, élever, rayonner",
    icon: Crown, color: "#C9A84C", image: img.luxury,
    desc: "Le moment de passer à des pièces plus qualitatives, d'investir dans des matières nobles et de créer une impression premium. Moins de quantité, plus de présence.",
    essentials: ["Trench en coton gabardine", "Pull cachemire col V", "Sac en cuir signé", "Montre élégante", "Escarpins en cuir italien"],
    conseil: "Règle du coût par port : un manteau à 150 000 FCFA porté 200 fois revient moins cher qu'un manteau à 15 000 FCFA porté 10 fois.",
  },
  {
    id: 4, title: "Évolution du corps", subtitle: "Accepter, sublimer, redéfinir",
    icon: RefreshCw, color: "#B86B5A", image: img.mature,
    desc: "Le corps évolue : les coupes qui valorisaient hier ne fonctionnent plus forcément aujourd'hui. Trouver de nouvelles silhouettes qui flattent, oser de nouvelles coupes, et redécouvrir son allure.",
    essentials: ["Robe droite mi-mollet", "Veste à basque structurée", "Pantalon palazzo fluide", "Top drapé en jersey", "Foulard en soie multiusage"],
    conseil: "Le drapé est votre meilleur allié : il épouse sans serrer, il crée du mouvement et il donne une allure naturellement élégante à tout âge.",
  },
  {
    id: 5, title: "Transition de carrière", subtitle: "Nouvelle étape, nouvelle image",
    icon: Target, color: "#10B981", image: img.power,
    desc: "Changer de secteur, prendre des responsabilités ou lancer son activité : chaque pivot professionnel mérite une mise à jour vestimentaire qui reflète la nouvelle ambition.",
    essentials: ["Costume féminin sur-mesure", "Chemise en soie", "Sac document en cuir", "Chaussures bicolores", "Bijou signature or mat"],
    conseil: "Votre nouveau rôle mérite une garde-robe à la hauteur. Faites un tri radical et réinvestissez dans 10 pièces qui incarnent la version professionnelle que vous devenez.",
  },
  {
    id: 6, title: "Période de reconstruction", subtitle: "Renaître, se redécouvrir",
    icon: Flower2, color: "#9333EA", image: img.mirror,
    desc: "Après une rupture, un deuil ou une épreuve, le vêtement peut devenir un outil de reconstruction. Retrouver le plaisir de s'habiller, expérimenter de nouveaux codes, se réinventer.",
    essentials: ["Pièce coup de coeur émotionnelle", "Couleur vive interdite jusque-là", "Coupe audacieuse inédite", "Accessoire porte-bonheur", "Parfum de renouveau"],
    conseil: "Autorisez-vous une pièce que l'ancienne version de vous n'aurait jamais portée. Le vêtement est un langage : changez de récit, changez de silhouette.",
  },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Esthétiques générationnelles
   ═══════════════════════════════════════════════════════════════ */
const esthetiques = [
  {
    id: 1, name: "Minimalisme épuré", era: "Influence millennial &amp; contemporaine",
    image: img.minimalist, color: "#1A1A1A",
    desc: "Moins mais mieux. Le capsule wardrobe africain : 25 pièces pour 100 looks. Tons neutres, coupes parfaites, zéro superflu.",
    cles: ["Palette neutre : ivoire, camel, noir, terracotta", "Coupes architecturales, zéro imprimé", "Qualité des matières avant tout", "Accessoires discrets mais précieux"],
    comment: "Adoptez 3 couleurs de base et construisez autour. Un wax unique en accessoire suffit à signer l'ensemble.",
  },
  {
    id: 2, name: "Streetwear afro-urbain", era: "Gen Z &amp; culture des réseaux",
    image: img.street, color: "#0066FF",
    desc: "Lagos, Accra, Dakar : le street style africain explose. Oversize, sneakers, vintage mix et audace chromatique.",
    cles: ["Proportions oversize assumées", "Mix vintage + pièces neuves", "Sneakers comme élément signature", "Couleurs vives et associations improbables"],
    comment: "Le secret du street style réussi : un seul élément fort par look. Si le haut est XXL, le bas est ajusté.",
  },
  {
    id: 3, name: "Glamour africain", era: "Héritage des aînées &amp; cérémonies",
    image: img.vintage, color: "#C9A84C",
    desc: "Grand boubou, bijoux imposants, wax luxueux. L'élégance cérémonielle revisitée pour le quotidien.",
    cles: ["Tissus nobles : bazin riche, soie, brocart", "Bijoux statement hérités ou inspirés", "Couleurs profondes : bordeaux, émeraude, or", "Volume maîtrisé et port altier"],
    comment: "Intégrez une seule pièce glamour dans un look sobre : une étole en bazin sur un jean, des boucles ancestrales avec un t-shirt blanc.",
  },
  {
    id: 4, name: "Vintage récupéré", era: "Mouvement friperie &amp; mode durable",
    image: img.grandmother, color: "#B86B5A",
    desc: "Chiner, recycler, customiser. Les pièces de seconde main ont une âme que le neuf n'a pas.",
    cles: ["Friperies et marchés de seconde main", "Customisation et upcycling créatif", "Pièces uniques introuvables", "Histoires et mémoire textile"],
    comment: "La règle d'or du vintage : une seule pièce vintage par look, le reste en contemporain, pour éviter l'effet déguisement.",
  },
  {
    id: 5, name: "Athleisure élégant", era: "Bien-être &amp; performance",
    image: img.sport, color: "#10B981",
    desc: "Du yoga au brunch, du sport au bureau. Les frontières s'effacent entre vêtement de sport et tenue du jour.",
    cles: ["Matières techniques mais élégantes", "Sneakers premium comme pièce maîtresse", "Leggings portables en ville", "Superpositions sport-chic"],
    comment: "La clé : évitez le total look sportif en ville. Un legging premium + blazer + sneakers blanches = le bon équilibre.",
  },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Garde-robe par tranche de vie
   ═══════════════════════════════════════════════════════════════ */
const gardeRobes = [
  {
    tranche: "20-30 ans", subtitle: "Construire &amp; expérimenter", color: "#0066FF", image: img.street,
    philosophie: "C'est le moment d'explorer, de tester des styles et de définir sa signature. Peu de budget mais beaucoup d'audace.",
    pieces: [
      { nom: "Jean taille haute bien coupé", budget: "15 000 FCFA", priorite: "Essentiel" },
      { nom: "Blazer oversize", budget: "25 000 FCFA", priorite: "Essentiel" },
      { nom: "Sneakers blanches premium", budget: "35 000 FCFA", priorite: "Investissement" },
      { nom: "Robe wax polyvalente", budget: "20 000 FCFA", priorite: "Signature" },
      { nom: "Sac bandoulière en cuir", budget: "30 000 FCFA", priorite: "Investissement" },
    ],
  },
  {
    tranche: "30-40 ans", subtitle: "Affirmer &amp; investir", color: "#B86B5A", image: img.professional,
    philosophie: "On sait ce qu'on aime, on investit dans la qualité. Capsule wardrobe évolutive, pièces durables, image cohérente.",
    pieces: [
      { nom: "Tailleur féminin sur-mesure", budget: "85 000 FCFA", priorite: "Investissement" },
      { nom: "Trench classique", budget: "65 000 FCFA", priorite: "Essentiel" },
      { nom: "Escarpins en cuir italien", budget: "55 000 FCFA", priorite: "Investissement" },
      { nom: "Sac cabas en cuir pleine fleur", budget: "75 000 FCFA", priorite: "Signature" },
      { nom: "Pull cachemire col V", budget: "45 000 FCFA", priorite: "Essentiel" },
    ],
  },
  {
    tranche: "40-55 ans", subtitle: "Raffiner &amp; sublimer", color: "#C9A84C", image: img.luxury,
    philosophie: "L'âge de la confiance. On connaît ses couleurs, ses coupes, ses matières. Chaque pièce est choisie avec intention.",
    pieces: [
      { nom: "Manteau en laine vierge", budget: "120 000 FCFA", priorite: "Investissement" },
      { nom: "Robe midi en soie", budget: "95 000 FCFA", priorite: "Signature" },
      { nom: "Bijoux en or signés", budget: "150 000 FCFA", priorite: "Héritage" },
      { nom: "Foulard Hermès ou artisanal luxe", budget: "80 000 FCFA", priorite: "Signature" },
      { nom: "Chaussures sur-mesure", budget: "100 000 FCFA", priorite: "Investissement" },
    ],
  },
  {
    tranche: "55+ ans", subtitle: "Transmettre &amp; illuminer", color: "#9333EA", image: img.grandmother,
    philosophie: "L'élégance n'a pas de date de péremption. On ose les couleurs, on assume le volume, on devient sa propre référence.",
    pieces: [
      { nom: "Grand boubou en bazin riche", budget: "90 000 FCFA", priorite: "Signature" },
      { nom: "Ensemble en soie de Korhogo", budget: "110 000 FCFA", priorite: "Héritage" },
      { nom: "Bijoux de famille modernisés", budget: "Variable", priorite: "Héritage" },
      { nom: "Sandales orfévrées confortables", budget: "45 000 FCFA", priorite: "Essentiel" },
      { nom: "Châle cachemire aux couleurs vives", budget: "70 000 FCFA", priorite: "Essentiel" },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Mode &amp; Beauté
   ═══════════════════════════════════════════════════════════════ */
const beauteConseils = [
  {
    cat: "Maquillage", icon: Palette, color: "#D4568A", image: img.jewelry,
    items: [
      { age: "20-30 ans", conseil: "Base légère, gloss et mascara. Laissez la peau respirer et mettez en valeur le teint naturel." },
      { age: "30-40 ans", conseil: "Fond de teint hydratant, contouring subtil, rouge à lèvres signature. Définir sans surcharger." },
      { age: "40-55 ans", conseil: "Textures crème plutôt que poudre, illuminateur sur les pommettes, teintes chaudes et lumineuses." },
      { age: "55+ ans", conseil: "Moins de produits, plus de qualité. Baume à lèvres teinté, blush crème, mascara waterproof." },
    ],
  },
  {
    cat: "Coiffure", icon: Scissors, color: "#B86B5A", image: img.braids,
    items: [
      { age: "20-30 ans", conseil: "Tresses, locs, twists, afro libre. Expérimentez les couleurs, les longueurs et les textures." },
      { age: "30-40 ans", conseil: "Protective styles élégants, carré structuré, tresses fines. L'entretien prime sur la tendance." },
      { age: "40-55 ans", conseil: "Coupes qui encadrent le visage, volume naturel, tresses sophées. Accepter et sublimer les premiers gris." },
      { age: "55+ ans", conseil: "Cheveux gris assumés et magnifiques, coupes courtes structurées ou foulards en soie élégants." },
    ],
  },
  {
    cat: "Soins de peau", icon: Sun, color: "#C9A84C", image: img.skincare,
    items: [
      { age: "20-30 ans", conseil: "Nettoyant doux, hydratant léger, SPF quotidien. Prévenir avant de corriger." },
      { age: "30-40 ans", conseil: "Sérum vitamine C, contour des yeux, hydratation intensive. La régularité bat la complexité." },
      { age: "40-55 ans", conseil: "Huiles précieuses (argan, baobab, karité), retinol doux, masques nourrissants hebdomadaires." },
      { age: "55+ ans", conseil: "Soins riches et enveloppants, huile de pépins de figue, massage facial quotidien pour l'éclat." },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Articles éditoriaux
   ═══════════════════════════════════════════════════════════════ */
const articles = [
  { id: 1, cat: "Guide", title: "Les 10 pièces qui traversent les décennies sans prendre une ride", excerpt: "Investissements mode intelligents : ces vêtements qui restent pertinents à 25 comme à 55 ans.", image: img.minimalist, date: "16 Mars 2026", readTime: "8 min", views: 8420 },
  { id: 2, cat: "Confiance", title: "S'habiller pour soi, pas pour les autres : manifeste IPPOO", excerpt: "Pourquoi la cohérence personnelle vaut plus que le suivi des tendances.", image: img.mirror, date: "15 Mars 2026", readTime: "6 min", views: 7340 },
  { id: 3, cat: "Étape de vie", title: "Première embauche : construire une garde-robe pro en 5 pièces", excerpt: "Le guide IPPOO pour entrer dans la vie active avec assurance et style.", image: img.professional, date: "14 Mars 2026", readTime: "7 min", views: 6890 },
  { id: 4, cat: "Beauté", title: "Routine beauté à chaque âge : ce qui change, ce qui reste", excerpt: "De 20 à 60 ans, les gestes qui illuminent et les erreurs à éviter.", image: img.skincare, date: "13 Mars 2026", readTime: "9 min", views: 5670 },
  { id: 5, cat: "Héritage", title: "Les bijoux de ma mère : intégrer l'héritage dans un look actuel", excerpt: "Transformer les trésors familiaux en accessoires statement contemporains.", image: img.jewelry, date: "12 Mars 2026", readTime: "5 min", views: 9120 },
  { id: 6, cat: "Esthétique", title: "Du streetwear au glamour : naviguer entre les codes générationnels", excerpt: "Comment emprunter à chaque époque sans perdre sa propre voix vestimentaire.", image: img.street, date: "11 Mars 2026", readTime: "7 min", views: 4560 },
  { id: 7, cat: "Silhouette", title: "Maternité chic : rester élégante pendant et après la grossesse", excerpt: "Les coupes, les matières et les astuces pour vivre cette transformation avec style.", image: img.maternity, date: "10 Mars 2026", readTime: "8 min", views: 7890 },
  { id: 8, cat: "Montée en gamme", title: "L'art d'investir : quand payer plus revêt tout son sens", excerpt: "Savoir distinguer les pièces qui méritent un investissement de celles qui ne le justifient pas.", image: img.luxury, date: "9 Mars 2026", readTime: "6 min", views: 6230 },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Formules de looks
   ═══════════════════════════════════════════════════════════════ */
const formules = [
  { context: "Journée de travail", formula: "Blazer structuré + pantalon fluide + mocassins cuir + boucles discrètes", result: "Professionnel, crédible, confortable" },
  { context: "Brunch du week-end", formula: "Robe midi wax + sandales plates + sac en paille + lunettes soleil", result: "Décontracté, lumineux, authentique" },
  { context: "Soirée événement", formula: "Robe drapée unie + escarpins dorés + clutch + bijoux statement", result: "Glamour, mémorable, féminin" },
  { context: "Week-end actif", formula: "Legging premium + sweat crop + sneakers + casquette + boucles sport", result: "Dynamique, soigné, moderne" },
  { context: "Réunion importante", formula: "Costume féminin + chemise soie + talons confortables + montre", result: "Puissant, élégant, déterminé" },
  { context: "Cérémonie familiale", formula: "Grand boubou modernisé + bijoux héritage + sandales orfévrées", result: "Respectueux, majestueux, personnel" },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Confiance &amp; signature
   ═══════════════════════════════════════════════════════════════ */
const piliers = [
  { icon: Shield, title: "Cohérence", desc: "Votre style doit refléter qui vous êtes, pas ce que les réseaux sociaux imposent. La cohérence entre votre personnalité et vos vêtements crée la confiance." },
  { icon: Gem, title: "Signature", desc: "Trouvez votre élément distinctif : une couleur, un accessoire, un type de coupe. C'est ce détail récurrent qui fait qu'on vous reconnaît." },
  { icon: Layers, title: "Adaptabilité", desc: "Le style évolue avec la vie. Acceptez de changer sans vous trahir. Chaque étape mérite sa propre version de vous." },
  { icon: Sparkles, title: "Plaisir", desc: "Si vous ne prenez pas de plaisir à vous habiller, recommencez. Le vêtement doit donner de l'énergie, pas de l'anxiété." },
];

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export function Generations() {
  const [activeEtape, setActiveEtape] = React.useState(0);
  const [activeBeaute, setActiveBeaute] = React.useState(0);

  return (
    <div>
      <EditableSection pageId="generations" slotId="hero" />
      {/* ─── Breadcrumb ───────────────────────────────────────── */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Génération</span>
        </div>
      </div>

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Génération IPPOO" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,86,138,0.1) 0%, transparent 70%)" }} />

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-36 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Génération</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Style &middot; Beauté &middot; Confiance</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Chaque âge a son élégance
            </h1>
            <p className="text-white/50 mb-6 max-w-xl" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Repères, méthodes et inspirations pour construire une garde-robe qui accompagne votre évolution personnelle. De l'entrée dans la vie active à la pleine maturité, trouvez la version la plus juste de votre style.
            </p>
            <div className="flex flex-wrap gap-3">
              {["6 étapes de vie", "5 esthétiques", "4 garde-robes", "Mode &amp; beauté"].map((s, i) => (
                <span key={i} className="px-3 py-1.5 text-white/70 border border-white/10 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: s }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 1 : ÉTAPES DE VIE
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-[#D4568A]" />
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Parcours</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", color: "#1A1A1A" }}>Les grands moments de transformation</h2>
            </div>
          </div>
          <p className="text-[#6B6355] m-0 mb-10 max-w-2xl" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Chaque étape de la vie apporte de nouveaux besoins vestimentaires. IPPOO vous guide pour construire une garde-robe cohérente, adaptée à votre rythme, votre corps et vos ambitions du moment.
          </p>

          {/* Onglets */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {etapesVie.map((e, i) => (
              <button key={e.id} onClick={() => setActiveEtape(i)}
                className={`shrink-0 px-4 py-2.5 border transition-all ${activeEtape === i ? "text-white border-transparent" : "text-[#6B6355] border-black/10 hover:border-black/25 bg-transparent"}`}
                style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", ...(activeEtape === i ? { backgroundColor: e.color } : {}) }}
                dangerouslySetInnerHTML={{ __html: e.title }}
              />
            ))}
          </div>

          {/* Contenu actif */}
          {etapesVie.map((e, i) => activeEtape === i && (
            <motion.div key={e.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Image */}
                <div className="lg:col-span-5 relative overflow-hidden" style={{ minHeight: 360 }}>
                  <ImageWithFallback src={e.image} alt={e.title} className="w-full h-full object-cover absolute inset-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="px-2 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: e.color }} dangerouslySetInnerHTML={{ __html: e.subtitle }} />
                  </div>
                </div>

                {/* Contenu */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: e.color + "15" }}>
                      <e.icon size={20} style={{ color: e.color }} />
                    </div>
                    <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: e.title }} />
                  </div>
                  <p className="text-[#4A4A4A] m-0 mb-5" style={{ fontSize: "14px", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: e.desc }} />

                  {/* Essentiels */}
                  <div className="bg-[#FAFAF8] border border-black/5 p-5 mb-5">
                    <span className="uppercase tracking-[0.15em] flex items-center gap-1.5 mb-3" style={{ fontSize: "10px", fontWeight: 700, color: e.color }}>
                      <Shirt size={13} /> Pièces essentielles
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {e.essentials.map((p, pi) => (
                        <div key={pi} className="flex items-center gap-2 text-[#4A4A4A]" style={{ fontSize: "13px" }}>
                          <CheckCircle size={14} style={{ color: e.color }} />
                          <span dangerouslySetInnerHTML={{ __html: p }} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Conseil clé */}
                  <div className="flex gap-3 p-4 border-l-3" style={{ borderLeftColor: e.color, backgroundColor: e.color + "08" }}>
                    <Lightbulb size={18} className="shrink-0 mt-0.5" style={{ color: e.color }} />
                    <div>
                      <span className="uppercase tracking-[0.12em] block mb-1" style={{ fontSize: "9px", fontWeight: 700, color: e.color }}>Conseil clé</span>
                      <p className="text-[#4A4A4A] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: e.conseil }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 2 : ESTHÉTIQUES GÉNÉRATIONNELLES
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Esthétiques</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>
              Les codes qui définissent les époques
            </h2>
            <p className="text-white/40 max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Chaque génération porte ses références. Décryptez-les pour les adopter avec subtilité, sans décalage entre le vêtement et l'intention.
            </p>
          </div>

          <div className="space-y-6">
            {esthetiques.map((esth, i) => (
              <motion.div key={esth.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group border border-white/8 hover:border-white/20 overflow-hidden transition-all">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-[280px] h-[200px] lg:h-auto relative overflow-hidden shrink-0">
                    <ImageWithFallback src={esth.image} alt={esth.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1A1A1A]/50 hidden lg:block" />
                  </div>
                  <div className="flex-1 p-5 lg:p-6">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-white m-0 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }} dangerouslySetInnerHTML={{ __html: esth.name }} />
                      <span className="px-2 py-0.5 text-white/60 border border-white/15 uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: esth.era }} />
                    </div>
                    <p className="text-white/50 m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: esth.desc }} />

                    <div className="flex flex-wrap gap-2 mb-4">
                      {esth.cles.map((c, ci) => (
                        <span key={ci} className="px-2.5 py-1 bg-white/5 text-white/60 border border-white/8" style={{ fontSize: "10px" }} dangerouslySetInnerHTML={{ __html: c }} />
                      ))}
                    </div>

                    <div className="flex gap-2 items-start p-3 bg-white/5 border border-white/8">
                      <Zap size={14} className="shrink-0 mt-0.5 text-[#D4B68A]" />
                      <p className="text-white/60 m-0" style={{ fontSize: "12px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: esth.comment }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3 : GARDE-ROBE PAR TRANCHE DE VIE
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#B86B5A]" />
            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Capsule wardrobe</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Garde-robe par tranche de vie</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gardeRobes.map((gr, i) => (
              <motion.div key={gr.tranche} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white border border-black/6 overflow-hidden hover:shadow-md transition-all">
                {/* Header image */}
                <div className="relative h-[180px] overflow-hidden">
                  <ImageWithFallback src={gr.image} alt={gr.tranche} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: gr.tranche }} />
                    <span className="block text-white/60 mt-1" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: gr.subtitle }} />
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: gr.philosophie }} />

                  <div className="space-y-2">
                    {gr.pieces.map((p, pi) => (
                      <div key={pi} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: gr.color }} />
                          <span className="text-[#1A1A1A] truncate" style={{ fontSize: "13px" }} dangerouslySetInnerHTML={{ __html: p.nom }} />
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: p.budget }} />
                          <span className="px-2 py-0.5 uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: p.priorite === "Essentiel" ? "#10B98115" : p.priorite === "Investissement" ? "#0066FF15" : p.priorite === "Signature" ? "#B86B5A15" : "#9333EA15", color: p.priorite === "Essentiel" ? "#10B981" : p.priorite === "Investissement" ? "#0066FF" : p.priorite === "Signature" ? "#B86B5A" : "#9333EA" }} dangerouslySetInnerHTML={{ __html: p.priorite }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 4 : MODE & BEAUTÉ
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Mode &amp; beauté</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
              Beauté ajustée à chaque âge
            </h2>
            <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Maquillage, coiffure et soins de peau : les gestes qui font la différence à chaque décennie pour une image fraîche, lumineuse et maîtrisée.
            </p>
          </div>

          {/* Onglets beauté */}
          <div className="flex justify-center gap-3 mb-8">
            {beauteConseils.map((b, i) => (
              <button key={i} onClick={() => setActiveBeaute(i)}
                className={`flex items-center gap-2 px-5 py-3 border transition-all ${activeBeaute === i ? "text-white border-transparent" : "text-[#6B6355] border-black/10 bg-transparent hover:border-black/25"}`}
                style={{ fontSize: "12px", fontWeight: 700, ...(activeBeaute === i ? { backgroundColor: b.color } : {}) }}>
                <b.icon size={16} /> {b.cat}
              </button>
            ))}
          </div>

          {beauteConseils.map((b, bi) => activeBeaute === bi && (
            <motion.div key={bi} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 overflow-hidden" style={{ minHeight: 350 }}>
                  <ImageWithFallback src={b.image} alt={b.cat} className="w-full h-full object-cover" style={{ minHeight: 350 }} />
                </div>
                <div className="lg:col-span-8 space-y-4">
                  {b.items.map((item, ii) => (
                    <motion.div key={ii} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: ii * 0.08 }}
                      className="flex gap-4 p-4 border border-black/6 hover:border-black/15 transition-all bg-[#FAFAF8]">
                      <div className="w-12 h-12 flex items-center justify-center shrink-0" style={{ backgroundColor: b.color + "12" }}>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: b.color }} dangerouslySetInnerHTML={{ __html: item.age }} />
                      </div>
                      <div className="flex-1">
                        <span className="text-[#1A1A1A] block mb-1" style={{ fontSize: "14px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: item.age }} />
                        <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.conseil }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 5 : FORMULES DE LOOKS
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#C9A84C]" />
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Méthode</span>
              <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>Formules de looks prêtes à porter</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {formules.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="border border-white/8 hover:border-white/20 p-5 transition-all group">
                <span className="text-[#C9A84C] uppercase tracking-[0.15em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: f.context }} />
                <p className="text-white/70 m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: f.formula }} />
                <div className="flex items-center gap-2 pt-3 border-t border-white/8">
                  <CheckCircle size={13} className="text-[#10B981]" />
                  <span className="text-white/40" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: f.result }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 6 : ARTICLES ÉDITORIAUX
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4568A]" />
              <div>
                <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Dossiers &amp; articles</h2>
              </div>
            </div>
            <Link to="/blog" className="text-[#D4568A] hover:text-[#B03A6A] transition-colors flex items-center gap-1 uppercase tracking-wider shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>
              Tout lire <ArrowRight size={13} />
            </Link>
          </div>

          {/* Article vedette */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#D4568A" }} dangerouslySetInnerHTML={{ __html: articles[0].cat }} />
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: articles[0].title }} />
                  <p className="text-white/50 m-0 mb-3 line-clamp-2" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: articles[0].excerpt }} />
                  <div className="flex items-center gap-4 text-white/60" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                    <span>{articles[0].date}</span>
                    <span className="flex items-center gap-1"><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 4).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reste des articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.slice(4).map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-white border border-black/6 hover:border-black/15 overflow-hidden hover:shadow-sm transition-all">
                <div className="h-[160px] overflow-hidden">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-[#D4568A] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                  <h4 className="text-[#1A1A1A] m-0 mt-1 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: a.excerpt }} />
                  <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7 : ÉDITORIAL IMAGE
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-0 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[450px]">
            <div className="relative overflow-hidden" style={{ minHeight: 300 }}>
              <ImageWithFallback src={img.event} alt="Événements" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-14">
              <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Transmission</span>
              <h2 className="text-white m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", lineHeight: 1.2 }}>
                Le style est un héritage vivant
              </h2>
              <p className="text-white/50 m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                En Afrique, la mode se transmet de mère en fille. Les tissus, les bijoux, les techniques artisanales créent un fil intergénérationnel qui donne au vêtement une profondeur bien au-delà de l'esthétique.
              </p>
              <p className="text-white/35 m-0 mb-6" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                Porter le wax de sa grand-mère avec un blazer contemporain, réinterpréter le grand boubou maternel en robe cocktail, ou transformer un bijou ancestral en pièce statement : chaque geste honore le passé tout en affirmant le présent.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/cultures" className="inline-flex items-center gap-2 text-[#D4B68A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  Explorer Cultures <ArrowRight size={14} />
                </Link>
                <Link to="/friperie" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  Friperie vintage <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8 : CONFIANCE & SIGNATURE
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Philosophie</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              Affirmer sa signature, pas se comparer
            </h2>
            <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Le style n'est pas une compétition. C'est un langage. Les quatre piliers IPPOO pour construire une image qui vous ressemble.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {piliers.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center border border-black/6 p-6 hover:border-[#B86B5A]/30 hover:shadow-sm transition-all">
                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-[#B86B5A]/8 rounded-full">
                  <p.icon size={24} className="text-[#B86B5A]" />
                </div>
                <h4 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: p.title }} />
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
              </motion.div>
            ))}
          </div>

          {/* Citation */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center py-8 border-t border-b border-black/8">
            <span className="text-[#B86B5A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "48px", lineHeight: 1 }}>“</span>
            <p className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", color: "#1A1A1A", lineHeight: 1.5, fontStyle: "italic" }}>
              Le vêtement le plus élégant est celui qui vous fait marcher plus droit, sourire plus large et regarder le monde en face.
            </p>
            <span className="text-[#6B6355] uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>Philosophie IPPOO Fashion</span>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CTA NEWSLETTER
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Heart size={28} className="text-[#D4568A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Votre style évolue. Nos conseils aussi.
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-8 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Recevez chaque semaine des repères personnalisés pour construire une garde-robe qui accompagne votre parcours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white border border-black/10 px-5 py-3 text-[#1A1A1A] placeholder-[#6B6355]/40 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#D4568A" }}>S'abonner</button>
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/relooking" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Relooking <ArrowRight size={14} />
            </Link>
            <Link to="/tendances" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Tendances <ChevronRight size={14} />
            </Link>
            <Link to="/beaute" className="inline-flex items-center gap-2 border border-[#D4568A] text-[#D4568A] px-6 py-3 hover:bg-[#D4568A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Beauté <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
