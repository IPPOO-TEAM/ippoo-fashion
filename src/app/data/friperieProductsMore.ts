// ══════════════════════════════════════════════════════════════════
// Produits Friperie supplémentaires — Catégories manquantes
// Enfants, Beauté Vintage, Maroquinerie, Upcyclé
// ══════════════════════════════════════════════════════════════════
import type { FriperieProduct } from "./friperieProducts";

const friperies = ["Frip' Chic Dakar", "Seconde Vie Abidjan", "Trésors de Mama", "Vintage Lab Lagos", "Éco-Frip' Bamako", "La Bonne Trouvaille"];
const locations = ["Dakar, Sénégal", "Abidjan, Côte d'Ivoire", "Douala, Cameroun", "Lagos, Nigeria", "Bamako, Mali", "Lomé, Togo"];

import { getAfricanImage, type ImageCategory } from "../utils/africanImages";
const _i = (cat: ImageCategory, k: string) => getAfricanImage(cat, `friperieMore-${k}`);
const img = {
  enfantRobe: _i("children","enfantRobe"), enfantGarcon: _i("children","enfantGarcon"),
  enfantBebe: _i("children","enfantBebe"), enfantJeu: _i("children","enfantJeu"),
  enfantSchool: _i("children","enfantSchool"), enfantWax: _i("ankara","enfantWax"),
  sacCuir: _i("bags","sacCuir"), sacBandouliere: _i("bags","sacBandouliere"),
  sacDos: _i("bags","sacDos"), pochette: _i("bags","pochette"),
  sacPaille: _i("bags","sacPaille"), portefeuille: _i("accessories","portefeuille"),
  upcycleJean: _i("fashion","upcycleJean"), upcycleWax: _i("ankara","upcycleWax"),
  upcycleSac: _i("bags","upcycleSac"), upcyclePatch: _i("fashion","upcyclePatch"),
  beauteHuile: _i("beauty","beauteHuile"), beauteSavon: _i("beauty","beauteSavon"),
  beauteParfum: _i("perfume","beauteParfum"), beauteAccessoire: _i("beauty","beauteAccessoire"),
  sportFemme: _i("sport","sportFemme"), sportHomme: _i("sport","sportHomme"),
  sportChaussure: _i("shoes","sportChaussure"),
};

function mk(id: number, name: string, cat: string, sub: string, price: number, cond: FriperieProduct["condition"], size: string[], colors: string[], image: string, tags: string[], extra: Partial<FriperieProduct> = {}): FriperieProduct {
  return {
    id, name, category: cat, subcategory: sub, price, condition: cond, size, colors,
    description: extra.description || `${name}. Pièce soigneusement sélectionnée et vérifiée.`,
    image, rating: +(4.2 + Math.random() * 0.7).toFixed(1), reviews: 8 + Math.floor(Math.random() * 70),
    stock: 1 + Math.floor(Math.random() * 10), friperie: friperies[id % 6], location: locations[id % 6],
    tags, canBulkOrder: id % 3 !== 0, bulkDiscount: [10, 15, 20][id % 3], ...extra,
  };
}

