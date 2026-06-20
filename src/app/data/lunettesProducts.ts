// Lunettes Products - 7 categories x 100 products each = 700 products

export type LunetteProduct = {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  oldPrice?: number;
  brand: string;
  description: string;
  details: string[];
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  badge?: string;
  badgeColor?: string;
  material: string;
  protection: string;
  weight: string;
  colors: { name: string; hex: string }[];
  delivery: string;
};

import { getAfricanImage, type ImageCategory } from "../utils/africanImages";
const _mk = (cat: ImageCategory, slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => getAfricanImage(cat, `lunettes-${slug}-${i}`));
const IMG: Record<string, string[]> = {
  "solaires-femme": _mk("accessories", "solaires-femme", 10),
  "solaires-homme": _mk("accessories", "solaires-homme", 10),
  "optiques-femme": _mk("accessories", "optiques-femme", 10),
  "optiques-homme": _mk("accessories", "optiques-homme", 10),
  "anti-lumiere-bleue": _mk("accessories", "anti-lumiere-bleue", 10),
  "sport-protection": _mk("accessories", "sport-protection", 10),
  "createurs-africains": _mk("accessories", "createurs-africains", 10),
};
const _LEGACY_IMG: Record<string, string[]> = {
  "solaires-femme": [
    "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?w=800",
    "https://images.unsplash.com/photo-1759250578864-04ef16185188?w=800",
    "https://images.unsplash.com/photo-1702384874327-9460cfc64ee5?w=800",
    "https://images.unsplash.com/photo-1532076904124-d4e8fe7fbbec?w=800",
    "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=800",
    "https://images.unsplash.com/photo-1758888676940-9a807f0b7a8a?w=800",
    "https://images.unsplash.com/photo-1723607905025-0179ac9b92aa?w=800",
    "https://images.unsplash.com/photo-1764627511384-cb7900f27d8d?w=800",
    "https://images.unsplash.com/photo-1762706334838-ea8425b43116?w=800",
    "https://images.unsplash.com/photo-1731135227432-e297de85a48d?w=800",
  ],
  "solaires-homme": [
    "https://images.unsplash.com/photo-1768489038991-b120542c84f0?w=800",
    "https://images.unsplash.com/photo-1765175109004-377c1a857edc?w=800",
    "https://images.unsplash.com/photo-1616169863282-3b90a0982118?w=800",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
    "https://images.unsplash.com/photo-1579710754366-bb9665344096?w=800",
    "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579?w=800",
    "https://images.unsplash.com/photo-1598190895998-62696125f1c1?w=800",
  ],
  "optiques-femme": [
    "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=800",
    "https://images.unsplash.com/photo-1532076904124-d4e8fe7fbbec?w=800",
    "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?w=800",
    "https://images.unsplash.com/photo-1723607905025-0179ac9b92aa?w=800",
    "https://images.unsplash.com/photo-1759250578864-04ef16185188?w=800",
    "https://images.unsplash.com/photo-1762120514706-b96b24565ecc?w=800",
    "https://images.unsplash.com/photo-1758888676940-9a807f0b7a8a?w=800",
  ],
  "optiques-homme": [
    "https://images.unsplash.com/photo-1616169863282-3b90a0982118?w=800",
    "https://images.unsplash.com/photo-1768489038991-b120542c84f0?w=800",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
    "https://images.unsplash.com/photo-1579710754366-bb9665344096?w=800",
    "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579?w=800",
  ],
  "anti-lumiere-bleue": [
    "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=800",
    "https://images.unsplash.com/photo-1532076904124-d4e8fe7fbbec?w=800",
    "https://images.unsplash.com/photo-1616169863282-3b90a0982118?w=800",
    "https://images.unsplash.com/photo-1667964395271-54a177bc5bdc?w=800",
    "https://images.unsplash.com/photo-1762120514706-b96b24565ecc?w=800",
  ],
  "sport-protection": [
    "https://images.unsplash.com/photo-1758223520267-e161ea96b292?w=800",
    "https://images.unsplash.com/photo-1768489038991-b120542c84f0?w=800",
    "https://images.unsplash.com/photo-1765175109004-377c1a857edc?w=800",
    "https://images.unsplash.com/photo-1773308658297-76840960200f?w=800",
    "https://images.unsplash.com/photo-1702384874327-9460cfc64ee5?w=800",
  ],
  "createurs-africains": [
    "https://images.unsplash.com/photo-1667964395271-54a177bc5bdc?w=800",
    "https://images.unsplash.com/photo-1715253956161-031814eb7953?w=800",
    "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?w=800",
    "https://images.unsplash.com/photo-1759250578864-04ef16185188?w=800",
    "https://images.unsplash.com/photo-1731135227432-e297de85a48d?w=800",
    "https://images.unsplash.com/photo-1758888676940-9a807f0b7a8a?w=800",
    "https://images.unsplash.com/photo-1764627511384-cb7900f27d8d?w=800",
  ],
};

