// ═══════════════════════════════════════════════════════════
// UNIFIED SHOP PRODUCTS - 14 shops × 7 categories × 100 products = 9800 products
// ═══════════════════════════════════════════════════════════

import { getAfricanImage, type ImageCategory } from "../utils/africanImages";

const SHOP_CAT_TO_IMG: Record<string, ImageCategory> = {
  robes: "fashion", tops: "fashion", pantalons: "fashion", vestes: "fashion",
  ensembles: "fashion", loungewear: "lifestyle", wax: "ankara",
  talons: "shoes", plates: "shoes", sandales: "shoes", sneakers: "shoes",
  bottes: "shoes", traditionnelles: "shoes", "sport-chic": "shoes",
  "coaching-style": "portrait", "soins-visage": "skincare", "maquillage-pro": "makeup",
  "coiffure-relook": "hair", "accessoires-relook": "accessories",
  "garde-robe": "fashion", "coffrets-relook": "beauty",
  livres: "lifestyle", "tenues-power": "fashion", "accessoires-power": "accessories",
  "coaching-leadership": "portrait", "self-care": "wellness", "art-deco": "decor",
  "bijoux-statement": "jewelry",
};

function shopImages(shopSlug: string, catSlug: string, count = 6): string[] {
  const cat = SHOP_CAT_TO_IMG[catSlug] || "fashion";
  return Array.from({ length: count }, (_, i) =>
    getAfricanImage(cat, `${shopSlug}-${catSlug}-${i}`)
  );
}

export type ShopProduct = {
  id: number;
  name: string;
  shopSlug: string;
  category: string;
  categorySlug: string;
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
  colors: { name: string; hex: string }[];
  sizes?: string[];
  delivery: string;
};

export type ShopCategory = {
  slug: string;
  label: string;
  image: string;
  subcategories: string[];
  count: number;
};

export type ShopConfig = {
  shopSlug: string;
  shopLabel: string;
  backUrl: string;
  accentColor: string;
  categories: ShopCategory[];
};

// ── Seeded PRNG ──
function seededRandom(seed: number) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

const COLORS = [
  { name: "Noir", hex: "#1A1A1A" }, { name: "Blanc", hex: "#F5F0EB" }, { name: "Ivoire", hex: "#FFFFF0" },
  { name: "Rouge", hex: "#DC2626" }, { name: "Bordeaux", hex: "#800020" }, { name: "Bleu marine", hex: "#1E3A5F" },
  { name: "Vert \u00e9meraude", hex: "#10B981" }, { name: "Or", hex: "#D4A017" }, { name: "Terracotta", hex: "#B86B5A" },
  { name: "Rose", hex: "#F472B6" }, { name: "Camel", hex: "#C19A6B" }, { name: "Gris", hex: "#6B7280" },
  { name: "Violet", hex: "#7C3AED" }, { name: "Orange", hex: "#F97316" }, { name: "Miel", hex: "#C68E17" },
];

const BADGES = [
  { text: "Best-seller", color: "#E91E8C" },
  { text: "Nouveau", color: "#0066FF" },
  { text: "Artisanal", color: "#C9A84C" },
  { text: "\u00c9co", color: "#10B981" },
  { text: "Exclusif", color: "#8B2252" },
  { text: "Populaire", color: "#F97316" },
  { text: "Tendance", color: "#B86B5A" },
];

const CITY = ["Dakar", "Lagos", "Abidjan", "Accra", "Bamako", "Nairobi", "Kinshasa", "Douala", "Cotonou", "Ouaga", "Lom\u00e9", "Kigali", "Conakry", "Maputo", "Addis", "Kampala", "Libreville", "Brazza", "Niamey", "Luanda"];
const STYLE = ["\u00c9l\u00e9gance", "Prestige", "Heritage", "Signature", "Classique", "Audace", "Harmonie", "Vision", "\u00c9clat", "Sublime", "Charme", "Majest\u00e9", "Grace", "Noblesse", "Aura", "Libert\u00e9", "S\u00e9r\u00e9nit\u00e9", "Rythme", "Soleil", "Nuit"];

function generateProducts(
  shopSlug: string, cat: ShopCategory, catIndex: number, shopIndex: number, _images: string[],
  brands: string[], materials: string[], nameTemplates: string[],
  detailsGen: (rand: () => number, sub: string, mat: string) => string[],
  sizesPool?: string[], priceRange: [number, number] = [5000, 95000],
): ShopProduct[] {
  const startId = 20000 + shopIndex * 1000 + catIndex * 100;
  const rand = seededRandom(startId + shopSlug.length * 100 + cat.slug.length * 37);
  const images = shopImages(shopSlug, cat.slug, 8);
  const products: ShopProduct[] = [];
  for (let i = 0; i < 100; i++) {
    const id = startId + i;
    const sub = cat.subcategories[Math.floor(rand() * cat.subcategories.length)];
    const brand = brands[Math.floor(rand() * brands.length)];
    const material = materials[Math.floor(rand() * materials.length)];
    const template = nameTemplates[Math.floor(rand() * nameTemplates.length)];
    const suffix = rand() > 0.5 ? CITY[Math.floor(rand() * CITY.length)] : STYLE[Math.floor(rand() * STYLE.length)];
    const name = template.replace("%s", suffix);
    const basePrice = Math.round((priceRange[0] + rand() * (priceRange[1] - priceRange[0])) / 500) * 500;
    const hasDiscount = rand() > 0.75;
    const oldPrice = hasDiscount ? Math.round(basePrice * (1.15 + rand() * 0.3) / 500) * 500 : undefined;
    const hasBadge = rand() > 0.6;
    const badgeData = hasBadge ? BADGES[Math.floor(rand() * BADGES.length)] : undefined;
    const rating = +(3.8 + rand() * 1.2).toFixed(1);
    const reviews = Math.floor(8 + rand() * 350);
    const numColors = 2 + Math.floor(rand() * 4);
    const shuffled = [...COLORS].sort(() => rand() - 0.5);
    const colors = shuffled.slice(0, numColors);
    const imgIdx = i % images.length;
    const gallery = [images[imgIdx], images[(imgIdx + 1) % images.length], images[(imgIdx + 2) % images.length]];
    const sizes = sizesPool ? sizesPool.slice(0, 3 + Math.floor(rand() * (sizesPool.length - 3))) : undefined;
    products.push({
      id, name, shopSlug, category: cat.label, categorySlug: cat.slug, subcategory: sub,
      price: basePrice, oldPrice, brand,
      description: `${name} par ${brand}. ${sub} en ${material.toLowerCase()}. Pi\u00e8ce soigneusement s\u00e9lectionn\u00e9e pour sublimer votre style au quotidien.`,
      details: detailsGen(rand, sub, material),
      image: images[imgIdx], gallery, rating, reviews,
      badge: badgeData?.text, badgeColor: badgeData?.color,
      material, colors, sizes,
      delivery: rand() > 0.5 ? "Livraison gratuite sous 3-5 jours" : "Livraison 2 500 FCFA sous 2-4 jours",
    });
  }
  return products;
}

// ═══════════════════════════════════════════════════════════
// SHOP CONFIGURATIONS - per-category images
// ═══════════════════════════════════════════════════════════
type CatDef = { slug: string; label: string; images: string[]; subs: string[] };
type ShopDef = { shopSlug: string; shopLabel: string; backUrl: string; accent: string; cats: CatDef[]; brands: string[]; materials: string[]; nameTemplates: string[]; sizes?: string[]; priceRange: [number, number] };