// ══ VÊTEMENTS ENFANTS & BÉBÉ (40) ════════════════════════════════════════
export const vêtementsEnfants: FriperieProduct[] = [
  mk(7001,"Robe Wax Fillette Papillon","Vêtements Enfants & Bébé","Filles 2-8 ans",3500,"Excellent",["2 ans","4 ans","6 ans","8 ans"],["Multicolore"],img.enfantRobe,["Wax","Cérémonie"],{patterns:["Wax"]}),
  mk(7002,"Robe Princesse Tutu Rose","Vêtements Enfants & Bébé","Filles 2-8 ans",4200,"Comme neuf",["3 ans","4 ans","5 ans","6 ans"],["Rose","Blanc"],img.enfantRobe,["Princesse","Fête"]),
  mk(7003,"Ensemble Jupe + Top Ankara","Vêtements Enfants & Bébé","Filles 2-8 ans",5500,"Excellent",["4 ans","6 ans","8 ans"],["Multicolore"],img.enfantRobe,["Ankara","Ensemble"],{patterns:["Ankara"]}),
  mk(7004,"Robe Polo Sport Fillette","Vêtements Enfants & Bébé","Filles 2-8 ans",2800,"Très bon",["3 ans","4 ans","5 ans","6 ans"],["Marine","Rose","Blanc"],img.enfantRobe,["Sport","Casual"]),
  mk(7005,"Robe en Jean Brodée","Vêtements Enfants & Bébé","Filles 2-8 ans",3800,"Excellent",["4 ans","6 ans","8 ans"],["Bleu denim"],img.enfantRobe,["Jean","Brodé"]),
  mk(7006,"Salopette Denim Garçon","Vêtements Enfants & Bébé","Garçons 2-8 ans",4500,"Excellent",["2 ans","4 ans","6 ans"],["Bleu denim"],img.enfantGarcon,["Denim","Casual"]),
  mk(7007,"Polo Wax Col Mandarin Garçon","Vêtements Enfants & Bébé","Garçons 2-8 ans",3200,"Comme neuf",["3 ans","4 ans","6 ans","8 ans"],["Multicolore"],img.enfantGarcon,["Wax","Mandarin"],{patterns:["Wax"]}),
  mk(7008,"Bermuda Chino Garçon","Vêtements Enfants & Bébé","Garçons 2-8 ans",2500,"Excellent",["4 ans","6 ans","8 ans"],["Beige","Marine","Kaki"],img.enfantGarcon,["Chino","Été"]),
  mk(7009,"T-shirt Super-Héros Garçon","Vêtements Enfants & Bébé","Garçons 2-8 ans",1800,"Très bon",["3 ans","4 ans","5 ans","6 ans","8 ans"],["Rouge","Bleu","Noir"],img.enfantGarcon,["Fun","Graphique"]),
  mk(7010,"Costume Wax Garçon Cérémonie","Vêtements Enfants & Bébé","Garçons 2-8 ans",6500,"Comme neuf",["4 ans","6 ans","8 ans"],["Multicolore"],img.enfantGarcon,["Wax","Cérémonie"],{patterns:["Wax"]}),
  mk(7011,"Pyjama Coton Bio Bébé","Vêtements Enfants & Bébé","Bébé 0-2 ans",2200,"Excellent",["3 mois","6 mois","12 mois","18 mois","24 mois"],["Blanc","Rose","Bleu"],img.enfantBebe,["Bio","Confort"]),
  mk(7012,"Grenouillère Étoiles","Vêtements Enfants & Bébé","Bébé 0-2 ans",1800,"Comme neuf",["6 mois","12 mois","18 mois"],["Gris","Blanc"],img.enfantBebe,["Grenouillère","Doux"]),
  mk(7013,"Body Pack x3 Bébé","Vêtements Enfants & Bébé","Bébé 0-2 ans",3500,"Excellent",["3 mois","6 mois","12 mois"],["Blanc","Pastel"],img.enfantBebe,["Pack","Basique"],{oldPrice:5500}),
  mk(7014,"Barboteuse Wax Bébé","Vêtements Enfants & Bébé","Bébé 0-2 ans",2800,"Comme neuf",["6 mois","12 mois","18 mois"],["Multicolore"],img.enfantBebe,["Wax","Adorable"],{patterns:["Wax"]}),
  mk(7015,"Ensemble Salopette Bébé","Vêtements Enfants & Bébé","Bébé 0-2 ans",3200,"Excellent",["6 mois","12 mois","18 mois","24 mois"],["Bleu","Beige"],img.enfantBebe,["Salopette","Chic"]),
  mk(7016,"Ensemble Scolaire Fille","Vêtements Enfants & Bébé","Filles 8-14 ans",5800,"Excellent",["8 ans","10 ans","12 ans","14 ans"],["Marine","Blanc"],img.enfantSchool,["Scolaire","Uniforme"]),
  mk(7017,"Jupe Plissée École","Vêtements Enfants & Bébé","Filles 8-14 ans",3200,"Très bon",["8 ans","10 ans","12 ans"],["Marine","Gris"],img.enfantSchool,["École","Plissée"]),
  mk(7018,"Robe Ado Casual Tendance","Vêtements Enfants & Bébé","Filles 8-14 ans",4500,"Comme neuf",["10 ans","12 ans","14 ans"],["Noir","Rose","Vert"],img.enfantSchool,["Ado","Tendance"]),
  mk(7019,"Sweat à Capuche Fille Ado","Vêtements Enfants & Bébé","Filles 8-14 ans",3800,"Excellent",["10 ans","12 ans","14 ans"],["Rose","Gris","Noir"],img.enfantSchool,["Hoodie","Confort"]),
  mk(7020,"Jean Slim Fille Ado","Vêtements Enfants & Bébé","Filles 8-14 ans",4200,"Excellent",["10 ans","12 ans","14 ans"],["Bleu","Noir"],img.enfantSchool,["Jean","Slim"]),
  mk(7021,"Jean Cargo Garçon Ado","Vêtements Enfants & Bébé","Garçons 8-14 ans",4500,"Excellent",["10 ans","12 ans","14 ans"],["Kaki","Noir","Beige"],img.enfantGarcon,["Cargo","Street"]),
  mk(7022,"Survêtement Complet Garçon","Vêtements Enfants & Bébé","Garçons 8-14 ans",5200,"Très bon",["10 ans","12 ans","14 ans"],["Noir","Marine"],img.enfantGarcon,["Sport","Survêtement"]),
  mk(7023,"Chemise Wax Ado Garçon","Vêtements Enfants & Bébé","Garçons 8-14 ans",4800,"Comme neuf",["10 ans","12 ans","14 ans"],["Multicolore"],img.enfantGarcon,["Wax","Ado"],{patterns:["Wax"]}),
  mk(7024,"Veste Denim Garçon","Vêtements Enfants & Bébé","Garçons 8-14 ans",5500,"Excellent",["10 ans","12 ans","14 ans"],["Bleu denim","Noir"],img.enfantGarcon,["Denim","Cool"]),
  mk(7025,"T-shirt Graphique Ado Garçon","Vêtements Enfants & Bébé","Garçons 8-14 ans",2200,"Bon état",["10 ans","12 ans","14 ans"],["Noir","Blanc","Gris"],img.enfantGarcon,["Graphique","Urban"]),
  mk(7026,"Blouson Coupe-Vent Enfant","Vêtements Enfants & Bébé","Filles 2-8 ans",4800,"Excellent",["4 ans","6 ans","8 ans"],["Rose","Marine","Rouge"],img.enfantJeu,["Coupe-vent","Pluie"]),
  mk(7027,"Lot 3 T-shirts Enfant","Vêtements Enfants & Bébé","Garçons 2-8 ans",3200,"Très bon",["4 ans","6 ans","8 ans"],["Multicolore"],img.enfantGarcon,["Lot","Basique"],{oldPrice:5000}),
  mk(7028,"Robe de Cérémonie Fillette","Vêtements Enfants & Bébé","Filles 2-8 ans",6800,"Comme neuf",["4 ans","6 ans","8 ans"],["Blanc","Rose","Doré"],img.enfantRobe,["Cérémonie","Mariage"]),
  mk(7029,"Ensemble Pagne Bébé Mixte","Vêtements Enfants & Bébé","Bébé 0-2 ans",4200,"Excellent",["6 mois","12 mois","18 mois"],["Multicolore"],img.enfantBebe,["Pagne","Unisex"],{patterns:["Wax"]}),
  mk(7030,"Short de Bain Garçon","Vêtements Enfants & Bébé","Garçons 2-8 ans",2200,"Comme neuf",["3 ans","4 ans","6 ans","8 ans"],["Bleu","Rouge","Vert"],img.enfantGarcon,["Bain","Été"]),
  mk(7031,"Legging Imprimé Fille","Vêtements Enfants & Bébé","Filles 8-14 ans",2500,"Excellent",["8 ans","10 ans","12 ans"],["Noir","Rose","Multicolore"],img.enfantSchool,["Legging","Confort"]),
  mk(7032,"Doudoune Légère Enfant","Vêtements Enfants & Bébé","Garçons 8-14 ans",5800,"Excellent",["8 ans","10 ans","12 ans","14 ans"],["Marine","Noir","Rouge"],img.enfantGarcon,["Doudoune","Hiver"]),
  mk(7033,"Robe Ankara Ado Fille","Vêtements Enfants & Bébé","Filles 8-14 ans",5500,"Comme neuf",["10 ans","12 ans","14 ans"],["Multicolore"],img.enfantSchool,["Ankara","Cérémonie"],{patterns:["Ankara"]}),
  mk(7034,"Pantalon Jogging Enfant","Vêtements Enfants & Bébé","Garçons 2-8 ans",2800,"Bon état",["4 ans","6 ans","8 ans"],["Gris","Noir","Marine"],img.enfantGarcon,["Jogging","Confort"]),
  mk(7035,"Cardigan Maille Fille","Vêtements Enfants & Bébé","Filles 2-8 ans",3500,"Excellent",["4 ans","6 ans","8 ans"],["Rose","Blanc","Crème"],img.enfantRobe,["Maille","Doux"]),
  mk(7036,"Polo Uniforme Scolaire","Vêtements Enfants & Bébé","Garçons 8-14 ans",2200,"Très bon",["8 ans","10 ans","12 ans","14 ans"],["Blanc","Marine"],img.enfantSchool,["Uniforme","École"]),
  mk(7037,"Robe d'Été Fleurie Fille","Vêtements Enfants & Bébé","Filles 2-8 ans",3200,"Excellent",["3 ans","4 ans","6 ans","8 ans"],["Multicolore"],img.enfantRobe,["Fleurie","Été"],{patterns:["Floral"]}),
  mk(7038,"Veste Polaire Bébé","Vêtements Enfants & Bébé","Bébé 0-2 ans",2800,"Comme neuf",["6 mois","12 mois","18 mois","24 mois"],["Beige","Rose","Bleu"],img.enfantBebe,["Polaire","Chaud"]),
  mk(7039,"Combinaison Pluie Enfant","Vêtements Enfants & Bébé","Garçons 2-8 ans",4500,"Excellent",["3 ans","4 ans","6 ans"],["Jaune","Bleu","Rouge"],img.enfantJeu,["Pluie","Pratique"]),
  mk(7040,"Ensemble Coordonné Fille","Vêtements Enfants & Bébé","Filles 8-14 ans",5200,"Comme neuf",["10 ans","12 ans","14 ans"],["Pastel","Blanc"],img.enfantSchool,["Coordonné","Chic"]),
];

