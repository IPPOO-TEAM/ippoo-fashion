// ══════════════════════════════════════════════════════════════
// MARKETPLACE - G\u00e9n\u00e9rateur proc\u00e9dural de 100 produits par cat\u00e9gorie
// 7 cat\u00e9gories \u00d7 100 = 700 produits
// ══════════════════════════════════════════════════════════════

export type MarketplaceProd = {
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
  sizes?: string[];
  colors: { name: string; hex: string }[];
  composition: string;
  delivery: string;
};

// ── Images par cat\u00e9gorie ──────────────────────────────────────
import { getAfricanImage, type ImageCategory } from "../utils/africanImages";

function mkImgs(cat: ImageCategory, key: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => getAfricanImage(cat, `marketplace-${key}-${i}`));
}

const IMG = {
  modeFemme: mkImgs("fashion", "femme", 12),
  modeHomme: mkImgs("men", "homme", 10),
  bijoux: mkImgs("jewelry", "bijoux", 6),
  beaute: mkImgs("beauty", "beaute", 8),
  accessoires: mkImgs("accessories", "accessoires", 7),
  chaussures: mkImgs("shoes", "chaussures", 8),
  seduction: mkImgs("perfume", "seduction", 6),
};

const _LEGACY_IMG = {
  modeFemme: [
    "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800",
    "https://images.unsplash.com/photo-1710559056465-6a71e5089342?w=800",
    "https://images.unsplash.com/flagged/photo-1559154780-89ecc9145bf2?w=800",
    "https://images.unsplash.com/photo-1571192221534-e1c1195e5ef9?w=800",
    "https://images.unsplash.com/photo-1618554776245-6b23d506c3e1?w=800",
    "https://images.unsplash.com/photo-1769349661389-0737f39a8507?w=800",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
    "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    "https://images.unsplash.com/photo-1576993537667-c6d2386f90a2?w=800",
    "https://images.unsplash.com/photo-1750438677296-73c5b30c73b1?w=800",
    "https://images.unsplash.com/photo-1763256294121-303b83e7e767?w=800",
  ],
  modeHomme: [
    "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579?w=800",
    "https://images.unsplash.com/photo-1579710754366-bb9665344096?w=800",
    "https://images.unsplash.com/photo-1768696081520-76c372aa0d00?w=800",
    "https://images.unsplash.com/photo-1620511450270-47162b983078?w=800",
    "https://images.unsplash.com/photo-1598190895998-62696125f1c1?w=800",
    "https://images.unsplash.com/photo-1599147095793-b24a186e29f2?w=800",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
  ],
  bijoux: [
    "https://images.unsplash.com/photo-1772411535203-0cb08dad44f7?w=800",
    "https://images.unsplash.com/photo-1767249632208-15bbbb674e16?w=800",
    "https://images.unsplash.com/photo-1758995116383-f51775896add?w=800",
    "https://images.unsplash.com/photo-1515562141589-67f0d96e2794?w=800",
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
    "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?w=800",
  ],
  beaute: [
    "https://images.unsplash.com/photo-1646457414745-25b782fe1a9c?w=800",
    "https://images.unsplash.com/photo-1646457417181-cb62c7194d39?w=800",
    "https://images.unsplash.com/photo-1713771295889-eacfced8de80?w=800",
    "https://images.unsplash.com/photo-1605389196941-c3c6595528c3?w=800",
    "https://images.unsplash.com/photo-1585519356004-2bd6527d9cbe?w=800",
    "https://images.unsplash.com/photo-1600634999623-864991678406?w=800",
    "https://images.unsplash.com/photo-1621958180509-74e9a29b3758?w=800",
    "https://images.unsplash.com/photo-1763347120796-f811f8d8337a?w=800",
  ],
  accessoires: [
    "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=800",
    "https://images.unsplash.com/photo-1587858084836-d3d02812be7f?w=800",
    "https://images.unsplash.com/photo-1757140448695-826a34fb67d7?w=800",
    "https://images.unsplash.com/photo-1741885174478-f789be5619bd?w=800",
    "https://images.unsplash.com/photo-1564624791497-06ce5d1643ec?w=800",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
    "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?w=800",
  ],
  chaussures: [
    "https://images.unsplash.com/photo-1649629225720-6d24e20e0860?w=800",
    "https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?w=800",
    "https://images.unsplash.com/photo-1534585303565-6d632b1e13d7?w=800",
    "https://images.unsplash.com/photo-1632690642793-a270624dd20d?w=800",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
    "https://images.unsplash.com/photo-1766193228882-97b45a168dc2?w=800",
  ],
  seduction: [
    "https://images.unsplash.com/photo-1663375837051-cd9849c757de?w=800",
    "https://images.unsplash.com/photo-1687052034884-391a9e5ea8dd?w=800",
    "https://images.unsplash.com/photo-1707248590462-b1c5d1c4dfad?w=800",
    "https://images.unsplash.com/photo-1616693727799-d0cd94df2bb6?w=800",
    "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800",
    "https://images.unsplash.com/photo-1764998112626-23f005c580d7?w=800",
  ],
};

