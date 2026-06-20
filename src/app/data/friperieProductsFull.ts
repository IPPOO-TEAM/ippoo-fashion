// ══════════════════════════════════════════════════════════════
// FRIPERIE - Extension \u00e0 100 produits par cat\u00e9gorie (9 cat\u00e9gories)
// R\u00e9utilise les produits existants et g\u00e9n\u00e8re le compl\u00e9ment
// ══════════════════════════════════════════════════════════════

import { allFriperieProducts, type FriperieProduct } from "./friperieProducts";
import { getAfricanImage, type ImageCategory } from "../utils/africanImages";

const _FULL_CAT_MAP: Record<string, ImageCategory> = {
  "vetements-femme": "fashion", "vetements-homme": "men", "chaussures": "shoes",
  "accessoires": "accessories", "sacs-maroquinerie": "bags", "bijoux-vintage": "jewelry",
  "vintage-premium": "luxury", "enfants-bebe": "children", "sport-loisirs": "sport",
  "lots-packs": "fashion", "beaute-vintage": "beauty",
};
const _fullImg = (catId: string, startId: number, i: number) =>
  getAfricanImage(_FULL_CAT_MAP[catId] || "fashion", `friperieFull-${catId}-${startId + i}`);

type FripCatTemplate = {
  id: string;
  category: string;
  subcategories: { name: string; names: string[] }[];
  images: string[];
  brands: string[];
  friperies: { name: string; location: string }[];
  priceRange: [number, number];
  sizes: string[];
  colorSets: string[][];
  conditions: FriperieProduct["condition"][];
  tags: string[][];
};

