// Catalogue data for IPPOO Fashion
export interface SubCategory {
  id: string;
  name: string;
  description: string;
  articleCount: number;
  image: string;
}

export interface Category {
  id: number;
  slug: string;
  name: string;
  emoji: string;
  description: string;
  image: string;
  color: string;
  subcategories: SubCategory[];
}

import { getAfricanImage, type ImageCategory } from "../utils/africanImages";
const _ci = (cat: ImageCategory, k: string) => getAfricanImage(cat, `catalogue-${k}`);
const img = {
  mode: _ci("fashion","mode"), cosmetique: _ci("skincare","cosmetique"), beaute: _ci("beauty","beaute"),
  style: _ci("portrait","style"), vetements: _ci("fashion","vetements"), marques: _ci("runway","marques"),
  maquillage: _ci("makeup","maquillage"), couleurs: _ci("textile","couleurs"), forme: _ci("fashion","forme"),
  cultures: _ci("traditional","cultures"), nouveautes: _ci("runway","nouveautes"), zen: _ci("wellness","zen"),
  femmes: _ci("portrait","femmes"), mamans: _ci("maternity","mamans"), mariages: _ci("wedding","mariages"),
  evenements: _ci("luxury","evenements"), luxe: _ci("luxury","luxe"),
};
const _LEGACY_CATALOGUE_IMG = {
  mode: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHRyZW5kJTIwY29sb3JmdWwlMjBjbG90aGluZyUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzM2MDk5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cosmetique: "https://images.unsplash.com/photo-1748640762745-9346efc11cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBvcmdhbmljJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MXx8fHwxNzczNjA5OTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beaute: "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtldXAlMjBiZWF1dHklMjBnbGFtb3VyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNjA5OTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  style: "https://images.unsplash.com/photo-1753161028036-e0343f2e2cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGluZyUyMHRpcHMlMjB3YXJkcm9iZSUyMG1pcnJvciUyMG91dGZpdHxlbnwxfHx8fDE3NzM2MDk5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vetements: "https://images.unsplash.com/photo-1702661159134-2e8d4dcf0231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHJhY2slMjBib3V0aXF1ZSUyMGRyZXNzZXMlMjBjb2xvcmZ1bCUyMHN0b3JlfGVufDF8fHx8MTc3MzYwOTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  marques: "https://images.unsplash.com/photo-1770283556410-426d250b4196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGJyYW5kJTIwZGVzaWduZXIlMjBhdGVsaWVyJTIwc2V3aW5nfGVufDF8fHx8MTc3MzYwOTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  maquillage: "https://images.unsplash.com/photo-1586361984196-9cb94b4fff55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBjb3NtZXRpY3MlMjBicnVzaGVzJTIwcGFsZXR0ZSUyMGJlYXV0eSUyMGZsYXRsYXl8ZW58MXx8fHwxNzczNjA5OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  couleurs: "https://images.unsplash.com/photo-1687089119655-93feea2f02c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGZhYnJpYyUyMHN3YXRjaGVzJTIwdGV4dGlsZSUyMGRlc2lnbiUyMHRlcnJhY290dGF8ZW58MXx8fHwxNzczNjA5OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  forme: "https://images.unsplash.com/photo-1646554623898-db678ceff98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNpbGhvdWV0dGUlMjBmYXNoaW9uJTIwYm9keSUyMHBvc3R1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc3MzYwOTk1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cultures: "https://images.unsplash.com/photo-1767929820214-47245f387d49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBmZXN0aXZhbCUyMHRyYWRpdGlvbmFsJTIwY2xvdGhpbmclMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM2MDk5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  nouveautes: "https://images.unsplash.com/photo-1650057947130-9d465d4f240f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjBmYXNoaW9uJTIwY29sbGVjdGlvbiUyMHNwcmluZyUyMHJ1bndheSUyMG1vZGVsfGVufDF8fHx8MTc3MzYwOTk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  zen: "https://images.unsplash.com/photo-1758876201548-ade1eff8b169?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjB3ZWxsbmVzcyUyMHNwYSUyMHJlbGF4YXRpb24lMjBtZWRpdGF0aW9uJTIwY2FuZGxlc3xlbnwxfHx8fDE3NzM2MDk5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  femmes: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwYWZyaWNhbiUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwY29uZmlkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNjA5OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mamans: "https://images.unsplash.com/photo-1766375460324-2c292a51862c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwbWF0ZXJuaXR5JTIwZmFzaGlvbiUyMGVsZWdhbnQlMjBkcmVzc3xlbnwxfHx8fDE3NzM2MDk5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mariages: "https://images.unsplash.com/photo-1630135485071-ecbd06865017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGJyaWRlJTIwbHV4dXJ5JTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM2MDk5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  evenements: "https://images.unsplash.com/photo-1765229285144-9adddf61410e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWxhJTIwZXZlbmluZyUyMGRyZXNzJTIwY29ja3RhaWwlMjBwYXJ0eSUyMGVsZWdhbnQlMjB3b21hbnxlbnwxfHx8fDE3NzM2MDk5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  luxe: "https://images.unsplash.com/photo-1717409014701-8e630ff057f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBnb2xkJTIwamV3ZWxyeSUyMGhhbmRiYWclMjBwcmVtaXVtfGVufDF8fHx8MTc3MzYwOTk2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

export const categories: Category[] = [
  {
    id: 1,
    slug: "mode",
    name: "Mode",
    emoji: "1",
    description: "Tendances, lookbooks et inspirations pour affirmer votre style au quotidien.",
    image: img.mode,
    color: "#F97316",
    subcategories: [
      { id: "mode-1", name: "Tendances actuelles", description: "Les silhouettes et styles qui marquent la saison", articleCount: 24, image: img.mode },
      { id: "mode-2", name: "Lookbooks Femme", description: "Inspirations et looks complets pour chaque occasion", articleCount: 18, image: img.femmes },
      { id: "mode-3", name: "Lookbooks Homme", description: "Style masculin contemporain et classique", articleCount: 12, image: img.style },
      { id: "mode-4", name: "Streetwear & Casual", description: "L'art du style urbain decontracte", articleCount: 15, image: img.cultures },
      { id: "mode-5", name: "Tenues de soiree", description: "Elegance et glamour pour vos evenements", articleCount: 10, image: img.evenements },
      { id: "mode-6", name: "Tenues de travail / Business", description: "L'elegance professionnelle au quotidien", articleCount: 8, image: img.femmes },
      { id: "mode-7", name: "Accessoires mode", description: "Ceintures, foulards, chapeaux, sacs et plus", articleCount: 20, image: img.luxe },
    ],
  },
  {
    id: 2,
    slug: "cosmetique",
    name: "Cosmetique",
    emoji: "2",
    description: "Soins du visage et du corps, huiles naturelles et coffrets decouverte.",
    image: img.cosmetique,
    color: "#0066FF",
    subcategories: [
      { id: "cosm-1", name: "Soins visage", description: "Nettoyants, hydratants et traitements cibles", articleCount: 16, image: img.cosmetique },
      { id: "cosm-2", name: "Soins corps", description: "Laits, beurres et gommages pour une peau sublime", articleCount: 12, image: img.zen },
      { id: "cosm-3", name: "Huiles & serums", description: "Concentres actifs pour une peau eclatante", articleCount: 9, image: img.cosmetique },
      { id: "cosm-4", name: "Produits naturels & bio", description: "Cosmetiques clean et formules respectueuses", articleCount: 14, image: img.zen },
      { id: "cosm-5", name: "Kits & coffrets", description: "Selections curatees et idees cadeaux", articleCount: 7, image: img.cosmetique },
    ],
  },
  {
    id: 3,
    slug: "beaute",
    name: "Beaute",
    emoji: "3",
    description: "Maquillage, coiffure, parfums et rituels beaute pour sublimer votre eclat.",
    image: img.beaute,
    color: "#E91E8C",
    subcategories: [
      { id: "beaute-1", name: "Maquillage", description: "Tendances make-up et tutoriels", articleCount: 22, image: img.beaute },
      { id: "beaute-2", name: "Onglerie & manucure", description: "Nail art et soins des ongles", articleCount: 8, image: img.maquillage },
      { id: "beaute-3", name: "Cheveux & coiffures", description: "Styles, soins capillaires et inspirations", articleCount: 19, image: img.beaute },
      { id: "beaute-4", name: "Parfums & fragrances", description: "Les senteurs qui definissent votre personnalite", articleCount: 11, image: img.luxe },
      { id: "beaute-5", name: "Soins anti-age", description: "Prevenir et sublimer avec les bons gestes", articleCount: 6, image: img.cosmetique },
      { id: "beaute-6", name: "Beaute rapide / express", description: "Looks en 5 minutes pour les matins presses", articleCount: 10, image: img.beaute },
    ],
  },
  {
    id: 4,
    slug: "style",
    name: "Style",
    emoji: "4",
    description: "Conseils morphologie, harmonisation des couleurs et inspirations fashion.",
    image: img.style,
    color: "#EF4444",
    subcategories: [
      { id: "style-1", name: "Conseils morphologie & silhouette", description: "S'habiller selon sa morphologie pour se sublimer", articleCount: 13, image: img.forme },
      { id: "style-2", name: "Harmonisation des couleurs", description: "Associer les teintes pour un look impactant", articleCount: 9, image: img.couleurs },
      { id: "style-3", name: "Inspirations fashion", description: "Moodboards et idees de looks editoriaux", articleCount: 17, image: img.mode },
      { id: "style-4", name: "Style minimaliste / maximaliste", description: "Deux philosophies, un meme amour de la mode", articleCount: 11, image: img.style },
    ],
  },
  {
    id: 5,
    slug: "vetements",
    name: "Vetements",
    emoji: "5",
    description: "Tops, robes, pantalons, vestes et toutes les pieces essentielles du dressing.",
    image: img.vetements,
    color: "#10B981",
    subcategories: [
      { id: "vet-1", name: "Tops / Chemises / Blouses", description: "Les hauts indispensables de la saison", articleCount: 14, image: img.vetements },
      { id: "vet-2", name: "Pantalons / Jupes / Shorts", description: "Les bas qui structurent vos silhouettes", articleCount: 12, image: img.vetements },
      { id: "vet-3", name: "Robes & Combinaisons", description: "Pieces fortes pour chaque occasion", articleCount: 16, image: img.evenements },
      { id: "vet-4", name: "Vestes & Manteaux", description: "Couches exterieures et pieces statement", articleCount: 8, image: img.mode },
      { id: "vet-5", name: "Tenues sportives / Activewear", description: "Performance et style au quotidien", articleCount: 7, image: img.forme },
      { id: "vet-6", name: "Loungewear / Homewear", description: "Confort chic pour la maison", articleCount: 6, image: img.zen },
    ],
  },
  {
    id: 6,
    slug: "marques",
    name: "Marques",
    emoji: "6",
    description: "Decouvertes de marques africaines, internationales et createurs emergents.",
    image: img.marques,
    color: "#0066FF",
    subcategories: [
      { id: "marq-1", name: "Marques africaines", description: "Labels nes sur le continent qui rayonnent", articleCount: 20, image: img.marques },
      { id: "marq-2", name: "Marques internationales", description: "Les maisons qui celebrent l'Afrique", articleCount: 11, image: img.nouveautes },
      { id: "marq-3", name: "Createurs emergents", description: "Les talents de demain a suivre de pres", articleCount: 15, image: img.marques },
      { id: "marq-4", name: "Collections capsules exclusives", description: "Editions limitees et collaborations uniques", articleCount: 6, image: img.luxe },
    ],
  },
  {
    id: 7,
    slug: "maquillage",
    name: "Maquillage",
    emoji: "7",
    description: "Teint, yeux, levres : tous les secrets pour un maquillage impeccable.",
    image: img.maquillage,
    color: "#E91E8C",
    subcategories: [
      { id: "maq-1", name: "Teint", description: "Fond de teint, poudre, blush et contouring", articleCount: 14, image: img.beaute },
      { id: "maq-2", name: "Yeux", description: "Fards, mascaras, eyeliners et sourcils", articleCount: 12, image: img.beaute },
      { id: "maq-3", name: "Levres", description: "Rouges, gloss, crayons et soins", articleCount: 10, image: img.maquillage },
      { id: "maq-4", name: "Kits & coffrets maquillage", description: "Palettes curatees et sets complets", articleCount: 5, image: img.maquillage },
      { id: "maq-5", name: "Accessoires maquillage", description: "Pinceaux, eponges et outils essentiels", articleCount: 8, image: img.maquillage },
    ],
  },
  {
    id: 8,
    slug: "couleurs",
    name: "Couleurs",
    emoji: "8",
    description: "Palettes saisonnieres, harmonisation des teintes et tendances couleurs.",
    image: img.couleurs,
    color: "#F97316",
    subcategories: [
      { id: "coul-1", name: "Palettes saisonnieres", description: "Les couleurs phares de chaque saison", articleCount: 8, image: img.couleurs },
      { id: "coul-2", name: "Harmonisation vetements / peau", description: "Trouver les teintes qui subliment votre carnation", articleCount: 11, image: img.style },
      { id: "coul-3", name: "Tendances couleurs 2026", description: "Les nuances qui definiront l'annee", articleCount: 6, image: img.couleurs },
    ],
  },
  {
    id: 9,
    slug: "forme",
    name: "Forme",
    emoji: "9",
    description: "Morphologie, silhouette et conseils posture pour une elegance naturelle.",
    image: img.forme,
    color: "#EF4444",
    subcategories: [
      { id: "forme-1", name: "Morphologie & silhouette", description: "Identifier et sublimer votre type de corps", articleCount: 9, image: img.forme },
      { id: "forme-2", name: "Conseils posture / elegance", description: "L'art de se tenir avec grace et assurance", articleCount: 5, image: img.forme },
    ],
  },
  {
    id: 10,
    slug: "cultures",
    name: "Cultures",
    emoji: "10",
    description: "Mode africaine, artisanat textile, evenements culturels et fusion internationale.",
    image: img.cultures,
    color: "#10B981",
    subcategories: [
      { id: "cult-1", name: "Mode & tendances africaines", description: "L'effervescence creatrice du continent", articleCount: 18, image: img.cultures },
      { id: "cult-2", name: "Artisanat & textiles traditionnels", description: "Savoir-faire ancestraux et techniques uniques", articleCount: 14, image: img.cultures },
      { id: "cult-3", name: "Evenements culturels mode", description: "Fashion weeks, expositions et rencontres", articleCount: 10, image: img.evenements },
      { id: "cult-4", name: "Inspirations fusion internationales", description: "Quand les cultures se melangent avec elegance", articleCount: 12, image: img.mode },
    ],
  },
  {
    id: 11,
    slug: "nouveautes",
    name: "Nouveautes",
    emoji: "11",
    description: "Collections recentes, lancements de marques et selections mensuelles.",
    image: img.nouveautes,
    color: "#F97316",
    subcategories: [
      { id: "nouv-1", name: "Collections recentes", description: "Les dernieres pieces a decouvrir", articleCount: 16, image: img.nouveautes },
      { id: "nouv-2", name: "Lancements de marques", description: "Les nouvelles griffes a suivre", articleCount: 8, image: img.marques },
      { id: "nouv-3", name: "Selections du mois", description: "Notre curation editoriale mensuelle", articleCount: 12, image: img.nouveautes },
    ],
  },
  {
    id: 12,
    slug: "zen",
    name: "Zen / Bien-etre",
    emoji: "12",
    description: "Rituels beaute zen, soins spa, relaxation et slow fashion.",
    image: img.zen,
    color: "#10B981",
    subcategories: [
      { id: "zen-1", name: "Rituels beaute zen", description: "Prendre soin de soi en conscience", articleCount: 10, image: img.zen },
      { id: "zen-2", name: "Soins spa / huiles naturelles", description: "L'art du bien-etre avec des ingredients naturels", articleCount: 8, image: img.cosmetique },
      { id: "zen-3", name: "Relaxation & meditation", description: "Trouver l'equilibre interieur", articleCount: 6, image: img.zen },
      { id: "zen-4", name: "Lifestyle & slow fashion", description: "Consommer mieux, vivre mieux", articleCount: 9, image: img.vetements },
    ],
  },
  {
    id: 13,
    slug: "femmes",
    name: "Femmes",
    emoji: "13",
    description: "Mode, beaute, sante et conseils carriere pour la femme moderne.",
    image: img.femmes,
    color: "#E91E8C",
    subcategories: [
      { id: "fem-1", name: "Mode & style", description: "Inspirations et tendances pour elle", articleCount: 15, image: img.femmes },
      { id: "fem-2", name: "Beaute & cosmetique", description: "Routines et produits incontournables", articleCount: 13, image: img.beaute },
      { id: "fem-3", name: "Sante & bien-etre", description: "Prendre soin de soi au quotidien", articleCount: 10, image: img.zen },
      { id: "fem-4", name: "Conseils carriere & lifestyle", description: "Reussir avec style et authenticite", articleCount: 8, image: img.femmes },
    ],
  },
  {
    id: 14,
    slug: "mamans",
    name: "Mamans",
    emoji: "14",
    description: "Mode grossesse, soins maternite et lifestyle enfants & maman.",
    image: img.mamans,
    color: "#0066FF",
    subcategories: [
      { id: "mam-1", name: "Mode grossesse", description: "Rester stylish pendant les 9 mois", articleCount: 8, image: img.mamans },
      { id: "mam-2", name: "Soins & cosmetique maternite", description: "Produits surs et naturels pour les futures mamans", articleCount: 6, image: img.cosmetique },
      { id: "mam-3", name: "Lifestyle enfants & maman", description: "Vie de famille, mode enfant et astuces", articleCount: 10, image: img.mamans },
    ],
  },
  {
    id: 15,
    slug: "mariages",
    name: "Mariages",
    emoji: "15",
    description: "Robes de mariee, tenues invites, coiffures et inspirations mariage de luxe.",
    image: img.mariages,
    color: "#EF4444",
    subcategories: [
      { id: "mar-1", name: "Robes de mariee & accessoires", description: "Trouver LA robe de vos reves", articleCount: 14, image: img.mariages },
      { id: "mar-2", name: "Tenues hommes & invites", description: "L'elegance pour tous les convives", articleCount: 10, image: img.evenements },
      { id: "mar-3", name: "Coiffures & make-up mariage", description: "Sublimer la mariee et ses proches", articleCount: 8, image: img.beaute },
      { id: "mar-4", name: "Decoration & inspirations luxe", description: "Ambiances et details pour un jour parfait", articleCount: 12, image: img.mariages },
    ],
  },
  {
    id: 16,
    slug: "evenements",
    name: "Evenements / Fetes",
    emoji: "16",
    description: "Tenues de gala, accessoires evenementiels, idees cadeaux et themes saisonniers.",
    image: img.evenements,
    color: "#F97316",
    subcategories: [
      { id: "evt-1", name: "Tenues soirees & gala", description: "Briller dans les grandes occasions", articleCount: 12, image: img.evenements },
      { id: "evt-2", name: "Accessoires evenementiels", description: "Les details qui font la difference", articleCount: 7, image: img.luxe },
      { id: "evt-3", name: "Idees cadeaux & coffrets luxe", description: "Offrir avec gout et elegance", articleCount: 9, image: img.cosmetique },
      { id: "evt-4", name: "Themes saisonniers", description: "Noel, Nouvel An et celebrations speciales", articleCount: 8, image: img.evenements },
    ],
  },
  {
    id: 17,
    slug: "luxe",
    name: "Luxe",
    emoji: "17",
    description: "Collections premium, editions limitees et accessoires haut de gamme.",
    image: img.luxe,
    color: "#EF4444",
    subcategories: [
      { id: "luxe-1", name: "Collections premium / editions limitees", description: "Pieces d'exception pour les connaisseurs", articleCount: 10, image: img.luxe },
      { id: "luxe-2", name: "Accessoires haut de gamme", description: "Sacs, bijoux, chaussures d'exception", articleCount: 14, image: img.luxe },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTotalArticles(): number {
  return categories.reduce(
    (acc, cat) =>
      acc + cat.subcategories.reduce((s, sub) => s + sub.articleCount, 0),
    0
  );
}

export function getTotalSubcategories(): number {
  return categories.reduce((acc, cat) => acc + cat.subcategories.length, 0);
}