type CatDef = {
  slug: string;
  label: string;
  image: string;
  subcategories: string[];
  brands: string[];
  materials: string[];
  protections: string[];
  priceRange: [number, number];
  nameTemplates: string[];
};

const CATS: CatDef[] = [
  {
    slug: "solaires-femme",
    label: "Solaires Femme",
    image: "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?w=800",
    subcategories: ["Cat-eye", "Oversize", "Aviateur", "Rondes", "Rectangulaires", "Papillon", "G\u00e9om\u00e9triques", "Masque", "Wayfarer", "Micro"],
    brands: ["Loza Mal\u00e9ombho", "Kya Eyewear", "Kente Frames", "Afrosun Optics", "NKlass Vision", "Sahel Shades", "Adinkra Eyes", "Ayo Optique", "Dakar Vision", "Abidjan Luxe"],
    materials: ["Ac\u00e9tate", "M\u00e9tal dor\u00e9", "Titane", "Ac\u00e9tate & m\u00e9tal", "R\u00e9sine", "Bio-ac\u00e9tate", "Bois & m\u00e9tal"],
    protections: ["UV400", "Polaris\u00e9", "UV400 + Polaris\u00e9", "Cat\u00e9gorie 3", "Cat\u00e9gorie 2"],
    priceRange: [18000, 125000],
    nameTemplates: ["Solaire Cat-Eye %s", "Oversize Glamour %s", "Aviateur Dor\u00e9 %s", "Ronde R\u00e9tro %s", "Rectangulaire %s", "Papillon %s", "G\u00e9om\u00e9trique %s", "Masque %s", "Wayfarer %s", "Micro %s"],
  },
  {
    slug: "solaires-homme",
    label: "Solaires Homme",
    image: "https://images.unsplash.com/photo-1768489038991-b120542c84f0?w=800",
    subcategories: ["Aviateur", "Wayfarer", "Rectangulaires", "Pilote", "Clubmaster", "Sport chic", "Rondes", "Wrap"],
    brands: ["Afrosun Optics", "NKlass Vision", "Sahel Shades", "Kya Eyewear", "Lagos Shades", "Bamako Style", "Accra Vision", "Dakar Vision"],
    materials: ["M\u00e9tal", "Ac\u00e9tate", "Titane", "Acier inoxydable", "Aluminium", "Ac\u00e9tate & m\u00e9tal", "Carbone"],
    protections: ["UV400", "Polaris\u00e9", "UV400 + Polaris\u00e9", "Cat\u00e9gorie 3", "Miroir + UV400"],
    priceRange: [15000, 110000],
    nameTemplates: ["Aviateur %s", "Wayfarer Classic %s", "Rectangle %s", "Pilote %s", "Clubmaster %s", "Sport Chic %s", "Ronde %s", "Wrap %s"],
  },
  {
    slug: "optiques-femme",
    label: "Optiques Femme",
    image: "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=800",
    subcategories: ["Cat-eye", "Rondes", "Rectangulaires", "Papillon", "Oversize", "Sans monture", "Browline", "Transparentes"],
    brands: ["Loza Mal\u00e9ombho", "Kya Eyewear", "NKlass Vision", "Ayo Optique", "Dakar Vision", "Abidjan Luxe", "Accra Vision", "Luanda Frames"],
    materials: ["Ac\u00e9tate", "Titane", "M\u00e9tal fin", "Ac\u00e9tate transparent", "Bio-ac\u00e9tate", "Bois", "Mix ac\u00e9tate-m\u00e9tal"],
    protections: ["Anti-reflet", "Anti-lumi\u00e8re bleue", "Photochromique", "Anti-reflet + anti-lumi\u00e8re bleue"],
    priceRange: [20000, 135000],
    nameTemplates: ["Cat-Eye Optique %s", "Ronde Vue %s", "Rectangle Optique %s", "Papillon Vue %s", "Oversize Optique %s", "Sans Monture %s", "Browline %s", "Transparente %s"],
  },
  {
    slug: "optiques-homme",
    label: "Optiques Homme",
    image: "https://images.unsplash.com/photo-1616169863282-3b90a0982118?w=800",
    subcategories: ["Rectangulaires", "Rondes", "Browline", "Carr\u00e9es", "Pilote", "Sans monture", "Demi-cerclées"],
    brands: ["Kya Eyewear", "NKlass Vision", "Lagos Shades", "Bamako Style", "Accra Vision", "Dakar Vision", "Sahel Shades", "Nairobi Optics"],
    materials: ["Titane", "M\u00e9tal", "Ac\u00e9tate", "Acier inoxydable", "Bois & m\u00e9tal", "Carbone & titane", "Ac\u00e9tate \u00e9pais"],
    protections: ["Anti-reflet", "Anti-lumi\u00e8re bleue", "Photochromique", "Anti-reflet + anti-lumi\u00e8re bleue"],
    priceRange: [18000, 120000],
    nameTemplates: ["Rectangle Optique %s", "Ronde Vue %s", "Browline %s", "Carr\u00e9e %s", "Pilote Optique %s", "Sans Monture %s", "Demi-Cercle %s"],
  },
  {
    slug: "anti-lumiere-bleue",
    label: "Anti-Lumi\u00e8re Bleue",
    image: "https://images.unsplash.com/photo-1628682819336-3d52f343173d?w=800",
    subcategories: ["Bureau", "Gaming", "Lecture", "Polyvalent", "Clip-on"],
    brands: ["NKlass Vision", "Dakar Vision", "Accra Vision", "Luanda Frames", "Lagos Shades", "Sahel Shades", "Kya Eyewear", "Ayo Optique"],
    materials: ["Ac\u00e9tate l\u00e9ger", "Titane ultra-l\u00e9ger", "M\u00e9tal fin", "TR-90 flexible", "Polycarbonate"],
    protections: ["Filtre lumi\u00e8re bleue 40%", "Filtre lumi\u00e8re bleue 50%", "Filtre lumi\u00e8re bleue 60%", "Anti-reflet + filtre bleu"],
    priceRange: [12000, 65000],
    nameTemplates: ["Bureau %s", "Gaming Pro %s", "Lecture Confort %s", "Polyvalent %s", "Clip-On %s"],
  },
  {
    slug: "sport-protection",
    label: "Sport & Protection",
    image: "https://images.unsplash.com/photo-1758223520267-e161ea96b292?w=800",
    subcategories: ["Running", "Cyclisme", "Golf", "Nautique", "Fitness", "Montagne", "Tennis", "Conduite"],
    brands: ["Afrosun Sport", "NKlass Active", "Sahel Performance", "Lagos Sport", "Dakar Run", "Accra Fit", "Bamako Active"],
    materials: ["Polycarbonate", "TR-90 flexible", "Grilamid", "Nylon", "Caoutchouc soft-touch", "Titane sport"],
    protections: ["Polaris\u00e9 cat\u00e9gorie 3", "Polaris\u00e9 miroir", "Photochromique sport", "UV400 ventil\u00e9", "Anti-bu\u00e9e + UV400"],
    priceRange: [15000, 85000],
    nameTemplates: ["Running %s", "Cycliste %s", "Golf %s", "Nautique %s", "Fitness %s", "Montagne %s", "Tennis %s", "Conduite %s"],
  },
  {
    slug: "createurs-africains",
    label: "Cr\u00e9ateurs Africains",
    image: "https://images.unsplash.com/photo-1667964395271-54a177bc5bdc?w=800",
    subcategories: ["Bois & corne", "Afro-futuriste", "Kente int\u00e9gr\u00e9", "\u00c9co-recycl\u00e9", "Perles & bronze", "Wax & tissu", "Or & laiton"],
    brands: ["Kya Eyewear", "Loza Mal\u00e9ombho", "Kente Frames", "Solo Eyewear", "Adinkra Eyes", "Bamako Artisan", "Nairobi Craft", "Accra Heritage"],
    materials: ["Bois d'\u00e9b\u00e8ne", "Corne de z\u00e9bu", "Laiton martel\u00e9", "Plastique recycl\u00e9 oc\u00e9an", "Ac\u00e9tate + tissu kente", "Bronze & bois", "Or 18k & ac\u00e9tate"],
    protections: ["UV400", "Polaris\u00e9", "Anti-reflet artisanal", "UV400 + Polaris\u00e9"],
    priceRange: [25000, 185000],
    nameTemplates: ["Bois %s", "Afro-Futur %s", "Kente %s", "\u00c9co %s", "Perles %s", "Wax %s", "Or %s"],
  },
];