// ── Templates par cat\u00e9gorie ──
type CatTemplate = {
  slug: string;
  label: string;
  subcategories: { name: string; names: string[]; priceRange: [number, number]; brands: string[]; composition: string; details: string[] }[];
  images: string[];
  colorPalette: { name: string; hex: string }[];
  sizes?: string[];
};

const CATS: CatTemplate[] = [
  {
    slug: "mode-femme", label: "Mode Femme", images: IMG.modeFemme,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colorPalette: [
      { name: "Noir", hex: "#1A1A1A" }, { name: "Blanc Ivoire", hex: "#FAF3E0" }, { name: "Terracotta", hex: "#B86B5A" },
      { name: "Bordeaux", hex: "#800020" }, { name: "Bleu Indigo", hex: "#3F51B5" }, { name: "Vert \u00c9meraude", hex: "#10B981" },
      { name: "Or Mat", hex: "#C9A84C" }, { name: "Rose Poudre", hex: "#E8B4B8" }, { name: "Jaune Soleil", hex: "#F59E0B" },
    ],
    subcategories: [
      { name: "Robes", names: ["Robe Longue Ankara Soleil","Robe Midi Wax Papillon","Robe Droite Adire Bleu","Robe Portefeuille Bazin","Robe Bustier Kente Or","Robe Moulante Jersey","Robe Chemise Oversize","Robe Trapèze Wax","Robe Asymétrique Dashiki","Robe Plissée Satin","Robe Maxi Tie-Dye","Robe Fourreau Velours","Robe Évasée Organza","Robe Cache-Cœur Soie","Robe Bohème Brodée"], priceRange: [25000, 185000], brands: ["Maison Loza","Studio Adire","Dakar Couture","Abidjan Mode","Nana Wax"], composition: "100% coton wax / Soie naturelle / Polyester premium", details: ["Coupe ajust\u00e9e valorisant la silhouette","Tissu authentique artisanal africain","Finitions soign\u00e9es, coutures renforc\u00e9es","Doublure int\u00e9rieure confort"] },
      { name: "Jupes", names: ["Jupe Crayon Ankara","Jupe Longue Wax Solaire","Jupe Plissée Satin","Jupe Midi Portefeuille","Jupe Évasée Bazin","Jupe Droite Kente","Jupe Patineuse Jersey","Jupe Tulipe Dashiki","Jupe Fendue Adire","Jupe Taille Haute Lin"], priceRange: [15000, 65000], brands: ["Maison Loza","Nana Wax","IPPOO Originals","Afri Chic"], composition: "Coton wax / Lin naturel / Polyester-viscose", details: ["Taille haute gainante","Fermeture zip invisible","Doublure antistatique","Ourlet renforc\u00e9"] },
      { name: "Tops & Chemisiers", names: ["Top Crop Wax G\u00e9om\u00e9trique","Blouse Oversize Adire","Chemisier Satin Dor\u00e9","Top \u00c0 Volants Ankara","Bustier Brod\u00e9 Main","Tunique Longue Bazin","Chemisier Col Mao","Top Dos Nu Dashiki","Blouse P\u00e9plum Wax","Chemise Loose Imprim\u00e9e"], priceRange: [12000, 55000], brands: ["Nana Wax","Afri Chic","Studio Adire","Dakar Couture"], composition: "Coton l\u00e9ger / Satin polyester / Soie m\u00e9lang\u00e9e", details: ["Coupe flatteuse toutes morphologies","Tissu respirant l\u00e9ger","Boutons nacr\u00e9s ou fermeture invisible","Entretien facile, lavage 30\u00b0C"] },
      { name: "Pantalons", names: ["Pantalon Palazzo Wax","Jean Taille Haute Brut","Pantalon Carotte Ankara","Jogger \u00c9l\u00e9gant Satin","Pantalon Large Bazin","Slim Stretch Noir","Pantalon 7/8 Lin","Cargo Chic Wax","Pantalon Cigarette","Pantalon Fluide Cr\u00eape"], priceRange: [18000, 75000], brands: ["Afri Chic","Maison Loza","IPPOO Originals","Lagos Denim"], composition: "Denim stretch / Coton wax / Lin-viscose", details: ["Taille haute confort","Poches fonctionnelles","Tissu stretch confortable","Coupe ajust\u00e9e ou ample selon le mod\u00e8le"] },
      { name: "Vestes & Manteaux", names: ["Veste Blazer Wax Structur\u00e9e","Kimono Long Adire","Bomber Ankara Brod\u00e9","Trench Oversize Satin","Cape Bazin Royale","Veste En Jean Customis\u00e9e","Cardigan Long Maille","Blouson Cuir V\u00e9g\u00e9tal","Manteau Laine Terracotta","Veste Perfecto Wax"], priceRange: [35000, 145000], brands: ["Studio Adire","Dakar Couture","Maison Loza","Abidjan Mode"], composition: "Coton \u00e9pais / Cuir v\u00e9g\u00e9tal / Laine m\u00e9lang\u00e9e", details: ["Doublure int\u00e9rieure satin","Coupe structur\u00e9e \u00e9l\u00e9gante","Poches int\u00e9rieures et ext\u00e9rieures","Boutons ou fermeture de qualit\u00e9"] },
      { name: "Ensembles", names: ["Ensemble 2 Pi\u00e8ces Ankara Power","Tailleur Bazin Dor\u00e9","Co-ord Wax Tropical","Ensemble Jupe-Top Kente","Tailleur Pantalon Satin","Ensemble D\u00e9contract\u00e9 Lin","Co-ord Crop Top & Jupe","Ensemble C\u00e9r\u00e9monie Dashiki","Tailleur Oversize Chic","Ensemble Plage Wax"], priceRange: [45000, 195000], brands: ["Maison Loza","Dakar Couture","Nana Wax","Abidjan Mode"], composition: "Coton wax premium / Bazin riche / Satin de soie", details: ["Ensemble coordonn\u00e9 2 pi\u00e8ces","Tissu premium artisanal","Coupe sur mesure disponible","Livr\u00e9 dans un \u00e9crin tissu"] },
    ],
  },
  {
    slug: "mode-homme", label: "Mode Homme", images: IMG.modeHomme,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    colorPalette: [
      { name: "Noir", hex: "#1A1A1A" }, { name: "Blanc", hex: "#FAFAFA" }, { name: "Bleu Marine", hex: "#191970" },
      { name: "Beige", hex: "#D4B68A" }, { name: "Bordeaux", hex: "#800020" }, { name: "Vert Kaki", hex: "#556B2F" },
      { name: "Gris Anthracite", hex: "#333333" }, { name: "Terracotta", hex: "#B86B5A" },
    ],
    subcategories: [
      { name: "Chemises", names: ["Chemise Ankara Slim Fit","Chemise Bazin Brod\u00e9e","Chemise Lin Naturel","Chemise Dashiki Royale","Chemise Oxford Classic","Chemise Wax G\u00e9om\u00e9trique","Chemise Mandarin Col Mao","Chemise Casual Denim","Chemise Satin \u00c9v\u00e9nement","Chemise Oversize Adire"], priceRange: [18000, 95000], brands: ["Studio Adire","Agbada King","IPPOO Men","Bamako Tailors"], composition: "Coton premium / Lin naturel / Bazin riche", details: ["Coupe slim ou regular","Boutons nacr\u00e9s de qualit\u00e9","Col renforc\u00e9","Tissu respirant"] },
      { name: "T-shirts & Polos", names: ["T-shirt Premium Coton Bio","Polo Piqu\u00e9 Classique","T-shirt Imprim\u00e9 Afro Art","Polo Long Fit Stretch","T-shirt Col V Basique","T-shirt Oversize Urban","Polo Slim Contrast\u00e9","T-shirt Henley Textur\u00e9","T-shirt Tie-Dye Artisan","Polo Zip\u00e9 Sport Chic"], priceRange: [8000, 35000], brands: ["IPPOO Men","Agbada King","Dakar Street","Lagos Urban"], composition: "100% coton bio / Coton-\u00e9lasthanne / Piqu\u00e9 de coton", details: ["Coton bio certifi\u00e9","Coupe moderne ajust\u00e9e","Col renforc\u00e9 anti-d\u00e9formation","Coutures doubles"] },
      { name: "Pantalons", names: ["Chino Slim Stretch","Pantalon Habill\u00e9 Laine","Jogger Chic Technique","Pantalon Cargo Modern","Pantalon Lin \u00c9t\u00e9","Pantalon Palazzo Homme","Jean Slim Brut Selvedge","Pantalon \u00c0 Pinces Classique","Pantalon 7/8 D\u00e9contract\u00e9","Pantalon Bazin C\u00e9r\u00e9monie"], priceRange: [22000, 85000], brands: ["IPPOO Men","Lagos Denim","Bamako Tailors","Dakar Street"], composition: "Coton stretch / Laine froide / Lin-viscose", details: ["Coupe ajust\u00e9e moderne","Tissu stretch confort","Poches italiennes","Ceinture ajustable int\u00e9rieure"] },
      { name: "Vestes & Blazers", names: ["Blazer Ankara Structur\u00e9","Veste Bomber Wax","Blazer Lin D\u00e9contract\u00e9","Veste Saharianne Chic","Blazer Crois\u00e9 Classique","Veste Matelass\u00e9e L\u00e9g\u00e8re","Blouson Cuir Artisanal","Veste Militaire Revisit\u00e9e","Blazer Velours C\u00f4tel\u00e9","Veste Sans Manches Matelass\u00e9e"], priceRange: [45000, 185000], brands: ["Agbada King","Studio Adire","Bamako Tailors","IPPOO Men"], composition: "Laine m\u00e9lang\u00e9e / Coton wax / Cuir v\u00e9g\u00e9tal", details: ["Doublure satin premium","Structure \u00e9paule naturelle","Poches poitrine et int\u00e9rieures","Finitions main sur mesure"] },
      { name: "Costumes & Agbadas", names: ["Costume 2 Pi\u00e8ces Laine","Agbada Grand Boubou Bazin","Costume Slim Moderne","Grand Boubou Brod\u00e9 Or","Costume 3 Pi\u00e8ces Premium","Agbada Satin Royal","Costume Lin \u00c9t\u00e9","Boubou Dashiki Premium","Costume Crois\u00e9 Velours","Agbada Roi Bazin Dor\u00e9"], priceRange: [85000, 350000], brands: ["Agbada King","Bamako Tailors","IPPOO Men","Maison Adire"], composition: "Laine Super 120's / Bazin riche / Satin de soie", details: ["Coupe sur mesure disponible","Doublure satin haute qualit\u00e9","Broderies artisanales","Livr\u00e9 avec housse de voyage"] },
    ],
  },
  {
    slug: "bijoux", label: "Bijoux", images: IMG.bijoux,
    colorPalette: [
      { name: "Or 18k", hex: "#C9A84C" }, { name: "Or Rose", hex: "#B76E79" }, { name: "Argent", hex: "#C0C0C0" },
      { name: "Bronze", hex: "#CD7F32" }, { name: "Noir Onyx", hex: "#1A1A1A" }, { name: "Perle", hex: "#FAF0E6" },
    ],
    subcategories: [
      { name: "Colliers", names: ["Collier Peul Or 18k","Collier Choker Perles","Sautoir Pendentif Afrique","Collier Ras-de-Cou Dor\u00e9","Collier Multi-Rangs Bronze","Pendentif Carte Afrique Or","Collier Coquillages Cowrie","Collier Torsad\u00e9 Cuivre","Sautoir Perles Bois","Collier Statement Laiton"], priceRange: [15000, 485000], brands: ["Gold Heritage","Or & Bronze","Bijoux Sahel","Mama Africa Jewels"], composition: "Or 18k / Laiton plaqu\u00e9 or / Perles naturelles", details: ["Fabrication artisanale africaine","Pi\u00e8ce unique ou s\u00e9rie limit\u00e9e","Fermeture s\u00e9curis\u00e9e","Livr\u00e9 dans un \u00e9crin en tissu wax"] },
      { name: "Boucles d'oreilles", names: ["Cr\u00e9oles Or Martel\u00e9","Pendantes Perles Riviere","Puces Diamant Solitaire","Boucles Fil d'Or Torsad\u00e9","Chandeliers Cristal","Clips Vintage Dor\u00e9s","Boucles Plumes Ethniques","Pendantes Coquillage","Boucles G\u00e9om\u00e9triques Laiton","Puces Opale Naturelle"], priceRange: [8000, 185000], brands: ["Gold Heritage","Bijoux Sahel","Mama Africa Jewels","IPPOO Bijoux"], composition: "Or / Argent 925 / Laiton artisanal", details: ["Hypoallerg\u00e9nique certifi\u00e9","Fabrication main traditionnelle","Poids l\u00e9ger, confort toute journ\u00e9e","Emballage cadeau inclus"] },
      { name: "Bracelets", names: ["Bracelet Manchette Or","Jonc Torsad\u00e9 Argent","Bracelet Perles Jaspe","Manchette Cuir Tress\u00e9","Bracelet Cha\u00eene Fine Or","Jonc Ouvert Minimaliste","Bracelet Multi-Tours Cuir","Manchette Laiton Grav\u00e9","Bracelet \u00c9lastique Pierre","Bracelet Charmes Afrique"], priceRange: [12000, 225000], brands: ["Or & Bronze","Gold Heritage","Bijoux Sahel","Atelier Cuir Bamako"], composition: "Or massif / Argent sterling / Cuir et laiton", details: ["Ajustable toutes tailles","Grav\u00e9 \u00e0 la main","Mat\u00e9riaux nobles certifi\u00e9s","R\u00e9sistant \u00e0 l'eau"] },
      { name: "Bagues", names: ["Chevalière Onyx Or","Bague Solitaire Diamant","Alliance Torsad\u00e9e Or","Bague Signet Initiale","Bague Cocktail Pierre","Alliance Fine Plaqu\u00e9 Or","Bague Empilable Argent","Bague Dome Or Rose","Bague Pierre Turquoise","Bague Filigrane Vintage"], priceRange: [18000, 650000], brands: ["Gold Heritage","Or & Bronze","IPPOO Bijoux","Mama Africa Jewels"], composition: "Or 18k / Argent 925 / Pierre naturelle", details: ["Taille ajustable ou sur mesure","Certification qualit\u00e9 m\u00e9tal","Pierre naturelle certifi\u00e9e","\u00c9crin luxe inclus"] },
    ],
  },
  {
    slug: "beaute", label: "Beaut\u00e9", images: IMG.beaute,
    colorPalette: [
      { name: "Naturel", hex: "#D4B68A" }, { name: "Rose", hex: "#E8B4B8" }, { name: "Nude", hex: "#C4A882" },
      { name: "Berry", hex: "#8B2252" }, { name: "Corail", hex: "#FF6B6B" }, { name: "Chocolat", hex: "#5C3317" },
    ],
    subcategories: [
      { name: "Soins visage", names: ["S\u00e9rum Vitamine C \u00c9clat","Cr\u00e8me Hydratante Karit\u00e9","Huile Visage Argan Pure","Masque Argile Verte D\u00e9tox","Tonique Aloe Vera Bio","Contour Yeux Anti-\u00c2ge","Nettoyant Moussant Doux","Exfoliant Enzymatique","Brume Hydratante Rose","S\u00e9rum Niacinamide 10%"], priceRange: [5000, 45000], brands: ["Naya Cosmetics","Mama Africa Beauty","Beaut\u00e9 Noire","Sahel Organics"], composition: "Ingr\u00e9dients naturels bio / Formule v\u00e9gane", details: ["Formule adapt\u00e9e peaux fonc\u00e9es","Sans paraben, sans sulfate","Test\u00e9 dermatologiquement","R\u00e9sultats visibles en 2 semaines"] },
      { name: "Soins corps", names: ["Beurre de Karit\u00e9 Pur Ghana","Huile Corporelle Monoi","Lait Hydratant Coco","Gommage Caf\u00e9 Anti-Cellulite","Cr\u00e8me Mains Argan","Baume R\u00e9parateur Multi-Usages","Huile S\u00e8che Scintillante","Lait Apr\u00e8s-Soleil Alo\u00e9","Soin Anti-Vergetures","Cr\u00e8me Pieds Intensif"], priceRange: [4000, 28000], brands: ["Mama Africa Beauty","Sahel Organics","Beaut\u00e9 Noire","Naya Cosmetics"], composition: "Beurre de karit\u00e9 / Huile de coco vierge / Alo\u00e8s", details: ["100% ingr\u00e9dients naturels","Hydratation 24h","Sans parfum artificiel","Emballage \u00e9co-responsable"] },
      { name: "Maquillage", names: ["Palette Ombres Terre d'Afrique","Fond de Teint Peau Parfaite","Rouge \u00e0 L\u00e8vres Mat Longue Tenue","Mascara Volume XXL","Poudre Compacte HD","Correcteur Haute Couvrance","Blush Cr\u00e8me Rosewood","Crayon Sourcils Pr\u00e9cision","Highlighter Dor\u00e9 Glow","Gloss Hydratant Brillance"], priceRange: [6000, 38000], brands: ["Naya Beauty","Beaut\u00e9 Noire","Melanin Beauty Co","IPPOO Beauty"], composition: "Formule longue tenue / Pigments intenses", details: ["Teintes adapt\u00e9es peaux mates \u00e0 fonc\u00e9es","Enrichi en huiles nourrissantes","Sans test animal (Cruelty-free)","Tenue jusqu'\u00e0 12h"] },
      { name: "Soins cheveux", names: ["Huile Capillaire Coco-Ricin","Masque Prot\u00e9in\u00e9 R\u00e9parateur","Shampoing Doux Sans Sulfate","Apr\u00e8s-Shampoing D\u00e9m\u00ealant","Cr\u00e8me Coiffante Curl","Beurre Capillaire Karit\u00e9","S\u00e9rum Anti-Casse","Spray Hydratant Quotidien","Huile de Baobab Pure","Gel Fixation Forte"], priceRange: [5000, 25000], brands: ["Beaut\u00e9 Noire","Mama Africa Beauty","Sahel Organics","Afro Hair Lab"], composition: "Huiles v\u00e9g\u00e9tales pures / Prot\u00e9ines de soie", details: ["Formule cheveux textur\u00e9s et cr\u00e9pus","Nourrit sans alourdir","Active la pousse","Sans silicone, sans paraben"] },
      { name: "Parfums", names: ["\u00c9clat d'Afrique EDP","Bois de Santal Nuit","Fleur de Tiar\u00e9 EDT","Oud Royal Premium","Ambre Dor\u00e9 Intense","Musc Blanc Pur","Jasmin de Zanzibar","V\u00e9tiver Sacr\u00e9 EDP","Rose du D\u00e9sert","Caf\u00e9 Noir Absolu"], priceRange: [25000, 125000], brands: ["Maison IPPOO","Sahel Parfums","Naya Fragrances","Abidjan Scents"], composition: "Eau de parfum concentr\u00e9e / Notes naturelles", details: ["Concentration 15-20%","Tenue 8-12 heures","Flacon artisanal r\u00e9utilisable","Notes de t\u00eate, c\u0153ur et fond"] },
    ],
  },
  {
    slug: "accessoires", label: "Accessoires", images: IMG.accessoires,
    colorPalette: [
      { name: "Cognac", hex: "#8B4513" }, { name: "Noir", hex: "#1A1A1A" }, { name: "Camel", hex: "#C19A6B" },
      { name: "Bordeaux", hex: "#800020" }, { name: "Or", hex: "#C9A84C" }, { name: "Multicolore Wax", hex: "#E91E8C" },
    ],
    subcategories: [
      { name: "Sacs", names: ["Sac Cabas Cuir Tress\u00e9","Pochette de Soir\u00e9e Satin","Tote Bag Wax XL","Sac Bandouli\u00e8re Cuir","Mini Sac Cha\u00eene Dor\u00e9e","Sac \u00c0 Dos Cuir Artisan","Besace Cuir V\u00e9g\u00e9tal","Sac Seau Tress\u00e9 Raphia","Clutch Perles Brod\u00e9","Cabas Plage Osier"], priceRange: [18000, 125000], brands: ["Atelier Cuir Bamako","IPPOO Originals","Sahel Leather","Maison Loza"], composition: "Cuir pleine fleur / Cuir v\u00e9g\u00e9tal / Raphia tress\u00e9", details: ["Cuir tann\u00e9 v\u00e9g\u00e9talement","Compartiments organis\u00e9s","Fermeture s\u00e9curis\u00e9e","Patine naturelle avec le temps"] },
      { name: "Headwraps & Turbans", names: ["Headwrap Wax Premium XL","Turban Pr\u00e9-Nou\u00e9 Satin","Foulard Soie Imprim\u00e9","Headwrap Ankara Festif","Turban Stretch Jersey","Bandana Wax Mini","Foulard Cachemire Chaud","Headwrap Bazin Dor\u00e9","Turban Nuit Satin","Foulard Carr\u00e9 Soie"], priceRange: [5000, 35000], brands: ["IPPOO Originals","Nana Wax","Headwrap Queen","Afri Chic"], composition: "Coton wax / Satin de soie / Jersey stretch", details: ["Format XL (2m x 1m)","Tissu doux non glissant","Prot\u00e8ge les cheveux la nuit","Tutoriel nouage inclus"] },
      { name: "Ceintures", names: ["Ceinture Cuir Tress\u00e9e","Ceinture Large Or Mat","Ceinture Fine Dor\u00e9e","Ceinture Cha\u00eene M\u00e9tallique","Ceinture Obi Wax","Ceinture Cuir Clout\u00e9e","Ceinture \u00c9lastique Perles","Ceinture Western Artisan","Ceinture Corset Large","Ceinture Double Boucle"], priceRange: [8000, 55000], brands: ["Atelier Cuir Bamako","Sahel Leather","IPPOO Originals","Afri Chic"], composition: "Cuir pleine fleur / M\u00e9tal plaqu\u00e9 or", details: ["Cuir v\u00e9ritable artisanal","Boucle m\u00e9tal de qualit\u00e9","Trous multiples ajustables","Vieillissement naturel noble"] },
      { name: "Lunettes", names: ["Lunettes Cat-Eye Vintage","Aviator Oversize Dor\u00e9","Rondes R\u00e9tro Acetate","Wayfarer Classique Noir","Lunettes Papillon Luxe","Monture Kente Premium","Lunettes Sport Polarisées","Optiques \u00c9caille Tortue","Lunettes Miroir Color\u00e9","Monture Fine M\u00e9tal Or"], priceRange: [15000, 85000], brands: ["Kente Frames","IPPOO Eyewear","Sahel Optics","Abidjan Luxe"], composition: "Ac\u00e9tate premium / M\u00e9tal plaqu\u00e9 or / Verres UV400", details: ["Protection UV 400 certifi\u00e9e","Branches flexibles confort","\u00c9tui rigide cuir inclus","Chiffon microfibre offert"] },
    ],
  },
  {
    slug: "chaussures", label: "Chaussures", images: IMG.chaussures,
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
    colorPalette: [
      { name: "Noir", hex: "#1A1A1A" }, { name: "Cognac", hex: "#8B4513" }, { name: "Blanc", hex: "#FAFAFA" },
      { name: "Camel", hex: "#C19A6B" }, { name: "Rose Poudr\u00e9", hex: "#E8B4B8" }, { name: "Or", hex: "#C9A84C" },
      { name: "Multicolore", hex: "#E91E8C" },
    ],
    subcategories: [
      { name: "Sandales", names: ["Sandales Dor\u00e9es Abuja","Spartiates Cuir Tress\u00e9","Mules \u00c0 Talons Satin","Sandales Plates Perles","Tongs Luxe Cuir","Sandales Compens\u00e9es Wax","Claquettes Confort Premium","Sandales \u00c0 Brides Or","Mules Plates Minimalistes","Sandales Gladiateur Cuir"], priceRange: [12000, 65000], brands: ["NKlass Shoes","Sahel Sandals","IPPOO Footwear","Dakar Steps"], composition: "Cuir v\u00e9ritable / Cuir tress\u00e9 main / Semelle confort", details: ["Cuir souple premium","Semelle anatomique confort","Finitions artisanales","Taille fid\u00e8le"] },
      { name: "Sneakers", names: ["Sneakers Wax Limited","Baskets Blanches Minimalistes","Sneakers Plateforme Urban","Baskets R\u00e9tro Vintage","Sneakers Slip-On Confort","Baskets High-Top Ankara","Sneakers Running Casual","Baskets Cuir Premium","Sneakers Dad Shoes Chunky","Baskets Lacets Wax"], priceRange: [22000, 85000], brands: ["Dakar Steps","IPPOO Footwear","Lagos Kicks","Afri Sneakers"], composition: "Cuir / Toile wax / Semelle caoutchouc", details: ["Semelle amorti confort","Tige respirante","Lacets wax interchangeables","Pointure standard fran\u00e7aise"] },
      { name: "Talons", names: ["Escarpins Satin Dor\u00e9","Talons Bloc Cuir Nude","Sandales Talon Aiguille","Escarpins Pointe Ankara","Talons Carr\u00e9s Confort","Escarpins Vernis Miroir","Mules \u00c0 Talon Satin","Escarpins Plateforme","Talons Bride Cheville","Escarpins Paillettes Soir"], priceRange: [25000, 95000], brands: ["NKlass Shoes","IPPOO Footwear","Abidjan Heels","Dakar Steps"], composition: "Satin / Cuir verni / Cuir su\u00e9d\u00e9", details: ["Talon stable 7-10 cm","Semelle int\u00e9rieure rembourr\u00e9e","Anti-d\u00e9rapant","Bout l\u00e9g\u00e8rement rembourr\u00e9"] },
      { name: "Boots & Bottines", names: ["Chelsea Boots Cuir Noir","Bottines Western Camel","Boots Combat Plateforme","Bottines Talon Bloc","Desert Boots Su\u00e8de","Bottines Lacets Cuir","Boots Motard Boucles","Bottines Chaussette Stretch","Chelsea Boots Su\u00e8de","Bottines Zip Lat\u00e9ral"], priceRange: [35000, 125000], brands: ["Sahel Leather","IPPOO Footwear","Dakar Steps","NKlass Shoes"], composition: "Cuir pleine fleur / Daim / Cuir v\u00e9g\u00e9tal", details: ["Cuir souple premium","Semelle caoutchouc antid\u00e9rapante","Doublure int\u00e9rieure cuir","Zip lat\u00e9ral pratique"] },
    ],
  },
  {
    slug: "seduction", label: "S\u00e9duction", images: IMG.seduction,
    sizes: ["XS", "S", "M", "L", "XL"],
    colorPalette: [
      { name: "Noir Intense", hex: "#1A1A1A" }, { name: "Rouge Passion", hex: "#DC143C" }, { name: "Rose Poudr\u00e9", hex: "#E8B4B8" },
      { name: "Bordeaux", hex: "#800020" }, { name: "Ivoire", hex: "#FAF3E0" }, { name: "Or", hex: "#C9A84C" },
    ],
    subcategories: [
      { name: "Lingerie", names: ["Ensemble Dentelle Nuit de Soie","Body Dentelle Transparence","Gu\u00eapi\u00e8re Satin Corset","Bralette Triangle D\u00e9licate","Culotte Taille Haute Dentelle","Ensemble Push-Up Satin","Caraco Soie Brod\u00e9","Tanga Dentelle Fran\u00e7aise","Ensemble B\u00e9b\u00e9 Doll","Soutien-Gorge Sans Armatures"], priceRange: [18000, 95000], brands: ["Nuit de Soie","IPPOO Intime","D\u00e9esse Noire","Satin & Dentelle"], composition: "Soie naturelle / Dentelle de Calais / Satin", details: ["Dentelle haut de gamme","Coupe flatteuse toutes morphologies","Bretelles ajustables","Lavage d\u00e9licat recommand\u00e9"] },
      { name: "Nuisettes & Robes de nuit", names: ["Nuisette Soie Longue","Kimono Satin D\u00e9esse","Robe de Chambre Velours","Chemise de Nuit Dentelle","Peignoir Satin Brod\u00e9","Combinaison Nuit Satin","D\u00e9shabill\u00e9 Transparent","Kimono Court Imprim\u00e9","Nuisette Courte Satin","Robe de Nuit Coton Luxe"], priceRange: [25000, 125000], brands: ["Nuit de Soie","D\u00e9esse Noire","IPPOO Intime","Satin & Dentelle"], composition: "Satin de soie / Velours / Mousseline", details: ["Tissu ultra-doux sur la peau","Ceinture assortie incluse","Poches discr\u00e8tes","Emballage cadeau disponible"] },
      { name: "Parfums & Coffrets", names: ["EDP Magn\u00e9tique Nuit","Coffret Rituel S\u00e9duction","Brume Corporelle \u00c9rotique","Coffret Massage Sensuel","Parfum Bois\u00e9 Intense","Coffret Bain Romantique","Bougie Massage Karit\u00e9","Coffret Weekend Amoureux","Huile Parfum\u00e9e Corps","Coffret D\u00e9couverte 5 Miniatures"], priceRange: [15000, 145000], brands: ["Maison IPPOO","Sahel Parfums","Nuit de Soie","Abidjan Scents"], composition: "Eau de parfum / Huiles essentielles / Cire naturelle", details: ["Ingr\u00e9dients aphrodisiaques naturels","Pr\u00e9sentation coffret luxe","Id\u00e9e cadeau parfaite","Notes sensuelles bois\u00e9es/ambre"] },
    ],
  },
];

