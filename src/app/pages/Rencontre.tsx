import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import {
  Heart, Shield, Search, Sparkles, Users, MessageCircle, Eye, Star,
  CalendarHeart, Lock, Compass, UserCheck, ChevronRight, ArrowRight,
  Quote, CheckCircle, MapPin, Wine, Palette, BookHeart, ChevronDown,
  Mail, Phone, KeyRound, Fingerprint, BadgeCheck, Camera, Image,
  Mic, Video, SlidersHorizontal, Target, Zap, Crown, Gem, Bell,
  BarChart3, History, Settings, ShieldCheck, Ban, Flag, EyeOff,
  Headphones, BookOpen, Ticket, CreditCard, Rocket, MonitorSmartphone,
  Globe, MessageSquare, ThumbsUp, HeartHandshake, Smile, UserPlus,
  Gauge, FileCheck, RefreshCw
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1661332306744-70f9ed1a7f40?w=400&q=80";

const accent = "#D4523A";
const gold = "#E8A830";
const deepBlue = "#1B2A4A";

/* ─── African Pattern CSS helpers ─── */
const waxPattern = "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(212,82,58,0.04) 8px, rgba(212,82,58,0.04) 16px), repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(232,168,48,0.04) 8px, rgba(232,168,48,0.04) 16px)";
const bogolanPattern = "radial-gradient(circle at 20px 20px, rgba(212,82,58,0.06) 2px, transparent 2px), radial-gradient(circle at 40px 40px, rgba(232,168,48,0.05) 2px, transparent 2px)";
const kenteStripe = "repeating-linear-gradient(90deg, #D4523A 0px, #D4523A 3px, #E8A830 3px, #E8A830 6px, #1B2A4A 6px, #1B2A4A 9px, #C8923A 9px, #C8923A 12px)";

/* ─── Profile Gallery images ─── */
const profileGallery = [
  {
    image: "https://images.unsplash.com/photo-1779357807535-15e61ed322ff?w=400&q=80",
    name: "Aminata", age: 27, city: "Bamako", style: "Tresses, wax moderne", compat: 91,
  },
  {
    image: "https://images.unsplash.com/photo-1661256686873-2a7f70f5ea49?w=400&q=80",
    name: "Kwame", age: 33, city: "Accra", style: "Chemise africaine, look chic", compat: 88,
  },
  {
    image: "https://images.unsplash.com/photo-1648328414427-fc902f51808c?w=400&q=80",
    name: "Aissatou", age: 25, city: "Conakry", style: "Afro naturel", compat: 95,
  },
  {
    image: "https://images.unsplash.com/photo-1648328168368-3a25f2152802?w=400&q=80",
    name: "Ibrahim", age: 30, city: "Dakar", style: "Boubou minimaliste", compat: 86,
  },
  {
    image: "https://images.unsplash.com/photo-1661332517932-2d441bfb2994?w=400&q=80",
    name: "Nadia", age: 29, city: "Abidjan", style: "Coiffure naturelle", compat: 92,
  },
  {
    image: "https://images.unsplash.com/photo-1659714838890-43a3ef681277?w=400&q=80",
    name: "Moussa", age: 32, city: "Ouagadougou", style: "Dreadlocks, artistique", compat: 89,
  },
];

/* ─── Visual Themes ─── */
const visualThemes = [
  { name: "African Love", tag: "Culturel &amp; Identitaire", desc: "Terracotta, ocre, vert fonc&eacute;, bleu nuit. Motifs wax stylis&eacute;s et photos naturelles aux teintes chaudes.", colors: ["#D4523A", "#C8923A", "#2D5F3A", "#1B2A4A"], active: true },
  { name: "Night Mode Premium", tag: "&Eacute;l&eacute;gance &amp; S&eacute;duction", desc: "Noir mat, or, rouge vin. Photos artistiques, effets dor&eacute;s, design sophistiqu&eacute;.", colors: ["#1A1A1A", "#E8A830", "#8B2252", "#F5F0E8"], active: false },
  { name: "Romantic Sunset", tag: "Chaleureux &amp; Sensoriel", desc: "D&eacute;grad&eacute;s rose et orange. Illustrations douces, ombres l&eacute;g&egrave;res, chaleureux.", colors: ["#E8856D", "#F4A27C", "#D45A6B", "#B88EC2"], active: false },
  { name: "Love Minimal", tag: "Moderne &amp; &Eacute;pur&eacute;", desc: "Blanc, cr&egrave;me, rose poudr&eacute;. Interface a&eacute;r&eacute;e, s&eacute;rieuse et chic.", colors: ["#FFFFFF", "#F5F0E8", "#D1CBC3", "#DEB5B0"], active: false },
  { name: "Color Pop", tag: "Fun &amp; Dynamique", desc: "Turquoise, jaune vif, rose fluo. Animations l&eacute;g&egrave;res, convivial et &eacute;nerg&eacute;tique.", colors: ["#14B8A6", "#FACC15", "#EC4899", "#3B82F6"], active: false },
  { name: "Neo-Tech", tag: "Futuriste &amp; Innovant", desc: "Bleu n&eacute;on, violet digital, noir anthracite. UI moderne et avant-gardiste.", colors: ["#3B82F6", "#8B5CF6", "#1A1A2E", "#06B6D4"], active: false },
];

/* ═══════════════════════════════════════════════════════════════
   DATA — 11 Feature Categories
   ═══════════════════════════════════════════════════════════════ */

const featureCategories: {
  id: string;
  num: string;
  title: string;
  icon: React.ElementType;
  color: string;
  subsections: { subtitle: string; items: string[] }[];
}[] = [
  {
    id: "inscription",
    num: "01",
    title: "Inscription &amp; Acc&egrave;s",
    icon: UserPlus,
    color: accent,
    subsections: [
      {
        subtitle: "Cr&eacute;ation de compte",
        items: [
          "Inscription par email",
          "Inscription via num&eacute;ro de t&eacute;l&eacute;phone",
          "Inscription via r&eacute;seaux sociaux (optionnel)",
          "Validation du compte par code SMS ou email",
        ],
      },
      {
        subtitle: "Connexion",
        items: [
          "Connexion s&eacute;curis&eacute;e",
          "R&eacute;initialisation du mot de passe",
          "Authentification &agrave; deux facteurs (2FA)",
        ],
      },
      {
        subtitle: "V&eacute;rification de l'identit&eacute;",
        items: [
          "T&eacute;l&eacute;versement d'une pi&egrave;ce d'identit&eacute;",
          "Selfie de validation",
          "Badge &laquo; Profil v&eacute;rifi&eacute; &raquo;",
        ],
      },
    ],
  },
  {
    id: "profil",
    num: "02",
    title: "Profil utilisateur",
    icon: UserCheck,
    color: gold,
    subsections: [
      {
        subtitle: "Informations personnelles",
        items: [
          "Pr&eacute;nom ou pseudo",
          "&Acirc;ge et date de naissance",
          "Localisation g&eacute;ographique",
          "Genre et orientation (selon choix du site)",
        ],
      },
      {
        subtitle: "Informations avanc&eacute;es",
        items: [
          "Centres d'int&eacute;r&ecirc;t",
          "Style de vie",
          "Aspirations relationnelles",
          "Valeurs importantes",
          "Traits de personnalit&eacute;",
          "Habitudes (sport, alimentation, rythme)",
        ],
      },
      {
        subtitle: "&Eacute;l&eacute;ments multim&eacute;dias",
        items: [
          "Galerie photos",
          "Courtes vid&eacute;os de pr&eacute;sentation",
          "Enregistrements audio (optionnel)",
        ],
      },
      {
        subtitle: "Param&egrave;tres de visibilit&eacute;",
        items: [
          "Profil visible ou invisible",
          "Masquer l'&acirc;ge",
          "Masquer la localisation",
          "Afficher seulement aux profils v&eacute;rifi&eacute;s",
        ],
      },
    ],
  },
  {
    id: "recherche",
    num: "03",
    title: "Recherche &amp; D&eacute;couverte",
    icon: Search,
    color: accent,
    subsections: [
      {
        subtitle: "Recherche simple",
        items: [
          "Par &acirc;ge",
          "Par localisation",
          "Par genre",
          "Par disponibilit&eacute; (connect&eacute; / hors ligne)",
        ],
      },
      {
        subtitle: "Recherche avanc&eacute;e",
        items: [
          "Centres d'int&eacute;r&ecirc;t",
          "Niveau d'&eacute;ducation",
          "Profession",
          "Style de vie (fumeur, alcool, sport)",
          "Valeurs et vision relationnelle",
          "Affinit&eacute;s culturelles",
          "Crit&egrave;res physiques (optionnel)",
        ],
      },
      {
        subtitle: "Moteur de recommandation",
        items: [
          "Suggestions intelligentes fond&eacute;es sur la compatibilit&eacute;, le comportement, les pr&eacute;f&eacute;rences et la personnalit&eacute;",
          "Profils populaires pr&egrave;s de vous",
          "Nouveaux utilisateurs",
          "Profils proches de vos centres d'int&eacute;r&ecirc;t",
        ],
      },
    ],
  },
  {
    id: "matching",
    num: "04",
    title: "Matching &amp; Mise en relation",
    icon: Heart,
    color: gold,
    subsections: [
      {
        subtitle: "Matching classique",
        items: [
          "Swipe droite / gauche",
          "Like, Super Like, Pass",
        ],
      },
      {
        subtitle: "Matching intelligent",
        items: [
          "Calcul de compatibilit&eacute;",
          "Tests d'affinit&eacute;s",
          "Questionnaires de personnalit&eacute;",
          "Score de compatibilit&eacute; visible",
        ],
      },
      {
        subtitle: "Matching cibl&eacute;",
        items: [
          "Affinit&eacute; culturelle",
          "Objectifs communs",
          "Style de vie similaire",
          "Historique de conversations positives",
        ],
      },
    ],
  },
  {
    id: "messagerie",
    num: "05",
    title: "Messagerie &amp; Interaction",
    icon: MessageCircle,
    color: accent,
    subsections: [
      {
        subtitle: "Messagerie classique",
        items: [
          "Chat en temps r&eacute;el",
          "Envoi d'images",
          "Envoi de GIFs et emojis",
          "Indicateur de lecture (&laquo; vu &raquo;)",
          "Indicateur en ligne / hors ligne",
        ],
      },
      {
        subtitle: "Interactions avanc&eacute;es",
        items: [
          "Messages vocaux",
          "Appels audio (optionnel)",
          "Appels vid&eacute;o (optionnel)",
          "Fil de conversation guid&eacute; (questions propos&eacute;es)",
        ],
      },
      {
        subtitle: "Interactions sociales",
        items: [
          "Ajouter en favori",
          "Visites du profil",
          "Notifications (match, messages, likes re&ccedil;us)",
        ],
      },
    ],
  },
  {
    id: "securite",
    num: "06",
    title: "S&eacute;curit&eacute; &amp; Confidentialit&eacute;",
    icon: Shield,
    color: gold,
    subsections: [
      {
        subtitle: "Contr&ocirc;le du profil",
        items: [
          "Bloquer un utilisateur",
          "Signaler un comportement abusif",
          "D&eacute;finir qui peut envoyer un message",
          "Masquer son profil dans les recherches",
          "Mode incognito",
        ],
      },
      {
        subtitle: "Mod&eacute;ration",
        items: [
          "Surveillance automatis&eacute;e (contenu sensible, arnaques)",
          "&Eacute;quipe humaine de mod&eacute;ration",
          "Suppression de faux profils",
          "V&eacute;rification biom&eacute;trique (optionnelle)",
        ],
      },
    ],
  },
  {
    id: "premium",
    num: "07",
    title: "Abonnements &amp; Premium",
    icon: Crown,
    color: accent,
    subsections: [
      {
        subtitle: "Abonnement Premium",
        items: [
          "Visibilit&eacute; prioritaire",
          "Voir qui a aim&eacute; votre profil",
          "Retirer les limites de likes",
          "Acc&egrave;s au mode incognito",
          "T&eacute;l&eacute;versement vid&eacute;o illimit&eacute;",
        ],
      },
      {
        subtitle: "Paiement &agrave; l'usage",
        items: [
          "Super Likes",
          "Boost de visibilit&eacute;",
          "&Eacute;v&eacute;nements payants",
          "Appels vid&eacute;o premium",
        ],
      },
    ],
  },
  {
    id: "communaute",
    num: "08",
    title: "Contenus &amp; Communaut&eacute;s",
    icon: Users,
    color: gold,
    subsections: [
      {
        subtitle: "Espaces th&eacute;matiques",
        items: [
          "Groupes d'int&eacute;r&ecirc;t (sport, art, musique, culture)",
          "Discussions communautaires",
          "Forums de conseils relationnels",
        ],
      },
      {
        subtitle: "&Eacute;v&eacute;nements de rencontre",
        items: [
          "Lives th&eacute;matiques",
          "Speed dating en ligne",
          "&Eacute;v&eacute;nements physiques (premium)",
        ],
      },
    ],
  },
  {
    id: "support",
    num: "09",
    title: "Support &amp; Accompagnement",
    icon: Headphones,
    color: accent,
    subsections: [
      {
        subtitle: "Service client",
        items: [
          "Chat d'assistance",
          "FAQ compl&egrave;te",
          "Syst&egrave;me de ticket",
        ],
      },
      {
        subtitle: "Accompagnement relationnel",
        items: [
          "Articles et contenus &eacute;ducatifs",
          "Guides de pr&eacute;sentation",
          "Conseils de communication",
          "Tests de personnalit&eacute; approfondis",
          "Coaching relationnel (humain ou automatis&eacute;)",
        ],
      },
    ],
  },
  {
    id: "dashboard",
    num: "10",
    title: "Tableau de bord",
    icon: BarChart3,
    color: gold,
    subsections: [
      {
        subtitle: "Votre espace personnel",
        items: [
          "Historique des matchings",
          "Statistiques (visites, likes, compatibilit&eacute;s)",
          "Notifications centralis&eacute;es",
          "Gestion de l'abonnement",
          "Param&egrave;tres de s&eacute;curit&eacute;",
        ],
      },
    ],
  },
  {
    id: "admin",
    num: "11",
    title: "Administration &amp; Mod&eacute;ration",
    icon: Settings,
    color: accent,
    subsections: [
      {
        subtitle: "Gestion des utilisateurs",
        items: [
          "Suppression ou bannissement",
          "V&eacute;rification des comptes",
          "Statistiques sur l'activit&eacute;",
        ],
      },
      {
        subtitle: "Gestion du contenu",
        items: [
          "Mod&eacute;ration des photos et vid&eacute;os",
          "Gestion des articles et espaces communautaires",
        ],
      },
    ],
  },
];

/* ─── Highlights (6 top-level features) ─── */
const highlights = [
  { icon: UserCheck, title: "Profils v&eacute;rifi&eacute;s", desc: "Pi&egrave;ce d'identit&eacute;, selfie de validation, badge de confiance. Chaque membre est authentifi&eacute; pour garantir un environnement s&eacute;rieux." },
  { icon: Search, title: "Recherche intelligente", desc: "Filtrez par &acirc;ge, localisation, culture, valeurs, profession, style de vie. Notre moteur de recommandation affine les r&eacute;sultats en continu." },
  { icon: Heart, title: "Matching par affinit&eacute;s", desc: "Score de compatibilit&eacute;, tests de personnalit&eacute;, questionnaires d'affinit&eacute;s. Nos suggestions tiennent compte de qui vous &ecirc;tes vraiment." },
  { icon: MessageCircle, title: "Messagerie compl&egrave;te", desc: "Chat en temps r&eacute;el, vocaux, appels vid&eacute;o, conversations guid&eacute;es. &Eacute;changez &agrave; votre rythme dans un cadre s&eacute;curis&eacute;." },
  { icon: Shield, title: "S&eacute;curit&eacute; renforc&eacute;e", desc: "Mode incognito, blocage, signalement, mod&eacute;ration humaine et automatis&eacute;e. Votre tranquillit&eacute; est notre priorit&eacute;." },
  { icon: Crown, title: "Exp&eacute;rience Premium", desc: "Visibilit&eacute; prioritaire, likes illimit&eacute;s, &eacute;v&eacute;nements exclusifs, appels vid&eacute;o premium. Acc&eacute;dez au meilleur de la rencontre." },
];

/* ─── Profile features ─── */
const profileFeatures = [
  { icon: Eye, label: "Personnalit&eacute; &amp; valeurs" },
  { icon: Star, label: "Style de vie &amp; go&ucirc;ts" },
  { icon: Compass, label: "Vision de l'engagement" },
  { icon: Camera, label: "Galerie photos &amp; vid&eacute;os" },
  { icon: Mic, label: "Capsule audio" },
  { icon: BadgeCheck, label: "Badge v&eacute;rifi&eacute;" },
];

/* ─── Premium plans ─── */
const premiumPlans = [
  {
    name: "Gratuit",
    price: "0",
    period: "",
    highlight: false,
    features: [
      "Cr&eacute;ation de profil compl&egrave;te",
      "Recherche simple",
      "5 likes par jour",
      "Messagerie de base",
      "Acc&egrave;s aux &eacute;v&eacute;nements publics",
    ],
  },
  {
    name: "Premium",
    price: "4 900",
    period: "/ mois",
    highlight: true,
    features: [
      "Likes illimit&eacute;s",
      "Voir qui a aim&eacute; votre profil",
      "Recherche avanc&eacute;e compl&egrave;te",
      "Score de compatibilit&eacute; visible",
      "Messages vocaux illimit&eacute;s",
      "1 Boost de visibilit&eacute; / semaine",
      "Acc&egrave;s aux &eacute;v&eacute;nements premium",
    ],
  },
  {
    name: "VIP",
    price: "9 900",
    period: "/ mois",
    highlight: false,
    features: [
      "Tout Premium inclus",
      "Mode incognito",
      "Appels vid&eacute;o illimit&eacute;s",
      "Super Likes illimit&eacute;s",
      "Coaching relationnel personnalis&eacute;",
      "Acc&egrave;s Speed Dating VIP",
      "Badge VIP dor&eacute;",
      "Support prioritaire",
    ],
  },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    name: "Ama K.",
    age: 31,
    city: "Abidjan",
    image: "https://images.unsplash.com/photo-1665888009346-94ed9eb36b9c?w=400&q=80",
    text: "J'ai toujours eu du mal avec les applications de rencontre classiques. Ici, j'ai eu le sentiment d'&ecirc;tre trait&eacute;e comme une personne &agrave; part enti&egrave;re. Les questionnaires de compatibilit&eacute; m'ont aid&eacute;e &agrave; mieux comprendre ce que je cherchais r&eacute;ellement.",
    match: "Compatible &agrave; 94%",
  },
  {
    name: "Kofi M.",
    age: 35,
    city: "Douala",
    image: "https://images.unsplash.com/photo-1726833648461-d3c9775c51db?w=400&q=80",
    text: "Ce qui m'a convaincu, c'est la v&eacute;rification des profils et la qualit&eacute; des &eacute;changes. J'ai rencontr&eacute; ma compagne apr&egrave;s trois mois. Nous avons d'abord construit une vraie conversation avant de nous voir. Cette approche progressive a tout chang&eacute;.",
    match: "Ensemble depuis 8 mois",
  },
  {
    name: "Fatou D.",
    age: 28,
    city: "Dakar",
    image: "https://images.unsplash.com/photo-1642808637173-070a839ddae2?w=400&q=80",
    text: "La dimension culturelle d'IPPOO FASHION m'a tout de suite parl&eacute;. On peut exprimer ses affinit&eacute;s avec la mode, l'art, la musique. Les &eacute;v&eacute;nements th&eacute;matiques permettent de rencontrer des gens dans un contexte plus naturel.",
    match: "3 &eacute;v&eacute;nements assist&eacute;s",
  },
];