// ══ SACS & BAGAGERIE (25) ═════════════════════════════════════════════
export const maroquinerieProducts: FriperieProduct[] = [
  mk(8001,"Sac Cabas Cuir Véritable","Sacs & Bagagerie","Sacs à main",12500,"Excellent",["Unique"],["Marron","Noir","Cognac"],img.sacCuir,["Cuir","Grand format"],{oldPrice:22000}),
  mk(8002,"Sac Bandoulière Wax & Cuir","Sacs & Bagagerie","Sacs à main",8500,"Comme neuf",["Unique"],["Multicolore"],img.sacBandouliere,["Wax","Mixte"],{patterns:["Wax"]}),
  mk(8003,"Pochette de Soirée Velours","Sacs & Bagagerie","Pochettes",5800,"Excellent",["Unique"],["Bordeaux","Noir","Émeraude"],img.pochette,["Velours","Soirée"]),
  mk(8004,"Sac à Dos Cuir Artisanal","Sacs & Bagagerie","Sacs à dos",9800,"Excellent",["Unique"],["Marron","Noir"],img.sacDos,["Artisanal","Quotidien"]),
  mk(8005,"Mini Bag Chaîne Dorée","Sacs & Bagagerie","Sacs à main",6200,"Comme neuf",["Unique"],["Noir","Rouge","Blanc"],img.sacCuir,["Mini","Tendance"]),
  mk(8006,"Sac Panier Paille Tressé","Sacs & Bagagerie","Paniers & Totes",4500,"Excellent",["Unique"],["Naturel","Multicolore"],img.sacPaille,["Paille","Plage"]),
  mk(8007,"Tote Bag Cuir Souple","Sacs & Bagagerie","Paniers & Totes",7800,"Très bon",["Unique"],["Camel","Noir"],img.sacCuir,["Tote","Bureau"]),
  mk(8008,"Portefeuille Cuir Long","Sacs & Bagagerie","Petite maroquinerie",4200,"Excellent",["Unique"],["Noir","Marron","Bordeaux"],img.portefeuille,["Portefeuille","Cuir"]),
  mk(8009,"Porte-Cartes Minimaliste","Sacs & Bagagerie","Petite maroquinerie",2500,"Comme neuf",["Unique"],["Noir","Cognac"],img.portefeuille,["Porte-cartes","Slim"]),
  mk(8010,"Sac Seau Cuir Franges","Sacs & Bagagerie","Sacs à main",9200,"Excellent",["Unique"],["Cognac","Noir"],img.sacCuir,["Seau","Franges"]),
  mk(8011,"Sacoche Homme Cuir","Sacs & Bagagerie","Sacoches Homme",6800,"Excellent",["Unique"],["Noir","Marron"],img.sacBandouliere,["Homme","Business"]),
  mk(8012,"Besace Cuir Vintage","Sacs & Bagagerie","Sacoches Homme",7500,"Vintage authentique",["Unique"],["Cognac"],img.sacBandouliere,["Besace","Vintage"],{era:"Années 1990"}),
  mk(8013,"Sac Banane Cuir","Sacs & Bagagerie","Sacoches Homme",4500,"Comme neuf",["Unique"],["Noir","Kaki","Marron"],img.sacDos,["Banane","Street"]),
  mk(8014,"Pochette Wax Zip","Sacs & Bagagerie","Pochettes",3500,"Excellent",["Unique"],["Multicolore"],img.pochette,["Wax","Pratique"],{patterns:["Wax"]}),
  mk(8015,"Sac Voyage Weekend Cuir","Sacs & Bagagerie","Sacs de voyage",15800,"Excellent",["Unique"],["Marron","Noir"],img.sacCuir,["Voyage","Weekend"],{oldPrice:28000}),
  mk(8016,"Sac Reporter Toile & Cuir","Sacs & Bagagerie","Sacoches Homme",5800,"Très bon",["Unique"],["Kaki","Noir"],img.sacBandouliere,["Reporter","Casual"]),
  mk(8017,"Clutch Perles Africaines","Sacs & Bagagerie","Pochettes",7200,"Comme neuf",["Unique"],["Multicolore"],img.pochette,["Perles","Artisanal"]),
  mk(8018,"Sac Hobo Cuir Souple","Sacs & Bagagerie","Sacs à main",8800,"Excellent",["Unique"],["Noir","Camel","Bordeaux"],img.sacCuir,["Hobo","Tendance"]),
  mk(8019,"Trousse de Toilette Cuir","Sacs & Bagagerie","Petite maroquinerie",3800,"Excellent",["Unique"],["Marron","Noir"],img.portefeuille,["Trousse","Voyage"]),
  mk(8020,"Sac Cabas Paille XXL","Sacs & Bagagerie","Paniers & Totes",5500,"Comme neuf",["Unique"],["Naturel"],img.sacPaille,["Cabas","Marché"]),
  mk(8021,"Pochette iPad Cuir","Sacs & Bagagerie","Petite maroquinerie",5200,"Excellent",["Unique"],["Noir","Cognac"],img.portefeuille,["iPad","Protection"]),
  mk(8022,"Sac Besace Wax Premium","Sacs & Bagagerie","Sacs à main",9500,"Comme neuf",["Unique"],["Multicolore"],img.sacBandouliere,["Wax","Premium"],{patterns:["Wax"],oldPrice:16000}),
  mk(8023,"Porte-Monnaie Cuir Tressé","Sacs & Bagagerie","Petite maroquinerie",2200,"Excellent",["Unique"],["Marron","Noir"],img.portefeuille,["Tressé","Compact"]),
  mk(8024,"Sac Shopping Toile Wax","Sacs & Bagagerie","Paniers & Totes",3500,"Excellent",["Unique"],["Multicolore"],img.sacPaille,["Shopping","Eco"],{patterns:["Wax"]}),
  mk(8025,"Mallette Vintage Cuir","Sacs & Bagagerie","Sacs de voyage",18500,"Vintage authentique",["Unique"],["Marron"],img.sacCuir,["Mallette","Collector"],{era:"Années 1970",oldPrice:35000}),
];

