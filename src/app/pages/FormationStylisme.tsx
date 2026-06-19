import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowRight, GraduationCap, Scissors, Palette, Ruler, BookOpen, Users, Award, Clock, Star,
  CheckCircle, ChevronDown, ChevronRight, Shirt, Sparkles, Heart, Flame, ShoppingBag, Eye,
  Calendar, Target, FileText, Video, Headphones, Download, Layers, Shield,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1762854207154-f6b3463514cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwZmFzaGlvbiUyMGRlc2lnbiUyMHN0dWRlbnR8ZW58MXx8fHwxNzczNzg5ODU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dressing: "https://images.unsplash.com/photo-1722604532227-4b76797218aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbml6ZWQlMjB3YXJkcm9iZSUyMGNsb3NldCUyMG1pbmltYWwlMjBjYXBzdWxlfGVufDF8fHx8MTc3Mzc5MDg3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  morpho: "https://images.unsplash.com/photo-1764069373446-7ceac3ee02fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJvZHklMjBzaWxob3VldHRlJTIwZmFzaGlvbiUyMGZpdHRpbmd8ZW58MXx8fHwxNzczNzkwODc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  couleurs: "https://images.unsplash.com/photo-1707934517427-a42050da51bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvciUyMHBhbGV0dGUlMjBmYWJyaWMlMjBzd2F0Y2hlcyUyMHN0eWxpbmd8ZW58MXx8fHwxNzczNzkwODc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  pro: "https://images.unsplash.com/photo-1761370981160-0e111d79ebc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWwlMjBvdXRmaXQlMjB3b3JrcGxhY2V8ZW58MXx8fHwxNzczNzkwODc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  event: "https://images.unsplash.com/photo-1662432911640-9a7af63bbe4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYWZyaWNhbiUyMHdlZGRpbmclMjBndWVzdCUyMGRyZXNzfGVufDF8fHx8MTc3Mzc5MDg3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beaute: "https://images.unsplash.com/photo-1734960152092-855840c847e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNraW5jYXJlJTIwcm91dGluZSUyMGJlYXV0eSUyMG1pcnJvcnxlbnwxfHx8fDE3NzM3OTA4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  seduction: "https://images.unsplash.com/photo-1742320681749-ff390e251a8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvbmZpZGVudCUyMHBvc3R1cmUlMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc3Mzc5MDg3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shopping: "https://images.unsplash.com/photo-1770012117468-9b1ee7aba977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpZnQlMjBzdG9yZSUyMHZpbnRhZ2UlMjBzaG9wcGluZyUyMGNsb3RoaW5nfGVufDF8fHx8MTc3Mzc5MDg3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ─── Formations Data ──────────────────────────────────────────────
interface Formation {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  color: string;
  image: string;
  duration: string;
  modules: number;
  level: string;
  public: string;
  prerequis: string;
  desc: string;
  benefices: string[];
  programme: { title: string; details: string }[];
  livrables: string[];
  format: string[];
}

