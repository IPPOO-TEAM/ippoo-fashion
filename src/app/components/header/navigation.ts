import { pickImage, type ImageCategory } from "../../data/images";
import { ACCENT } from "./palette";

export type NavLink = { to: string; label: string; badge?: string };
export type NavColumn = { title: string; items: NavLink[] };
export type NavItem = {
  id: string;
  label: string;
  /** Page d'entrée de la rubrique. */
  path: string;
  accent: string;
  intro: string;
  feature: { title: string; image: string };
  columns: NavColumn[];
};

/** Image du registre central, allégée pour les vignettes du menu. */
const feature = (category: ImageCategory, title: string) => ({
  title,
  image: pickImage(category, `header-${category}`).replace("w=1080", "w=720"),
});

export const NAV_ITEMS: NavItem[] = [
  {
    id: "shop",
    label: "Shop",
    path: "/marketplace",
    accent: ACCENT.terracotta,
    intro: "La marketplace de la mode africaine, du créateur à la seconde main.",
    feature: feature("marketShops", "Boutiques, créateurs et jours de marché"),
    columns: [
      {
        title: "E-Commerce",
        items: [
          { to: "/marketplace", label: "Marketplace" },
          { to: "/catalogue", label: "Catalogue" },
          { to: "/catalogue-virtuel", label: "Catalogue Virtuel" },
          { to: "/boutiques", label: "Boutiques" },
        ],
      },
      {
        title: "Friperie",
        items: [
          { to: "/friperie", label: "Friperie" },
          { to: "/friperie/haut-de-gamme", label: "Haut de Gamme" },
          { to: "/daradarafo", label: "DaraDaraFo" },
          { to: "/reprise-seconde-vie", label: "Reprise & Seconde vie" },
        ],
      },
      {
        title: "Produits",
        items: [
          { to: "/vetements", label: "Vêtements" },
          { to: "/accessoires", label: "Accessoires" },
          { to: "/chaussures", label: "Chaussures" },
          { to: "/bijoux", label: "Bijoux" },
          { to: "/lunettes", label: "Lunettes" },
          { to: "/coffrets-chapeaux", label: "Coiffes & Chapeaux" },
        ],
      },
      {
        title: "Offres & Marché",
        items: [
          { to: "/promotions", label: "Promotions", badge: "Hot" },
          { to: "/nouveautes", label: "Nouveautés" },
          { to: "/cartes-cadeaux", label: "Cartes cadeaux" },
          { to: "/jour-de-marche", label: "Jour de marché" },
        ],
      },
    ],
  },
  {
    id: "mode",
    label: "Mode",
    path: "/mode",
    accent: ACCENT.charbon,
    intro: "Tendances, styles et créateurs qui font la mode d'aujourd'hui.",
    feature: feature("womenFashion", "Le cahier des tendances de la saison"),
    columns: [
      {
        title: "Tendances",
        items: [
          { to: "/nouveautes", label: "Nouveautés", badge: "New" },
          { to: "/tendances", label: "Tendances" },
          { to: "/style", label: "Style" },
          { to: "/luxe", label: "Luxe" },
          { to: "/mode", label: "Mode" },
        ],
      },
      {
        title: "Spécialisé",
        items: [
          { to: "/mode-jeune", label: "Mode Jeune" },
          { to: "/mode-durable", label: "Mode Durable" },
          { to: "/cahier-tendances", label: "Cahier Tendances" },
          { to: "/relooking", label: "Relooking" },
          { to: "/marques", label: "Marques" },
        ],
      },
      {
        title: "Services",
        items: [
          { to: "/conseil-personnalise", label: "Conseil personnalisé" },
          { to: "/evolution-style", label: "Évolution & Style" },
        ],
      },
    ],
  },
  {
    id: "beaute",
    label: "Beauté",
    path: "/beaute",
    accent: ACCENT.bordeaux,
    intro: "Soins, maquillage et coiffures pensés pour toutes les carnations.",
    feature: feature("beauty", "Rituels beauté et bien-être"),
    columns: [
      {
        title: "Cosmétique & Soins",
        items: [
          { to: "/beaute", label: "Beauté" },
          { to: "/cosmetique", label: "Cosmétique" },
          { to: "/maquillage", label: "Maquillage" },
          { to: "/coiffure", label: "Coiffure" },
        ],
      },
      {
        title: "Bien-être",
        items: [
          { to: "/zen", label: "Bien-Être" },
          { to: "/forme", label: "Forme" },
          { to: "/sport", label: "Sport" },
          { to: "/sante-esthetique", label: "Santé & Esthétique" },
        ],
      },
      {
        title: "Spécialisé",
        items: [
          { to: "/seduction", label: "Érotisme & Séduction" },
          { to: "/sexe", label: "Sexe & Bien-être" },
        ],
      },
    ],
  },
  {
    id: "textile",
    label: "Textile",
    path: "/textile",
    accent: ACCENT.indigo,
    intro: "Tissus, motifs et savoir-faire : la matière avant la création.",
    feature: feature("textiles", "Wax, bogolan, kente : l'art des imprimés"),
    columns: [
      {
        title: "Matières",
        items: [
          { to: "/tissus", label: "Tissus" },
          { to: "/textile", label: "Textile" },
          { to: "/mercerie", label: "Mercerie" },
        ],
      },
      {
        title: "Design",
        items: [
          { to: "/motifs", label: "Motifs" },
          { to: "/imprimes", label: "Imprimés" },
          { to: "/couleurs", label: "Couleurs" },
        ],
      },
      {
        title: "Création",
        items: [
          { to: "/decoration", label: "Décoration" },
          { to: "/formation-stylisme", label: "Formation Stylisme" },
        ],
      },
    ],
  },
  {
    id: "culture",
    label: "Culture",
    path: "/cultures",
    accent: ACCENT.ocre,
    intro: "Héritages, cérémonies et générations qui façonnent le style.",
    feature: feature("weddings", "Mariages et traditions : la dot en héritage"),
    columns: [
      {
        title: "Générations",
        items: [
          { to: "/generations", label: "Générations" },
          { to: "/femmes-fortes", label: "Femmes Fortes" },
          { to: "/femmes-mamans", label: "Femmes & Mamans" },
          { to: "/femmes-enceintes", label: "Femmes Enceintes" },
          { to: "/nouveau-ne", label: "Nouveau-Né" },
        ],
      },
      {
        title: "Événements",
        items: [
          { to: "/mariages", label: "Mariages" },
          { to: "/evenements", label: "Événements" },
          { to: "/evenementiel", label: "Événementiel" },
          { to: "/traditions-dot", label: "Traditions & Dot" },
        ],
      },
      {
        title: "Héritage",
        items: [
          { to: "/cultures", label: "Cultures" },
          { to: "/dimension-culturelle", label: "Dimension Culturelle" },
          { to: "/transmission", label: "Transmission" },
          { to: "/representation", label: "Représentation" },
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    path: "/espace-vendeur",
    accent: ACCENT.olive,
    intro: "Vendre, apprendre, être accompagné : des services pour chaque projet.",
    feature: feature("tailoring", "Ouvrez votre boutique sur IPPOO"),
    columns: [
      {
        title: "Professionnels",
        items: [
          { to: "/espace-vendeur", label: "Espace Vendeur" },
          { to: "/formation-stylisme", label: "Formation" },
          { to: "/partenaires", label: "Partenaires" },
        ],
      },
      {
        title: "Accompagnement",
        items: [
          { to: "/conseil-personnalise", label: "Conseil personnalisé" },
          { to: "/mode-therapie", label: "Mode & Thérapie" },
          { to: "/entretien", label: "Entretien" },
        ],
      },
    ],
  },
  {
    id: "communaute",
    label: "Communauté",
    path: "/dites-votre-verite",
    accent: ACCENT.orange,
    intro: "Vos voix, vos histoires, vos relations : la parole est à vous.",
    feature: feature("couples", "Dites-nous votre vérité"),
    columns: [
      {
        title: "Voix & Témoignages",
        items: [
          { to: "/dites-votre-verite", label: "Dites-nous votre vérité", badge: "New" },
          { to: "/histoires-inspirees", label: "Histoires inspirées du réel" },
          { to: "/vie-future-exemples", label: "Votre vie future par des exemples" },
          { to: "/cote-jubilatoire", label: "Côté jubilatoire" },
        ],
      },
      {
        title: "Couple & Mariage",
        items: [
          { to: "/univers-mariage", label: "L'univers du mariage" },
          { to: "/relations-amour", label: "Relations & vie amoureuse" },
          { to: "/accompagnement-emotionnel", label: "Accompagnement émotionnel" },
          { to: "/mariages", label: "Mariages" },
        ],
      },
      {
        title: "Contenu & Services",
        items: [
          { to: "/lire-ecouter", label: "Lire ou écouter" },
          { to: "/publicites-spots", label: "Publicités & spots" },
          { to: "/blog", label: "Blog & actualités" },
          { to: "/assurance-protection", label: "Assurance & Protection" },
        ],
      },
    ],
  },
  {
    id: "plus",
    label: "Plus",
    path: "/club-ippoo",
    accent: ACCENT.teal,
    intro: "Rencontres, magazines, podcast et art de vivre.",
    feature: feature("magazines", "Le Club IPPOO, ses jeux et ses récompenses"),
    columns: [
      {
        title: "Communauté",
        items: [
          { to: "/rencontre", label: "Rencontre" },
          { to: "/club-ippoo", label: "Club IPPOO" },
          { to: "/communautes", label: "Communautés" },
          { to: "/recompenses", label: "Récompenses" },
          { to: "/jeux", label: "Jeux & Concours" },
          { to: "/mouvements", label: "Mouvements" },
        ],
      },
      {
        title: "Contenu",
        items: [
          { to: "/magazines", label: "Magazines" },
          { to: "/podcast", label: "Podcast" },
          { to: "/musiques", label: "Musiques & Mode" },
          { to: "/horoscope", label: "Horoscope" },
        ],
      },
      {
        title: "Lifestyle",
        items: [{ to: "/lifestyle", label: "Lifestyle" }],
      },
    ],
  },
];

export const UTILITY_LINKS = [
  { label: "Magazines", path: "/magazines" },
  { label: "Podcast", path: "/podcast" },
  { label: "Blog", path: "/blog" },
  { label: "Partenaires", path: "/partenaires" },
];