// Seeded pseudo-random
function seededRandom(seed: number) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

const CITY_NAMES = ["Dakar", "Lagos", "Abidjan", "Accra", "Bamako", "Nairobi", "Kinshasa", "Douala", "Cotonou", "Ouaga", "Lom\u00e9", "Brazza", "Maputo", "Luanda", "Kampala", "Addis", "Kigali", "Conakry", "Niamey", "Libreville"];
const STYLE_NAMES = ["\u00c9l\u00e9gance", "Prestige", "Heritage", "Signature", "Classique", "Audace", "Harmonie", "Vision", "\u00c9clat", "Sublime", "Charme", "Puissance", "S\u00e9r\u00e9nit\u00e9", "Libert\u00e9", "Majest\u00e9", "Grace", "Noblesse", "Aura", "Rythme", "Soleil"];
const WEIGHT_RANGE = ["14g", "16g", "18g", "20g", "22g", "24g", "26g", "28g", "30g", "32g"];
const COLORS_POOL = [
  { name: "Noir", hex: "#1A1A1A" }, { name: "Havane", hex: "#8B6914" }, { name: "Dor\u00e9", hex: "#D4A017" },
  { name: "\u00c9caille", hex: "#A0522D" }, { name: "Bordeaux", hex: "#800020" }, { name: "Bleu acier", hex: "#4682B4" },
  { name: "Miel", hex: "#C19A6B" }, { name: "Argent\u00e9", hex: "#C0C0C0" }, { name: "Rose gold", hex: "#B76E79" },
  { name: "Transparent", hex: "#E8E8E8" }, { name: "Olive", hex: "#6B8E23" }, { name: "Caramel", hex: "#C68E17" },
  { name: "Ivoire", hex: "#F5F0EB" }, { name: "Violet", hex: "#7B2D8B" }, { name: "Orange", hex: "#F97316" },
];