const SHOP_DEFS: ShopDef[] = [
  { shopSlug: "vetements", shopLabel: "V\u00eatements", backUrl: "/vetements", accent: "#10B981",
    cats: [
      { slug: "robes", label: "Robes & Combinaisons", images: ["https://images.unsplash.com/photo-1756485161657-e005fc9e4393?w=800","https://images.unsplash.com/photo-1765229285144-9adddf61410e?w=800","https://images.unsplash.com/photo-1663044023009-cfdb6dd6b89c?w=800"], subs: ["Robe longue","Robe midi","Robe courte","Combinaison","Robe de soir\u00e9e","Robe chemise","Robe portefeuille"] },
      { slug: "tops", label: "Tops & Chemises", images: ["https://images.unsplash.com/photo-1558642842-d30b4b0e4448?w=800","https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?w=800","https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800"], subs: ["Blouse","Chemise","Crop top","Body","T-shirt","Tunique","D\u00e9bardeur"] },
      { slug: "pantalons", label: "Pantalons & Jupes", images: ["https://images.unsplash.com/photo-1769569612036-87ed584b74b1?w=800","https://images.unsplash.com/photo-1765146487752-cd00fe1aaf50?w=800","https://images.unsplash.com/photo-1763256293604-326f823c3bb7?w=800"], subs: ["Pantalon large","Pantalon cigarette","Jean","Jupe midi","Jupe longue","Short","Palazzo"] },
      { slug: "vestes", label: "Vestes & Manteaux", images: ["https://images.unsplash.com/photo-1731021335028-5c41392f2265?w=800","https://images.unsplash.com/photo-1764722053231-9162ed8831d2?w=800","https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800"], subs: ["Blazer","Veste l\u00e9g\u00e8re","Kimono","Trench","Cape","Bolero","Veste en jean"] },
      { slug: "ensembles", label: "Ensembles & Coordonn\u00e9s", images: ["https://images.unsplash.com/photo-1763256293604-326f823c3bb7?w=800","https://images.unsplash.com/photo-1756485161657-e005fc9e4393?w=800","https://images.unsplash.com/photo-1558642842-d30b4b0e4448?w=800"], subs: ["Tailleur","Ensemble pantalon","Ensemble jupe","Coord set","Two-piece"] },
      { slug: "loungewear", label: "Loungewear & Nuit", images: ["https://images.unsplash.com/photo-1760289282310-241c94ba5fe7?w=800","https://images.unsplash.com/photo-1765229285144-9adddf61410e?w=800","https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?w=800"], subs: ["Pyjama","Nuisette","Robe de chambre","Ensemble d\u00e9tente","Caftan maison"] },
      { slug: "wax", label: "Pi\u00e8ces Wax & Ankara", images: ["https://images.unsplash.com/photo-1663044023009-cfdb6dd6b89c?w=800","https://images.unsplash.com/photo-1702631779293-fa0a08d061a7?w=800","https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800"], subs: ["Robe wax","Jupe ankara","Top wax","Ensemble wax","Combi wax","Blazer ankara","Accessoire wax"] },
    ],
    brands: ["Maki Oh","Lisa Folawiyo","Tongoro","Christie Brown","Loza Mal\u00e9ombho","AAKS","Jewel by Lisa","Imane Ayissi","Orange Culture","Thebe Magugu"],
    materials: ["Wax","Ankara","Coton bio","Soie","Lin","Viscose","Jersey","Bogolan","Kente"],
    nameTemplates: ["Robe %s","Top %s","Pantalon %s","Blazer %s","Ensemble %s","Jupe %s","Combinaison %s"],
    sizes: ["XS","S","M","L","XL","XXL"], priceRange: [8000, 125000] },

  { shopSlug: "chaussures", shopLabel: "Chaussures", backUrl: "/chaussures", accent: "#D4568A",
    cats: [
      { slug: "talons", label: "Talons & Escarpins", images: ["https://images.unsplash.com/photo-1534653299134-96a171b61581?w=800","https://images.unsplash.com/photo-1571192221534-e1c1195e5ef9?w=800","https://images.unsplash.com/photo-1729016871820-84c64ebbbe1a?w=800"], subs: ["Escarpin classique","Talon bloc","Stiletto","Kitten heel","Plateforme","Mule \u00e0 talon","Sandale \u00e0 talon"] },
      { slug: "plates", label: "Chaussures Plates", images: ["https://images.unsplash.com/photo-1613662632164-7f2b081a5b46?w=800","https://images.unsplash.com/photo-1539138025864-a457c7bac929?w=800","https://images.unsplash.com/photo-1534653299134-96a171b61581?w=800"], subs: ["Ballerine","Mocassin","Derbie","Slipper","Mary Jane","Mule plate"] },
      { slug: "sandales", label: "Sandales & Tongs", images: ["https://images.unsplash.com/photo-1761112556637-8543adfcba64?w=800","https://images.unsplash.com/photo-1539138025864-a457c7bac929?w=800","https://images.unsplash.com/photo-1656278345288-28ad9652ffbc?w=800"], subs: ["Sandale \u00e0 bride","Tong","Sandale plateforme","Sandale tress\u00e9e","Sandale minimaliste","Claquette"] },
      { slug: "sneakers", label: "Sneakers & Baskets", images: ["https://images.unsplash.com/photo-1771710863119-04aca824c76d?w=800","https://images.unsplash.com/photo-1741946024472-d50bc2afa3a9?w=800","https://images.unsplash.com/photo-1706550633858-dcf3983fdf86?w=800"], subs: ["Sneaker basse","Sneaker montante","Basket running","Sneaker plateforme","Sneaker minimaliste"] },
      { slug: "bottes", label: "Bottes & Bottines", images: ["https://images.unsplash.com/photo-1610193023952-53392485b217?w=800","https://images.unsplash.com/photo-1534653299134-96a171b61581?w=800","https://images.unsplash.com/photo-1571192221534-e1c1195e5ef9?w=800"], subs: ["Bottine \u00e0 talon","Botte cavali\u00e8re","Chelsea boot","Bottine western","Cuissarde"] },
      { slug: "traditionnelles", label: "Chaussures Traditionnelles", images: ["https://images.unsplash.com/photo-1656278345288-28ad9652ffbc?w=800","https://images.unsplash.com/photo-1761112556637-8543adfcba64?w=800","https://images.unsplash.com/photo-1539138025864-a457c7bac929?w=800"], subs: ["Babouche","Sandale perles","Chaussure tress\u00e9e","Sandale cuir artisanale","Mule brod\u00e9e"] },
      { slug: "sport-chic", label: "Sport Chic", images: ["https://images.unsplash.com/photo-1729016871820-84c64ebbbe1a?w=800","https://images.unsplash.com/photo-1771710863119-04aca824c76d?w=800","https://images.unsplash.com/photo-1706550633858-dcf3983fdf86?w=800"], subs: ["Sneaker habill\u00e9e","Running chic","Sandale sport","Mule sport","Espadrille"] },
    ],
    brands: ["Vivaia Africa","Kai Collective","Brother Vellies","MaXhosa","Lagos Shoes Co","Dakar Steps","Accra Heels","Nairobi Soles","Abidjan Walk","Bamako Craft"],
    materials: ["Cuir v\u00e9ritable","Cuir v\u00e9g\u00e9tal","Tissu wax","Daim","Satin","Raphia","Cuir tress\u00e9","Toile","Cuir synth\u00e9tique"],
    nameTemplates: ["Escarpin %s","Sandale %s","Sneaker %s","Bottine %s","Mocassin %s","Mule %s","Ballerine %s"],
    sizes: ["36","37","38","39","40","41","42","43"], priceRange: [12000, 145000] },

  { shopSlug: "relooking", shopLabel: "Relooking", backUrl: "/relooking", accent: "#8B5CF6",
    cats: [
      { slug: "coaching-style", label: "Coaching Style", images: ["https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800","https://images.unsplash.com/photo-1662986788528-0851badbf423?w=800","https://images.unsplash.com/photo-1666974931330-9b5bcc541347?w=800"], subs: ["Diagnostic morpho","Analyse colorim\u00e9trique","Audit dressing","Coaching look","Bilan image"] },
      { slug: "soins-visage", label: "Soins Visage", images: ["https://images.unsplash.com/photo-1646457417455-77a66a9fcf34?w=800","https://images.unsplash.com/photo-1666974931330-9b5bcc541347?w=800","https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800"], subs: ["Soin \u00e9clat","Soin anti-\u00e2ge","Soin hydratant","Soin purifiant","Masque","Gommage"] },
      { slug: "maquillage-pro", label: "Maquillage Pro", images: ["https://images.unsplash.com/photo-1713771295889-eacfced8de80?w=800","https://images.unsplash.com/photo-1646457417455-77a66a9fcf34?w=800","https://images.unsplash.com/photo-1666974931330-9b5bcc541347?w=800"], subs: ["Maquillage jour","Maquillage soir\u00e9e","Maquillage mari\u00e9e","Cours maquillage","Kit maquillage"] },
      { slug: "coiffure-relook", label: "Coiffure & Relooking", images: ["https://images.unsplash.com/photo-1723541104653-5e478f84e687?w=800","https://images.unsplash.com/photo-1618803208984-d8ce17b9093d?w=800","https://images.unsplash.com/photo-1713771295889-eacfced8de80?w=800"], subs: ["Coupe transformation","Couleur","Extensions","Coiffure \u00e9v\u00e9nement","Lissage"] },
      { slug: "accessoires-relook", label: "Accessoires & Finitions", images: ["https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800","https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800","https://images.unsplash.com/photo-1666974931330-9b5bcc541347?w=800"], subs: ["Foulard","Bijou statement","Ceinture","Lunettes","Sac signature"] },
      { slug: "garde-robe", label: "Capsule Garde-Robe", images: ["https://images.unsplash.com/photo-1662986788528-0851badbf423?w=800","https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800","https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=800"], subs: ["Pack 10 pi\u00e8ces","Pack 20 pi\u00e8ces","Pack 30 pi\u00e8ces","Capsule travail","Capsule week-end"] },
      { slug: "coffrets-relook", label: "Coffrets Relooking", images: ["https://images.unsplash.com/photo-1661111966560-6c4b6fb81567?w=800","https://images.unsplash.com/photo-1662986788528-0851badbf423?w=800","https://images.unsplash.com/photo-1713771295889-eacfced8de80?w=800"], subs: ["Coffret D\u00e9couverte","Coffret Premium","Coffret VIP","Coffret Couple","Coffret Cadeau"] },
    ],
    brands: ["IPPOO Style Studio","Glam by Awa","Style Lab Dakar","Nairobi Glow","Lagos Beauty Bar","Abidjan Chic","Accra Makeover","Bamako Beauty"],
    materials: ["Service","Produit premium","Formule compl\u00e8te","Pack personnalis\u00e9","Coffret luxe"],
    nameTemplates: ["Coaching %s","Soin %s","Maquillage %s","Relooking %s","Coffret %s","Pack %s","Formule %s"], priceRange: [15000, 250000] },

  { shopSlug: "femmes-fortes", shopLabel: "Femmes Fortes", backUrl: "/femmes-fortes", accent: "#DC2626",
    cats: [
      { slug: "livres", label: "Livres & Ouvrages", images: ["https://images.unsplash.com/photo-1678225892688-e4a3bd3d9214?w=800","https://images.unsplash.com/photo-1690820498008-8941d1b32e2b?w=800","https://images.unsplash.com/photo-1613186941372-f19da23e373b?w=800"], subs: ["Biographie","D\u00e9veloppement personnel","Leadership","Entrepreneuriat","F\u00e9minisme africain","R\u00e9cits inspir\u00e9s"] },
      { slug: "tenues-power", label: "Tenues Power Dressing", images: ["https://images.unsplash.com/photo-1762793193238-da2742f819b5?w=800","https://images.unsplash.com/photo-1764722053231-9162ed8831d2?w=800","https://images.unsplash.com/photo-1690820498008-8941d1b32e2b?w=800"], subs: ["Tailleur","Robe de conf\u00e9rence","Ensemble business","Blazer statement","Combinaison pro"] },
      { slug: "accessoires-power", label: "Accessoires Power", images: ["https://images.unsplash.com/photo-1763034179057-acad3a072568?w=800","https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800","https://images.unsplash.com/photo-1762793193238-da2742f819b5?w=800"], subs: ["Sac business","Montre","Stylo luxe","Porte-documents","Pochette conf\u00e9rence"] },
      { slug: "coaching-leadership", label: "Coaching & Leadership", images: ["https://images.unsplash.com/photo-1613186941372-f19da23e373b?w=800","https://images.unsplash.com/photo-1690820498008-8941d1b32e2b?w=800","https://images.unsplash.com/photo-1678225892688-e4a3bd3d9214?w=800"], subs: ["Formation leadership","Atelier prise de parole","Coaching carri\u00e8re","Mentorat","Masterclass"] },
      { slug: "self-care", label: "Self-Care Premium", images: ["https://images.unsplash.com/photo-1655402428298-fe9b5fb757df?w=800","https://images.unsplash.com/photo-1610212665677-f568965ed24c?w=800","https://images.unsplash.com/photo-1690820498008-8941d1b32e2b?w=800"], subs: ["Coffret bien-\u00eatre","Huile essentielle","Bougie relaxante","Journal gratitude","Kit m\u00e9ditation"] },
      { slug: "art-deco", label: "Art & D\u00e9co Inspirante", images: ["https://images.unsplash.com/photo-1615829828829-709b74db3c19?w=800","https://images.unsplash.com/photo-1758945631095-fff5c72fa3ed?w=800","https://images.unsplash.com/photo-1690820498008-8941d1b32e2b?w=800"], subs: ["Tableau motivationnel","Affiche portrait","Sculpture","Poster citation","Objet d\u00e9co"] },
      { slug: "bijoux-statement", label: "Bijoux Statement", images: ["https://images.unsplash.com/photo-1770283554256-51153d2c6f85?w=800","https://images.unsplash.com/photo-1758995116383-f51775896add?w=800","https://images.unsplash.com/photo-1630250207623-4483fd9077a1?w=800"], subs: ["Bague courage","Collier lion","Bracelet force","Boucles audace","Parure compl\u00e8te"] },
    ],
    brands: ["Ama Ata Editions","Queens of Africa","She Leads","Femmes d'Afrique","Power Her","Aya Publishers","Strong Sister","Nana Books"],
    materials: ["Papier premium","Cuir","Or plaqu\u00e9","Argent sterling","Coton bio","Bois noble","Cristal"],
    nameTemplates: ["Livre %s","Tailleur %s","Sac %s","Formation %s","Coffret %s","Bijou %s","Art %s"], priceRange: [5000, 195000] },

  { shopSlug: "coiffure", shopLabel: "Coiffure", backUrl: "/coiffure", accent: "#F59E0B",
    cats: [
      { slug: "tresses", label: "Tresses & Nattes", images: ["https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?w=800","https://images.unsplash.com/photo-1618803208984-d8ce17b9093d?w=800","https://images.unsplash.com/photo-1591726177938-eb66289fb18a?w=800"], subs: ["Box braids","Fulani braids","Cornrows","Goddess locs","Twist","Feed-in braids","Knotless braids"] },
      { slug: "perruques", label: "Perruques & Lace", images: ["https://images.unsplash.com/photo-1586583226186-19fa230641a8?w=800","https://images.unsplash.com/photo-1723541104653-5e478f84e687?w=800","https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?w=800"], subs: ["Lace front","Full lace","Closure","Perruque courte","Bob wig","Perruque boucl\u00e9e"] },
      { slug: "extensions", label: "Extensions & M\u00e8ches", images: ["https://images.unsplash.com/photo-1760067537196-ab4034566462?w=800","https://images.unsplash.com/photo-1586583226186-19fa230641a8?w=800","https://images.unsplash.com/photo-1723541104653-5e478f84e687?w=800"], subs: ["M\u00e8ches br\u00e9siliennes","M\u00e8ches indiennes","Clip-in","Tape-in","Crochet braids","M\u00e8ches synth\u00e9tiques"] },
      { slug: "soins-cheveux", label: "Soins Capillaires", images: ["https://images.unsplash.com/photo-1766101293873-41ef9c5f32b5?w=800","https://images.unsplash.com/photo-1591726177938-eb66289fb18a?w=800","https://images.unsplash.com/photo-1618803208984-d8ce17b9093d?w=800"], subs: ["Shampoing","Apr\u00e8s-shampoing","Masque capillaire","Huile de croissance","S\u00e9rum","Leave-in"] },
      { slug: "accessoires-cheveux", label: "Accessoires Cheveux", images: ["https://images.unsplash.com/photo-1675279994866-1713831a1a09?w=800","https://images.unsplash.com/photo-1723922970319-6f92727e13cf?w=800","https://images.unsplash.com/photo-1591726177938-eb66289fb18a?w=800"], subs: ["Foulard satin","Bonnet nuit","Peigne afro","Pinces","\u00c9lastiques","Headband","Bijoux cheveux"] },
      { slug: "coiffure-naturelle", label: "Cheveux Naturels", images: ["https://images.unsplash.com/photo-1591726177938-eb66289fb18a?w=800","https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?w=800","https://images.unsplash.com/photo-1618803208984-d8ce17b9093d?w=800"], subs: ["Twist out","Wash and go","Bantu knots","Afro puff","Protective style","Rod set"] },
      { slug: "outils-coiffure", label: "Outils & Mat\u00e9riel", images: ["https://images.unsplash.com/photo-1711504066355-097fb48c135b?w=800","https://images.unsplash.com/photo-1766101293873-41ef9c5f32b5?w=800","https://images.unsplash.com/photo-1675279994866-1713831a1a09?w=800"], subs: ["Fer \u00e0 lisser","S\u00e9choir","Fer \u00e0 boucler","Tondeuse","Brosse thermique","Steamer capillaire"] },
    ],
    brands: ["Cantu","Shea Moisture","African Pride","ORS","Dark & Lovely","Mielle Organics","Carol's Daughter","tgin","TRESEMM\u00c9 Africa","CurlSmith"],
    materials: ["Cheveux naturels","Synth\u00e9tique haute qualit\u00e9","M\u00e9lange naturel/synth","Fibre japonaise","Satin","Soie","Coton bio"],
    nameTemplates: ["Tresses %s","Perruque %s","M\u00e8ches %s","Soin %s","Accessoire %s","Style %s","Kit %s"], priceRange: [3000, 175000] },

  { shopSlug: "tissus", shopLabel: "Tissus", backUrl: "/tissus", accent: "#C9A84C",
    cats: [
      { slug: "wax", label: "Wax & Super Wax", images: ["https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800","https://images.unsplash.com/photo-1702631779293-fa0a08d061a7?w=800","https://images.unsplash.com/photo-1663044023009-cfdb6dd6b89c?w=800"], subs: ["Wax hollandais","Super wax","Wax africain","Wax fantaisie","Wax m\u00e9tallis\u00e9"] },
      { slug: "ankara", label: "Ankara & Imprim\u00e9s", images: ["https://images.unsplash.com/photo-1702631779293-fa0a08d061a7?w=800","https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800","https://images.unsplash.com/photo-1663044023009-cfdb6dd6b89c?w=800"], subs: ["Ankara classique","Ankara moderne","Ankara premium","Ankara glitter","Ankara pastel"] },
      { slug: "bazin", label: "Bazin & Brocart", images: ["https://images.unsplash.com/photo-1701350660755-b3586841682d?w=800","https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800","https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?w=800"], subs: ["Bazin riche","Bazin getzner","Brocart","Bazin brod\u00e9","Bazin damass\u00e9"] },
      { slug: "kente", label: "Kente & Tissages", images: ["https://images.unsplash.com/photo-1723922970319-6f92727e13cf?w=800","https://images.unsplash.com/photo-1718703357717-eb7c03f1a77f?w=800","https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800"], subs: ["Kente ghan\u00e9en","Kente ashanti","Kente moderne","Kente m\u00e9lang\u00e9","Tissage artisanal"] },
      { slug: "dentelle", label: "Dentelle & Guipure", images: ["https://images.unsplash.com/photo-1769420287960-923d7c5c6c02?w=800","https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?w=800","https://images.unsplash.com/photo-1701350660755-b3586841682d?w=800"], subs: ["Dentelle fran\u00e7aise","Guipure","Dentelle suisse","Dentelle cord\u00e9e","Tulle brod\u00e9"] },
      { slug: "soie-satin", label: "Soie & Satin", images: ["https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?w=800","https://images.unsplash.com/photo-1769420287960-923d7c5c6c02?w=800","https://images.unsplash.com/photo-1770122979933-46728293e389?w=800"], subs: ["Soie naturelle","Satin duchesse","Cr\u00eape de soie","Charmeuse","Organza"] },
      { slug: "coton-lin", label: "Coton & Lin", images: ["https://images.unsplash.com/photo-1770122979933-46728293e389?w=800","https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800","https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?w=800"], subs: ["Coton \u00e9gyptien","Lin naturel","Coton bio","Chambray","Popeline","Coton brod\u00e9"] },
    ],
    brands: ["Vlisco","Woodin","Hitarget","ABC Wax","Julius Holland","Da Viva","GTP Nustyle","Akosombo Textiles","SOTIBA","Texaf"],
    materials: ["100% Coton","Coton-polyester","Soie naturelle","Lin","Viscose","Satin","Polyester premium"],
    nameTemplates: ["Tissu %s","Coupon %s","Pi\u00e8ce %s","M\u00e9trage %s","Rouleau %s","Collection %s","S\u00e9lection %s"], priceRange: [5000, 85000] },

  { shopSlug: "textile", shopLabel: "Textile", backUrl: "/textile", accent: "#6B6355",
    cats: [
      { slug: "bogolan", label: "Bogolan & Mud Cloth", images: ["https://images.unsplash.com/photo-1762111908691-d949338d3242?w=800","https://images.unsplash.com/photo-1718703357717-eb7c03f1a77f?w=800","https://images.unsplash.com/photo-1664151099464-8b5fc8fb662d?w=800"], subs: ["Bogolan classique","Bogolan teint","Bogolan brod\u00e9","Mud cloth art","Bogolan moderne"] },
      { slug: "kita", label: "Kita & Faso Dan Fani", images: ["https://images.unsplash.com/photo-1718703357717-eb7c03f1a77f?w=800","https://images.unsplash.com/photo-1723922970319-6f92727e13cf?w=800","https://images.unsplash.com/photo-1762111908691-d949338d3242?w=800"], subs: ["Kita traditionnel","Faso Dan Fani","Kita m\u00e9lang\u00e9","Bande tiss\u00e9e","Kita brod\u00e9"] },
      { slug: "indigo", label: "Indigo & Teinture", images: ["https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=800","https://images.unsplash.com/photo-1762111908691-d949338d3242?w=800","https://images.unsplash.com/photo-1718703357717-eb7c03f1a77f?w=800"], subs: ["Indigo naturel","Tie & dye","Adire","Batik","Shibori africain"] },
      { slug: "raphia", label: "Raphia & Fibres", images: ["https://images.unsplash.com/photo-1666706507269-1ac62b6a4ac1?w=800","https://images.unsplash.com/photo-1688241319536-c9c71da2497d?w=800","https://images.unsplash.com/photo-1718703357717-eb7c03f1a77f?w=800"], subs: ["Raphia naturel","Raphia teint","Fibre de banane","Sisal","Jute"] },
      { slug: "broderie", label: "Broderie & Ornements", images: ["https://images.unsplash.com/photo-1664151099464-8b5fc8fb662d?w=800","https://images.unsplash.com/photo-1711719745772-953cd779ce17?w=800","https://images.unsplash.com/photo-1762111908691-d949338d3242?w=800"], subs: ["Broderie main","Broderie machine","Paillettes","Perles","Cauris","Fils m\u00e9talliques"] },
      { slug: "linge-maison", label: "Linge de Maison", images: ["https://images.unsplash.com/photo-1669440667096-55314f93c944?w=800","https://images.unsplash.com/photo-1738235455537-48e009d369a6?w=800","https://images.unsplash.com/photo-1666706507269-1ac62b6a4ac1?w=800"], subs: ["Nappe","Chemin de table","Coussin","Rideau","Plaid","Serviette"] },
      { slug: "accessoires-textile", label: "Accessoires Textiles", images: ["https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800","https://images.unsplash.com/photo-1620740199226-2420c2fcaa18?w=800","https://images.unsplash.com/photo-1669440667096-55314f93c944?w=800"], subs: ["\u00c9charpe","Foulard","Pochette tissu","Ceinture tissu","Noeud papillon"] },
    ],
    brands: ["Ndomo Textiles","Bogolan Lab","Kindia Indigo","Bamako Weave","Accra Textiles","Kigali Craft","Addis Threads","Dakar Fibre"],
    materials: ["Coton artisanal","Fil naturel","Raphia","Indigo naturel","Fibre v\u00e9g\u00e9tale","Soie sauvage","Laine locale"],
    nameTemplates: ["Bogolan %s","Tissu %s","Teinture %s","Broderie %s","Linge %s","Accessoire %s","Pi\u00e8ce %s"], priceRange: [4000, 75000] },

  { shopSlug: "mercerie", shopLabel: "Mercerie", backUrl: "/mercerie", accent: "#B86B5A",
    cats: [
      { slug: "fils-laines", label: "Fils & Laines", images: ["https://images.unsplash.com/photo-1584949091882-158ebf933cda?w=800","https://images.unsplash.com/photo-1768745800951-d4a44467774f?w=800","https://images.unsplash.com/photo-1535551393484-1a1907f51759?w=800"], subs: ["Fil coton","Fil polyester","Laine acrylique","Fil m\u00e9tallis\u00e9","Fil moulin\u00e9","Cordon\u00e9"] },
      { slug: "boutons", label: "Boutons & Fermetures", images: ["https://images.unsplash.com/photo-1613555612473-90cf723dfb60?w=800","https://images.unsplash.com/photo-1608112169461-48616144c894?w=800","https://images.unsplash.com/photo-1584949091882-158ebf933cda?w=800"], subs: ["Bouton nacre","Bouton bois","Bouton m\u00e9tal","Fermeture \u00e9clair","Pression","Agrafe"] },
      { slug: "rubans", label: "Rubans & Galons", images: ["https://images.unsplash.com/photo-1535551393484-1a1907f51759?w=800","https://images.unsplash.com/photo-1584949091882-158ebf933cda?w=800","https://images.unsplash.com/photo-1613555612473-90cf723dfb60?w=800"], subs: ["Ruban satin","Galon brod\u00e9","Biais","Passepoil","Ruban organza","Dentelle m\u00e8tre"] },
      { slug: "aiguilles", label: "Aiguilles & Outils", images: ["https://images.unsplash.com/photo-1608112169461-48616144c894?w=800","https://images.unsplash.com/photo-1613555612473-90cf723dfb60?w=800","https://images.unsplash.com/photo-1769107310454-9506bded06e5?w=800"], subs: ["Aiguille main","Aiguille machine","Ciseaux couture","\u00c9pingles","D\u00e9-\u00e0-coudre","R\u00e8gle couture"] },
      { slug: "patrons", label: "Patrons & Mod\u00e8les", images: ["https://images.unsplash.com/photo-1769107310454-9506bded06e5?w=800","https://images.unsplash.com/photo-1608112169461-48616144c894?w=800","https://images.unsplash.com/photo-1595972499967-4779c68725e7?w=800"], subs: ["Patron robe","Patron jupe","Patron pantalon","Patron enfant","Patron accessoire","Kit patron"] },
      { slug: "thermocollants", label: "Thermocollants & Entoilages", images: ["https://images.unsplash.com/photo-1595972499967-4779c68725e7?w=800","https://images.unsplash.com/photo-1769107310454-9506bded06e5?w=800","https://images.unsplash.com/photo-1584949091882-158ebf933cda?w=800"], subs: ["Entoilage tiss\u00e9","Vlieseline","Thermocollant stretch","Thermocollant lourd","Bande ourlet"] },
      { slug: "perles-ornements", label: "Perles & Ornements", images: ["https://images.unsplash.com/photo-1711719745772-953cd779ce17?w=800","https://images.unsplash.com/photo-1606094092594-93c09d76b721?w=800","https://images.unsplash.com/photo-1535551393484-1a1907f51759?w=800"], subs: ["Perles verre","Sequins","Strass","Cauris","Perles bois","Pompon","Frange"] },
    ],
    brands: ["G\u00fctermann Africa","Coats Afrique","DMC","Prym","Clover","Dakar Mercerie","Lagos Sewing","Bamako Fil"],
    materials: ["Coton","Polyester","Nylon","M\u00e9tal","Bois","Nacre","Plastique","Verre"],
    nameTemplates: ["Fil %s","Bouton %s","Ruban %s","Outil %s","Patron %s","Kit %s","Lot %s"], priceRange: [500, 35000] },

  { shopSlug: "femmes-enceintes", shopLabel: "Femmes Enceintes", backUrl: "/femmes-enceintes", accent: "#F472B6",
    cats: [
      { slug: "robes-maternite", label: "Robes Maternit\u00e9", images: ["https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800","https://images.unsplash.com/photo-1700912679829-bd525d1724a8?w=800","https://images.unsplash.com/photo-1768452570122-8d7bd9c88b18?w=800"], subs: ["Robe stretch","Robe cache-c\u0153ur","Robe longue","Robe shooting","Robe c\u00e9r\u00e9monie","Robe d\u00e9contract\u00e9e"] },
      { slug: "tops-maternite", label: "Tops & Hauts", images: ["https://images.unsplash.com/photo-1768452570122-8d7bd9c88b18?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800","https://images.unsplash.com/photo-1700912679829-bd525d1724a8?w=800"], subs: ["Top allaitement","Blouse fluide","T-shirt maternit\u00e9","Tunique","Chemise ajustable"] },
      { slug: "pantalons-maternite", label: "Pantalons & Leggings", images: ["https://images.unsplash.com/photo-1725271766580-69134ae2c8bb?w=800","https://images.unsplash.com/photo-1768452570122-8d7bd9c88b18?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800"], subs: ["Legging grossesse","Jean maternit\u00e9","Pantalon fluide","Short confort","Jogger"] },
      { slug: "lingerie-maternite", label: "Lingerie & Sous-v\u00eatements", images: ["https://images.unsplash.com/photo-1568074958369-776c9c8a1d6d?w=800","https://images.unsplash.com/photo-1725271766580-69134ae2c8bb?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800"], subs: ["Soutien-gorge allaitement","Culotte confort","Bandeau ventre","Ceinture maintien","Nuisette"] },
      { slug: "soins-grossesse", label: "Soins Grossesse", images: ["https://images.unsplash.com/photo-1655402428298-fe9b5fb757df?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800","https://images.unsplash.com/photo-1700912679829-bd525d1724a8?w=800"], subs: ["Huile anti-vergetures","Cr\u00e8me ventre","Beurre de karit\u00e9","Gommage doux","Huile de massage"] },
      { slug: "accessoires-maternite", label: "Accessoires Maternit\u00e9", images: ["https://images.unsplash.com/photo-1618183876181-3df5b83e7be9?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800","https://images.unsplash.com/photo-1700912679829-bd525d1724a8?w=800"], subs: ["Coussin allaitement","Oreiller grossesse","Sac maternit\u00e9","Chaussons confort","Journal grossesse"] },
      { slug: "coffrets-naissance", label: "Coffrets Pr\u00e9-Naissance", images: ["https://images.unsplash.com/photo-1718628822100-f95ef0185b05?w=800","https://images.unsplash.com/photo-1618183876181-3df5b83e7be9?w=800","https://images.unsplash.com/photo-1661256545534-9770a8ea2146?w=800"], subs: ["Coffret maman","Coffret b\u00e9b\u00e9","Valise maternit\u00e9","Kit premier jour","Coffret duo"] },
    ],
    brands: ["Mama Africa","Bump & Beyond","Nana Maternit\u00e9","Belle Maman","Enceinte & Belle","Dakar Mama","Lagos Maternity","Abidjan Bump"],
    materials: ["Coton bio","Bambou","Modal","Jersey stretch","Soie","Beurre de karit\u00e9","Huile naturelle"],
    nameTemplates: ["Robe %s","Top %s","Legging %s","Soin %s","Coffret %s","Kit %s","Ensemble %s"],
    sizes: ["S","M","L","XL","XXL"], priceRange: [5000, 95000] },

  { shopSlug: "nouveau-ne", shopLabel: "Nouveau N\u00e9", backUrl: "/nouveau-ne", accent: "#60A5FA",
    cats: [
      { slug: "bodys", label: "Bodys & Grenouill\u00e8res", images: ["https://images.unsplash.com/photo-1773243086679-20c427d28092?w=800","https://images.unsplash.com/photo-1728403532283-3aab90bbbd10?w=800","https://images.unsplash.com/photo-1737648987004-2f724d30e6b7?w=800"], subs: ["Body manches courtes","Body manches longues","Grenouill\u00e8re","Barboteuse","Brassi\u00e8re"] },
      { slug: "ensembles-bebe", label: "Ensembles B\u00e9b\u00e9", images: ["https://images.unsplash.com/photo-1728403532283-3aab90bbbd10?w=800","https://images.unsplash.com/photo-1718628822100-f95ef0185b05?w=800","https://images.unsplash.com/photo-1773243086679-20c427d28092?w=800"], subs: ["Ensemble 3 pi\u00e8ces","Coffret naissance","Lot bodys","Ensemble sortie","Tenue c\u00e9r\u00e9monie"] },
      { slug: "accessoires-bebe", label: "Accessoires B\u00e9b\u00e9", images: ["https://images.unsplash.com/photo-1602897791198-b3f25e0fde4b?w=800","https://images.unsplash.com/photo-1773243086679-20c427d28092?w=800","https://images.unsplash.com/photo-1728403532283-3aab90bbbd10?w=800"], subs: ["Bonnet","Chaussons","Bavoir","Moufles","Bandeau","Chaussettes"] },
      { slug: "couvertures", label: "Couvertures & Doudous", images: ["https://images.unsplash.com/photo-1686151271777-12efa81f65e0?w=800","https://images.unsplash.com/photo-1602897791198-b3f25e0fde4b?w=800","https://images.unsplash.com/photo-1773243086679-20c427d28092?w=800"], subs: ["Couverture polaire","Gigoteuse","Doudou","Plaid","Nid d'ange","Lange"] },
      { slug: "soins-bebe", label: "Soins B\u00e9b\u00e9", images: ["https://images.unsplash.com/photo-1763622499218-37fdfc7a590a?w=800","https://images.unsplash.com/photo-1686151271777-12efa81f65e0?w=800","https://images.unsplash.com/photo-1728403532283-3aab90bbbd10?w=800"], subs: ["Cr\u00e8me change","Huile massage","Savon doux","Lait corps","Eau nettoyante","Beurre karit\u00e9"] },
      { slug: "eveil", label: "\u00c9veil & Jouets", images: ["https://images.unsplash.com/photo-1602897791198-b3f25e0fde4b?w=800","https://images.unsplash.com/photo-1728403532283-3aab90bbbd10?w=800","https://images.unsplash.com/photo-1686151271777-12efa81f65e0?w=800"], subs: ["Hochet","Mobile","Tapis d'\u00e9veil","Jouet bois","Livre tissu","Anneau dentition"] },
      { slug: "chambre-bebe", label: "Chambre & Linge", images: ["https://images.unsplash.com/photo-1766918780916-228d10b071be?w=800","https://images.unsplash.com/photo-1686151271777-12efa81f65e0?w=800","https://images.unsplash.com/photo-1763622499218-37fdfc7a590a?w=800"], subs: ["Drap housse","Tour de lit","Housse couette","Ciel de lit","Coussin d\u00e9co","Panier rangement"] },
    ],
    brands: ["Petit Baobab","B\u00e9b\u00e9 d'Afrique","Lil' Safari","Mini Ankara","Tiny Kente","B\u00e9b\u00e9 Wax","Kiddo Africa","Bambino Dakar"],
    materials: ["Coton bio","Bambou","Jersey doux","Polaire","Gaze de coton","Velours","Lin"],
    nameTemplates: ["Body %s","Ensemble %s","Couverture %s","Soin %s","Jouet %s","Linge %s","Coffret %s"],
    sizes: ["Naissance","1 mois","3 mois","6 mois","9 mois","12 mois","18 mois","24 mois"], priceRange: [2000, 45000] },

  { shopSlug: "sport", shopLabel: "Sport", backUrl: "/sport", accent: "#F97316",
    cats: [
      { slug: "leggings-sport", label: "Leggings & Collants", images: ["https://images.unsplash.com/photo-1630706657945-e500d897fb20?w=800","https://images.unsplash.com/photo-1768929096117-c0b04a7c8fc2?w=800","https://images.unsplash.com/photo-1584863495140-a320b13a11a8?w=800"], subs: ["Legging taille haute","Legging 7/8","Collant running","Legging poches","Cycliste","Legging gainant"] },
      { slug: "brassieres", label: "Brassi\u00e8res & Tops Sport", images: ["https://images.unsplash.com/photo-1584863495140-a320b13a11a8?w=800","https://images.unsplash.com/photo-1630706657945-e500d897fb20?w=800","https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?w=800"], subs: ["Brassi\u00e8re impact fort","Top crop sport","D\u00e9bardeur technique","T-shirt sport","Brassi\u00e8re yoga"] },
      { slug: "chaussures-sport", label: "Chaussures de Sport", images: ["https://images.unsplash.com/photo-1706550633858-dcf3983fdf86?w=800","https://images.unsplash.com/photo-1729016871820-84c64ebbbe1a?w=800","https://images.unsplash.com/photo-1771710863119-04aca824c76d?w=800"], subs: ["Running","Training","Chaussure fitness","Claquette sport","Chaussure yoga","Trail"] },
      { slug: "ensembles-sport", label: "Ensembles Sport", images: ["https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?w=800","https://images.unsplash.com/photo-1630706657945-e500d897fb20?w=800","https://images.unsplash.com/photo-1584863495140-a320b13a11a8?w=800"], subs: ["Ensemble legging-top","Surv\u00eatement","Ensemble 3 pi\u00e8ces","Tenue yoga","Ensemble running"] },
      { slug: "accessoires-sport", label: "Accessoires Sport", images: ["https://images.unsplash.com/photo-1628829706300-d1ed475bfc9e?w=800","https://images.unsplash.com/photo-1706550633858-dcf3983fdf86?w=800","https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?w=800"], subs: ["Sac sport","Gourde","Serviette microfibre","Bandeau sport","Montre fitness","Tapis yoga"] },
      { slug: "vestes-sport", label: "Vestes & Coupe-vent", images: ["https://images.unsplash.com/photo-1772249541849-affa714a1b3b?w=800","https://images.unsplash.com/photo-1630706657945-e500d897fb20?w=800","https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?w=800"], subs: ["Coupe-vent","Veste zipp\u00e9e","Hoodie sport","Veste r\u00e9fl\u00e9chissante","Polaire sport"] },
      { slug: "swimwear", label: "Maillots de Bain", images: ["https://images.unsplash.com/photo-1584863495140-a320b13a11a8?w=800","https://images.unsplash.com/photo-1630706657945-e500d897fb20?w=800","https://images.unsplash.com/photo-1772249541849-affa714a1b3b?w=800"], subs: ["Maillot une pi\u00e8ce","Bikini sport","Tankini","Rash guard","Short de bain","Par\u00e9o"] },
    ],
    brands: ["Afrosport","NKlass Active","Lagos Fit","Dakar Run","Nairobi Fitness","Accra Gym","Bamako Active","Douala Sport","Kinshasa Training"],
    materials: ["Dri-Fit","Nylon stretch","Polyester recycl\u00e9","Lycra","Mesh respirant","N\u00e9opr\u00e8ne","Coton technique"],
    nameTemplates: ["Legging %s","Brassi\u00e8re %s","Sneaker %s","Ensemble %s","Veste %s","Maillot %s","Kit %s"],
    sizes: ["XS","S","M","L","XL","XXL"], priceRange: [6000, 85000] },

  { shopSlug: "decoration", shopLabel: "D\u00e9coration", backUrl: "/decoration", accent: "#059669",
    cats: [
      { slug: "tableaux", label: "Tableaux & Art Mural", images: ["https://images.unsplash.com/photo-1758945631095-fff5c72fa3ed?w=800","https://images.unsplash.com/photo-1615829828829-709b74db3c19?w=800","https://images.unsplash.com/photo-1613282556715-9b33416983de?w=800"], subs: ["Peinture originale","Impression art","Photographie","Poster","Toile abstraite","Art mixte"] },
      { slug: "coussins", label: "Coussins & Textiles", images: ["https://images.unsplash.com/photo-1738235455537-48e009d369a6?w=800","https://images.unsplash.com/photo-1669440667096-55314f93c944?w=800","https://images.unsplash.com/photo-1758945631095-fff5c72fa3ed?w=800"], subs: ["Coussin wax","Coussin brod\u00e9","Plaid","Chemin de table","Nappe","Rideau"] },
      { slug: "vannerie", label: "Vannerie & Paniers", images: ["https://images.unsplash.com/photo-1598779371302-b6974a3b585d?w=800","https://images.unsplash.com/photo-1688241319536-c9c71da2497d?w=800","https://images.unsplash.com/photo-1666706507269-1ac62b6a4ac1?w=800"], subs: ["Panier mural","Corbeille","Panier rangement","Plateau tress\u00e9","Vase raphia","Panier linge"] },
      { slug: "luminaires", label: "Luminaires", images: ["https://images.unsplash.com/photo-1773208411355-30c48123d5fc?w=800","https://images.unsplash.com/photo-1613282556715-9b33416983de?w=800","https://images.unsplash.com/photo-1758945631095-fff5c72fa3ed?w=800"], subs: ["Lampe \u00e0 poser","Suspension","Applique murale","Lanterne","Bougeoir","Guirlande lumineuse"] },
      { slug: "sculptures", label: "Sculptures & Objets", images: ["https://images.unsplash.com/photo-1642966017053-61b9c43701e9?w=800","https://images.unsplash.com/photo-1615829828829-709b74db3c19?w=800","https://images.unsplash.com/photo-1598779371302-b6974a3b585d?w=800"], subs: ["Sculpture bois","Masque d\u00e9coratif","Statuette","Objet en bronze","Totem","Figurine"] },
      { slug: "vaisselle", label: "Vaisselle & Arts de la Table", images: ["https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?w=800","https://images.unsplash.com/photo-1642966017053-61b9c43701e9?w=800","https://images.unsplash.com/photo-1613282556715-9b33416983de?w=800"], subs: ["Assiette artisanale","Bol","Mug","Plateau","Carafe","Set de table"] },
      { slug: "bougies-encens", label: "Bougies & Encens", images: ["https://images.unsplash.com/photo-1610212665677-f568965ed24c?w=800","https://images.unsplash.com/photo-1655402428298-fe9b5fb757df?w=800","https://images.unsplash.com/photo-1773208411355-30c48123d5fc?w=800"], subs: ["Bougie parfum\u00e9e","Encens naturel","Diffuseur","Bougie soja","Bougie d\u00e9co","Coffret bougies"] },
    ],
    brands: ["Maison Sahel","Deco Africa","Bamako Art","Nairobi Home","Lagos Living","Accra Craft","Dakar D\u00e9co","Kinshasa Design"],
    materials: ["Bois d'\u00e9b\u00e8ne","Raphia","C\u00e9ramique","Terre cuite","Bronze","Fer forg\u00e9","Verre souffl\u00e9","Tissu wax"],
    nameTemplates: ["Tableau %s","Coussin %s","Panier %s","Lampe %s","Sculpture %s","Bougie %s","Objet %s"], priceRange: [3000, 185000] },

  { shopSlug: "bijoux", shopLabel: "Bijoux", backUrl: "/bijoux", accent: "#C9A84C",
    cats: [
      { slug: "colliers", label: "Colliers & Pendentifs", images: ["https://images.unsplash.com/photo-1630250207623-4483fd9077a1?w=800","https://images.unsplash.com/photo-1770283554256-51153d2c6f85?w=800","https://images.unsplash.com/photo-1758995116383-f51775896add?w=800"], subs: ["Collier plastron","Sautoir","Ras-de-cou","Pendentif","Collier perles","Collier cha\u00eene","Collier cauris"] },
      { slug: "boucles", label: "Boucles d'Oreilles", images: ["https://images.unsplash.com/photo-1770777352873-d7eac408af7e?w=800","https://images.unsplash.com/photo-1606094092594-93c09d76b721?w=800","https://images.unsplash.com/photo-1630250207623-4483fd9077a1?w=800"], subs: ["Cr\u00e9ole","Pendant","Puce","Chandelier","Clip","Anneau","Boucle perle"] },
      { slug: "bracelets", label: "Bracelets & Joncs", images: ["https://images.unsplash.com/photo-1741411537065-7dd1fb10af1a?w=800","https://images.unsplash.com/photo-1758995116383-f51775896add?w=800","https://images.unsplash.com/photo-1770283554256-51153d2c6f85?w=800"], subs: ["Jonc","Bracelet cha\u00eene","Manchette","Bracelet perles","Bracelet cuir","Bracelet tress\u00e9"] },
      { slug: "bagues", label: "Bagues & Alliances", images: ["https://images.unsplash.com/photo-1758362197676-228703a17e69?w=800","https://images.unsplash.com/photo-1741411537065-7dd1fb10af1a?w=800","https://images.unsplash.com/photo-1630250207623-4483fd9077a1?w=800"], subs: ["Bague statement","Alliance","Chevali\u00e8re","Bague r\u00e9glable","Bague pierre","Bague empilable"] },
      { slug: "parures", label: "Parures & Coffrets", images: ["https://images.unsplash.com/photo-1528797664208-e5a8c0b98881?w=800","https://images.unsplash.com/photo-1758995116383-f51775896add?w=800","https://images.unsplash.com/photo-1770283554256-51153d2c6f85?w=800"], subs: ["Parure compl\u00e8te","Coffret 3 pi\u00e8ces","Coffret cadeau","Set mariage","Parure soir\u00e9e"] },
      { slug: "montres", label: "Montres", images: ["https://images.unsplash.com/photo-1709100648881-c3f70e21ce31?w=800","https://images.unsplash.com/photo-1758362197676-228703a17e69?w=800","https://images.unsplash.com/photo-1741411537065-7dd1fb10af1a?w=800"], subs: ["Montre classique","Montre fashion","Montre sport","Montre dor\u00e9e","Montre cuir","Montre bracelet"] },
      { slug: "bijoux-homme", label: "Bijoux Homme", images: ["https://images.unsplash.com/photo-1762505464759-7c70f271c5e6?w=800","https://images.unsplash.com/photo-1741411537065-7dd1fb10af1a?w=800","https://images.unsplash.com/photo-1709100648881-c3f70e21ce31?w=800"], subs: ["Bracelet cuir","Cha\u00eene","Chevali\u00e8re","Gourmette","Pendentif","Montre homme"] },
    ],
    brands: ["Adinkra Gold","Maison Ayo","Sahel Jewels","Lagos Gold","Nairobi Gems","Dakar Bijoux","Accra Craft","Bamako Luxe"],
    materials: ["Or 18k","Argent sterling","Plaqu\u00e9 or","Laiton","Bronze","Perles de verre","Cauris","Pierre naturelle"],
    nameTemplates: ["Collier %s","Boucles %s","Bracelet %s","Bague %s","Parure %s","Montre %s","Bijou %s"], priceRange: [5000, 250000] },

  { shopSlug: "coffrets-chapeaux", shopLabel: "Coiffes, coffrets & Chapeaux", backUrl: "/coffrets-chapeaux", accent: "#7C3AED",
    cats: [
      { slug: "headwraps", label: "Headwraps & Turbans", images: ["https://images.unsplash.com/photo-1655902583780-2d5194eb32df?w=800","https://images.unsplash.com/photo-1723922970319-6f92727e13cf?w=800","https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800"], subs: ["Headwrap wax","Turban satin","Foulard soie","Headwrap pr\u00e9-nou\u00e9","Turban jersey","Gele nig\u00e9rian"] },
      { slug: "chapeaux", label: "Chapeaux", images: ["https://images.unsplash.com/photo-1758900561440-4014bdd78c10?w=800","https://images.unsplash.com/photo-1655902583780-2d5194eb32df?w=800","https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800"], subs: ["Chapeau paille","Fedora","Bob","Capeline","Canotier","Chapeau de soleil","Casquette"] },
      { slug: "coffrets-beaute", label: "Coffrets Beaut\u00e9", images: ["https://images.unsplash.com/photo-1717154462649-e0c67fa0f556?w=800","https://images.unsplash.com/photo-1661111966560-6c4b6fb81567?w=800","https://images.unsplash.com/photo-1655402428298-fe9b5fb757df?w=800"], subs: ["Coffret soin visage","Coffret corps","Coffret cheveux","Coffret maquillage","Coffret huiles"] },
      { slug: "coffrets-mode", label: "Coffrets Mode", images: ["https://images.unsplash.com/photo-1734976730106-b01e54e79c0d?w=800","https://images.unsplash.com/photo-1717154462649-e0c67fa0f556?w=800","https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800"], subs: ["Coffret accessoires","Coffret bijoux","Coffret foulards","Coffret chaussettes","Box surprise"] },
      { slug: "echarpes", label: "\u00c9charpes & Foulards", images: ["https://images.unsplash.com/photo-1620740199226-2420c2fcaa18?w=800","https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800","https://images.unsplash.com/photo-1655902583780-2d5194eb32df?w=800"], subs: ["\u00c9charpe soie","Foulard coton","Ch\u00e2le","\u00c9tole","Carr\u00e9 satin","Foulard wax"] },
      { slug: "ceintures", label: "Ceintures & Accessoires", images: ["https://images.unsplash.com/photo-1649860359778-0bb95cb88ea9?w=800","https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800","https://images.unsplash.com/photo-1620740199226-2420c2fcaa18?w=800"], subs: ["Ceinture cuir","Ceinture tissu","Ceinture perles","Ceinture cors\u00e9e","Ceinture large","Ceinture cha\u00eene"] },
      { slug: "sacs", label: "Sacs & Pochettes", images: ["https://images.unsplash.com/photo-1733322984223-96ce79273923?w=800","https://images.unsplash.com/photo-1672411914700-7af0e7530999?w=800","https://images.unsplash.com/photo-1649860359778-0bb95cb88ea9?w=800"], subs: ["Pochette soir\u00e9e","Sac \u00e0 main","Panier","Clutch","Sac tress\u00e9","Sac wax","Cabas"] },
    ],
    brands: ["Wrap Queen","Turban Chic","HeadGlam","Chapeau d'Afrique","Foulard Luxe","Dakar Wrap","Lagos Crown","Nairobi Hats"],
    materials: ["Satin","Soie","Wax","Paille naturelle","Coton bio","Raphia","Cuir","Velours"],
    nameTemplates: ["Headwrap %s","Chapeau %s","Coffret %s","\u00c9charpe %s","Ceinture %s","Sac %s","Turban %s"], priceRange: [4000, 125000] },
];