/* ─── Thematic spaces ──�� */
const thematicSpaces = [
  {
    icon: Wine,
    title: "Rencontres &Eacute;l&eacute;gantes",
    desc: "Soir&eacute;es raffin&eacute;es dans des lieux soigneusement s&eacute;lectionn&eacute;s. Cocktails, d&icirc;ners, expositions : rencontrez dans un cadre &agrave; la hauteur de vos attentes.",
    image: "https://images.unsplash.com/photo-1546813808-e3edc459f8b6?w=400&q=80",
    color: accent,
  },
  {
    icon: Palette,
    title: "Rencontres Culturelles",
    desc: "Autour de la mode, de l'art, de la musique ou du cin&eacute;ma africain. Partagez vos passions et d&eacute;couvrez des personnes qui vibrent aux m&ecirc;mes fr&eacute;quences.",
    image: "https://images.unsplash.com/photo-1778208006401-62726d39b4d7?w=400&q=80",
    color: gold,
  },
  {
    icon: BookHeart,
    title: "Coaching Relationnel",
    desc: "Ateliers de communication, d&eacute;couverte de soi, gestion des &eacute;motions. Nos sp&eacute;cialistes vous accompagnent pour mieux vivre chaque &eacute;tape de la relation.",
    image: "https://images.unsplash.com/photo-1648329933601-01d1875f0b7e?w=400&q=80",
    color: accent,
  },
];