const formations: Formation[] = [
  {
    id: "dressing",
    icon: Shirt,
    title: "Dressing Essentiel & Garde-Robe Intelligente",
    subtitle: "Construire un vestiaire fonctionnel et valorisant",
    color: "#B86B5A",
    image: img.dressing,
    duration: "6 semaines",
    modules: 8,
    level: "Tous niveaux",
    public: "Toute personne souhaitant rationaliser son dressing, multiplier ses tenues et acheter avec plus de discernement.",
    prerequis: "Aucun prérequis. Une envie de changement suffit.",
    desc: "Accompagne la création d'un vestiaire fonctionnel et valorisant, pensé pour multiplier les tenues avec un nombre limité de pièces. Tri, organisation, formules de silhouettes, plan d'achat progressif et méthodes pour harmoniser couleurs et matières.",
    benefices: [
      "Maîtriser le tri intelligent et l'organisation par capsules saisonnières",
      "Identifier les basiques à forte rentabilité et leurs associations",
      "Créer des looks complets en jouant proportions, superpositions et accessoires",
      "Suivre un plan d'achat progressif pour éviter les erreurs coûteuses",
      "Obtenir une allure plus premium, même avec des pièces accessibles",
    ],
    programme: [
      { title: "Audit & Diagnostic dressing", details: "Méthode de tri en 4 catégories, identification des pièces fortes et des lacunes, cartographie du vestiaire actuel." },
      { title: "Les basiques incontournables", details: "Liste des fondamentaux par saison, critères de qualité, marques recommandées par budget." },
      { title: "Formules de silhouettes", details: "12 formules d'ensembles faciles à reproduire, de l'ultra-casual au semi-formel." },
      { title: "Proportions & superpositions", details: "��quilibrer haut et bas, jouer les longueurs, maîtriser le layering." },
      { title: "Harmonies couleurs & matières", details: "Créer une cohérence chromatique dans le dressing, associer textures et finitions." },
      { title: "L'accessoire multiplicateur", details: "Comment 5 accessoires bien choisis transforment 10 tenues en 30." },
      { title: "Capsule wardrobe saisonnière", details: "Construire une capsule printemps/été et automne/hiver, exemples complets." },
      { title: "Plan d'achat & budget intelligent", details: "Prioriser les achats, calendrier des bonnes affaires, grille de décision coût/usage." },
    ],
    livrables: [
      "Checklist de tri du dressing (PDF)",
      "12 fiches formules de silhouettes",
      "Capsule wardrobe template personnalisable",
      "Plan d'achat sur 12 mois",
      "Guide des basiques par morphologie",
    ],
    format: ["Vidéo", "PDF", "Exercices", "Coaching"],
  },
  {
    id: "morphologie",
    icon: Ruler,
    title: "Morphologie & Silhouette",
    subtitle: "Lire sa silhouette et utiliser les coupes comme outil de valorisation",
    color: "#0066FF",
    image: img.morpho,
    duration: "5 semaines",
    modules: 7,
    level: "Tous niveaux",
    public: "Femmes qui souhaitent comprendre ce qui les met en valeur et éviter les erreurs de coupes.",
    prerequis: "Aucun prérequis.",
    desc: "Apprend à lire sa silhouette avec précision et à utiliser les coupes comme un outil de mise en valeur. Impact des tailles, longueurs, encolures, manches, matières sur la perception du corps.",
    benefices: [
      "Comprendre sa morphologie et ses atouts naturels",
      "Choisir les coupes qui équilibrent et subliment la silhouette",
      "Corriger les erreurs fréquentes de proportions",
      "Maîtriser l'impact des encolures, manches, tailles et longueurs",
      "Avoir des recommandations précises par catégorie de vêtement",
    ],
    programme: [
      { title: "Identifier sa morphologie", details: "Les 6 types de silhouettes, auto-diagnostic, mesures clés et interprétation." },
      { title: "L'impact des coupes", details: "Comment les pinces, tailles, longueurs et volumes modifient la perception du corps." },
      { title: "Encolures & manches", details: "Guide complet des décolletés et manches par type de carrure et poitrine." },
      { title: "Équilibrer haut & bas", details: "Stratégies pour harmoniser épaules/hanches, créer ou masquer du volume." },
      { title: "Guide jeans, pantalons & jupes", details: "Les coupes idéales par morphologie avec recommandations de marques." },
      { title: "Guide robes, vestes & manteaux", details: "Choisir la bonne longueur, structure et matière selon sa silhouette." },
      { title: "Erreurs fréquentes & corrections", details: "Les 15 erreurs les plus courantes et comment les corriger rapidement." },
    ],
    livrables: [
      "Fiche morphologie personnalisée",
      "Guide des coupes par catégorie (PDF)",
      "Tableau des encolures & manches idéales",
      "Checklist d'essayage en boutique",
    ],
    format: ["Vidéo", "PDF", "Exercices"],
  },
  {
    id: "couleurs",
    icon: Palette,
    title: "Couleurs & Colorimétrie Pratique",
    subtitle: "Choisir les teintes qui illuminent et construire sa palette personnelle",
    color: "#C9A84C",
    image: img.couleurs,
    duration: "4 semaines",
    modules: 6,
    level: "Tous niveaux",
    public: "Toute personne souhaitant maîtriser l'art de la couleur dans sa garde-robe et son maquillage.",
    prerequis: "Aucun prérequis.",
    desc: "Enseigne comment choisir des teintes qui illuminent le visage et renforcent la présence. Température des couleurs, contrastes, palette personnelle, monochrome, associations audacieuses, et cohérence vêtements/teint/accessoires.",
    benefices: [
      "Reconnaître la température des couleurs et leur effet sur le teint",
      "Créer sa palette personnelle portable au quotidien",
      "Maîtriser le monochrome sophistiqué et les associations audacieuses",
      "Intégrer la couleur progressivement sans bouleverser le dressing",
      "Harmoniser vêtements, maquillage et cheveux pour une cohérence globale",
    ],
    programme: [
      { title: "Température & sous-tons", details: "Chaud, froid, neutre : identifier son sous-ton de peau et ses couleurs amies." },
      { title: "Contrastes & intensité", details: "Comprendre le niveau de contraste naturel pour choisir les bonnes associations." },
      { title: "Construire sa palette", details: "Méthode pas à pas pour créer une palette de 12 couleurs personnelle et cohérente." },
      { title: "Le monochrome & les neutres", details: "L'art du total look tonal, maîtriser le beige, le noir, le blanc et les gris." },
      { title: "Associations & imprimés", details: "Associer couleurs fortes, neutres et imprimés avec élégance et intention." },
      { title: "Couleurs & maquillage/cheveux", details: "Choisir ses teintes de rouge à lèvres, blush et coloration capillaire en cohérence." },
    ],
    livrables: [
      "Palette personnelle 12 couleurs (PDF)",
      "Nuancier digital interactif",
      "Guide des associations couleurs par saison",
      "Fiche maquillage assortie à la palette",
    ],
    format: ["Vidéo", "PDF", "Exercices"],
  },
  {
    id: "pro",
    icon: Award,
    title: "Style au Travail & Allure Professionnelle",
    subtitle: "Construire une image crédible, actuelle et raffinée",
    color: "#1A1A1A",
    image: img.pro,
    duration: "4 semaines",
    modules: 6,
    level: "Intermédiaire",
    public: "Professionnelles, entrepreneures, cadres et toute femme souhaitant affirmer son image au travail.",
    prerequis: "Avoir un minimum de pièces dans son dressing.",
    desc: "Accompagne la construction d'une image crédible, actuelle et raffinée, adaptée à différents environnements professionnels. Formules d'ensembles rapides, troisième pièce, couleurs pro, accessoires structurants.",
    benefices: [
      "Composer 5 jours de tenues en 15 minutes le dimanche soir",
      "Maîtriser la troisième pièce (blazer, gilet, cardigan) comme levier d'élégance",
      "Gérer le niveau de formalité avec finesse selon le contexte",
      "Renforcer l'autorité ou la douceur selon l'objectif de la journée",
      "Rester élégante dans le confort, même en chaussures plates",
    ],
    programme: [
      { title: "Codes & niveaux de formalité", details: "Du business casual au formel, décrypter les attentes et adapter sa tenue." },
      { title: "La capsule bureau", details: "15 pièces, 30 tenues : construire un vestiaire professionnel efficace." },
      { title: "L'art de la troisième pièce", details: "Comment un blazer, un trench ou un gilet transforme n'importe quel look." },
      { title: "Couleurs qui inspirent confiance", details: "Les palettes qui fonctionnent en contexte pro, de la réunion au networking." },
      { title: "Accessoires structurants", details: "Montres, sacs, ceintures et bijoux discrets qui ajoutent de la crédibilité." },
      { title: "Autorité & confort", details: "Silhouettes qui imposent le respect tout en restant confortables au quotidien." },
    ],
    livrables: [
      "Capsule bureau 15 pièces (template)",
      "Planning tenues de la semaine",
      "Guide accessoires professionnels",
      "Fiche codes vestimentaires par secteur",
    ],
    format: ["Vidéo", "PDF", "Coaching"],
  },
  {
    id: "evenements",
    icon: Star,
    title: "Événements, Mariage & Tenues Élégantes",
    subtitle: "Briller dans les moments où l'image devient très visible",
    color: "#D4568A",
    image: img.event,
    duration: "3 semaines",
    modules: 5,
    level: "Tous niveaux",
    public: "Invitées de mariage, cérémonies, galas, soirées, toute occasion spéciale.",
    prerequis: "Aucun prérequis.",
    desc: "Accompagne la préparation des moments où l'image devient très visible, avec des repères précis pour choisir une tenue adaptée au dress code, lieu, saison et rôle. Coupes flatteuses, matières photogéniques, accessoirisation équilibrée.",
    benefices: [
      "Décrypter n'importe quel dress code avec assurance",
      "Choisir des matières qui tombent bien ET photographient bien",
      "Accessoiriser avec équilibre : ni trop, ni pas assez",
      "Avoir une checklist de préparation complète et sans stress",
      "Garder une allure impeccable du début à la fin de l'événement",
    ],
    programme: [
      { title: "Décoder le dress code", details: "Chic décontracté, cocktail, formel, traditionnel : comprendre et adapter." },
      { title: "Coupes flatteuses par morphologie", details: "Les silhouettes qui marchent à tous les coups selon les types de corps." },
      { title: "Matières & lumière", details: "Satin, crêpe, wax, organza : comment les matières réagissent en photo et en mouvement." },
      { title: "Accessoires & bijoux d'événement", details: "L'art de l'accessoire statement vs. l'accessoire discret selon la tenue." },
      { title: "Checklist & imprévus", details: "Préparation complète, kit de survie, solutions pour les urgences vestimentaires." },
    ],
    livrables: [
      "Checklist préparation événement (PDF)",
      "Guide dress codes illustré",
      "Fiche coiffures & maquillage assortis",
      "Kit de survie vestimentaire",
    ],
    format: ["Vidéo", "PDF", "Exercices"],
  },
  {
    id: "beaute",
    icon: Sparkles,
    title: "Beauté Essentielle & Routine Sur Mesure",
    subtitle: "Construire une méthode de soin et de maquillage adaptée",
    color: "#10B981",
    image: img.beaute,
    duration: "5 semaines",
    modules: 7,
    level: "Tous niveaux",
    public: "Toute personne souhaitant construire une routine beauté cohérente et obtenir un teint lumineux.",
    prerequis: "Aucun prérequis.",
    desc: "Construit une méthode de soin et de maquillage adaptée au type de peau, au temps disponible et au rendu souhaité. Teint frais, correction ciblée, tenue longue durée, trousse minimaliste et rendu élégant sur photo.",
    benefices: [
      "Comprendre les besoins de sa peau et choisir les bonnes textures",
      "Organiser une routine matin/soir efficace et réaliste",
      "Maîtriser le teint lumineux et la correction ciblée",
      "Composer une trousse minimaliste et multifonction",
      "Obtenir un rendu propre et élégant sur photo",
    ],
    programme: [
      { title: "Diagnostic peau", details: "Type de peau, besoins spécifiques, choix des actifs et des textures adaptés." },
      { title: "Routine matin & soir", details: "Les étapes essentielles, l'ordre des produits, les gestes qui changent tout." },
      { title: "Le teint parfait", details: "Fond de teint, correcteur, poudre : choisir, appliquer et fixer pour un fini naturel." },
      { title: "Blush, illuminateur & contour", details: "Placement précis selon la forme du visage pour un effet bonne mine garanti." },
      { title: "Yeux & lèvres modulables", details: "Looks du jour à la soirée, techniques rapides et produits polyvalents." },
      { title: "Gestion de la brillance", details: "Solutions pour une tenue longue durée, même en climat chaud et humide." },
      { title: "La trousse minimaliste", details: "8 produits maximum pour tout faire : le kit essentiel et ses alternatives." },
    ],
    livrables: [
      "Fiche diagnostic peau personnalisée",
      "Planning routine matin/soir",
      "Guide teint par carnation (PDF)",
      "Liste de la trousse minimaliste idéale",
      "Fiches looks jour/soirée",
    ],
    format: ["Vidéo", "PDF", "Exercices", "Live"],
  },
  {
    id: "seduction",
    icon: Flame,
    title: "Séduction & Présence Personnelle",
    subtitle: "Explorer la dimension magnétique du style",
    color: "#D4568A",
    image: img.seduction,
    duration: "4 semaines",
    modules: 6,
    level: "Intermédiaire",
    public: "Femmes souhaitant développer leur présence, leur aura et leur signature visuelle unique.",
    prerequis: "Avoir déjà une base de conscience de son style.",
    desc: "Explore la dimension magnétique du style, en travaillant posture, cohérence de l'image et capacité à créer une impression mémorable. Matières, lignes, détails et couleurs qui renforcent l'aura.",
    benefices: [
      "Construire une silhouette sensuelle et raffinée adaptée au contexte",
      "Choisir matières, lignes et détails qui renforcent l'aura naturelle",
      "Développer une signature personnelle mémorable",
      "Maîtriser la posture et la gestuelle comme vecteurs de charme",
      "Harmoniser tenue et énergie pour un effet magnétique cohérent",
    ],
    programme: [
      { title: "L'aura et la première impression", details: "Comment le style crée une empreinte émotionnelle en 7 secondes. Les leviers conscients." },
      { title: "Silhouette & sensualité", details: "Les lignes qui suggèrent sans exposer, l'art du dévoilé maîtrisé selon les contextes." },
      { title: "Matières & textures magnétiques", details: "Soie, satin, cachemire, dentelle : les matières qui captent le regard et invitent au toucher." },
      { title: "Couleurs d'attraction", details: "Les teintes qui renforcent la présence et attirent l'attention avec intention." },
      { title: "Lingerie, parfum & signature", details: "Choisir sa lingerie comme fondation du style, composer un parfum signature personnel." },
      { title: "Posture, gestuelle & attitude", details: "Ancrage, démarche, regard : les éléments non-verbaux qui complètent la tenue." },
    ],
    livrables: [
      "Guide silhouette séduction par esthétique",
      "Palette matières & textures recommandées",
      "Fiche parfum & signature olfactive",
      "Exercices posture & gestuelle (vidéo)",
    ],
    format: ["Vidéo", "PDF", "Coaching", "Live"],
  },
  {
    id: "shopping",
    icon: ShoppingBag,
    title: "Shopping Intelligent & Seconde Main",
    subtitle: "Acheter avec stratégie, en boutique comme en ligne",
    color: "#F97316",
    image: img.shopping,
    duration: "4 semaines",
    modules: 6,
    level: "Tous niveaux",
    public: "Acheteuses compulsives en rémission, amatrices de friperie, consommatrices conscientes.",
    prerequis: "Aucun prérequis.",
    desc: "Accompagne l'achat avec stratégie, avec une méthode pour éviter les achats impulsifs et construire un dressing cohérent. Module spécial friperie : repérer les pièces fortes, sélectionner les bonnes tailles, identifier les défauts acceptables.",
    benefices: [
      "Éviter les achats impulsifs grâce à une grille de décision claire",
      "Vérifier la qualité des matières et reconnaître une bonne coupe",
      "Maîtriser l'art du chinage en friperie et du vintage premium",
      "Comparer rapport style/prix/durabilité avant chaque achat",
      "Acheter moins, porter davantage, dépenser mieux",
    ],
    programme: [
      { title: "Méthode anti-achat impulsif", details: "La grille de décision en 5 questions, le test des 72 heures, la liste de priorités." },
      { title: "Qualité & coupes", details: "Reconnaître une belle matière, évaluer les finitions, comprendre les retouches utiles." },
      { title: "Shopping en ligne malin", details: "Décrypter les tailles, lire les avis, gérer les retours, repérer les bonnes affaires." },
      { title: "Module Friperie", details: "Techniques de chinage, sélection par taille et marque, défauts acceptables vs. rédhibitoires." },
      { title: "Vintage & looks modernes", details: "Composer des looks contemporains avec des pièces vintage, l'art du mix neuf/seconde main." },
      { title: "Budget & planning d'achat", details: "Prioriser par besoin, calendrier des soldes et des arrivages friperie, grille coût/usage." },
    ],
    livrables: [
      "Grille de décision d'achat (PDF)",
      "Checklist qualité en boutique",
      "Guide friperie : les 20 pièces à chercher",
      "Planning d'achat annuel personnalisable",
    ],
    format: ["Vidéo", "PDF", "Exercices"],
  },
];