const BADGES = [
  { text: "Best-seller", color: "#E91E8C" },
  { text: "Nouveau", color: "#0066FF" },
  { text: "Artisanal", color: "#C9A84C" },
  { text: "\u00c9co", color: "#10B981" },
  { text: "Exclusif", color: "#8B2252" },
  { text: "Populaire", color: "#F97316" },
  { text: "Pi\u00e8ce unique", color: "#B86B5A" },
];

function generateCategory(cat: CatDef, startId: number): LunetteProduct[] {
  const rand = seededRandom(startId + cat.slug.length * 1000);
  const products: LunetteProduct[] = [];
  const imgs = IMG[cat.slug] || IMG["solaires-femme"];

  for (let i = 0; i < 100; i++) {
    const id = startId + i;
    const sub = cat.subcategories[Math.floor(rand() * cat.subcategories.length)];
    const brand = cat.brands[Math.floor(rand() * cat.brands.length)];
    const material = cat.materials[Math.floor(rand() * cat.materials.length)];
    const protection = cat.protections[Math.floor(rand() * cat.protections.length)];
    const template = cat.nameTemplates[Math.floor(rand() * cat.nameTemplates.length)];
    const city = CITY_NAMES[Math.floor(rand() * CITY_NAMES.length)];
    const styleName = STYLE_NAMES[Math.floor(rand() * STYLE_NAMES.length)];
    const name = template.replace("%s", rand() > 0.5 ? city : styleName);

    const basePrice = Math.round((cat.priceRange[0] + rand() * (cat.priceRange[1] - cat.priceRange[0])) / 500) * 500;
    const hasDiscount = rand() > 0.75;
    const oldPrice = hasDiscount ? Math.round(basePrice * (1.15 + rand() * 0.25) / 500) * 500 : undefined;
    const hasBadge = rand() > 0.65;
    const badgeData = hasBadge ? BADGES[Math.floor(rand() * BADGES.length)] : undefined;
    const rating = +(3.8 + rand() * 1.2).toFixed(1);
    const reviews = Math.floor(10 + rand() * 300);
    const weight = WEIGHT_RANGE[Math.floor(rand() * WEIGHT_RANGE.length)];

    const numColors = 2 + Math.floor(rand() * 4);
    const shuffled = [...COLORS_POOL].sort(() => rand() - 0.5);
    const colors = shuffled.slice(0, numColors);

    const imgIdx = i % imgs.length;
    const gallery = [imgs[imgIdx], imgs[(imgIdx + 1) % imgs.length], imgs[(imgIdx + 2) % imgs.length]];

    products.push({
      id,
      name,
      category: cat.label,
      subcategory: sub,
      price: basePrice,
      oldPrice,
      brand,
      description: `${name} par ${brand}. Monture en ${material.toLowerCase()} avec protection ${protection.toLowerCase()}. Forme ${sub.toLowerCase()} adapt\u00e9e pour un port quotidien \u00e9l\u00e9gant. Fabriqu\u00e9e avec soin pour sublimer votre style.`,
      details: [
        `Forme : ${sub}`,
        `Mat\u00e9riau : ${material}`,
        `Protection : ${protection}`,
        `Poids : ${weight}`,
        `Largeur monture : ${Math.floor(125 + rand() * 25)} mm`,
        `Largeur verre : ${Math.floor(48 + rand() * 18)} mm`,
        `Hauteur verre : ${Math.floor(35 + rand() * 20)} mm`,
        `Pont : ${Math.floor(16 + rand() * 8)} mm`,
      ],
      image: imgs[imgIdx],
      gallery,
      rating,
      reviews,
      badge: badgeData?.text,
      badgeColor: badgeData?.color,
      material,
      protection,
      weight,
      colors,
      delivery: rand() > 0.5 ? "Livraison gratuite sous 3-5 jours" : "Livraison 2 500 FCFA sous 2-4 jours",
    });
  }
  return products;
}

// Generate all products
const allCatProducts: Record<string, LunetteProduct[]> = {};
CATS.forEach((cat, ci) => {
  allCatProducts[cat.slug] = generateCategory(cat, 10000 + ci * 100);
});

export const lunettesCategories = CATS.map(c => ({
  slug: c.slug,
  label: c.label,
  image: c.image,
  subcategories: c.subcategories,
}));

export function getLunettesProductsByCategory(slug: string): LunetteProduct[] {
  return allCatProducts[slug] || [];
}

export function getLunettesProduct(id: number): LunetteProduct | undefined {
  for (const prods of Object.values(allCatProducts)) {
    const found = prods.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getAllLunettesProducts(): LunetteProduct[] {
  return Object.values(allCatProducts).flat();
}