const FRIP_CATS: FripCatTemplate[] = [
  {
    id: "vetements-femme", category: "V\u00eatements Femme",
    subcategories: [
      { name: "Robes", names: ["Robe Longue Wax Soleil","Robe Midi Fleurie R\u00e9tro","Robe Chemise Oversize","Robe Moulante Jersey","Robe Portefeuille Satin","Robe Boh\u00e8me Brod\u00e9e","Robe Trap\u00e8ze 60s","Robe Maxi Tie-Dye","Robe Bustier F\u00eate","Robe Cache-C\u0153ur Soie"] },
      { name: "Jupes", names: ["Jupe Crayon Wax","Jupe Pliss\u00e9e Midi","Jupe Longue Fluide","Jupe En Jean Vintage","Jupe Patineuse","Jupe Portefeuille Lin","Jupe Droite Classique","Jupe Taille Haute","Jupe Frangée Boho","Jupe Imprimée Animal"] },
      { name: "Tops & Chemisiers", names: ["Top Crop Ankara","Chemisier Satin Dor\u00e9","Blouse P\u00e9plum Wax","Top Dos Nu","Tunique Longue Brod\u00e9e","Chemise Oversize Denim","Body Stretch Basique","Blouse \u00c0 Volants","Bustier Brod\u00e9","Chemisier Col Lavallière"] },
      { name: "Pantalons & Jeans", names: ["Jean Mom Vintage","Pantalon Palazzo Wax","Jogger \u00c9l\u00e9gant","Pantalon Carotte","Jean Slim Taille Haute","Pantalon Large Lin","Cargo Wax Chic","Jean Flare Retr\u00f3","Pantalon Fluide Cr\u00eape","Jean Boyfriend D\u00e9lav\u00e9"] },
      { name: "Vestes & Manteaux", names: ["Veste Jean Vintage","Blazer Oversize","Bomber Ankara","Trench Classique","Cape Poncho Laine","Kimono Long","Veste Cuir Vintage","Cardigan Maille","Perfecto Biker","Manteau Laine"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800",
      "https://images.unsplash.com/photo-1564257577230-14faa6a6c44b?w=800",
      "https://images.unsplash.com/photo-1576993537667-c6d2386f90a2?w=800",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
    ],
    brands: ["Zara","H&M","Mango","Artisan local","ASOS","Wax Studio","Sans marque","Vintage","Gap","Uniqlo"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "La Bonne Trouvaille", location: "Lom\u00e9, Togo" },
      { name: "Vintage Queen Abidjan", location: "Abidjan, C\u00f4te d'Ivoire" },
      { name: "Seconde Vie Mode", location: "Bamako, Mali" },
    ],
    priceRange: [2500, 18000], sizes: ["XS","S","M","L","XL","XXL"],
    colorSets: [["Noir","Blanc"],["Rouge","Bordeaux"],["Bleu","Marine"],["Rose","Fuchsia"],["Vert","Kaki"],["Orange","Jaune"],["Multicolore","Wax"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat"],
    tags: [["Vintage","R\u00e9tro"],["Wax","Ankara"],["Casual","Quotidien"],["Chic","\u00c9l\u00e9gant"],["Boh\u00e8me","Festival"],["Bureau","Pro"]],
  },
  {
    id: "vetements-homme", category: "V\u00eatements Homme",
    subcategories: [
      { name: "T-shirts", names: ["T-shirt Basique Coton","T-shirt Imprim\u00e9 Graphique","T-shirt Col V","T-shirt Henley","T-shirt Oversize Urban","T-shirt Ray\u00e9 Marin","T-shirt Tie-Dye","T-shirt Polo Piqu\u00e9","T-shirt Vintage Band","T-shirt Manches Longues"] },
      { name: "Chemises", names: ["Chemise Lin Naturel","Chemise Ankara Slim","Chemise Denim Western","Chemise Oxford Classique","Chemise Dashiki Brod\u00e9e","Chemise Flanelle","Chemise Wax G\u00e9om\u00e9trique","Chemise Hawa\u00efenne R\u00e9tro","Chemise Col Mao","Chemise \u00c0 Carreaux"] },
      { name: "Pantalons", names: ["Chino Slim Beige","Jean Brut Selvedge","Pantalon Cargo","Jogger Tech","Pantalon Lin \u00c9t\u00e9","Jean D\u00e9lav\u00e9 Vintage","Pantalon Habill\u00e9","Bermuda Chino","Pantalon \u00c0 Pinces","Jean Coupe Droite"] },
      { name: "Vestes", names: ["Bomber Vintage","Blazer D\u00e9contract\u00e9","Veste Jean Trucker","Hoodie Zip\u00e9","Veste Matelass\u00e9e","Perfecto Cuir","Veste Saharianne","Blouson Aviateur","Cardigan Maille","Veste Sans Manches"] },
      { name: "Costumes & Boubous", names: ["Costume 2 Pi\u00e8ces","Boubou Bazin Simple","Agbada Brod\u00e9","Ensemble Dashiki","Costume Lin \u00c9t\u00e9","Grand Boubou F\u00eate","Costume Slim Moderne","Boubou Satin","Tailleur Complet","Caftan Homme"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1620511450270-47162b983078?w=800",
      "https://images.unsplash.com/photo-1599147095793-b24a186e29f2?w=800",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
    ],
    brands: ["Zara Man","H&M","Artisan local","Ralph Lauren","Sans marque","Vintage","Gap","Uniqlo","Levi's","Adidas"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "King's Wardrobe", location: "Lagos, Nig\u00e9ria" },
      { name: "Seconde Vie Mode", location: "Bamako, Mali" },
    ],
    priceRange: [2000, 25000], sizes: ["S","M","L","XL","XXL","3XL"],
    colorSets: [["Noir","Gris"],["Blanc","Beige"],["Bleu","Marine"],["Kaki","Olive"],["Bordeaux","Marron"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat"],
    tags: [["Casual","D\u00e9contract\u00e9"],["Chic","Habill\u00e9"],["Streetwear","Urban"],["Vintage","R\u00e9tro"],["Bureau","Professionnel"]],
  },
  {
    id: "vetements-enfants", category: "V\u00eatements Enfants & B\u00e9b\u00e9",
    subcategories: [
      { name: "B\u00e9b\u00e9 0-2 ans", names: ["Body Coton Bio","Grenouill\u00e8re Pastel","Ensemble Naissance","Barboteuse Wax","Bonnet + Chaussons Set","Robe B\u00e9b\u00e9 Ceremonie","Bavoir + Body Set","Pyjama Velours","Bloomer Floral","Combinaison Pilote"] },
      { name: "Fille 3-14 ans", names: ["Robe Wax Fillette","T-shirt Imprim\u00e9 Fun","Jupe Tutu Rose","Jean Slim Stretch","Ensemble Sport Color\u00e9","Cardigan Maille","Robe Chasuble Denim","Legging Imprim\u00e9","Veste Jean Brod\u00e9e","Combishort \u00c9t\u00e9"] },
      { name: "Gar\u00e7on 3-14 ans", names: ["T-shirt Dinosaure","Jean Slim Gar\u00e7on","Polo Classique","Bermuda Cargo","Sweat Capuche","Chemise \u00c0 Carreaux","Ensemble Jogging","Blouson L\u00e9ger","Pantalon Chino","Gilet Sans Manches"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1761510192987-9cf515022e39?w=800",
      "https://images.unsplash.com/photo-1557503800-1bdcd9acdc67?w=800",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800",
    ],
    brands: ["Petit Bateau","Kiabi","Orchestra","Artisan local","H&M Kids","Zara Kids","Sans marque","Carter's"],
    friperies: [
      { name: "Mini Frip'", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "La Bonne Trouvaille", location: "Lom\u00e9, Togo" },
      { name: "Petit Tr\u00e9sor Abidjan", location: "Abidjan, C\u00f4te d'Ivoire" },
    ],
    priceRange: [1500, 12000], sizes: ["0-3 mois","3-6 mois","6-12 mois","1-2 ans","3-4 ans","5-6 ans","7-8 ans","9-10 ans","11-12 ans","13-14 ans"],
    colorSets: [["Rose","Blanc"],["Bleu","Marine"],["Jaune","Orange"],["Vert","Menthe"],["Multicolore","Wax"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat"],
    tags: [["B\u00e9b\u00e9","Naissance"],["Fille","Princesse"],["Gar\u00e7on","Cool"],["\u00c9cole","Quotidien"],["F\u00eate","C\u00e9r\u00e9monie"]],
  },
  {
    id: "chaussures", category: "Chaussures",
    subcategories: [
      { name: "Sneakers", names: ["Baskets Blanches Classic","Sneakers Plateforme","Running Casual","High-Top Vintage","Slip-On Confort","Sneakers Wax Custom","Dad Shoes Chunky","Baskets R\u00e9tro 90s","Sneakers Lacets Color\u00e9s","Baskets Minimalistes"] },
      { name: "Sandales", names: ["Sandales Plates Cuir","Spartiates Dor\u00e9es","Mules \u00c9t\u00e9","Tongs Confort","Sandales Compens\u00e9es","Claquettes Piscine","Sandales Brides Crois\u00e9es","Nu-pieds Cuir Tress\u00e9","Sandales Plateforme","Mules Plates"] },
      { name: "Talons", names: ["Escarpins Classiques","Talons Bloc Confort","Sandales Talons Hauts","Escarpins Pointe","Talons Carr\u00e9s","Mules Talon","Escarpins Vernis","Sandales Talon Fin","Escarpins Soir\u00e9e","Bottines Talon"] },
      { name: "Boots", names: ["Chelsea Boots","Bottines Western","Boots Motard","Desert Boots Su\u00e8de","Bottines Lacets","Boots Combat","Bottines Chaussette","Chelsea Su\u00e8de","Bottines Zip","Bottes Hautes Cuir"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
      "https://images.unsplash.com/photo-1571192221534-e1c1195e5ef9?w=800",
    ],
    brands: ["Nike","Adidas","Zara","H&M","Artisan local","Converse","Vans","Sans marque","Puma","New Balance"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "Sneaker Spot Lagos", location: "Lagos, Nig\u00e9ria" },
      { name: "La Bonne Trouvaille", location: "Lom\u00e9, Togo" },
    ],
    priceRange: [3000, 35000], sizes: ["36","37","38","39","40","41","42","43","44","45"],
    colorSets: [["Noir"],["Blanc"],["Beige","Camel"],["Rose","Nude"],["Multicolore"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat"],
    tags: [["Sport","Running"],["Casual","Quotidien"],["Chic","Soir\u00e9e"],["Vintage","R\u00e9tro"],["Confort","Marche"]],
  },
  {
    id: "accessoires", category: "Accessoires",
    subcategories: [
      { name: "Bijoux", names: ["Collier Perles","Boucles Or\u00e9es","Bracelet Tress\u00e9","Bague Vintage","Broche R\u00e9tro","Cha\u00eene Cheville","Parure Compl\u00e8te","Pendentif Ethnique","Cr\u00e9oles Larges","Bague Opale"] },
      { name: "Ceintures", names: ["Ceinture Cuir Fine","Ceinture Large Corset","Ceinture Cha\u00eene Or","Ceinture Tress\u00e9e","Ceinture Obi Wax","Ceinture Western","Ceinture \u00c9lastique","Ceinture Double Boucle","Ceinture Clout\u00e9e","Ceinture Satin"] },
      { name: "Lunettes", names: ["Cat-Eye Vintage","Aviator Classique","Rondes R\u00e9tro","Oversize Glamour","Sport Miroir","Papillon Luxe","Wayfarer Noir","Pilote Dor\u00e9","Rectangle Minimaliste","Masque Fashion"] },
      { name: "Montres", names: ["Montre Bracelet Cuir","Montre Dor\u00e9e Classique","Montre Sport Digital","Montre Minimaliste","Montre Vintage Gousset","Montre Bracelet M\u00e9tal","Montre F\u00e9minine Strass","Montre Homme Chrono","Montre Bois Naturel","Montre Connect\u00e9e"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=800",
      "https://images.unsplash.com/photo-1515562141589-67f0d96e2794?w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    ],
    brands: ["Artisan local","Vintage","Michael Kors","Casio","H&M","Sans marque","Fossil","Zara"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "La Bonne Trouvaille", location: "Lom\u00e9, Togo" },
      { name: "Tr\u00e9sor Cach\u00e9", location: "Cotonou, B\u00e9nin" },
    ],
    priceRange: [2000, 45000], sizes: ["Taille unique"],
    colorSets: [["Or","Dor\u00e9"],["Argent","Gris"],["Noir"],["Bronze","Cuivre"],["Multicolore"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat","Vintage authentique"],
    tags: [["Bijou","Parure"],["Accessoire","Mode"],["Vintage","Collector"],["Quotidien","Casual"],["Luxe","Premium"]],
  },
  {
    id: "categories-speciales", category: "Cat\u00e9gories sp\u00e9ciales",
    subcategories: [
      { name: "Vintage Premium", names: ["Veste Levi's 501 1985","Sac Vintage Cuir 70s","Robe R\u00e9tro 60s Psychedelique","Blouson Aviateur WWII","Chemise Hawaïenne 80s","Jupe Pliss\u00e9e Écossaise","Manteau Fourrure Faux Vintage","T-shirt Concert Vintage","Combinaison Jumpsuit 70s","Cardigan Mohair 90s"] },
      { name: "Luxe seconde main", names: ["Sac Designer Auth.","Foulard Soie Luxe","Ceinture Cuir Prestige","Montre Swiss Made","Lunettes Designer","\u00c9charpe Cachemire","Portefeuille Cuir Luxe","Chaussures It. Premium","Blazer Pr\u00eat \u00e0 porter de luxe","Robe Cr\u00e9ateur"] },
      { name: "Streetwear", names: ["Hoodie Oversize Hype","Sneakers Collab","Casquette Snapback","T-shirt Graphic Street","Cargo Pants Urban","Bomber Streetwear","Bucket Hat Trendy","Jogger Tech Wear","Windbreaker N\u00e9on","Sweat Logo Statement"] },
      { name: "Grande taille", names: ["Robe Fluide 2XL-5XL","Pantalon Large Confort","Top Stretch Plus Size","Ensemble Co-ord XXL","Jupe Midi Grande Taille","Blazer Oversize XXL","Jean Stretch Confort","Tunique Longue Ample","Robe Portefeuille Plus","Cardigan Long Maille XXL"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea1c8c6e?w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
      "https://images.unsplash.com/photo-1750438677296-73c5b30c73b1?w=800",
    ],
    brands: ["Vintage Original","Designer Auth.","Supreme","Off-White","Artisan","Sans marque","Nike","Adidas"],
    friperies: [
      { name: "Vintage Queen Abidjan", location: "Abidjan, C\u00f4te d'Ivoire" },
      { name: "Luxe Seconde Main Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
    ],
    priceRange: [5000, 85000], sizes: ["S","M","L","XL","2XL","3XL","4XL","5XL"],
    colorSets: [["Noir","Blanc"],["Multicolore"],["Beige","Marron"],["Bleu","Denim"]],
    conditions: ["Vintage authentique","Comme neuf","Excellent","Tr\u00e8s bon"],
    tags: [["Vintage","Collector"],["Luxe","Designer"],["Streetwear","Hype"],["Grande Taille","Inclusive"]],
  },
  {
    id: "maison-textiles", category: "Maison / Textiles",
    subcategories: [
      { name: "Linge de maison", names: ["Parure de Draps Wax","Housse de Couette Satin","Nappe Brod\u00e9e Festive","Set de Table Wax (x4)","Serviettes de Table (x6)","Taie d'Oreiller Satin","Drap-Housse Coton Bio","Chemin de Table Ankara","Torchons Cuisine Wax","Plaid Coton Tiss\u00e9"] },
      { name: "D\u00e9coration", names: ["Coussin Wax D\u00e9co","Rideau Voilage Blanc","Tapis Kilim Artisan","Pouf Cuir Marocain","Housse Coussin Bogolan","Panier Tress\u00e9 Rangement","Macram\u00e9 Mural Boho","Bougie Artisanale Parfum\u00e9e","Cadre Photo Bois","Vase C\u00e9ramique Artisan"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1768212565424-efa3a3852b81?w=800",
      "https://images.unsplash.com/photo-1642761589121-ec47d4c425ae?w=800",
      "https://images.unsplash.com/photo-1616627577385-5c0c4dab55cd?w=800",
      "https://images.unsplash.com/photo-1556908153-2eb63a132ceb?w=800",
    ],
    brands: ["Artisan local","IKEA","Maison du Monde","Sans marque","Wax Home","Habitat"],
    friperies: [
      { name: "D\u00e9co Frip' Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "La Bonne Trouvaille", location: "Lom\u00e9, Togo" },
    ],
    priceRange: [2000, 35000], sizes: ["Taille unique","40x40 cm","60x60 cm","140x200 cm","240x260 cm"],
    colorSets: [["Multicolore","Wax"],["Blanc","Beige"],["Terracotta","Marron"],["Bleu","Indigo"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon"],
    tags: [["D\u00e9co","Maison"],["Wax","Africain"],["Artisanal","Fait main"],["Linge","Textile"]],
  },
  {
    id: "sacs-bagagerie", category: "Sacs & Bagagerie",
    subcategories: [
      { name: "Sacs \u00e0 main", names: ["Sac Cabas Cuir","Pochette Soir\u00e9e Satin","Sac Bandouli\u00e8re","Mini Sac Cha\u00eene","Sac Seau Cuir","Sac Besace Vintage","Tote Bag Wax XL","Sac Baguette","Sac Hobo Cuir Souple","Clutch Perles"] },
      { name: "Sacs \u00e0 dos", names: ["Sac \u00c0 Dos Cuir","Sac \u00c0 Dos Toile","Mini Sac \u00c0 Dos City","Sac \u00c0 Dos Vintage","Sac \u00c0 Dos Wax","Sac \u00c0 Dos Ordinateur","Sac \u00c0 Dos Randonn\u00e9e","Sac \u00c0 Dos R\u00e9tro","Sac \u00c0 Dos \u00c9cole","Sac \u00c0 Dos Minimaliste"] },
      { name: "Valises & Voyage", names: ["Valise Cabine","Bagage Souple L","Vanity Case","Trousse de Toilette Cuir","Sac de Voyage Weekend","Housse V\u00eatements","Organisateur Valise","Sac Bandouli\u00e8re Voyage","Porte-documents","Sac Sport Compartiment\u00e9"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
      "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=800",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      "https://images.unsplash.com/photo-1706794440955-7f2cbca00bfc?w=800",
    ],
    brands: ["Artisan Cuir Bamako","Vintage","Sans marque","Samsonite","Eastpak","Longchamp","Michael Kors","Kipling"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "Tr\u00e9sor Cach\u00e9", location: "Cotonou, B\u00e9nin" },
    ],
    priceRange: [3000, 55000], sizes: ["Petit","Moyen","Grand","XL"],
    colorSets: [["Noir"],["Cognac","Camel"],["Beige","Cr\u00e8me"],["Bordeaux","Marron"],["Multicolore","Wax"]],
    conditions: ["Comme neuf","Excellent","Tr\u00e8s bon","Bon \u00e9tat"],
    tags: [["Cuir","Artisanal"],["Voyage","Weekend"],["Quotidien","Ville"],["Vintage","R\u00e9tro"],["Luxe","Premium"]],
  },
  {
    id: "divers", category: "Divers",
    subcategories: [
      { name: "Trouvailles rares", names: ["Pi\u00e8ce Collector R\u00e9tro","Article Vintage Unique","Curiosit\u00e9 Mode","Pi\u00e8ce D\u00e9podoir","Trouv\u00e9aille March\u00e9","Pi\u00e8ce Upcycl\u00e9e Art","Textile Ancien Rare","V\u00eatement Customis\u00e9","Objet Mode R\u00e9tro","Accessoire Unique"] },
      { name: "Lots & Packs", names: ["Lot 5 T-shirts Assortis","Pack 3 Jeans","Lot 10 Accessoires","Pack Famille Complet","Lot V\u00eatements Enfants x8","Pack Chaussures x3","Lot Foulards Wax x5","Pack Bureau Homme x4","Lot Robes D'\u00e9t\u00e9 x3","Pack D\u00e9couverte Mix x10"] },
      { name: "Upcycling", names: ["Sac Upcycl\u00e9 Jean","Veste Patchwork Wax","Pochette R\u00e9cup'","Bijou Mat\u00e9riaux Recycl\u00e9s","Coussin Jean Recycl\u00e9","Trousse Wax Upcycl\u00e9e","Ceinture Cuir R\u00e9cup'","Headband Tissu Upcycl\u00e9","Sac \u00c0 Dos Denim R\u00e9cup'","Noeud Papillon R\u00e9cup'"] },
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea1c8c6e?w=800",
      "https://images.unsplash.com/photo-1606053929013-311c13f97b5f?w=800",
      "https://images.unsplash.com/photo-1656911545349-3a775d54f2b0?w=800",
      "https://images.unsplash.com/photo-1768212565424-efa3a3852b81?w=800",
    ],
    brands: ["Artisan Upcycleur","Cr\u00e9ateur local","Sans marque","Vintage","Fait main","Collectif \u00e9co"],
    friperies: [
      { name: "Frip' Chic Dakar", location: "Dakar, S\u00e9n\u00e9gal" },
      { name: "\u00c9co Mode Lom\u00e9", location: "Lom\u00e9, Togo" },
      { name: "Cr\u00e9ateurs Upcycl\u00e9s", location: "Abidjan, C\u00f4te d'Ivoire" },
    ],
    priceRange: [1500, 25000], sizes: ["Taille unique","S","M","L","XL","Lot"],
    colorSets: [["Multicolore"],["Patchwork"],["Denim","Bleu"],["Wax","Color\u00e9"]],
    conditions: ["Comme neuf","Tr\u00e8s bon","Bon \u00e9tat","Vintage authentique"],
    tags: [["Upcycling","\u00c9co"],["Lot","Pack"],["Rare","Collector"],["Fait main","Artisanal"],["Vintage","Unique"]],
  },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateFriperieForCategory(cat: FripCatTemplate, startId: number, count: number): FriperieProduct[] {
  const products: FriperieProduct[] = [];
  for (let i = 0; i < count; i++) {
    const subIdx = i % cat.subcategories.length;
    const sub = cat.subcategories[subIdx];
    const nameIdx = i % sub.names.length;
    const r = seededRandom(startId + i);
    const price = Math.round((cat.priceRange[0] + r * (cat.priceRange[1] - cat.priceRange[0])) / 500) * 500;
    const hasDiscount = r > 0.65;
    const oldPrice = hasDiscount ? Math.round(price * (1.2 + r * 0.3) / 500) * 500 : undefined;
    const brandIdx = Math.floor(seededRandom(startId + i + 99) * cat.brands.length);
    const fripIdx = Math.floor(seededRandom(startId + i + 77) * cat.friperies.length);
    const condIdx = Math.floor(seededRandom(startId + i + 55) * cat.conditions.length);
    const imgIdx = i % cat.images.length;
    const colorIdx = i % cat.colorSets.length;
    const tagIdx = i % cat.tags.length;
    const sizeStart = Math.floor(seededRandom(startId + i + 33) * cat.sizes.length);
    const sizeCount = 1 + Math.floor(seededRandom(startId + i + 22) * 3);
    const sizes: string[] = [];
    for (let s = 0; s < sizeCount; s++) {
      sizes.push(cat.sizes[(sizeStart + s) % cat.sizes.length]);
    }

    products.push({
      id: startId + i,
      name: sub.names[nameIdx],
      category: cat.category,
      subcategory: sub.name,
      price,
      oldPrice,
      condition: cat.conditions[condIdx],
      size: sizes,
      colors: cat.colorSets[colorIdx],
      brand: cat.brands[brandIdx],
      description: `${sub.names[nameIdx]} en ${cat.conditions[condIdx].toLowerCase()}. Pi\u00e8ce de seconde main soigneusement s\u00e9lectionn\u00e9e et v\u00e9rifi\u00e9e par nos experts. Id\u00e9ale pour un style ${cat.tags[tagIdx][0].toLowerCase()}.`,
      image: _fullImg(cat.id, startId, i),
      rating: +(4.3 + seededRandom(startId + i + 11) * 0.7).toFixed(1),
      reviews: Math.floor(5 + seededRandom(startId + i + 44) * 120),
      stock: 1 + Math.floor(seededRandom(startId + i + 66) * 4),
      friperie: cat.friperies[fripIdx].name,
      location: cat.friperies[fripIdx].location,
      tags: cat.tags[tagIdx],
      canBulkOrder: seededRandom(startId + i + 88) > 0.7,
      bulkDiscount: seededRandom(startId + i + 88) > 0.7 ? Math.floor(10 + seededRandom(startId + i + 100) * 15) : undefined,
    });
  }
  return products;
}

// ── Build complet : existants + g\u00e9n\u00e9r\u00e9s pour 100 par cat\u00e9gorie ──
const _cache: Record<string, FriperieProduct[]> = {};

export function getFriperieByCategory(categoryId: string): FriperieProduct[] {
  if (_cache[categoryId]) return _cache[categoryId];

  const cat = FRIP_CATS.find(c => c.id === categoryId);
  if (!cat) return [];

  // R\u00e9cup\u00e9rer les existants
  const existing = allFriperieProducts.filter(p => p.category === cat.category);
  const needed = Math.max(0, 100 - existing.length);
  const startId = 90000 + FRIP_CATS.indexOf(cat) * 1000;
  const generated = generateFriperieForCategory(cat, startId, needed);

  _cache[categoryId] = [...existing, ...generated].slice(0, 100);
  return _cache[categoryId];
}

export function getFriperieProductById(id: number): FriperieProduct | undefined {
  // D'abord dans les existants
  const existing = allFriperieProducts.find(p => p.id === id);
  if (existing) return existing;
  // Puis dans les g\u00e9n\u00e9r\u00e9s
  for (const cat of FRIP_CATS) {
    const products = getFriperieByCategory(cat.id);
    const found = products.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
}

export const friperieCategories = FRIP_CATS.map(c => ({ id: c.id, category: c.category }));