/* ─── FAQ ─── */
const faqItems = [
  { q: "L'inscription est-elle gratuite ?", a: "Oui, la cr&eacute;ation de votre profil et l'acc&egrave;s aux fonctionnalit&eacute;s de base sont enti&egrave;rement gratuits. Des options Premium et VIP sont disponibles pour acc&eacute;der &agrave; des outils avanc&eacute;s de matching, de coaching et d'&eacute;v&eacute;nements exclusifs." },
  { q: "Comment les profils sont-ils v&eacute;rifi&eacute;s ?", a: "Chaque inscription passe par un processus de validation incluant le t&eacute;l&eacute;versement d'une pi&egrave;ce d'identit&eacute;, un selfie de validation et l'engagement &agrave; respecter notre charte. Les badges de confiance attestent du niveau de v&eacute;rification." },
  { q: "Puis-je contr&ocirc;ler qui voit mon profil ?", a: "Absolument. Vous pouvez rendre votre profil visible ou invisible, masquer votre &acirc;ge ou votre localisation, activer le mode incognito, et choisir de n'appara&icirc;tre qu'aupr&egrave;s des profils v&eacute;rifi&eacute;s." },
  { q: "La plateforme est-elle disponible dans toute l'Afrique ?", a: "Oui, IPPOO FASHION Rencontre est accessible partout en Afrique et dans la diaspora. Notre algorithme prend en compte la localisation pour optimiser les suggestions, tout en vous permettant d'&eacute;largir votre recherche." },
  { q: "Comment fonctionne le matching intelligent ?", a: "Notre syst&egrave;me analyse vos valeurs, vos habitudes, votre temp&eacute;rament, vos pr&eacute;f&eacute;rences de communication et votre vision du couple. Un score de compatibilit&eacute; est calcul&eacute; en combinant tests d'affinit&eacute;s, questionnaires de personnalit&eacute; et historique de conversations positives." },
  { q: "Quels types d'&eacute;v&eacute;nements sont organis&eacute;s ?", a: "Lives th&eacute;matiques, speed dating en ligne, soir&eacute;es culturelles autour de la mode et de l'art, ateliers de d&eacute;veloppement personnel, &eacute;v&eacute;nements physiques premium. Chaque &eacute;v&eacute;nement est pens&eacute; pour favoriser des connexions authentiques." },
  { q: "Comment fonctionne l'abonnement Premium ?", a: "L'abonnement Premium &agrave; 4 900 FCFA/mois vous donne acc&egrave;s aux likes illimit&eacute;s, &agrave; la recherche avanc&eacute;e compl&egrave;te, aux scores de compatibilit&eacute;, aux messages vocaux illimit&eacute;s et &agrave; un boost de visibilit&eacute; hebdomadaire. L'offre VIP &agrave; 9 900 FCFA/mois ajoute le mode incognito, les appels vid&eacute;o et le coaching relationnel." },
  { q: "Puis-je b&eacute;n&eacute;ficier d'un coaching relationnel ?", a: "Oui, les membres VIP acc&egrave;dent &agrave; un accompagnement personnalis&eacute; avec des guides de pr&eacute;sentation, des tests de personnalit&eacute; approfondis, des conseils de communication et un coaching relationnel humain ou automatis&eacute;." },
];