// ── G\u00e9n\u00e9ration proc\u00e9durale ──
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateMarketplaceProducts(cat: CatTemplate): MarketplaceProd[] {
  const products: MarketplaceProd[] = [];
  const baseId = CATS.indexOf(cat) * 10000 + 5000;

  for (let i = 0; i < 100; i++) {
    const subIdx = i % cat.subcategories.length;
    const sub = cat.subcategories[subIdx];
    const nameIdx = i % sub.names.length;
    const variation = Math.floor(i / sub.names.length);
    const suffixes = ["", " \u00c9dition Limit\u00e9e", " Premium", " Signature", " Collection 2026", " Nouveau", " Artisanal", " Exclusif"];
    const suffix = variation > 0 ? (suffixes[variation % suffixes.length] || "") : "";

    const r = seededRandom(baseId + i);
    const price = Math.round((sub.priceRange[0] + r * (sub.priceRange[1] - sub.priceRange[0])) / 500) * 500;
    const hasDiscount = r > 0.7;
    const oldPrice = hasDiscount ? Math.round(price * (1.15 + r * 0.25) / 500) * 500 : undefined;
    const brandIdx = Math.floor(seededRandom(baseId + i + 999) * sub.brands.length);
    const rating = +(4.3 + seededRandom(baseId + i + 777) * 0.7).toFixed(1);
    const reviews = Math.floor(15 + seededRandom(baseId + i + 555) * 350);
    const imgIdx = i % cat.images.length;

    const badges = ["Best-seller", "Nouveau", "Coup de c\u0153ur", "\u00c9dition limit\u00e9e", "Artisanal", "Premium"];
    const badgeColors = ["#E91E8C", "#0066FF", "#D4568A", "#C9A84C", "#F97316", "#10B981"];
    const hasBadge = !hasDiscount && seededRandom(baseId + i + 333) > 0.65;
    const badgeIdx = Math.floor(seededRandom(baseId + i + 222) * badges.length);

    const numColors = 2 + Math.floor(seededRandom(baseId + i + 111) * 3);
    const startColor = Math.floor(seededRandom(baseId + i + 444) * cat.colorPalette.length);
    const colors: { name: string; hex: string }[] = [];
    for (let c = 0; c < numColors; c++) {
      colors.push(cat.colorPalette[(startColor + c) % cat.colorPalette.length]);
    }

    products.push({
      id: baseId + i,
      name: sub.names[nameIdx] + suffix,
      category: cat.label,
      subcategory: sub.name,
      price,
      oldPrice,
      brand: sub.brands[brandIdx],
      description: `${sub.names[nameIdx]}${suffix} par ${sub.brands[brandIdx]}. Pi\u00e8ce soigneusement s\u00e9lectionn\u00e9e pour la qualit\u00e9 de ses finitions et son design inspir\u00e9 de l'artisanat africain contemporain. ${sub.details[0]}. ${sub.details[1]}.`,
      details: sub.details,
      image: cat.images[imgIdx],
      gallery: [cat.images[imgIdx], cat.images[(imgIdx + 1) % cat.images.length], cat.images[(imgIdx + 2) % cat.images.length]],
      rating: Math.min(rating, 5),
      reviews,
      badge: hasDiscount ? `-${Math.round(((oldPrice! - price) / oldPrice!) * 100)}%` : (hasBadge ? badges[badgeIdx] : undefined),
      badgeColor: hasDiscount ? "#EF4444" : (hasBadge ? badgeColors[badgeIdx] : undefined),
      sizes: cat.sizes,
      colors,
      composition: sub.composition,
      delivery: seededRandom(baseId + i + 888) > 0.5 ? "Livraison 2-3 jours ouvrables" : "Livraison 3-5 jours ouvrables",
    });
  }
  return products;
}

// ── Export ──
export const marketplaceCategories = CATS.map(c => ({
  slug: c.slug,
  label: c.label,
  image: c.images[0],
  subcategories: c.subcategories.map(s => s.name),
}));

const _cache: Record<string, MarketplaceProd[]> = {};
export function getMarketplaceProductsByCategory(slug: string): MarketplaceProd[] {
  if (_cache[slug]) return _cache[slug];
  const cat = CATS.find(c => c.slug === slug);
  if (!cat) return [];
  _cache[slug] = generateMarketplaceProducts(cat);
  return _cache[slug];
}

export function getMarketplaceProduct(id: number): MarketplaceProd | undefined {
  for (const cat of CATS) {
    const products = getMarketplaceProductsByCategory(cat.slug);
    const found = products.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getAllMarketplaceProducts(): MarketplaceProd[] {
  return CATS.flatMap(c => getMarketplaceProductsByCategory(c.slug));
}