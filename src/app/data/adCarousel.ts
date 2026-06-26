// Carrousel publicitaire éditable (localStorage-backed, éditable depuis l'admin).
// Chaque diapo a une image plein cadre, un titre, une description et un appel à
// l'action. Les diapos sont regroupées par "placement" pour pouvoir afficher le
// carrousel à n'importe quel endroit de la plateforme via <AdSlot placement="..." />.

import ad1 from "../../imports/african-woman-successful-small-business-600nw-2745247757.jpg";
import ad2 from "../../imports/trois-femmes-africaines-choisissent-vetements-lors-journee-magasinage_926199-2565282.jpg";
import ad3 from "../../imports/sourire-male-africain-courrier-livreur-messager-devant-voiture-livraison-colis_73622-995-1280x720.jpg";
import ad4 from "../../imports/SLIDER_ASSO_TCHE-03__2_.jpeg";
import ad5 from "../../imports/SMS-PRO__2_.jpg";
import ad6 from "../../imports/ecobank_ci_0.jpg";
import ad7 from "../../imports/images__9_.png";
import ad8 from "../../imports/images_-_2026-04-10T164300.056.jpeg";
import ad9 from "../../imports/images_-_2026-04-10T163945.322.jpeg";

export type AdSlide = {
  id: string;
  image: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
  /** Position du texte sur l'image. */
  align: "left" | "center" | "right";
  /** Emplacement où afficher la diapo (ex: "home-hero", "marketplace-top"). */
  placement: string;
  active: boolean;
  order: number;
};

export type AdCarouselSettings = {
  autoPlayMs: number;
  /** "cover" recadre pour remplir, "contain" affiche l'image entière. */
  fit: "cover" | "contain";
};

export type AdCarouselState = {
  slides: AdSlide[];
  settings: AdCarouselSettings;
};

const STORAGE_KEY = "ippoo:adcarousel:v2";
export const AD_CAROUSEL_CHANGED = "ippoo:adcarousel:changed";

/** Emplacements proposés dans l'admin (le champ reste libre). */
export const AD_PLACEMENTS: { value: string; label: string }[] = [
  { value: "home-hero", label: "Accueil — sous la hero" },
  { value: "home-mid", label: "Accueil — milieu de page" },
  { value: "marketplace-top", label: "Marketplace — haut" },
  { value: "catalogue-top", label: "Catalogue — haut" },
  { value: "boutiques-top", label: "Boutiques — haut" },
  { value: "friperie-top", label: "Friperie — haut" },
  { value: "blog-top", label: "Blog — haut" },
];

const DEFAULT_SETTINGS: AdCarouselSettings = { autoPlayMs: 5000, fit: "cover" };

const SEED_SLIDES: AdSlide[] = [
  {
    id: "ad-1",
    image: ad1,
    title: "Lancez votre boutique sur IPPOO",
    description: "Des milliers d'acheteurs à travers l'Afrique. Vendez vos créations dès aujourd'hui.",
    ctaLabel: "Devenir vendeur",
    ctaLink: "/espace-vendeur",
    align: "left",
    placement: "home-hero",
    active: true,
    order: 0,
  },
  {
    id: "ad-2",
    image: ad2,
    title: "La mode africaine à portée de clic",
    description: "Explorez des milliers de pièces uniques, des créateurs du continent à votre dressing.",
    ctaLabel: "Découvrir le catalogue",
    ctaLink: "/catalogue",
    align: "center",
    placement: "home-hero",
    active: true,
    order: 1,
  },
  {
    id: "ad-3",
    image: ad3,
    title: "Livraison rapide partout en Afrique",
    description: "Recevez vos commandes en quelques jours, suivi en temps réel inclus.",
    ctaLabel: "Commander maintenant",
    ctaLink: "/marketplace",
    align: "left",
    placement: "home-hero",
    active: true,
    order: 2,
  },
  {
    id: "ad-4",
    image: ad4,
    title: "Rejoignez la communauté IPPOO",
    description: "Évènements, avantages exclusifs et réseau de passionnés de mode africaine.",
    ctaLabel: "Rejoindre le Club",
    ctaLink: "/club-ippoo",
    align: "right",
    placement: "home-hero",
    active: true,
    order: 3,
  },
  {
    id: "ad-5",
    image: ad5,
    title: "Promotions exclusives chaque semaine",
    description: "Ne manquez aucune offre. Les meilleures affaires mode du continent.",
    ctaLabel: "Voir les promos",
    ctaLink: "/promotions",
    align: "center",
    placement: "home-hero",
    active: true,
    order: 4,
  },
  {
    id: "ad-6",
    image: ad6,
    title: "Paiements 100% sécurisés",
    description: "Mobile Money, carte bancaire et partenaires de confiance pour des achats sereins.",
    ctaLabel: "Comment ça marche",
    ctaLink: "/a-propos",
    align: "left",
    placement: "home-hero",
    active: true,
    order: 5,
  },
  {
    id: "ad-7",
    image: ad7,
    title: "Nouveautés chaque jour",
    description: "Les dernières tendances et collections, fraîchement arrivées.",
    ctaLabel: "Voir les nouveautés",
    ctaLink: "/nouveautes",
    align: "center",
    placement: "home-hero",
    active: true,
    order: 6,
  },
  {
    id: "ad-8",
    image: ad8,
    title: "Friperie haut de gamme",
    description: "Des pièces vintage authentiques, sélectionnées avec exigence.",
    ctaLabel: "Explorer la friperie",
    ctaLink: "/friperie/haut-de-gamme",
    align: "right",
    placement: "home-hero",
    active: true,
    order: 7,
  },
  {
    id: "ad-9",
    image: ad9,
    title: "Le luxe africain réinventé",
    description: "Matières nobles, savoir-faire d'exception, élégance contemporaine.",
    ctaLabel: "Découvrir le Luxe",
    ctaLink: "/luxe",
    align: "center",
    placement: "home-hero",
    active: true,
    order: 8,
  },
];

const DEFAULT_STATE: AdCarouselState = { slides: SEED_SLIDES, settings: DEFAULT_SETTINGS };

function emitChanged() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AD_CAROUSEL_CHANGED));
}

export function loadAdState(): AdCarouselState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as AdCarouselState;
    return {
      slides: Array.isArray(parsed.slides) ? parsed.slides : DEFAULT_STATE.slides,
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAdState(state: AdCarouselState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    emitChanged();
  } catch {
    /* quota — ignore */
  }
}

export function listSlidesForPlacement(placement: string): AdSlide[] {
  return loadAdState()
    .slides.filter((s) => s.placement === placement && s.active)
    .sort((a, b) => a.order - b.order);
}

export function resetAdState() {
  saveAdState(DEFAULT_STATE);
}