/* ─── Stats ─── */
const stats = [
  { value: "12 000+", label: "Membres actifs" },
  { value: "94%", label: "Profils v&eacute;rifi&eacute;s" },
  { value: "3 200+", label: "Connexions cr&eacute;&eacute;es" },
  { value: "87%", label: "Taux de satisfaction" },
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

function FeatureCategoryCard({ cat, index }: { cat: typeof featureCategories[0]; index: number }) {
  const [expanded, setExpanded] = React.useState(false);
  const Icon = cat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 p-5 text-left"
      >
        <div className="rounded-xl w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${cat.color}14` }}>
          <Icon size={20} color={cat.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: "11px", color: cat.color, fontWeight: 700 }}>{cat.num}</span>
            <span style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: cat.title }} />
          </div>
          <span style={{ fontSize: "11px", color: "#9B9285" }}>{cat.subsections.length} {cat.subsections.length > 1 ? "sous-sections" : "sous-section"} &bull; {cat.subsections.reduce((acc, s) => acc + s.items.length, 0)} fonctionnalit&eacute;s</span>
        </div>
        <ChevronDown size={18} color="#9B9285" className="flex-shrink-0 transition-transform duration-300" style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }} />
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-4" style={{ borderTop: "1px solid #F0EBE3" }}>
          {cat.subsections.map((sub, si) => (
            <div key={si} className="pt-4">
              <h4 className="mb-2.5" style={{ fontSize: "12px", color: cat.color, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: sub.subtitle }} />
              <ul className="space-y-1.5">
                {sub.items.map((item, ii) => (
                  <li key={ii} className="flex items-start gap-2">
                    <CheckCircle size={13} color={cat.color} className="mt-0.5 flex-shrink-0 opacity-60" />
                    <span style={{ fontSize: "12.5px", color: "#6B6355", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════ */

export function Rencontre() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [isRegistered, setIsRegistered] = React.useState(() => {
    try { return localStorage.getItem("ippoo_rencontre_registered") === "true"; } catch { return false; }
  });
  const [showRegModal, setShowRegModal] = React.useState(false);
  const [regForm, setRegForm] = React.useState({ prenom: "", tel: "", email: "", ville: "", objectif: "" });
  const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({});

  const handleRegister = () => {
    if (!regForm.prenom || !regForm.email) return;
    try { localStorage.setItem("ippoo_rencontre_registered", "true"); } catch {}
    setIsRegistered(true);
    setShowRegModal(false);
  };

  const scrollToSection = (id: string) => {
    if (!isRegistered) { setShowRegModal(true); return; }
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const portals = [
    { id: "profils", icon: UserCheck, title: "Profils", desc: "Galerie de profils v&eacute;rifi&eacute;s", color: accent, free: true },
    { id: "matching", icon: Heart, title: "Matching", desc: "Swipe, Like &amp; Compatibilit&eacute;", color: "#E57373", free: false },
    { id: "messagerie", icon: MessageCircle, title: "Messagerie", desc: "Chat, vocaux &amp; vid&eacute;o", color: gold, free: false },
    { id: "stories", icon: Eye, title: "Stories", desc: "Stories 24h &amp; Communaut&eacute;", color: "#7C3AED", free: false },
    { id: "outils", icon: Sparkles, title: "Outils", desc: "Quiz, horoscope &amp; coaching", color: "#10B981", free: false },
    { id: "boutique", icon: Gem, title: "Boutique", desc: "Cadeaux, boost &amp; packs", color: "#D4568A", free: false },
    { id: "evenements", icon: CalendarHeart, title: "&Eacute;v&eacute;nements", desc: "Soir&eacute;es &amp; speed dating", color: accent, free: false },
    { id: "dashboard", icon: BarChart3, title: "Tableau de bord", desc: "Statistiques &amp; suivi", color: gold, free: false },
    { id: "premium", icon: Crown, title: "Premium", desc: "Abonnements &amp; VIP", color: "#E8A830", free: true },
    { id: "securite", icon: Shield, title: "S&eacute;curit&eacute;", desc: "Confidentialit&eacute; &amp; contr&ocirc;le", color: "#1B2A4A", free: false },
    { id: "themes", icon: Palette, title: "Th&egrave;mes", desc: "6 ambiances visuelles", color: "#14B8A6", free: true },
    { id: "support", icon: Headphones, title: "Support", desc: "Aide &amp; accompagnement", color: "#6B6355", free: true },
  ];

  const filteredCategories = activeTab === "all"
    ? featureCategories
    : featureCategories.filter(c => c.id === activeTab);

  return (
    <div style={{ backgroundColor: "#FAF8F5" }}>
      <EditableSection pageId="rencontre" slotId="hero" />

      {/* ═══ REGISTRATION MODAL ═══ */}
      {showRegModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}>
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.35 }}
            className="rounded-3xl w-full max-w-md relative overflow-hidden" style={{ backgroundColor: "#1A1A1A", border: "1px solid rgba(232,168,48,0.2)" }}>
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${accent}, ${gold}, ${accent})` }} />
            <button onClick={() => setShowRegModal(false)} className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors" style={{ fontSize: "20px" }}>&times;</button>
            <div className="p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-2">
                <Heart size={20} color={accent} />
                <span style={{ fontSize: "10px", color: gold, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }}>IPPOO Rencontre</span>
              </div>
              <h3 className="text-white mb-2" style={{ fontSize: "clamp(18px, 3vw, 22px)" }}>
                <span dangerouslySetInnerHTML={{ __html: "Cr&eacute;ez votre profil " }} />
                <span style={{ color: gold }}>gratuitement</span>
              </h3>
              <p className="mb-5" style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Inscrivez-vous pour acc&eacute;der &agrave; tous les portails : matching, messagerie, stories, &eacute;v&eacute;nements, boutique et plus." }} />
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.06em" }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;nom *" }} />
                    <input type="text" value={regForm.prenom} onChange={e => setRegForm(p => ({ ...p, prenom: e.target.value }))} className="w-full mt-1 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/20 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "12px" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.06em" }} dangerouslySetInnerHTML={{ __html: "T&eacute;l&eacute;phone" }} />
                    <input type="tel" value={regForm.tel} onChange={e => setRegForm(p => ({ ...p, tel: e.target.value }))} className="w-full mt-1 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/20 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "12px" }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Email *</label>
                  <input type="email" value={regForm.email} onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))} className="w-full mt-1 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/20 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "12px" }} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Ville</label>
                    <input type="text" value={regForm.ville} onChange={e => setRegForm(p => ({ ...p, ville: e.target.value }))} className="w-full mt-1 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/20 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "12px" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Objectif</label>
                    <select value={regForm.objectif} onChange={e => setRegForm(p => ({ ...p, objectif: e.target.value }))} className="w-full mt-1 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-white/60 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "12px" }}>
                      <option value="" style={{ color: "#1A1A1A" }}>Choisir...</option>
                      <option value="relation" style={{ color: "#1A1A1A" }}>Relation</option>
                      <option value="decouverte" style={{ color: "#1A1A1A" }}>D&eacute;couvrir</option>
                      <option value="amitie" style={{ color: "#1A1A1A" }}>Amiti&eacute;</option>
                    </select>
                  </div>
                </div>
                <button onClick={handleRegister} className="w-full rounded-lg py-3 text-white transition-opacity hover:opacity-90 mt-1" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "S'inscrire et acc&eacute;der" }} />
                <p className="text-center" style={{ fontSize: "9px", color: "rgba(255,255,255,0.25)" }} dangerouslySetInnerHTML={{ __html: "En vous inscrivant, vous acceptez nos conditions." }} />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ═══ APP-STYLE HERO ═══ */}
      <div className="relative overflow-hidden" style={{ minHeight: "320px" }}>
        <ImageWithFallback src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "repeating-linear-gradient(60deg, transparent, transparent 30px, rgba(232,168,48,0.2) 30px, rgba(232,168,48,0.2) 31px)", backgroundSize: "60px 60px" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-end" style={{ minHeight: "320px", paddingBottom: "36px" }}>
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Heart size={20} color={accent} fill={accent} />
                <span className="text-white" style={{ fontSize: "16px", fontFamily: "'Playfair Display', serif" }}>IPPOO <span style={{ color: gold }}>Rencontre</span></span>
              </div>
              {isRegistered ? (
                <div className="flex items-center gap-2">
                  <div className="rounded-full px-3 py-1 flex items-center gap-1.5" style={{ backgroundColor: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22C55E" }} />
                    <span style={{ fontSize: "10px", color: "#22C55E", fontWeight: 600 }}>En ligne</span>
                  </div>
                  <button onClick={() => { try { localStorage.removeItem("ippoo_rencontre_registered"); } catch {} setIsRegistered(false); }} className="rounded-full px-2.5 py-1 text-white/40 hover:text-white/80 transition-colors" style={{ fontSize: "9px", border: "1px solid rgba(255,255,255,0.15)" }} dangerouslySetInnerHTML={{ __html: "D&eacute;connexion" }} />
                </div>
              ) : (
                <button onClick={() => setShowRegModal(true)} className="rounded-full px-4 py-1.5 text-white flex items-center gap-1.5" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>
                  <UserPlus size={13} />
                  S'inscrire
                </button>
              )}
            </div>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 38px)" }}>
              <span dangerouslySetInnerHTML={{ __html: "Rencontrez quelqu'un. " }} />
              <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "Vraiment." }} />
            </h1>
            <p className="text-white/70 max-w-xl mb-4" style={{ fontSize: "clamp(13px, 1.8vw, 15px)", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "Un espace o&ugrave; chaque personne peut se pr&eacute;senter avec profondeur, v&eacute;rit&eacute; et la possibilit&eacute; d'&ecirc;tre comprise." }} />
            <div className="flex flex-wrap gap-4">
              {stats.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span style={{ fontSize: "clamp(16px, 2vw, 20px)", color: gold, fontFamily: "'Playfair Display', serif" }}>{s.value}</span>
                  <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)" }} dangerouslySetInnerHTML={{ __html: s.label }} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ═══ KENTE ═══ */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══ QUICK ACCESS GRID ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 style={{ fontSize: "clamp(18px, 2.5vw, 24px)", color: "#1A1A1A" }}>
              {isRegistered
                ? <span dangerouslySetInnerHTML={{ __html: "Vos <span style='color:#D4523A'>portails</span>" }} />
                : <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrez les <span style='color:#D4523A'>portails</span>" }} />
              }
            </h2>
            {!isRegistered && <p style={{ fontSize: "12px", color: "#9B9285", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: "Inscrivez-vous pour d&eacute;verrouiller tous les acc&egrave;s" }} />}
          </div>
          {!isRegistered && (
            <button onClick={() => setShowRegModal(true)} className="rounded-full px-5 py-2 text-white flex items-center gap-1.5" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>
              <Lock size={13} />
              <span dangerouslySetInnerHTML={{ __html: "D&eacute;verrouiller" }} />
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {portals.map((p, i) => {
            const isLocked = !p.free && !isRegistered;
            const Icon = p.icon;
            return (
              <motion.button key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}
                onClick={() => scrollToSection(p.id)}
                className="rounded-2xl p-4 text-center transition-all relative overflow-hidden group"
                style={{ backgroundColor: isLocked ? "#F5F0E8" : "#FFFFFF", border: `1px solid ${isLocked ? "#E8E2D8" : p.color + "30"}`, opacity: isLocked ? 0.7 : 1 }}>
                {!isLocked && <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: `${p.color}08` }} />}
                <div className="relative z-10">
                  <div className="rounded-full w-11 h-11 flex items-center justify-center mx-auto mb-2.5" style={{ backgroundColor: isLocked ? "#E8E2D8" : `${p.color}14` }}>
                    {isLocked ? <Lock size={16} color="#9B9285" /> : <Icon size={18} color={p.color} />}
                  </div>
                  <span className="block mb-0.5" style={{ fontSize: "12px", color: isLocked ? "#9B9285" : "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: p.title }} />
                  <span style={{ fontSize: "9.5px", color: isLocked ? "#C4BEB4" : "#9B9285", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
                </div>
                {isLocked && <div className="absolute top-2 right-2"><Lock size={10} color="#C4BEB4" /></div>}
              </motion.button>
            );
          })}
        </div>
        {isRegistered && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 flex flex-wrap gap-2 justify-center">
            {[
              { label: "Commencer le matching", icon: Heart, color: accent },
              { label: "Explorer les profils", icon: Search, color: gold },
              { label: "Rejoindre un &eacute;v&eacute;nement", icon: CalendarHeart, color: "#7C3AED" },
              { label: "Passer Premium", icon: Crown, color: "#E8A830" },
            ].map((btn, i) => (
              <button key={i} className="rounded-full px-4 py-2 flex items-center gap-2 transition-colors hover:opacity-90"
                style={{ fontSize: "11px", fontWeight: 600, backgroundColor: `${btn.color}12`, color: btn.color, border: `1px solid ${btn.color}25` }}>
                <btn.icon size={13} />
                <span dangerouslySetInnerHTML={{ __html: btn.label }} />
              </button>
            ))}
          </motion.div>
        )}
      </section>

      {/* ═══ GATE FOR NON-REGISTERED ═══ */}
      {!isRegistered && (
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-6 lg:p-8 text-center" style={{ backgroundColor: "#1A1A1A" }}>
            <Lock size={28} color={gold} className="mx-auto mb-3" />
            <h3 className="text-white mb-2" style={{ fontSize: "18px" }} dangerouslySetInnerHTML={{ __html: "Cr&eacute;ez votre profil pour tout d&eacute;verrouiller" }} />
            <p className="mb-5 max-w-md mx-auto" style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "L'inscription est gratuite et vous donne acc&egrave;s imm&eacute;diat au matching, &agrave; la messagerie, aux stories, aux &eacute;v&eacute;nements, &agrave; la boutique et &agrave; tous les outils." }} />
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {["Matching intelligent", "Messagerie compl&egrave;te", "Stories &amp; communaut&eacute;", "&Eacute;v&eacute;nements exclusifs", "Tableau de bord", "Coaching VIP"].map((f, i) => (
                <span key={i} className="rounded-full px-3 py-1 flex items-center gap-1.5" style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <CheckCircle size={10} color={gold} />
                  <span dangerouslySetInnerHTML={{ __html: f }} />
                </span>
              ))}
            </div>
            <button onClick={() => setShowRegModal(true)} className="rounded-full px-8 py-3 text-white inline-flex items-center gap-2" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 700 }}>
              <UserPlus size={16} />
              <span dangerouslySetInnerHTML={{ __html: "S'inscrire gratuitement" }} />
            </button>
          </motion.div>
        </div>
      )}

      {/* ═══ ALL SECTIONS — visible after registration ═══ */}
      <div style={{ display: isRegistered ? "block" : "none" }}>

      {/* ── HIGHLIGHTS (6 top-level) ── */}
      <section ref={el => { sectionRefs.current["profils"] = el; }} className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Un cadre pens&eacute; pour " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "la qualit&eacute; des connexions" }} />
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "S&eacute;curit&eacute;, authenticit&eacute;, compatibilit&eacute;, messagerie compl&egrave;te et accompagnement. Tout a &eacute;t&eacute; pens&eacute; pour que vous rencontriez des personnes qui vous correspondent." }} />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl p-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-xl w-10 h-10 flex items-center justify-center mb-4" style={{ backgroundColor: `${accent}15` }}>
                <f.icon size={20} color={accent} />
              </div>
              <h3 className="mb-2" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: f.title }} />
              <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── PROFILE GALLERY — African Premium Portraits ── */}
      <section ref={el => { sectionRefs.current["securite"] = el; }} className="relative overflow-hidden" style={{ backgroundImage: waxPattern, backgroundSize: "32px 32px", backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Galerie de profils" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Des visages " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "authentiques et valoris&eacute;s" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Coiffures naturelles, tresses, afros, dreadlocks. Tenues &eacute;l&eacute;gantes en wax moderne ou boubou minimaliste. Chaque profil est mis en lumi&egrave;re avec des tons chauds et une esth&eacute;tique africaine premium." }} />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {profileGallery.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden group cursor-pointer" style={{ border: "1px solid #E8E2D8" }}>
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" style={{ filter: "saturate(1.05) contrast(1.03)" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {/* Verified badge */}
                  <div className="absolute top-2.5 right-2.5 rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}>
                    <BadgeCheck size={14} color="#FFFFFF" />
                  </div>
                  {/* Compatibility badge */}
                  <div className="absolute top-2.5 left-2.5 rounded-full px-2 py-0.5" style={{ backgroundColor: "rgba(212,82,58,0.85)", fontSize: "9px", fontWeight: 700, color: "#FFFFFF" }}>
                    {p.compat}%
                  </div>
                  {/* Info */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <div className="text-white" style={{ fontSize: "13px" }}>{p.name}, {p.age}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={9} color={gold} />
                      <span className="text-white/70" style={{ fontSize: "10px" }}>{p.city}</span>
                    </div>
                    <span className="text-white/50 block mt-0.5" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.style }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8" style={{ fontSize: "12px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Tous les profils sont v&eacute;rifi&eacute;s &bull; Photos r&eacute;centes &bull; Peaux bien &eacute;clair&eacute;es &bull; Lumi&egrave;re chaude &bull; Looks afro et tenues &eacute;l&eacute;gantes" }} />
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── COUPLE IMAGE BANNER ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "320px" }}>
        <ImageWithFallback src="https://images.unsplash.com/photo-1665944017732-278d6811da07?w=400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(212,82,58,0.55) 0%, rgba(26,26,26,0.7) 50%, rgba(232,168,48,0.4) 100%)" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24 flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-white mb-4" style={{ fontSize: "clamp(22px, 3.5vw, 36px)" }}>
              <span dangerouslySetInnerHTML={{ __html: "L'amour a " }} />
              <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "le visage de l'Afrique" }} />
            </h2>
            <p className="text-white/80 max-w-xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: "Nos profils mettent en valeur la beaut&eacute; naturelle, les coiffures authentiques, les tenues wax modernes et les looks africains revisit&eacute;s. Un espace o&ugrave; chaque identit&eacute; culturelle est c&eacute;l&eacute;br&eacute;e avec &eacute;l&eacute;gance." }} />
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              {["Afro &amp; naturel", "Tresses &amp; braids", "Wax moderne", "Boubou minimaliste", "Chemises africaines"].map((t, i) => (
                <span key={i} className="rounded-full px-3.5 py-1.5 text-white" style={{ fontSize: "10px", fontWeight: 600, backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }} dangerouslySetInnerHTML={{ __html: t }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── EDITORIAL ── */}
      <EditorialSection
        accentColor={accent}
        tag="&Eacute;ditorial"
        title="Plus qu'un site de rencontre."
        titleAccent="Un espace de confiance."
        heroImage="https://images.unsplash.com/photo-1645396408010-a2920483c0a0?w=400&q=80"
        subtitle="La rencontre m&eacute;rite un cadre &agrave; la hauteur de vos attentes. Un espace o&ugrave; vous pouvez &ecirc;tre vous-m&ecirc;me, sans pression, sans jugement."
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1742445972540-2f64de4eb4f3?w=400&q=80",
            text: "Vous vous &ecirc;tes d&eacute;j&agrave; inscrit(e) sur une plateforme de rencontre et vous avez ressenti cette frustration : des profils vides, des conversations qui s'essoufflent au bout de trois messages, des intentions floues. Sur IPPOO FASHION, nous avons voulu changer cela. Votre profil devient un v&eacute;ritable espace de pr&eacute;sentation personnelle. Vous pouvez y partager vos valeurs, votre vision du couple, votre sensibilit&eacute;, vos habitudes de vie et l'&eacute;nergie relationnelle que vous souhaitez construire.",
          },
          {
            type: "quote",
            quote: "La rencontre la plus pr&eacute;cieuse est celle o&ugrave; l'on se reconna&icirc;t, pas par le visage, mais par la r&eacute;sonance.",
            quoteAuthor: "L'&eacute;quipe IPPOO FASHION",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1645396483235-ab6ed0fe3f8a?w=400&q=80",
            text: "Apprendre &agrave; se conna&icirc;tre, &agrave; son rythme, dans un espace qui respecte le temps n&eacute;cessaire &agrave; toute relation sinc&egrave;re.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1589199051916-92cd36b97ffa?w=400&q=80",
            text: "La mani&egrave;re dont vous vous pr&eacute;sentez, dont vous vous habillez, dont vous vous exprimez fait partie de l'exp&eacute;rience relationnelle. Sur IPPOO FASHION, nous cr&eacute;ons des passerelles entre votre identit&eacute; personnelle, vos go&ucirc;ts, vos pr&eacute;f&eacute;rences esth&eacute;tiques et les liens que vous souhaitez d&eacute;velopper.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1651616058247-68a3b8779cc2?w=400&q=80",
            text: "La rencontre ne se limite pas au face-&agrave;-face. Nous proposons aussi des &eacute;v&eacute;nements th&eacute;matiques, des espaces communautaires, des rencontres autour de la culture, de la mode, du lifestyle et du d&eacute;veloppement personnel. Ces contextes plus naturels favorisent des connexions plus spontan&eacute;es et plus vari&eacute;es.",
          },
          {
            type: "quote",
            quote: "Ici, vous avez la possibilit&eacute; de vous pr&eacute;senter avec authenticit&eacute;, de d&eacute;couvrir des personnes compatibles et de construire des &eacute;changes dans un cadre &eacute;l&eacute;gant, structur&eacute; et rassurant.",
            quoteAuthor: "IPPOO FASHION",
          },
        ]}
      />

      {/* ── YOUR PROFILE ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Votre profil, " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "votre v&eacute;rit&eacute;" }} />
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Bien plus qu'une photo et un pr&eacute;nom. Galerie photos, vid&eacute;os, capsule audio, badge de v&eacute;rification : votre profil devient un espace riche pour partager qui vous &ecirc;tes vraiment." }} />
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {profileFeatures.map((pf, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
              className="rounded-2xl p-5 text-center" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${gold}18` }}>
                <pf.icon size={20} color={gold} />
              </div>
              <span style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: pf.label }} />
            </motion.div>
          ))}
        </div>

        {/* Visual profile preview */}
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative" style={{ minHeight: "320px" }}>
              <ImageWithFallback src="https://images.unsplash.com/photo-1763346757081-6db3e7f324cb?w=400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center" style={{ backgroundColor: "#FFFFFF" }}>
              <span className="inline-block rounded-full px-3 py-1 mb-4 self-start" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Exp&eacute;rience mobile" }} />
              <h3 className="mb-4" style={{ fontSize: "clamp(18px, 2.5vw, 24px)", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Votre rencontre, o&ugrave; que vous soyez" }} />
              <p style={{ fontSize: "14px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Explorez les profils, recevez des suggestions compatibles, &eacute;changez en toute s&eacute;curit&eacute; via chat, vocaux ou appels vid&eacute;o, et avancez &agrave; votre rythme. Swipe, like, super like, conversations guid&eacute;es, tout est accessible depuis votre mobile." }} />
              <div className="flex flex-wrap gap-2 mt-6">
                {["Favoris", "Suggestions", "Messagerie", "Alertes", "Appels vid&eacute;o", "Mode incognito"].map((tag, i) => (
                  <span key={i} className="rounded-full px-3 py-1" style={{ fontSize: "11px", backgroundColor: "#FAF8F5", color: "#6B6355", border: "1px solid #E8E2D8" }} dangerouslySetInnerHTML={{ __html: tag }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
         ── ALL 11 FEATURE CATEGORIES (accordion) ──
         ════════════════════════════════════════���═════════════════ */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-6">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Fonctionnalit&eacute;s compl&egrave;tes" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Tout ce qui vous attend " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "sur la plateforme" }} />
            </h2>
            <p className="mt-3 max-w-2xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "11 cat&eacute;gories de fonctionnalit&eacute;s couvrant l'inscription, le profil, la recherche, le matching, la messagerie, la s&eacute;curit&eacute;, les abonnements, les communaut&eacute;s, le support, le tableau de bord et l'administration." }} />
          </motion.div>

          {/* Tab filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            <button
              onClick={() => setActiveTab("all")}
              className="rounded-full px-4 py-1.5 transition-colors"
              style={{
                fontSize: "11px",
                fontWeight: 700,
                backgroundColor: activeTab === "all" ? accent : "transparent",
                color: activeTab === "all" ? "#FFFFFF" : "#6B6355",
                border: `1px solid ${activeTab === "all" ? accent : "#E8E2D8"}`,
              }}
            >
              Tout voir (11)
            </button>
            {featureCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(activeTab === cat.id ? "all" : cat.id)}
                className="rounded-full px-3 py-1.5 transition-colors"
                style={{
                  fontSize: "11px",
                  backgroundColor: activeTab === cat.id ? cat.color : "transparent",
                  color: activeTab === cat.id ? "#FFFFFF" : "#6B6355",
                  border: `1px solid ${activeTab === cat.id ? cat.color : "#E8E2D8"}`,
                }}
                dangerouslySetInnerHTML={{ __html: cat.num }}
              />
            ))}
          </div>

          {/* Category cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCategories.map((cat, i) => (
              <FeatureCategoryCard key={cat.id} cat={cat} index={i} />
            ))}
          </div>

          {/* Total count */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8">
            <p style={{ fontSize: "12px", color: "#9B9285" }}>
              <span style={{ color: accent, fontWeight: 700 }}>{featureCategories.reduce((a, c) => a + c.subsections.reduce((b, s) => b + s.items.length, 0), 0)}</span>
              <span dangerouslySetInnerHTML={{ __html: " fonctionnalit&eacute;s au total &bull; " }} />
              <span style={{ color: gold, fontWeight: 700 }}>{featureCategories.reduce((a, c) => a + c.subsections.length, 0)}</span>
              <span> modules</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── HOW IT WORKS ── */}
      <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Comment " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "&ccedil;a fonctionne" }} />
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Cr&eacute;ez votre compte", desc: "Email, t&eacute;l&eacute;phone ou r&eacute;seaux sociaux. Validez par code SMS, t&eacute;l&eacute;versez votre pi&egrave;ce d'identit&eacute; et votre selfie pour obtenir le badge v&eacute;rifi&eacute;." },
            { step: "02", title: "Enrichissez votre profil", desc: "Ajoutez vos photos, vid&eacute;os, capsules audio. Renseignez vos valeurs, votre style de vie, vos aspirations relationnelles et vos traits de personnalit&eacute;." },
            { step: "03", title: "D&eacute;couvrez et matchez", desc: "Recherche avanc&eacute;e, swipe, like, super like. Tests d'affinit&eacute;s et score de compatibilit&eacute; pour trouver les profils qui vous correspondent vraiment." },
            { step: "04", title: "&Eacute;changez et rencontrez", desc: "Chat en temps r&eacute;el, vocaux, appels vid&eacute;o, conversations guid&eacute;es. Participez &agrave; nos &eacute;v&eacute;nements pour passer du virtuel au r&eacute;el." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center">
              <div className="rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: accent, color: "#FFFFFF", fontSize: "18px" }}>
                {s.step}
              </div>
              <h3 className="mb-2" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: s.title }} />
              <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: s.desc }} />
            </motion.div>
          ))}
        </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
         NEW: CONCEPT & VISION
         ═══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ backgroundImage: waxPattern, backgroundSize: "32px 32px", backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Notre vision" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Une plateforme pens&eacute;e pour " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "l'Afrique et sa diaspora" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "IPPOO Rencontre est n&eacute;e d'une conviction : la rencontre amoureuse m&eacute;rite un cadre qui respecte les valeurs, les cultures et les identit&eacute;s. Pas de profils jetables. Des liens authentiques." }} />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
              <div className="relative" style={{ height: "360px" }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1648329008114-bce0ec0b5950?w=400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="space-y-5">
                {[
                  { icon: Globe, title: "Vision panafricaine", desc: "Accessible partout en Afrique et dans la diaspora. Notre algorithme int&egrave;gre les affinit&eacute;s culturelles, linguistiques et g&eacute;ographiques pour des suggestions pertinentes." },
                  { icon: HeartHandshake, title: "Valeurs au centre", desc: "Respect, authenticit&eacute;, s&eacute;rieux. Nous croyons que la rencontre durable repose sur des valeurs partag&eacute;es, pas sur des photos retouch&eacute;es." },
                  { icon: Shield, title: "Confidentialit&eacute; totale", desc: "Vos donn&eacute;es personnelles sont prot&eacute;g&eacute;es. Mode incognito, contr&ocirc;le de visibilit&eacute;, charte de bonne conduite. Votre vie priv&eacute;e est sacr&eacute;e." },
                  { icon: FileCheck, title: "Charte de bonne conduite", desc: "Chaque membre s'engage &agrave; respecter notre charte. Comportements abusifs, faux profils et arnaques sont syst&eacute;matiquement sanctionn&eacute;s." },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.08 }}
                    className="flex gap-4">
                    <div className="rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}10` }}>
                      <item.icon size={18} color={accent} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "14px", color: "#1A1A1A", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                      <p style={{ fontSize: "12.5px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: SWIPE & MATCHING DEMO
         ═══════════════════════════════════════════════════ */}
      <section ref={el => { sectionRefs.current["matching"] = el; }} className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Matching interactif" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Swipez, likez, " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "connectez" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Like, Super Like, Pass ou Rewind. Notre interface de swipe int&egrave;gre un score de compatibilit&eacute; calcul&eacute; en temps r&eacute;el &agrave; partir de vos valeurs, habitudes et centres d'int&eacute;r&ecirc;t." }} />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Mock swipe card */}
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl overflow-hidden relative" style={{ border: "2px solid #E8E2D8", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}>
                <div className="relative" style={{ height: "400px" }}>
                  <ImageWithFallback src="https://images.unsplash.com/photo-1687952622898-4e9514a710d5?w=400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute top-4 right-4 rounded-full px-3 py-1.5" style={{ backgroundColor: "rgba(45,95,58,0.9)", fontSize: "11px", fontWeight: 700, color: "#FFFFFF" }}>
                    <span dangerouslySetInnerHTML={{ __html: "96% compatible" }} />
                  </div>
                  <div className="absolute top-4 left-4 rounded-full w-7 h-7 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}>
                    <BadgeCheck size={16} color="#FFFFFF" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white mb-1" style={{ fontSize: "22px", fontFamily: "'Playfair Display', serif" }}>Fatoumata, 26</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <MapPin size={12} color={gold} />
                      <span className="text-white/80" style={{ fontSize: "12px" }}>Abidjan, CI</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {["Mode africaine", "Yoga", "Voyages", "Cuisine"].map((t, i) => (
                        <span key={i} className="rounded-full px-2.5 py-0.5 text-white" style={{ fontSize: "9px", backgroundColor: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-center gap-4" style={{ backgroundColor: "#FFFFFF" }}>
                  <button className="rounded-full w-12 h-12 flex items-center justify-center" style={{ border: "2px solid #E8E2D8" }}>
                    <RefreshCw size={20} color="#9B9285" />
                  </button>
                  <button className="rounded-full w-12 h-12 flex items-center justify-center" style={{ border: "2px solid #E8E2D8" }}>
                    <Ban size={20} color="#E57373" />
                  </button>
                  <button className="rounded-full w-14 h-14 flex items-center justify-center" style={{ backgroundColor: accent, boxShadow: "0 4px 15px rgba(212,82,58,0.35)" }}>
                    <Heart size={24} color="#FFFFFF" />
                  </button>
                  <button className="rounded-full w-12 h-12 flex items-center justify-center" style={{ border: "2px solid #E8E2D8" }}>
                    <Zap size={20} color={gold} />
                  </button>
                  <button className="rounded-full w-12 h-12 flex items-center justify-center" style={{ border: "2px solid #E8E2D8" }}>
                    <Star size={20} color="#3B82F6" />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="space-y-5">
                {[
                  { icon: Heart, title: "Like &amp; Super Like", desc: "Exprimez votre int&eacute;r&ecirc;t d'un simple geste. Le Super Like signale un coup de c&oelig;ur et double vos chances d'&ecirc;tre remarqu&eacute;(e).", color: accent },
                  { icon: Target, title: "Score de compatibilit&eacute;", desc: "Calcul&eacute; en temps r&eacute;el &agrave; partir de vos valeurs, habitudes, temp&eacute;rament, centres d'int&eacute;r&ecirc;t et vision relationnelle.", color: gold },
                  { icon: Compass, title: "Matching culturel", desc: "Affinit&eacute;s culturelles, linguistiques, religieuses. Trouvez des personnes qui partagent votre vision du monde.", color: accent },
                  { icon: RefreshCw, title: "Rewind Premium", desc: "Vous avez pass&eacute; trop vite ? Le Rewind permet de revenir au profil pr&eacute;c&eacute;dent. R&eacute;serv&eacute; aux membres Premium et VIP.", color: gold },
                  { icon: Sparkles, title: "Tests d'affinit&eacute;s", desc: "Questionnaires de personnalit&eacute; approfondis pour affiner les suggestions et d&eacute;couvrir des compatibilit&eacute;s cach&eacute;es.", color: accent },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}12` }}>
                      <item.icon size={18} color={item.color} />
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

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: MESSAGERIE PREVIEW
         ═══════════════════════════════════════════════════ */}
      <section ref={el => { sectionRefs.current["messagerie"] = el; }} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Messagerie" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "&Eacute;changez " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "en toute confiance" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chat en temps r&eacute;el, messages vocaux, appels audio et vid&eacute;o, r&eacute;actions, cadeaux virtuels et conversations guid&eacute;es. Un espace s&eacute;curis&eacute; pour apprendre &agrave; se conna&icirc;tre." }} />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Mock chat interface */}
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FAF8F5" }}>
              <div className="flex items-center gap-3 p-4" style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E8E2D8" }}>
                <div className="relative">
                  <div className="rounded-full w-10 h-10 overflow-hidden">
                    <ImageWithFallback src="https://images.unsplash.com/photo-1727963559999-c91a51f084c5?w=400&q=80" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: "#22C55E" }} />
                </div>
                <div className="flex-1">
                  <span style={{ fontSize: "14px", color: "#1A1A1A" }}>Oumar D.</span>
                  <div className="flex items-center gap-1">
                    <span style={{ fontSize: "10px", color: "#22C55E" }}>En ligne</span>
                    <span style={{ fontSize: "10px", color: "#9B9285" }}>&bull; 89% compatible</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#FAF8F5" }}>
                    <Phone size={14} color="#6B6355" />
                  </button>
                  <button className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#FAF8F5" }}>
                    <Video size={14} color="#6B6355" />
                  </button>
                </div>
              </div>
              <div className="p-4 space-y-3" style={{ minHeight: "260px" }}>
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[75%]" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                    <p style={{ fontSize: "12.5px", color: "#1A1A1A", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Salut ! J'ai vu qu'on partage la m&ecirc;me passion pour la mode africaine. Tu as d&eacute;j&agrave; essay&eacute; le wax hollandais ?" }} />
                    <span style={{ fontSize: "9px", color: "#9B9285", float: "right", marginTop: "4px" }}>14:23</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[75%] text-white" style={{ backgroundColor: accent }}>
                    <p style={{ fontSize: "12.5px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Oui ! C'est mon tissu pr&eacute;f&eacute;r&eacute;. J'adore les motifs g&eacute;om&eacute;triques. Tu connais la boutique IPPOO ?" }} />
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <span style={{ fontSize: "9px", opacity: 0.7 }}>14:25</span>
                      <CheckCircle size={10} className="opacity-70" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[75%]" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                    <p style={{ fontSize: "12.5px", color: "#1A1A1A", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Bien s&ucirc;r ! On pourrait y aller ensemble ce week-end ? Il y a un &eacute;v&eacute;nement mode pr&eacute;vu" }} />
                    <span style={{ fontSize: "9px", color: "#9B9285", float: "right", marginTop: "4px" }}>14:26</span>
                  </div>
                </div>
                <div className="flex justify-center">
                  <span className="rounded-full px-3 py-1" style={{ fontSize: "9px", color: gold, backgroundColor: `${gold}10`, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Question sugg&eacute;r&eacute;e : &laquo; Quel est ton style vestimentaire pr&eacute;f&eacute;r&eacute; ? &raquo;" }} />
                </div>
              </div>
              <div className="flex items-center gap-2 p-3" style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #E8E2D8" }}>
                <button className="rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#FAF8F5" }}>
                  <Camera size={14} color="#6B6355" />
                </button>
                <button className="rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#FAF8F5" }}>
                  <Mic size={14} color="#6B6355" />
                </button>
                <div className="flex-1 rounded-full px-4 py-2" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                  <span style={{ fontSize: "12px", color: "#9B9285" }}>Votre message...</span>
                </div>
                <button className="rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: accent }}>
                  <ArrowRight size={14} color="#FFFFFF" />
                </button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="space-y-4">
                {[
                  { icon: MessageCircle, title: "Chat en temps r&eacute;el", desc: "Messages instantan&eacute;s, indicateur de lecture &laquo; vu &raquo;, statut en ligne/hors ligne. &Eacute;changez naturellement." },
                  { icon: Mic, title: "Messages vocaux", desc: "Envoyez des notes vocales pour une communication plus personnelle et chaleureuse. Illimit&eacute;s en Premium." },
                  { icon: Video, title: "Appels vid&eacute;o", desc: "Passez du texte au face-&agrave;-face. Appels vid&eacute;o s&eacute;curis&eacute;s, disponibles en option Premium et VIP." },
                  { icon: Smile, title: "R&eacute;actions &amp; Emojis", desc: "R&eacute;agissez aux messages, envoyez des GIFs, des emojis et des cadeaux virtuels pour pimenter la conversation." },
                  { icon: MessageSquare, title: "Conversations guid&eacute;es", desc: "En panne d'inspiration ? Notre syst&egrave;me sugg&egrave;re des questions pertinentes pour briser la glace et approfondir les &eacute;changes." },
                  { icon: Ban, title: "Bloquer &amp; Signaler", desc: "Contr&ocirc;le total : bloquez un utilisateur, signalez un comportement inappropri&eacute;, supprimez une conversation en un clic." },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}
                    className="rounded-xl p-4 flex gap-3" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                    <div className="rounded-lg w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}12` }}>
                      <item.icon size={16} color={accent} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "13px", color: "#1A1A1A", marginBottom: "3px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                      <p style={{ fontSize: "11.5px", color: "#6B6355", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: STORIES & ACTIVITÉS COMMUNAUTAIRES
         ═══════════════════════════════════════════════════ */}
      <section ref={el => { sectionRefs.current["stories"] = el; }} className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Communaut&eacute;" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Stories, fil d'actu &amp; " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "&eacute;v&eacute;nements" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Partagez vos moments, participez &agrave; des soir&eacute;es c&eacute;libataires, rejoignez des clubs th&eacute;matiques et vivez la rencontre au-del&agrave; du simple match." }} />
          </motion.div>

          {/* Stories preview */}
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h3 className="mb-4" style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Stories 24h" }} />
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {[
                { name: "Votre story", img: "https://images.unsplash.com/photo-1731595759055-2c2ecd282d74?w=400&q=80", isYou: true },
                ...profileGallery.slice(0, 5).map(p => ({ name: p.name, img: p.image, isYou: false })),
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                  <div className="rounded-full p-[2px]" style={{ background: s.isYou ? "#E8E2D8" : `linear-gradient(135deg, ${accent}, ${gold})` }}>
                    <div className="rounded-full w-16 h-16 overflow-hidden border-2 border-white">
                      <ImageWithFallback src={s.img} alt={s.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span style={{ fontSize: "10px", color: "#6B6355" }}>{s.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Eye,
                title: "Stories 24h",
                desc: "Partagez vos meilleurs moments en mode public, priv&eacute; ou premium. Vos stories disparaissent apr&egrave;s 24h pour une spontan&eacute;it&eacute; totale.",
                image: "https://images.unsplash.com/photo-1763823132521-72f373850de2?w=400&q=80",
              },
              {
                icon: Users,
                title: "Clubs &amp; Groupes",
                desc: "Rejoignez des clubs th&eacute;matiques : musique, sport, cuisine, art, voyages. Participez aux discussions et &eacute;largissez votre r&eacute;seau.",
                image: "https://images.unsplash.com/photo-1776880470556-21bd84d081e1?w=400&q=80",
              },
              {
                icon: CalendarHeart,
                title: "&Eacute;v&eacute;nements &amp; Sorties",
                desc: "Soir&eacute;es c&eacute;libataires, speed dating en ligne, voyages c&eacute;libataires, ateliers, webinaires. Rencontrez dans un contexte plus naturel.",
                image: "https://images.unsplash.com/photo-1763823132521-72f373850de2?w=400&q=80",
              },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden group cursor-pointer" style={{ border: "1px solid #E8E2D8" }}>
                <div className="relative overflow-hidden" style={{ height: "200px" }}>
                  <ImageWithFallback src={item.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="rounded-full w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
                      <item.icon size={18} color="#FFFFFF" />
                    </div>
                  </div>
                </div>
                <div className="p-5" style={{ backgroundColor: "#FFFFFF" }}>
                  <h3 className="mb-2" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                  <p style={{ fontSize: "12.5px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="mt-10 rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
            <div className="flex items-center gap-2 mb-4">
              <ThumbsUp size={18} color={gold} />
              <h3 style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Fil d'actualit&eacute; communautaire" }} />
            </div>
            <p className="mb-4" style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "Publiez vos looks du jour, partagez vos inspirations mode, commentez les posts des autres membres. Un espace d'expression qui enrichit la rencontre au-del&agrave; du profil." }} />
            <div className="flex flex-wrap gap-2">
              {["Posts &amp; photos", "Likes &amp; commentaires", "Clubs th&eacute;matiques", "Forums relationnels", "Partage d'exp&eacute;riences"].map((t, i) => (
                <span key={i} className="rounded-full px-3 py-1" style={{ fontSize: "10px", color: "#6B6355", backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }} dangerouslySetInnerHTML={{ __html: t }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: OUTILS & SERVICES
         ═══════════════════════════════════════════════════ */}
      <section ref={el => { sectionRefs.current["outils"] = el; }} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Outils &amp; Services" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Des outils pour " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "mieux vous conna&icirc;tre" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Horoscope, quiz de personnalit&eacute;, conseils amoureux et coaching relationnel. Des ressources pour enrichir votre exp&eacute;rience de rencontre." }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Star, title: "Horoscope &amp; Compatibilit&eacute;", desc: "D&eacute;couvrez votre compatibilit&eacute; astrologique avec vos matchs. Un regard ludique et culturel sur vos affinit&eacute;s c&eacute;lestes.", color: gold, tag: "Gratuit" },
              { icon: Sparkles, title: "Quiz de personnalit&eacute;", desc: "Tests approfondis pour mieux comprendre votre temp&eacute;rament, vos valeurs et votre fa&ccedil;on d'aimer. R&eacute;sultats partageables.", color: accent, tag: "Gratuit" },
              { icon: BookOpen, title: "Conseils amoureux", desc: "Articles, guides et contenus &eacute;ducatifs sur la communication en couple, la gestion des &eacute;motions et la pr&eacute;sentation de soi.", color: gold, tag: "Blog" },
              { icon: HeartHandshake, title: "Coach relationnel", desc: "Accompagnement personnalis&eacute; par des sp&eacute;cialistes de la relation. Tests approfondis, conseils de communication et suivi.", color: accent, tag: "Premium" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl p-6" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="rounded-xl w-11 h-11 flex items-center justify-center" style={{ backgroundColor: `${item.color}14` }}>
                    <item.icon size={20} color={item.color} />
                  </div>
                  <span className="rounded-full px-2.5 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: item.tag === "Premium" ? `${gold}15` : `${accent}10`, color: item.tag === "Premium" ? gold : accent }} dangerouslySetInnerHTML={{ __html: item.tag }} />
                </div>
                <h3 className="mb-2" style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="mt-10 rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative" style={{ minHeight: "280px" }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1731595759055-2c2ecd282d74?w=400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center" style={{ backgroundColor: "#FFFFFF" }}>
                <span className="inline-block rounded-full px-3 py-1 mb-4 self-start" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Coaching VIP" }} />
                <h3 className="mb-3" style={{ fontSize: "clamp(18px, 2.5vw, 24px)", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Un accompagnement personnalis&eacute; pour mieux aimer" }} />
                <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Les membres VIP acc&egrave;dent &agrave; un coaching relationnel complet : d&eacute;couverte de soi, communication en couple, gestion des &eacute;motions, tests de personnalit&eacute; approfondis. Nos sp&eacute;cialistes vous accompagnent dans chaque &eacute;tape de votre parcours amoureux." }} />
                <div className="flex flex-wrap gap-2 mt-5">
                  {["Tests de personnalit&eacute;", "Guides de pr&eacute;sentation", "Gestion des &eacute;motions", "Coaching humain"].map((tag, i) => (
                    <span key={i} className="rounded-full px-3 py-1" style={{ fontSize: "11px", backgroundColor: "#FAF8F5", color: "#6B6355", border: "1px solid #E8E2D8" }} dangerouslySetInnerHTML={{ __html: tag }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: BOUTIQUE VIRTUELLE
         ═══════════════════════════════════════════════════ */}
      <section ref={el => { sectionRefs.current["boutique"] = el; }} className="relative overflow-hidden" style={{ backgroundImage: waxPattern, backgroundSize: "32px 32px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Boutique" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Boostez votre " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "visibilit&eacute;" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Cadeaux virtuels, boosts de visibilit&eacute;, mise en avant du profil et packs Super Like. Maximisez vos chances de connexion." }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Gem, title: "Cadeaux virtuels", price: "500", desc: "Envoyez des cadeaux &eacute;l&eacute;gants &agrave; vos matchs. Roses, &eacute;toiles, c&oelig;urs dor&eacute;s.", color: accent },
              { icon: Rocket, title: "Boost de visibilit&eacute;", price: "1 500", desc: "Votre profil en priorit&eacute; pendant 30 minutes. Multipliez vos vues par 10.", color: gold },
              { icon: Crown, title: "Mise en avant", price: "2 500", desc: "Profil affich&eacute; en t&ecirc;te des suggestions pendant 24h.", color: accent },
              { icon: Zap, title: "Pack Super Like", price: "3 000", desc: "10 Super Likes pour signaler un vrai coup de c&oelig;ur. +300% de chances de match.", color: gold },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                <div className="rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${item.color}12` }}>
                  <item.icon size={24} color={item.color} />
                </div>
                <h3 className="mb-1" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                <div className="mb-3" style={{ fontSize: "clamp(18px, 2vw, 22px)", color: item.color, fontFamily: "'Playfair Display', serif" }}>
                  {item.price} <span style={{ fontSize: "11px", color: "#9B9285" }}>FCFA</span>
                </div>
                <p style={{ fontSize: "11.5px", color: "#6B6355", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                <button className="mt-4 rounded-full px-5 py-2 text-white transition-opacity hover:opacity-90" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: item.color }}>Acheter</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════════════════════════════════════
         NEW: CENTRE D'AIDE & SUPPORT
         ═══════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Assistance" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Toujours l&agrave; " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "pour vous" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "FAQ compl&egrave;te, chat support, syst&egrave;me de tickets et guides d'utilisation. Vous n'&ecirc;tes jamais seul(e) sur IPPOO Rencontre." }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: BookOpen, title: "FAQ compl&egrave;te", desc: "R&eacute;ponses d&eacute;taill&eacute;es &agrave; toutes vos questions sur l'inscription, le profil, le matching, la messagerie et les abonnements." },
              { icon: MessageSquare, title: "Chat support", desc: "Assistance en temps r&eacute;el par chat. Notre &eacute;quipe r&eacute;pond rapidement pour r&eacute;soudre vos probl&egrave;mes." },
              { icon: Mail, title: "Support e-mail", desc: "Envoyez-nous un message d&eacute;taill&eacute;. R&eacute;ponse garantie sous 24h pour les questions complexes." },
              { icon: Ticket, title: "Syst&egrave;me de ticket", desc: "Pour les probl&egrave;mes techniques, ouvrez un ticket et suivez sa r&eacute;solution en temps r&eacute;el." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
                className="rounded-2xl p-6" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <div className="rounded-xl w-11 h-11 flex items-center justify-center mb-4" style={{ backgroundColor: `${accent}14` }}>
                  <item.icon size={20} color={accent} />
                </div>
                <h3 className="mb-2" style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="mt-8 rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#1A1A1A" }}>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${gold}20` }}>
                <Headphones size={24} color={gold} />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-white mb-1" style={{ fontSize: "16px" }} dangerouslySetInnerHTML={{ __html: "Besoin d'aide ? Nous sommes l&agrave;." }} />
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Disponible 7j/7 par chat, email ou ticket. Les membres VIP b&eacute;n&eacute;ficient d'un support prioritaire et d'un accompagnement d&eacute;di&eacute;." }} />
              </div>
              <div className="flex gap-2">
                {["Chat", "Email", "Ticket"].map((b, i) => (
                  <span key={i} className="rounded-full px-4 py-2 text-white" style={{ fontSize: "11px", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(255,255,255,0.08)" }}>{b}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── TRUST BANNER ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <ImageWithFallback src="https://images.unsplash.com/photo-1656413089283-f4fe0eb2147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwd2VkZGluZyUyMHRyYWRpdGlvbmFsJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzc0MzA5NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-20 flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Lock size={32} color={gold} className="mx-auto mb-4" />
            <h2 className="text-white mb-4" style={{ fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Votre s&eacute;curit&eacute;, notre engagement" }} />
            <p className="text-white/80 max-w-xl mx-auto mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "V&eacute;rification biom&eacute;trique, mod&eacute;ration humaine et automatis&eacute;e, suppression de faux profils, mode incognito, blocage, signalement. Vous &eacute;voluez dans un environnement surveill&eacute; avec attention." }} />
            <div className="flex flex-wrap gap-3 justify-center">
              {["Profils v&eacute;rifi&eacute;s", "Mod&eacute;ration 24/7", "Mode incognito", "V&eacute;rification biom&eacute;trique", "Blocage &amp; signalement"].map((b, i) => (
                <span key={i} className="rounded-full px-4 py-2 text-white" style={{ fontSize: "11px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)" }} dangerouslySetInnerHTML={{ __html: b }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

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

      {/* ── PREMIUM PLANS ── */}
      <section ref={el => { sectionRefs.current["premium"] = el; }} className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${gold}15`, color: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Abonnements" }} />
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Choisissez votre " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "formule" }} />
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Un acc&egrave;s gratuit g&eacute;n&eacute;reux, et des options Premium et VIP pour maximiser vos chances de rencontrer la bonne personne." }} />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumPlans.map((plan, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.12 }}
              className="rounded-2xl p-6 lg:p-8 flex flex-col relative"
              style={{
                backgroundColor: plan.highlight ? "#1A1A1A" : "#FFFFFF",
                border: plan.highlight ? `2px solid ${gold}` : "1px solid #E8E2D8",
              }}>
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-white" style={{ backgroundColor: gold, fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>Populaire</span>
              )}
              <div className="mb-6">
                <h3 style={{ fontSize: "18px", color: plan.highlight ? "#FFFFFF" : "#1A1A1A" }}>{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span style={{ fontSize: "clamp(28px, 4vw, 36px)", color: plan.highlight ? gold : accent, fontFamily: "'Playfair Display', serif" }}>{plan.price}</span>
                  <span style={{ fontSize: "13px", color: plan.highlight ? "rgba(255,255,255,0.5)" : "#9B9285" }}>
                    {plan.price !== "0" ? "FCFA" : ""} {plan.period}
                  </span>
                </div>
              </div>
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2">
                    <CheckCircle size={14} color={plan.highlight ? gold : accent} className="mt-0.5 flex-shrink-0" />
                    <span style={{ fontSize: "12.5px", color: plan.highlight ? "rgba(255,255,255,0.8)" : "#6B6355", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: f }} />
                  </li>
                ))}
              </ul>
              <button
                className="mt-6 w-full rounded-lg py-3 transition-colors hover:opacity-90"
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  backgroundColor: plan.highlight ? gold : "transparent",
                  color: plan.highlight ? "#1A1A1A" : accent,
                  border: plan.highlight ? "none" : `1px solid ${accent}`,
                }}
                dangerouslySetInnerHTML={{ __html: plan.price === "0" ? "Commencer gratuitement" : "S'abonner" }}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Ils ont os&eacute; " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "la rencontre" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des histoires vraies, des connexions profondes, des personnes qui ont trouv&eacute; sur IPPOO FASHION ce qu'elles ne trouvaient plus ailleurs." }} />
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <div className="relative" style={{ height: "200px" }}>
                  <ImageWithFallback src={t.image} alt={t.name} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-white" style={{ fontSize: "15px" }}>{t.name}</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <MapPin size={11} color="#E8A830" />
                        <span className="text-white/70" style={{ fontSize: "11px" }}>{t.city} &bull; {t.age} ans</span>
                      </div>
                    </div>
                    <span className="rounded-full px-2.5 py-1 text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "rgba(212,82,58,0.85)" }} dangerouslySetInnerHTML={{ __html: t.match }} />
                  </div>
                </div>
                <div className="p-5">
                  <Quote size={18} color={gold} className="mb-3 opacity-40" />
                  <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: t.text }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THEMATIC SPACES ── */}
      <section ref={el => { sectionRefs.current["evenements"] = el; }} className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Des espaces pour " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "chaque envie de rencontre" }} />
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Lives th&eacute;matiques, speed dating en ligne, &eacute;v&eacute;nements physiques premium, groupes d'int&eacute;r&ecirc;t, forums relationnels et coaching personnalis&eacute;." }} />
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {thematicSpaces.map((ts, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-2xl overflow-hidden group cursor-pointer" style={{ border: "1px solid #E8E2D8" }}>
              <div className="relative overflow-hidden" style={{ height: "220px" }}>
                <ImageWithFallback src={ts.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center mb-2" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
                    <ts.icon size={20} color="#FFFFFF" />
                  </div>
                  <h3 className="text-white" style={{ fontSize: "17px" }} dangerouslySetInnerHTML={{ __html: ts.title }} />
                </div>
              </div>
              <div className="p-5" style={{ backgroundColor: "#FFFFFF" }}>
                <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: ts.desc }} />
                <div className="flex items-center gap-1.5 mt-4" style={{ color: ts.color, fontSize: "12px", fontWeight: 700 }}>
                  <span dangerouslySetInnerHTML={{ __html: "En savoir plus" }} />
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ── */}
      <section ref={el => { sectionRefs.current["dashboard"] = el; }} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Votre " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "tableau de bord" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Suivez vos statistiques, g&eacute;rez vos matchings, consultez vos notifications et param&eacute;trez votre exp&eacute;rience depuis un espace centralis&eacute;." }} />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: History, label: "Historique des matchings", value: "24" },
              { icon: Eye, label: "Visites du profil", value: "156" },
              { icon: Heart, label: "Likes re&ccedil;us", value: "89" },
              { icon: Gauge, label: "Score de compatibilit&eacute;", value: "94%" },
              { icon: Bell, label: "Notifications", value: "12" },
            ].map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
                className="rounded-2xl p-5 text-center" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <d.icon size={22} color={accent} className="mx-auto mb-2" />
                <div style={{ fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>{d.value}</div>
                <span style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: d.label }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── REGISTRATION FORM ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "400px" }}>
        <div className="absolute inset-0" style={{ backgroundColor: "#1A1A1A" }} />
        {/* African-inspired geometric pattern overlay */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(232,168,48,0.3) 20px, rgba(232,168,48,0.3) 21px), repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(212,82,58,0.2) 20px, rgba(212,82,58,0.2) 21px), radial-gradient(circle at 30px 30px, rgba(232,168,48,0.15) 3px, transparent 3px)", backgroundSize: "40px 40px, 40px 40px, 60px 60px" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}20`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Inscription rapide" }} />
              <h2 className="text-white mb-4" style={{ fontSize: "clamp(22px, 3vw, 32px)" }}>
                <span dangerouslySetInnerHTML={{ __html: "Rejoignez la communaut&eacute; " }} />
                <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "IPPOO Rencontre" }} />
              </h2>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Cr&eacute;ez votre profil en quelques minutes et commencez &agrave; d&eacute;couvrir des personnes qui partagent vos valeurs. L'inscription est gratuite et votre profil reste sous votre contr&ocirc;le total." }} />
              <div className="flex flex-col gap-3 mt-6">
                {["Inscription gratuite, sans engagement", "V&eacute;rification d'identit&eacute; et badge v&eacute;rifi&eacute;", "Suggestions de profils d&egrave;s la cr&eacute;ation", "Acc&egrave;s aux &eacute;v&eacute;nements communautaires", "Authentification &agrave; deux facteurs (2FA)"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle size={16} color={gold} />
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }} dangerouslySetInnerHTML={{ __html: item }} />
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
              <div className="rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;nom ou pseudo" }} />
                      <input type="text" className="w-full mt-1.5 px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/25 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }} placeholder="Votre pr&eacute;nom" />
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "T&eacute;l&eacute;phone" }} />
                      <input type="tel" className="w-full mt-1.5 px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/25 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }} placeholder="+225 XX XX XX XX" />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Email</label>
                    <input type="email" className="w-full mt-1.5 px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/25 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }} placeholder="votre@email.com" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Ville</label>
                      <input type="text" className="w-full mt-1.5 px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/25 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }} placeholder="Votre ville" />
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Ce que vous recherchez" }} />
                      <select className="w-full mt-1.5 px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white/70 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }}>
                        <option value="" style={{ color: "#1A1A1A" }}>Choisir...</option>
                        <option value="relation" style={{ color: "#1A1A1A" }}>Relation s&eacute;rieuse</option>
                        <option value="decouverte" style={{ color: "#1A1A1A" }}>D&eacute;couvrir et &eacute;changer</option>
                        <option value="amitie" style={{ color: "#1A1A1A" }}>Amiti&eacute; et connexion</option>
                        <option value="evenements" style={{ color: "#1A1A1A" }}>&Eacute;v&eacute;nements et communaut&eacute;</option>
                      </select>
                    </div>
                  </div>
                  <button className="w-full rounded-lg py-3 text-white transition-colors hover:opacity-90 mt-2" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 700, letterSpacing: "0.04em" }}>
                    <span dangerouslySetInnerHTML={{ __html: "Cr&eacute;er mon profil gratuitement" }} />
                  </button>
                  <p className="text-center" style={{ fontSize: "10px", color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialit&eacute;." }} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── VISUAL THEMES ── */}
      <section ref={el => { sectionRefs.current["themes"] = el; }} className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="inline-block rounded-full px-3 py-1 mb-4" style={{ backgroundColor: `${accent}12`, color: accent, fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const }} dangerouslySetInnerHTML={{ __html: "Habillage visuel" }} />
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "6 th&egrave;mes d'ambiance pour " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "votre exp&eacute;rience" }} />
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Choisissez l'univers visuel qui vous ressemble. Du culturel africain au futuriste, chaque th&egrave;me habille votre exp&eacute;rience de rencontre avec une esth&eacute;tique unique." }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visualThemes.map((theme, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: theme.active ? `2px solid ${accent}` : "1px solid #E8E2D8",
                  boxShadow: theme.active ? "0 8px 30px rgba(212,82,58,0.12)" : "none",
                }}>
                {/* Color strip */}
                <div className="h-2 flex">
                  {theme.colors.map((c, ci) => (
                    <div key={ci} className="flex-1" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 style={{ fontSize: "15px", color: "#1A1A1A" }}>{theme.name}</h3>
                    {theme.active && (
                      <span className="rounded-full px-2.5 py-0.5 text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: "Actif" }} />
                    )}
                  </div>
                  <span className="inline-block rounded-full px-2.5 py-0.5 mb-3" style={{ fontSize: "10px", fontWeight: 600, backgroundColor: `${gold}12`, color: gold }} dangerouslySetInnerHTML={{ __html: theme.tag }} />
                  <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: theme.desc }} />
                  {/* Color swatches */}
                  <div className="flex items-center gap-2 mt-4">
                    {theme.colors.map((c, ci) => (
                      <div key={ci} className="rounded-full w-6 h-6 transition-transform group-hover:scale-110" style={{ backgroundColor: c, border: c === "#FFFFFF" ? "1px solid #E8E2D8" : "1px solid transparent", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Motifs africains caption */}
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="mt-12 rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Motifs Wax", desc: "Formes g&eacute;om&eacute;triques simplifi&eacute;es, couleurs ocre, bleu profond, rouge terre. Opacit&eacute; douce pour ne pas surcharger l'interface.", emoji: "" },
                { title: "Motifs Bogolan", desc: "Tons terre : noir, beige, marron. Texture artisanale. Id&eacute;al pour cadres et s&eacute;parateurs visuels.", emoji: "" },
                { title: "Motifs Ndebele", desc: "Structures g&eacute;om&eacute;triques multicolores, parfait en accent d&eacute;coratif sur les banni&egrave;res.", emoji: "" },
                { title: "Motifs Kente", desc: "Style ghan&eacute;en, bandes color&eacute;es entrelac&eacute;es. Utilisation subtile en footer ou bandeau.", emoji: "" },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: `${[accent, gold, deepBlue, "#C8923A"][i]}15` }}>
                      <Palette size={16} color={[accent, gold, deepBlue, "#C8923A"][i]} />
                    </div>
                    <h4 style={{ fontSize: "13px", color: "#1A1A1A" }}>{m.title}</h4>
                  </div>
                  <p style={{ fontSize: "11.5px", color: "#9B9285", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: m.desc }} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── FAQ / SUPPORT ── */}
      <section ref={el => { sectionRefs.current["support"] = el; }} className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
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
          <Heart size={28} color={gold} className="mx-auto mb-4" />
          <h2 className="text-white mb-3" style={{ fontSize: "clamp(20px, 3vw, 28px)" }} dangerouslySetInnerHTML={{ __html: "Pr&ecirc;t(e) &agrave; rencontrer quelqu'un qui vous comprend ?" }} />
          <p className="mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Sur IPPOO FASHION, la rencontre devient une exp&eacute;rience de qualit&eacute;, port&eacute;e par le style, la confiance, la compatibilit&eacute; et la profondeur des liens." }} />
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/seduction" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ backgroundColor: accent, fontSize: "13px" }}>
              <span dangerouslySetInnerHTML={{ __html: "&Eacute;rotisme &amp; S&eacute;duction" }} />
              <ArrowRight size={16} />
            </Link>
            <Link to="/lifestyle" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.25)" }}>
              <span>Lifestyle</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>

      </div>{/* ═══ END: registered-only wrapper ═══ */}
    </div>
  );
}