// ─── Parcours ──────────────────────────────────────────────────────
const parcours = [
  {
    title: "Remise à Niveau Style",
    duration: "4 semaines",
    desc: "Pour celles qui veulent repartir sur des bases solides. Morphologie, couleurs, dressing et premières formules de tenues.",
    formations: ["Morphologie & Silhouette", "Couleurs & Colorimétrie", "Dressing Essentiel"],
    color: "#B86B5A",
  },
  {
    title: "Préparation Événement",
    duration: "10 jours",
    desc: "Un mariage, un gala, un shooting ? Ce parcours express prépare tout : tenue, accessoires, beauté et attitude.",
    formations: ["Événements & Tenues Élégantes", "Beauté Essentielle"],
    color: "#D4568A",
  },
  {
    title: "Transformation Dressing",
    duration: "1 saison (3 mois)",
    desc: "La transformation complète : audit du dressing, nouvelles bases, shopping ciblé et construction d'une image cohérente.",
    formations: ["Dressing Essentiel", "Morphologie & Silhouette", "Couleurs & Colorimétrie", "Shopping Intelligent"],
    color: "#0066FF",
  },
  {
    title: "Confiance & Présence",
    duration: "6 semaines",
    desc: "Développer sa signature personnelle, son aura et sa présence magnétique à travers le style et l'attitude.",
    formations: ["Séduction & Présence", "Style au Travail", "Couleurs & Colorimétrie"],
    color: "#C9A84C",
  },
];