// ══ DIVERS (25) ═════════════════════════════════════
export const upcycleProducts: FriperieProduct[] = [
  mk(9001,"Veste Jean Customisée Wax","Divers","Vestes & Blousons",12500,"Comme neuf",["S","M","L"],["Bleu","Multicolore"],img.upcycleJean,["Custom","Wax","Unique"],{patterns:["Wax","Patchwork"]}),
  mk(9002,"Sac Patchwork Wax Recyclé","Divers","Sacs & Accessoires",6800,"Comme neuf",["Unique"],["Multicolore"],img.upcycleSac,["Patchwork","Éco"],{patterns:["Wax"]}),
  mk(9003,"Jupe Midi Jean Recomposée","Divers","Jupes & Robes",7500,"Comme neuf",["S","M","L"],["Bleu denim","Multicolore"],img.upcycleJean,["Denim","Recomposé"]),
  mk(9004,"Bomber Wax Patchwork","Divers","Vestes & Blousons",15800,"Comme neuf",["M","L"],["Multicolore"],img.upcyclePatch,["Bomber","Pièce unique"],{patterns:["Wax","Patchwork"]}),
  mk(9005,"Top Crop Tie-Dye Artisanal","Divers","Tops & T-shirts",4200,"Comme neuf",["S","M","L"],["Multicolore"],img.upcycleWax,["Tie-dye","Fait main"]),
  mk(9006,"Pantalon Cargo Patchwork","Divers","Pantalons",9800,"Comme neuf",["M","L"],["Multicolore"],img.upcycleJean,["Cargo","Patchwork"],{patterns:["Patchwork"]}),
  mk(9007,"Robe Longue Wax Recomposée","Divers","Jupes & Robes",11500,"Comme neuf",["S","M"],["Multicolore"],img.upcycleWax,["Wax","Longue","Unique"],{patterns:["Wax"]}),
  mk(9008,"Pochette Jean Recyclée","Divers","Sacs & Accessoires",3500,"Comme neuf",["Unique"],["Bleu denim"],img.upcycleSac,["Jean","Recyclé"]),
  mk(9009,"Chemise Oversize Tie-Dye","Divers","Tops & T-shirts",5800,"Comme neuf",["M","L","XL"],["Multicolore"],img.upcycleWax,["Oversize","Artisanal"]),
  mk(9010,"Veste Militaire Customisée","Divers","Vestes & Blousons",13500,"Comme neuf",["M","L"],["Kaki","Multicolore"],img.upcyclePatch,["Militaire","Broderie"],{patterns:["Broderie"]}),
  mk(9011,"Short Jean Rebrodé","Divers","Pantalons",5200,"Comme neuf",["S","M","L"],["Bleu denim"],img.upcycleJean,["Short","Brodé"]),
  mk(9012,"Tote Bag Wax Artisanal","Divers","Sacs & Accessoires",4200,"Comme neuf",["Unique"],["Multicolore"],img.upcycleSac,["Tote","Artisanal"],{patterns:["Wax"]}),
  mk(9013,"Robe Chemise Patchwork","Divers","Jupes & Robes",10500,"Comme neuf",["S","M","L"],["Multicolore"],img.upcycleWax,["Chemise","Patchwork"],{patterns:["Patchwork"]}),
  mk(9014,"Gilet Sans Manche Custom","Divers","Vestes & Blousons",7800,"Comme neuf",["M","L"],["Multicolore"],img.upcyclePatch,["Gilet","Statement"]),
  mk(9015,"Bandeau Headwrap Upcyclé","Divers","Sacs & Accessoires",2500,"Comme neuf",["Unique"],["Multicolore"],img.upcycleWax,["Headwrap","Eco"],{patterns:["Wax"]}),
  mk(9016,"Jean Bootcut Peint Main","Divers","Pantalons",8500,"Comme neuf",["M","L"],["Bleu","Multicolore"],img.upcycleJean,["Peint","Artiste"]),
  mk(9017,"Kimono Wax Upcyclé","Divers","Jupes & Robes",9800,"Comme neuf",["Unique"],["Multicolore"],img.upcycleWax,["Kimono","Luxe"],{patterns:["Wax"]}),
  mk(9018,"Ceinture Tressée Wax","Divers","Sacs & Accessoires",3200,"Comme neuf",["Unique"],["Multicolore"],img.upcycleSac,["Ceinture","Tressée"],{patterns:["Wax"]}),
  mk(9019,"Blazer Patchwork Élégant","Divers","Vestes & Blousons",14500,"Comme neuf",["M","L"],["Multicolore"],img.upcyclePatch,["Blazer","Élégant"],{patterns:["Patchwork"]}),
  mk(9020,"Sac Banane Wax Recyclé","Divers","Sacs & Accessoires",4800,"Comme neuf",["Unique"],["Multicolore"],img.upcycleSac,["Banane","Street"],{patterns:["Wax"]}),
  mk(9021,"Combinaison Denim Custom","Divers","Jupes & Robes",12800,"Comme neuf",["S","M"],["Bleu denim","Multicolore"],img.upcycleJean,["Combinaison","Custom"]),
  mk(9022,"Chapeau Bob Wax Upcyclé","Divers","Sacs & Accessoires",3800,"Comme neuf",["Unique"],["Multicolore"],img.upcycleWax,["Bob","Unique"],{patterns:["Wax"]}),
  mk(9023,"Veste Teddy Rebrodée","Divers","Vestes & Blousons",11500,"Comme neuf",["M","L"],["Marine","Crème","Multicolore"],img.upcyclePatch,["Teddy","Broderie"]),
  mk(9024,"Sarouel Wax Artisanal","Divers","Pantalons",6500,"Comme neuf",["S","M","L"],["Multicolore"],img.upcycleWax,["Sarouel","Confort"],{patterns:["Wax"]}),
  mk(9025,"Ensemble Crop + Jupe Upcyclé","Divers","Jupes & Robes",13200,"Comme neuf",["S","M"],["Multicolore"],img.upcycleWax,["Ensemble","Festival"],{patterns:["Wax","Patchwork"]}),
];

