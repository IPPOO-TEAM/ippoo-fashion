export type HoroscopeSign = {
  slug: string;
  sign: string;
  emoji: string;
  element: "Feu" | "Terre" | "Air" | "Eau";
  elementColor: string;
  dates: string;
  planet: string;
  quality: string;
  prediction: string;
  styleTip: string;
  luckyColor: string;
  luckyColorHex: string;
  luckyNumber: number;
  compatibility: string;
  moodScore: number;
  keyword: string;
  weeklyDetail: {
    love: string;
    career: string;
    wellness: string;
    style: string;
  };
  fashionInspo: string[];
  affirmation: string;
  luckyDay: string;
  cristal: string;
};

export const allSigns: HoroscopeSign[] = [
  {
    slug: "belier", sign: "Bélier", emoji: "\u2648", element: "Feu", elementColor: "#EF4444",
    dates: "21 Mars - 19 Avril", planet: "Mars", quality: "Cardinal",
    prediction: "Semaine électrisante ! Osez un look audacieux avec des couleurs vives et des coupes affirmées. Une rencontre mode inattendue illuminera votre mercredi.",
    styleTip: "Blazer oversize rouge + bijoux statement en or mat",
    luckyColor: "Rouge Flamme", luckyColorHex: "#DC2626", luckyNumber: 7, compatibility: "Lion",
    moodScore: 5, keyword: "Audace",
    weeklyDetail: {
      love: "Votre charisme naturel est au maximum. Les rencontres sont favorisées, surtout mardi et jeudi. En couple, surprenez votre partenaire avec une sortie inattendue.",
      career: "Un projet ambitieux prend forme. Votre détermination impressionne votre entourage professionnel. N'hésitez pas à prendre les devants lors de la réunion de mercredi.",
      wellness: "Canalisez votre énergie débordante avec du sport intense. Le yoga dynamique ou la danse afro seront vos meilleurs alliés cette semaine.",
      style: "Le rouge est votre couleur de pouvoir cette semaine. Associez un blazer structuré rouge avec des accessoires en or mat pour un look qui impose le respect. Osez les coupes asymétriques et les pièces statement.",
    },
    fashionInspo: ["Blazer oversize rouge", "Boucles d'oreilles créoles XXL en or", "Boots à talons pointus", "Sac structuré en cuir fauve"],
    affirmation: "Je suis une force de la nature et mon style le reflète.",
    luckyDay: "Mardi",
    cristal: "Cornaline",
  },
  {
    slug: "taureau", sign: "Taureau", emoji: "\u2649", element: "Terre", elementColor: "#10B981",
    dates: "20 Avril - 20 Mai", planet: "Vénus", quality: "Fixe",
    prediction: "Misez sur les matières naturelles et les tons terre. Le lin et le coton bio seront vos meilleurs alliés pour un style effortless chic.",
    styleTip: "Ensemble lin beige + sandales artisanales en cuir",
    luckyColor: "Vert Sauge", luckyColorHex: "#6B8E6B", luckyNumber: 4, compatibility: "Vierge",
    moodScore: 4, keyword: "Sérénité",
    weeklyDetail: {
      love: "Vénus vous sourit : la tendresse et la sensualité sont au rendez-vous. Prenez le temps de créer un moment intime et raffiné avec l'être aimé.",
      career: "La patience porte ses fruits. Un investissement ancien commence à donner des résultats concrets. Restez fidèle à votre vision.",
      wellness: "Reconnectez-vous à la nature. Une balade en forêt ou un soin aux huiles essentielles vous ressourcera profondément.",
      style: "Le lin et les matières naturelles sont vos alliés. Optez pour des coupes fluides dans des tons terre - beige, kaki, terracotta. Ajoutez une pièce artisanale pour la touche unique.",
    },
    fashionInspo: ["Robe chemise en lin naturel", "Sandales artisanales en cuir tressé", "Panier en osier chic", "Collier en pierres naturelles"],
    affirmation: "Je cultive la beauté dans la simplicité et l'authenticité.",
    luckyDay: "Vendredi",
    cristal: "Émeraude",
  },
  {
    slug: "gemeaux", sign: "Gémeaux", emoji: "\u264A", element: "Air", elementColor: "#F59E0B",
    dates: "21 Mai - 20 Juin", planet: "Mercure", quality: "Mutable",
    prediction: "Le mix & match sera votre signature. Mélangez les imprimés wax avec des pièces contemporaines pour un style unique qui fera tourner les têtes.",
    styleTip: "Jupe wax + t-shirt blanc minimaliste + sneakers",
    luckyColor: "Jaune Soleil", luckyColorHex: "#F59E0B", luckyNumber: 5, compatibility: "Balance",
    moodScore: 4, keyword: "Créativité",
    weeklyDetail: {
      love: "Communication et légèreté sont au menu. Les échanges intellectuels stimulent votre vie sentimentale. Un message inattendu pourrait tout changer.",
      career: "Votre polyvalence est votre atout majeur. Plusieurs opportunités se présentent - ne dispersez pas votre énergie, choisissez celle qui vous passionne.",
      wellness: "Nourrissez votre esprit curieux : lecture, podcast, conversation inspirante. Votre bien-être passe par la stimulation intellectuelle.",
      style: "Le mix & match est votre terrain de jeu. Associez wax et minimalisme, vintage et contemporain. L'inattendu est votre meilleur accessoire. Jouez avec les contrastes de textures.",
    },
    fashionInspo: ["Jupe midi wax multicolore", "T-shirt blanc en coton premium", "Sneakers blanches épurées", "Sac bandoulière en cuir coloré"],
    affirmation: "Ma créativité n'a pas de limites et mon style le prouve.",
    luckyDay: "Mercredi",
    cristal: "Citrine",
  },
  {
    slug: "cancer", sign: "Cancer", emoji: "\u264B", element: "Eau", elementColor: "#6366F1",
    dates: "21 Juin - 22 Juillet", planet: "Lune", quality: "Cardinal",
    prediction: "Enveloppez-vous de douceur avec des tissus fluides et des teintes pastel. Le confort luxueux est votre mantra cette semaine - pensez soie et cachemire.",
    styleTip: "Robe fluide pastel + châle en soie + perles d'eau douce",
    luckyColor: "Bleu Ciel", luckyColorHex: "#93C5FD", luckyNumber: 2, compatibility: "Poissons",
    moodScore: 3, keyword: "Douceur",
    weeklyDetail: {
      love: "La lune favorise les émotions profondes. Ouvrez votre cœur sans crainte. Un geste tendre vaut mille mots cette semaine.",
      career: "Faites confiance à votre intuition pour les décisions importantes. Votre sensibilité est une force dans les négociations.",
      wellness: "Un bain rituel aux sels marins et huiles essentielles sera votre moment de ressourcement. Prenez soin de votre espace intérieur.",
      style: "La fluidité est votre mot d'ordre. Robes longues, tissus qui épousent le mouvement, teintes opalescentes. Ajoutez des perles d'eau douce pour une touche de lumière délicate.",
    },
    fashionInspo: ["Robe longue en soie bleu ciel", "Châle en cachemire ivoire", "Perles d'eau douce en bracelet", "Escarpins nude en satin"],
    affirmation: "Ma sensibilité est ma plus grande force et ma beauté intérieure rayonne.",
    luckyDay: "Lundi",
    cristal: "Pierre de lune",
  },
  {
    slug: "lion", sign: "Lion", emoji: "\u264C", element: "Feu", elementColor: "#EF4444",
    dates: "23 Juillet - 22 Août", planet: "Soleil", quality: "Fixe",
    prediction: "L'or et le doré illumineront votre présence naturelle. C'est votre semaine pour briller - accessoires statement et tissus nobles sont de mise.",
    styleTip: "Total look noir + accessoires or mat XXL",
    luckyColor: "Or Royal", luckyColorHex: "#D4A437", luckyNumber: 1, compatibility: "Sagittaire",
    moodScore: 5, keyword: "Royauté",
    weeklyDetail: {
      love: "Vous rayonnez ! Votre magnétisme attire toutes les attentions. En couple, planifiez une soirée royale qui marquera les esprits.",
      career: "Le moment idéal pour présenter un projet ambitieux. Votre leadership naturel inspire confiance. Brillez en réunion jeudi.",
      wellness: "Offrez-vous un soin digne d'une reine. Massage aux huiles d'argan, masque capillaire luxueux - vous le méritez.",
      style: "Le noir et l'or sont votre duo royal. Misez sur un total look noir cassé par des accessoires dorés statement - collier plastron, ceinture ouvragée, boucles d'oreilles pendantes.",
    },
    fashionInspo: ["Combinaison noire en crêpe", "Collier plastron or mat", "Ceinture corset en cuir noir", "Pochette dorée brodée"],
    affirmation: "Je brille de ma propre lumière et j'illumine tout sur mon passage.",
    luckyDay: "Dimanche",
    cristal: "Œil de tigre",
  },
  {
    slug: "vierge", sign: "Vierge", emoji: "\u264D", element: "Terre", elementColor: "#10B981",
    dates: "23 Août - 22 Septembre", planet: "Mercure", quality: "Mutable",
    prediction: "Élégance discrète et coupes structurées. Investissez dans des pièces intemporelles et une palette neutre raffinée. La qualité prime sur la quantité.",
    styleTip: "Pantalon taille haute + chemise oversize en popeline",
    luckyColor: "Ivoire", luckyColorHex: "#FAF8F5", luckyNumber: 6, compatibility: "Taureau",
    moodScore: 4, keyword: "Précision",
    weeklyDetail: {
      love: "L'attention aux détails fait la différence. Un petit geste réfléchi touchera plus qu'un grand discours. La discrétion a son charme.",
      career: "Votre rigueur est remarquée. Un projet minutieusement préparé porte ses fruits. La précision est votre signature professionnelle.",
      wellness: "Organisez un rituel matinal soigné : skincare en 7 étapes, petit-déjeuner équilibré, 10 minutes de méditation guidée.",
      style: "Le minimalisme raffiné est votre terrain. Des coupes impeccables, des matières nobles, une palette neutre sophistiquée. Chaque pièce doit être un investissement durable.",
    },
    fashionInspo: ["Pantalon tailleur ivoire", "Chemise oversize en popeline blanche", "Mocassins en cuir nude", "Montre fine en or rose"],
    affirmation: "La perfection réside dans la simplicité et l'attention aux détails.",
    luckyDay: "Mercredi",
    cristal: "Jade",
  },
  {
    slug: "balance", sign: "Balance", emoji: "\u264E", element: "Air", elementColor: "#F59E0B",
    dates: "23 Septembre - 22 Octobre", planet: "Vénus", quality: "Cardinal",
    prediction: "L'harmonie des couleurs et des formes guide votre semaine. Équilibrez volumes amples et pièces ajustées pour un look parfaitement proportionné.",
    styleTip: "Jupe midi plissée + crop top structuré + escarpins",
    luckyColor: "Rose Blush", luckyColorHex: "#FBCFE8", luckyNumber: 8, compatibility: "Gémeaux",
    moodScore: 4, keyword: "Harmonie",
    weeklyDetail: {
      love: "L'équilibre dans votre relation passe par le dialogue. Proposez un moment de partage qui allie esthétique et émotion - un dîner dans un beau cadre.",
      career: "Votre sens de la diplomatie résout un conflit latent. Votre vision esthétique est sollicitée pour un projet créatif important.",
      wellness: "L'équilibre est la clé : alternez activité physique et repos, socialisation et solitude. Un cours de pilates sera idéal.",
      style: "L'équilibre des proportions est votre mantra. Jouez avec les volumes - jupe ample et haut ajusté, ou pantalon fluide et top structuré. Rose blush en touche d'élégance.",
    },
    fashionInspo: ["Jupe midi plissée rose poudré", "Crop top structuré blanc", "Escarpins nude en daim", "Pochette géométrique bicolore"],
    affirmation: "L'harmonie et la beauté guident chacun de mes choix.",
    luckyDay: "Vendredi",
    cristal: "Quartz rose",
  },
  {
    slug: "scorpion", sign: "Scorpion", emoji: "\u264F", element: "Eau", elementColor: "#6366F1",
    dates: "23 Octobre - 21 Novembre", planet: "Pluton", quality: "Fixe",
    prediction: "Intensité et mystère seront vos atouts. Le cuir, le bordeaux profond et les textures riches exprimeront votre pouvoir de séduction naturel.",
    styleTip: "Veste cuir + robe moulante bordeaux + boots pointues",
    luckyColor: "Bordeaux", luckyColorHex: "#7F1D1D", luckyNumber: 9, compatibility: "Cancer",
    moodScore: 5, keyword: "Mystère",
    weeklyDetail: {
      love: "L'intensité de vos émotions est magnétique. Les regards en disent plus que les mots. Laissez parler votre instinct jeudi soir.",
      career: "Votre perspicacité découvre ce que d'autres ne voient pas. Utilisez cette intuition pour anticiper un tournant stratégique.",
      wellness: "Un soin en profondeur - gommage au charbon, masque détox, méditation sur la transformation. Le renouveau commence par le corps.",
      style: "Le cuir et le bordeaux sont vos armes de séduction. Textures riches, coupes ajustées qui révèlent sans tout montrer. Le mystère est votre atout le plus puissant.",
    },
    fashionInspo: ["Veste perfecto en cuir noir", "Robe moulante bordeaux", "Boots pointues à talon fin", "Collier ras de cou en onyx"],
    affirmation: "Mon intensité est ma force et mon mystère, mon pouvoir.",
    luckyDay: "Mardi",
    cristal: "Obsidienne",
  },
  {
    slug: "sagittaire", sign: "Sagittaire", emoji: "\u2650", element: "Feu", elementColor: "#EF4444",
    dates: "22 Novembre - 21 Décembre", planet: "Jupiter", quality: "Mutable",
    prediction: "L'esprit aventurier vous appelle ! Mélangez les influences ethniques et les coupes modernes. Les imprimés africains seront votre passeport style.",
    styleTip: "Kimono imprimé + jean droit + bijoux ethniques",
    luckyColor: "Violet", luckyColorHex: "#7C3AED", luckyNumber: 3, compatibility: "Lion",
    moodScore: 4, keyword: "Aventure",
    weeklyDetail: {
      love: "L'aventure et la découverte nourrissent votre vie amoureuse. Proposez un voyage spontané ou une sortie hors des sentiers battus.",
      career: "Une opportunité internationale ou multiculturelle se profile. Votre ouverture d'esprit est votre meilleur atout professionnel.",
      wellness: "Évadez-vous ! Que ce soit par un cours de danse, un film de voyage ou une balade exploratoire - votre corps a besoin de mouvement et d'horizons.",
      style: "Mélangez les influences du monde ! Kimono japonais revu en wax, bijoux ethniques sur tenue contemporaine. Votre style raconte vos voyages et votre curiosité sans limites.",
    },
    fashionInspo: ["Kimono long en wax imprimé", "Jean droit coupe classique", "Bijoux ethniques en bronze", "Foulard coloré en soie"],
    affirmation: "Le monde est ma source d'inspiration et mon style n'a pas de frontières.",
    luckyDay: "Jeudi",
    cristal: "Lapis-lazuli",
  },
  {
    slug: "capricorne", sign: "Capricorne", emoji: "\u2651", element: "Terre", elementColor: "#10B981",
    dates: "22 Décembre - 19 Janvier", planet: "Saturne", quality: "Cardinal",
    prediction: "Le power dressing est fait pour vous cette semaine. Tailoring impeccable, couleurs sombres et accessoires minimalistes affirmeront votre autorité naturelle.",
    styleTip: "Costume tailleur noir + montre or + pochette cuir",
    luckyColor: "Noir Encre", luckyColorHex: "#1A1A1A", luckyNumber: 10, compatibility: "Vierge",
    moodScore: 3, keyword: "Ambition",
    weeklyDetail: {
      love: "La constance et la fiabilité sont vos atouts amoureux. Montrez votre engagement par des actes concrets plutôt que des paroles.",
      career: "Saturne vous soutient dans vos ambitions à long terme. Une promotion ou une reconnaissance officielle est à portée de main.",
      wellness: "La discipline de votre routine bien-être porte ses fruits. Continuez sur cette lancée et ajoutez 15 minutes de stretching matinal.",
      style: "Le power dressing est votre signature. Costume tailleur parfaitement coupé, accessoires minimalistes de qualité, montre de caractère. Vous imposez le respect avant de dire un mot.",
    },
    fashionInspo: ["Costume tailleur noir structuré", "Montre classique en or", "Pochette en cuir lisse", "Escarpins noirs vernis"],
    affirmation: "Ma discipline et mon ambition construisent le succès que je mérite.",
    luckyDay: "Samedi",
    cristal: "Grenat",
  },
  {
    slug: "verseau", sign: "Verseau", emoji: "\u2652", element: "Air", elementColor: "#F59E0B",
    dates: "20 Janvier - 18 Février", planet: "Uranus", quality: "Fixe",
    prediction: "Brisez les codes ! Associez des pièces vintage et futuristes, osez les coupes asymétriques et les combinaisons inattendues. L'originalité est votre force.",
    styleTip: "Manteau vintage + baskets futuristes + lunettes XXL",
    luckyColor: "Turquoise", luckyColorHex: "#06B6D4", luckyNumber: 11, compatibility: "Gémeaux",
    moodScore: 4, keyword: "Liberté",
    weeklyDetail: {
      love: "Votre originalité séduit ceux qui pensent différemment. Cherchez des connexions intellectuelles avant tout - le cœur suivra.",
      career: "Une idée révolutionnaire germe dans votre esprit. Ne la gardez pas pour vous : partagez-la avec les bonnes personnes cette semaine.",
      wellness: "Essayez une pratique inédite : danse libre, bain sonore, art-thérapie. Votre bien-être passe par l'expérimentation.",
      style: "L'avant-garde est votre ADN mode. Mélangez vintage et futurisme, coupes asymétriques et matières techniques. Les lunettes XXL et les baskets architecturales complètent le tableau.",
    },
    fashionInspo: ["Manteau vintage oversize", "Baskets futuristes blanches", "Lunettes de soleil XXL", "Sac géométrique transparent"],
    affirmation: "Je suis unique et mon style brise les conventions avec élégance.",
    luckyDay: "Samedi",
    cristal: "Améthyste",
  },
  {
    slug: "poissons", sign: "Poissons", emoji: "\u2653", element: "Eau", elementColor: "#6366F1",
    dates: "19 Février - 20 Mars", planet: "Neptune", quality: "Mutable",
    prediction: "Laissez votre intuition guider vos choix mode. Les tissus fluides, les imprimés aquatiques et les teintes opalescentes révéleront votre nature rêveuse.",
    styleTip: "Robe longue fluide + foulard en soie + bijoux nacré",
    luckyColor: "Lavande", luckyColorHex: "#C4B5FD", luckyNumber: 12, compatibility: "Scorpion",
    moodScore: 3, keyword: "Intuition",
    weeklyDetail: {
      love: "Votre empathie naturelle crée des liens profonds. Écoutez votre cœur - il connaît le chemin. Un rêve peut révéler un message important.",
      career: "Votre créativité est votre plus grand atout professionnel. Un projet artistique ou une collaboration créative sont favorisés.",
      wellness: "L'eau est votre élément guérisseur. Bain aux huiles essentielles de lavande, natation ou simplement écouter le son des vagues vous régénérera.",
      style: "La fluidité est votre essence. Robes qui ondulent, foulards en soie vaporeuse, teintes opalescentes et lavande. Bijoux en nacre et coquillages pour une touche onirique.",
    },
    fashionInspo: ["Robe longue fluide lavande", "Foulard en soie imprimé aquatique", "Bijoux en nacre et coquillages", "Sandales plates argentées"],
    affirmation: "Mon intuition est mon guide et ma créativité, ma lumière.",
    luckyDay: "Jeudi",
    cristal: "Aigue-marine",
  },
];

import { getAfricanImage, type ImageCategory } from "../utils/africanImages";
const _hi = (cat: ImageCategory, k: string) => getAfricanImage(cat, `horoscope-${k}`);
export const elementImages: Record<string, string> = {
  Feu: _hi("traditional","feu"),
  Eau: _hi("wellness","eau"),
  Terre: _hi("decor","terre"),
  Air: _hi("portrait","air"),
};

export const horoscopeImages = {
  hero: _hi("portrait","hero"),
  moon: _hi("wellness","moon"),
  fashion: _hi("luxury","fashion"),
  crystals: _hi("jewelry","crystals"),
  wellness: _hi("wellness","wellness"),
  silk: _hi("textile","silk"),
};