// ─── Avantages ─────────────────────────────────────────────────────
const avantages = [
  { icon: Video, title: "Modules vidéo guidés", desc: "Des leçons claires et visuelles, à suivre à son rythme." },
  { icon: FileText, title: "Fiches & checklists", desc: "Feuilles de route, exercices et documents téléchargeables." },
  { icon: Target, title: "Exercices pratiques", desc: "Passer de la théorie à l'action avec des mises en pratique concrètes." },
  { icon: Users, title: "Coaching personnalisé", desc: "Accompagnement individuel sur certaines formations." },
  { icon: Download, title: "Ressources à garder", desc: "Templates, palettes et guides réutilisables au quotidien." },
  { icon: Calendar, title: "Rythme flexible", desc: "Progresser à sa cadence, sans pression, avec un résultat durable." },
];

// ─── Stats ──────────────────────────────────────────────────────────
const stats = [
  { value: "8", label: "Formations" },
  { value: "51", label: "Modules" },
  { value: "4", label: "Parcours" },
  { value: "97%", label: "Satisfaction" },
];

function formatIcon(f: string) {
  if (f === "Vidéo") return Video;
  if (f === "PDF") return FileText;
  if (f === "Exercices") return Target;
  if (f === "Coaching") return Users;
  if (f === "Live") return Eye;
  return FileText;
}