// ══ SPORT & ACTIVEWEAR (25) ══════════════════════════════════════
export const sportProducts: FriperieProduct[] = [
  mk(10001,"Legging Sport Femme Nike","Sport & Activewear","Femme Sport",4500,"Excellent",["S","M","L"],["Noir","Gris"],img.sportFemme,["Nike","Running"],{brand:"Nike"}),
  mk(10002,"Brassière Sport Adidas","Sport & Activewear","Femme Sport",3200,"Comme neuf",["S","M","L"],["Noir","Rose","Blanc"],img.sportFemme,["Adidas","Training"],{brand:"Adidas"}),
  mk(10003,"Short Running Femme","Sport & Activewear","Femme Sport",2800,"Excellent",["S","M","L"],["Noir","Marine"],img.sportFemme,["Running","Léger"]),
  mk(10004,"Tank Top Yoga","Sport & Activewear","Femme Sport",2500,"Comme neuf",["S","M","L"],["Blanc","Gris","Rose"],img.sportFemme,["Yoga","Respirant"]),
  mk(10005,"Ensemble Training Complet Femme","Sport & Activewear","Femme Sport",7500,"Excellent",["S","M","L"],["Noir","Bordeaux"],img.sportFemme,["Ensemble","Gym"],{oldPrice:12000}),
  mk(10006,"T-shirt Sport Dry Fit Homme","Sport & Activewear","Homme Sport",2800,"Excellent",["M","L","XL"],["Noir","Gris","Marine"],img.sportHomme,["Dry Fit","Running"]),
  mk(10007,"Short Foot Rétro","Sport & Activewear","Homme Sport",3500,"Vintage authentique",["M","L"],["Rouge","Blanc"],img.sportHomme,["Football","Rétro"],{era:"Années 1990"}),
  mk(10008,"Survêtement Adidas Vintage","Sport & Activewear","Homme Sport",8500,"Vintage authentique",["M","L"],["Marine","Blanc"],img.sportHomme,["Adidas","Classic"],{brand:"Adidas",era:"Années 2000",oldPrice:15000}),
  mk(10009,"Tank Top Gym Homme","Sport & Activewear","Homme Sport",2200,"Excellent",["M","L","XL"],["Noir","Gris"],img.sportHomme,["Gym","Musculation"]),
  mk(10010,"Jogging Nike Tech Fleece","Sport & Activewear","Homme Sport",6800,"Très bon",["M","L"],["Noir","Gris chiné"],img.sportHomme,["Nike","Tech"],{brand:"Nike"}),
  mk(10011,"Sneakers Running Nike Pegasus","Sport & Activewear","Chaussures Sport",7500,"Très bon",["40","41","42","43"],["Noir","Blanc"],img.sportChaussure,["Nike","Running"],{brand:"Nike",oldPrice:13000}),
  mk(10012,"Sneakers Training Adidas","Sport & Activewear","Chaussures Sport",6200,"Excellent",["39","40","41","42"],["Blanc","Noir"],img.sportChaussure,["Adidas","Cross-training"],{brand:"Adidas"}),
  mk(10013,"Baskets Football Salle","Sport & Activewear","Chaussures Sport",5500,"Comme neuf",["40","41","42","43","44"],["Noir","Orange"],img.sportChaussure,["Futsal","Indoor"]),
  mk(10014,"Chaussures Trail","Sport & Activewear","Chaussures Sport",8200,"Excellent",["41","42","43"],["Gris","Vert"],img.sportChaussure,["Trail","Outdoor"]),
  mk(10015,"Sandales Sport Teva","Sport & Activewear","Chaussures Sport",4500,"Très bon",["39","40","41","42"],["Noir","Kaki"],img.sportChaussure,["Teva","Randonnée"],{brand:"Teva"}),
  mk(10016,"Veste Coupe-Vent Running","Sport & Activewear","Homme Sport",5500,"Excellent",["M","L","XL"],["Noir","Jaune fluo"],img.sportHomme,["Coupe-vent","Réfléchissant"]),
  mk(10017,"Legging 7/8 Yoga Femme","Sport & Activewear","Femme Sport",3800,"Comme neuf",["S","M","L"],["Kaki","Noir","Bordeaux"],img.sportFemme,["Yoga","7/8"]),
  mk(10018,"Hoodie Sport Oversize Femme","Sport & Activewear","Femme Sport",4200,"Excellent",["M","L"],["Gris chiné","Noir"],img.sportFemme,["Oversize","Post-workout"]),
  mk(10019,"Maillot de Bain Sport Femme","Sport & Activewear","Femme Sport",3500,"Comme neuf",["S","M","L"],["Noir","Marine","Rouge"],img.sportFemme,["Natation","Pro"]),
  mk(10020,"Sweat Zip Demi-Fermeture Homme","Sport & Activewear","Homme Sport",4800,"Excellent",["M","L","XL"],["Noir","Marine","Gris"],img.sportHomme,["Demi-zip","Running"]),
  mk(10021,"Sac de Sport Vintage","Sport & Activewear","Accessoires Sport",4200,"Très bon",["Unique"],["Noir","Marine"],img.sacDos,["Sac","Gym"]),
  mk(10022,"Casquette Running","Sport & Activewear","Accessoires Sport",2200,"Comme neuf",["Unique"],["Noir","Blanc","Marine"],img.sportHomme,["Casquette","UV"]),
  mk(10023,"Lot 5 Chaussettes Sport","Sport & Activewear","Accessoires Sport",2800,"Excellent",["39-42","42-45"],["Blanc","Noir"],img.sportHomme,["Lot","Chaussettes"],{oldPrice:4500}),
  mk(10024,"Bandeau Sport Headband","Sport & Activewear","Accessoires Sport",1500,"Comme neuf",["Unique"],["Noir","Rose","Blanc"],img.sportFemme,["Bandeau","Absorbant"]),
  mk(10025,"Gourde Sport Réutilisable","Sport & Activewear","Accessoires Sport",2500,"Comme neuf",["Unique"],["Noir","Vert","Bleu"],img.sportHomme,["Gourde","Eco"]),
];