// ── Details generators ──
function defaultDetails(rand: () => number, sub: string, mat: string): string[] {
  return [
    `Type : ${sub}`,
    `Mat\u00e9riau : ${mat}`,
    `Collection : Printemps-\u00c9t\u00e9 2026`,
    `Origine : Fabriqu\u00e9 en Afrique`,
    `Entretien : Selon \u00e9tiquette`,
    `Poids : ${Math.floor(50 + rand() * 500)}g`,
  ];
}

// ═══════════════════════════════════════════════════════════
// GENERATE ALL PRODUCTS
// ═══════════════════════════════════════════════════════════

// Configs are cheap, build eagerly
const ALL_CONFIGS: Record<string, ShopConfig> = {};
const SHOP_DEF_INDEX: Record<string, { def: typeof SHOP_DEFS[number]; si: number }> = {};

SHOP_DEFS.forEach((def, si) => {
  const categories: ShopCategory[] = def.cats.map((c) => ({
    slug: c.slug,
    label: c.label,
    image: shopImages(def.shopSlug, c.slug, 1)[0],
    subcategories: c.subs,
    count: 100,
  }));
  ALL_CONFIGS[def.shopSlug] = {
    shopSlug: def.shopSlug,
    shopLabel: def.shopLabel,
    backUrl: def.backUrl,
    accentColor: def.accent,
    categories,
  };
  SHOP_DEF_INDEX[def.shopSlug] = { def, si };
});