// ═══════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════
export function FormationStylisme() {
  const [openFormation, setOpenFormation] = React.useState<string | null>(null);
  const [selectedFormation, setSelectedFormation] = React.useState<Formation | null>(null);

  return (
    <div>
      <EditableSection pageId="formation-stylisme" slotId="hero" />
      {/* BREADCRUMB */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Formations</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Formations IPPOO" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-[#1A1A1A]/40" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>
                Formation
              </span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>
                8 programmes
              </span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5.5vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Transformez votre style en compétence
            </h1>
            <p className="text-white/50 mb-8 max-w-xl" style={{ fontSize: "15px", lineHeight: 1.9 }}>
              Des programmes structurés qui transforment le style et la beauté en compétences maîtrisées, avec une progression claire, des exercices concrets et des outils réutilisables au quotidien.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 flex-wrap">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="bg-[#F5F0EB] border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.9, fontStyle: "italic" }}>
              "Chaque formation a été conçue pour aider à gagner du temps, affiner ses choix, construire une image cohérente et développer une signature personnelle élégante, en privilégiant la justesse, l'harmonie et la confiance plutôt que la performance."
            </p>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="text-center mb-10">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Méthode</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
              Ce qui est inclus
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {avantages.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="text-center p-5">
                <div className="w-12 h-12 rounded-full bg-[#B86B5A]/10 flex items-center justify-center mx-auto mb-4">
                  <a.icon size={20} className="text-[#B86B5A]" />
                </div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{a.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOGUE DES FORMATIONS */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              Nos 8 programmes
            </h2>
            <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Des parcours adaptés aux réalités de vie, avec des méthodes applicables même lorsque le rythme est intense.
            </p>
          </div>

          <div className="space-y-4">
            {formations.map((f, i) => {
              const isOpen = openFormation === f.id;
              return (
                <motion.div key={f.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="bg-white border border-black/6 overflow-hidden hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all">

                  {/* Header card */}
                  <div className="flex flex-col lg:flex-row">
                    {/* Image */}
                    <div className="lg:w-[280px] h-[200px] lg:h-auto relative overflow-hidden shrink-0">
                      <ImageWithFallback src={f.image} alt={f.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:bg-gradient-to-r" />
                      <div className="absolute bottom-3 left-3 lg:bottom-4 lg:left-4">
                        <span className="px-2 py-1 text-white uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: f.color }}>
                          {f.level}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 lg:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${f.color}15` }}>
                              <f.icon size={16} style={{ color: f.color }} />
                            </div>
                            <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.2 }}>
                              {f.title}
                            </h3>
                          </div>
                          <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                            {f.desc}
                          </p>

                          {/* Meta */}
                          <div className="flex items-center gap-4 flex-wrap mb-4">
                            <span className="flex items-center gap-1.5 text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>
                              <Clock size={12} /> {f.duration}
                            </span>
                            <span className="flex items-center gap-1.5 text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>
                              <Layers size={12} /> {f.modules} modules
                            </span>
                            <div className="flex items-center gap-1.5">
                              {f.format.map((fmt) => {
                                const FmtIcon = formatIcon(fmt);
                                return (
                                  <span key={fmt} className="flex items-center gap-1 px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>
                                    <FmtIcon size={10} /> {fmt}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          {/* Prix + CTA */}
                          <div className="flex items-center gap-4 flex-wrap">
                            <button onClick={() => setSelectedFormation(f)}
                              className="px-5 py-2 text-white uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "10px", fontWeight: 700, backgroundColor: f.color }}>
                              S'inscrire
                            </button>
                            <button onClick={() => setOpenFormation(isOpen ? null : f.id)}
                              className="flex items-center gap-1.5 text-[#B86B5A] hover:text-[#9A5548] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                              {isOpen ? "Réduire" : "Programme détaillé"}
                              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="block">
                                <ChevronDown size={14} />
                              </motion.span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-black/5 bg-[#FAFAF8] px-5 lg:px-8 py-8">
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Programme détaillé */}
                            <div className="lg:col-span-2">
                              <h4 className="m-0 mb-5 text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                                Programme complet · {f.modules} modules
                              </h4>
                              <div className="space-y-3">
                                {f.programme.map((mod, mi) => (
                                  <div key={mod.title} className="bg-white border border-black/5 p-4 flex gap-4">
                                    <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: f.color }}>
                                      {mi + 1}
                                    </span>
                                    <div>
                                      <h5 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{mod.title}</h5>
                                      <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{mod.details}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Sidebar info */}
                            <div className="space-y-6">
                              {/* Bénéfices */}
                              <div>
                                <h4 className="m-0 mb-3 text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                                  Ce que vous allez maîtriser
                                </h4>
                                <div className="space-y-2">
                                  {f.benefices.map((b) => (
                                    <div key={b} className="flex items-start gap-2">
                                      <CheckCircle size={14} className="shrink-0 mt-0.5" style={{ color: f.color }} />
                                      <span className="text-[#4A4A4A]" style={{ fontSize: "12px", lineHeight: 1.5 }}>{b}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Livrables */}
                              <div>
                                <h4 className="m-0 mb-3 text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                                  Livrables inclus
                                </h4>
                                <div className="space-y-1.5">
                                  {f.livrables.map((l) => (
                                    <div key={l} className="flex items-center gap-2">
                                      <Download size={12} className="text-[#6B6355] shrink-0" />
                                      <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{l}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Public & Prérequis */}
                              <div className="bg-white border border-black/5 p-4 space-y-3">
                                <div>
                                  <span className="text-[#1A1A1A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px", fontWeight: 700 }}>Public</span>
                                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>{f.public}</p>
                                </div>
                                <div>
                                  <span className="text-[#1A1A1A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px", fontWeight: 700 }}>Prérequis</span>
                                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>{f.prerequis}</p>
                                </div>
                              </div>

                              {/* CTA */}
                              <button onClick={() => setSelectedFormation(f)}
                                className="w-full py-3 text-white uppercase tracking-[0.12em] hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                                style={{ fontSize: "11px", fontWeight: 700, backgroundColor: f.color }}>
                                <GraduationCap size={16} /> S'inscrire
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Parcours guidés</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Progresser selon vos objectifs
            </h2>
            <p className="text-white/40 max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Des parcours combinant plusieurs formations pour atteindre un objectif précis, avec une cadence réaliste et un résultat durable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {parcours.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 hover:border-white/20 transition-colors">
                <div className="w-10 h-[3px] mb-4" style={{ backgroundColor: p.color }} />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{p.title}</h3>
                  <span className="flex items-center gap-1 text-white/40" style={{ fontSize: "11px", fontWeight: 700 }}>
                    <Clock size={12} /> {p.duration}
                  </span>
                </div>
                <p className="text-white/40 m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{p.desc}</p>
                <div className="space-y-1.5">
                  <span className="text-white/30 uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px", fontWeight: 700 }}>Formations incluses</span>
                  {p.formations.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <CheckCircle size={12} style={{ color: p.color }} />
                      <span className="text-white/60" style={{ fontSize: "12px" }}>{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <GraduationCap size={32} className="text-[#B86B5A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Prête à transformer votre image ?
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Rejoignez le Club IPPOO pour accéder à tous les programmes, parcours et contenus exclusifs à tarif préférentiel.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/club-ippoo" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Rejoindre le Club IPPOO <ArrowRight size={14} />
            </Link>
            <Link to="/catalogue" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Explorer le catalogue <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* MODAL INSCRIPTION */}
      <AnimatePresence>
        {selectedFormation && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/60" onClick={() => setSelectedFormation(null)} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-x-4 top-[10%] lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:w-[520px] z-[90] bg-white max-h-[80vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-6 lg:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${selectedFormation.color}15` }}>
                      <selectedFormation.icon size={18} style={{ color: selectedFormation.color }} />
                    </div>
                    <div>
                      <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", lineHeight: 1.2 }}>Inscription</h3>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{selectedFormation.title}</span>
                    </div>
                  </div>
                  <button onClick={() => setSelectedFormation(null)} className="p-1 text-[#6B6355] hover:text-[#1A1A1A]">✕</button>
                </div>

                <div className="bg-[#F5F0EB] p-4 mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[#6B6355] block" style={{ fontSize: "11px" }}>{selectedFormation.duration} · {selectedFormation.modules} modules</span>
                    <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700 }}>Gratuit</span>
                  </div>
                  <span className="px-2 py-1 text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: selectedFormation.color }}>
                    {selectedFormation.level}
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Nom complet</label>
                    <input type="text" className="w-full border border-black/10 px-4 py-2.5 text-[#1A1A1A]" style={{ fontSize: "14px" }} placeholder="Votre nom" />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Email</label>
                    <input type="email" className="w-full border border-black/10 px-4 py-2.5 text-[#1A1A1A]" style={{ fontSize: "14px" }} placeholder="votre@email.com" />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Téléphone</label>
                    <input type="tel" className="w-full border border-black/10 px-4 py-2.5 text-[#1A1A1A]" style={{ fontSize: "14px" }} placeholder="+221 XX XXX XX XX" />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] mb-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Format préféré</label>
                    <div className="flex gap-2 flex-wrap">
                      {selectedFormation.format.map((fmt) => (
                        <label key={fmt} className="flex items-center gap-2 px-3 py-2 border border-black/10 cursor-pointer hover:border-[#B86B5A]/30 transition-colors">
                          <input type="checkbox" className="accent-[#B86B5A]" />
                          <span style={{ fontSize: "12px" }}>{fmt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => { alert("Inscription envoyée ! Nous vous contacterons sous 24h."); setSelectedFormation(null); }}
                  className="w-full py-3 text-white uppercase tracking-[0.12em] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  style={{ fontSize: "12px", fontWeight: 700, backgroundColor: selectedFormation.color }}
                >
                  <GraduationCap size={18} /> Confirmer l'inscription
                </button>

                <p className="text-[#6B6355] text-center mt-4 m-0" style={{ fontSize: "10px", lineHeight: 1.5 }}>
                  En vous inscrivant, vous serez contactée sous 24h pour finaliser votre inscription et choisir votre créneau.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}