// ══ MAISON / TEXTILES (20) ═══════════════════════════════════════
const imgMaison = {
  drap: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
  rideau: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
  nappe: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800",
  serviette: "https://images.unsplash.com/photo-1600369672770-985fd30004eb?w=800",
  plaid: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
  deco: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800",
};

export const maisonTextiles: FriperieProduct[] = [
  mk(11001,"Parure de Draps en Coton Égyptien","Maison / Textiles","Draps",12500,"Excellent",["Double"],["Blanc","Ivoire"],imgMaison.drap,["Coton","Luxe"],{oldPrice:22000}),
  mk(11002,"Drap Housse Jersey Bio","Maison / Textiles","Draps",5800,"Comme neuf",["140x190","160x200"],["Gris","Blanc","Taupe"],imgMaison.drap,["Bio","Jersey"]),
  mk(11003,"Taie d'Oreiller en Soie","Maison / Textiles","Draps",4500,"Excellent",["50x70"],["Champagne","Blanc","Rose"],imgMaison.drap,["Soie","Beauté"]),
  mk(11004,"Rideaux Lin Naturel (paire)","Maison / Textiles","Rideaux",9800,"Excellent",["140x260"],["Beige","Blanc","Gris"],imgMaison.rideau,["Lin","Naturel"],{oldPrice:18000}),
  mk(11005,"Voilages Brodés Blancs","Maison / Textiles","Rideaux",6500,"Très bon",["140x240"],["Blanc"],imgMaison.rideau,["Broderie","Léger"]),
  mk(11006,"Rideaux Occultants Velours","Maison / Textiles","Rideaux",11500,"Comme neuf",["140x260"],["Bordeaux","Marine","Vert"],imgMaison.rideau,["Velours","Occultant"]),
  mk(11007,"Nappe en Wax Rectangulaire","Maison / Textiles","Nappes",7200,"Excellent",["150x250"],["Multicolore"],imgMaison.nappe,["Wax","Africain"],{patterns:["Wax"]}),
  mk(11008,"Nappe Blanche Damassée","Maison / Textiles","Nappes",8500,"Excellent",["180x300"],["Blanc"],imgMaison.nappe,["Damassé","Cérémonie"],{oldPrice:15000}),
  mk(11009,"Set de Table en Raphia (lot de 6)","Maison / Textiles","Nappes",4200,"Comme neuf",["Unique"],["Naturel","Noir"],imgMaison.nappe,["Raphia","Artisanal"]),
  mk(11010,"Lot 6 Serviettes Éponge Premium","Maison / Textiles","Serviettes",6800,"Excellent",["50x100"],["Blanc","Gris","Beige"],imgMaison.serviette,["Éponge","Premium"],{oldPrice:12000}),
  mk(11011,"Drap de Bain XXL Coton","Maison / Textiles","Serviettes",4500,"Très bon",["100x150"],["Blanc","Turquoise"],imgMaison.serviette,["XXL","Plage"]),
  mk(11012,"Serviettes de Table en Lin (lot de 8)","Maison / Textiles","Serviettes",5200,"Comme neuf",["45x45"],["Beige","Gris","Blanc"],imgMaison.serviette,["Lin","Élégant"]),
  mk(11013,"Plaid en Laine Mérinos","Maison / Textiles","Couvertures / Plaids",14500,"Excellent",["130x180"],["Camel","Gris","Crème"],imgMaison.plaid,["Mérinos","Luxe"],{oldPrice:25000}),
  mk(11014,"Couverture Wax Patchwork","Maison / Textiles","Couvertures / Plaids",18500,"Comme neuf",["180x220"],["Multicolore"],imgMaison.plaid,["Wax","Patchwork","Unique"],{patterns:["Wax","Patchwork"]}),
  mk(11015,"Plaid Polaire Doux","Maison / Textiles","Couvertures / Plaids",3800,"Excellent",["150x200"],["Bordeaux","Marine","Gris"],imgMaison.plaid,["Polaire","Confort"]),
  mk(11016,"Coussin Décoratif Wax (lot de 2)","Maison / Textiles","Décorations diverses",5500,"Comme neuf",["45x45"],["Multicolore"],imgMaison.deco,["Wax","Déco"],{patterns:["Wax"]}),
  mk(11017,"Tapis Kilim Berbère Vintage","Maison / Textiles","Décorations diverses",22000,"Vintage authentique",["120x180"],["Rouge","Noir","Beige"],imgMaison.deco,["Kilim","Berbère","Collector"],{era:"Années 1970",oldPrice:38000}),
  mk(11018,"Chemin de Table en Bogolan","Maison / Textiles","Décorations diverses",6800,"Excellent",["40x150"],["Noir","Marron","Blanc"],imgMaison.deco,["Bogolan","Mali","Artisanal"]),
  mk(11019,"Panier Tressé Décoratif","Maison / Textiles","Décorations diverses",4200,"Très bon",["Ø 30cm"],["Naturel","Noir"],imgMaison.deco,["Panier","Tressé","Rangement"]),
  mk(11020,"Housse de Couette Imprimée Africaine","Maison / Textiles","Draps",9800,"Comme neuf",["200x200","240x220"],["Multicolore"],imgMaison.drap,["Afrique","Imprimé"],{patterns:["Africain"]}),
];