// Products are lazy-generated per-shop on first access. Cache thereafter.
const ALL_PRODUCTS: Record<string, Record<string, ShopProduct[]>> = {};

function ensureShopGenerated(shopSlug: string): Record<string, ShopProduct[]> | undefined {
  if (ALL_PRODUCTS[shopSlug]) return ALL_PRODUCTS[shopSlug];
  const entry = SHOP_DEF_INDEX[shopSlug];
  if (!entry) return undefined;
  const { def, si } = entry;
  const config = ALL_CONFIGS[shopSlug];
  const map: Record<string, ShopProduct[]> = {};
  def.cats.forEach((catDef, ci) => {
    const cat = config.categories[ci];
    map[cat.slug] = generateProducts(
      def.shopSlug, cat, ci, si, catDef.images,
      def.brands, def.materials, def.nameTemplates,
      defaultDetails, def.sizes, def.priceRange,
    );
  });
  ALL_PRODUCTS[shopSlug] = map;
  return map;
}

// ═══════════════════════════════════════════════════════════
// PUBLIC API
// ═══════════════════════════════════════════════════════════

export function getShopConfig(shopSlug: string): ShopConfig | undefined {
  return ALL_CONFIGS[shopSlug];
}

export function getShopCategories(shopSlug: string): ShopCategory[] {
  return ALL_CONFIGS[shopSlug]?.categories || [];
}

export function getShopProducts(shopSlug: string, categorySlug: string): ShopProduct[] {
  return ensureShopGenerated(shopSlug)?.[categorySlug] || [];
}

export function getShopProduct(shopSlug: string, productId: number): ShopProduct | undefined {
  const shop = ensureShopGenerated(shopSlug);
  if (shop) {
    for (const prods of Object.values(shop)) {
      const found = prods.find(p => p.id === productId);
      if (found) return found;
    }
  }
  return findProductById(productId);
}

export function findProductById(id: number): ShopProduct | undefined {
  for (const slug of Object.keys(SHOP_DEF_INDEX)) {
    const shop = ensureShopGenerated(slug);
    if (!shop) continue;
    for (const prods of Object.values(shop)) {
      const found = prods.find(p => p.id === id);
      if (found) return found;
    }
  }
  return undefined;
}

export function getShopFeatured(shopSlug: string, count: number = 4): ShopProduct[] {
  const shop = ensureShopGenerated(shopSlug);
  if (!shop) return [];
  const all: ShopProduct[] = [];
  for (const prods of Object.values(shop)) {
    all.push(prods[0], prods[1]);
  }
  return all.slice(0, count);
}

export const ALL_SHOP_SLUGS = SHOP_DEFS.map(d => d.shopSlug);
