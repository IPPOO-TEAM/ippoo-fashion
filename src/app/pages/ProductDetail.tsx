import React from "react";
import { useParams, Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, Heart, ShoppingBag, Share2, Truck, Shield, RotateCcw, ChevronRight, Minus, Plus, Check, ChevronLeft, ChevronDown, X } from "lucide-react";
import { ProductsSection, type Product } from "../components/ProductsSection";
import { pickImage, pickGallery, type ImageCategory } from "../data/images";
import { SEO, productJsonLd } from "../components/SEO";
import { useCart, toCartProduct } from "../components/CartContext";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// Extended product data with full details
const _allProductsRaw: (Omit<Product, "image"> & {
  description: string;
  details: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  composition?: string;
  delivery: string;
  category: string;
  gallery?: string[];
})[] = [
  {
    id: 1, name: "Robe Ankara Structuree", brand: "Maison Loza", price: 45000, oldPrice: 58000, rating: 4.9, reviews: 134,
    badge: "-22%", badgeColor: "#EF4444", link: "/produit/1",
    description: "Sublimez votre silhouette avec cette robe ankara aux coupes architecturales. Realisee a la main dans un atelier de Lagos, elle allie imprime wax traditionnel et design contemporain. Parfaite pour les evenements et les soirees, elle se porte avec des accessoires dores pour un effet spectaculaire.",
    details: ["Coupe structuree epaules marquees", "Fermeture eclair invisible au dos", "Doublure interieure en coton bio", "Imprime wax hollandais authentique"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Terracotta", hex: "#B86B5A" }, { name: "Indigo", hex: "#1E3A5F" }, { name: "Or", hex: "#D4B68A" }],
    composition: "100% coton wax hollandais, doublure coton bio",
    delivery: "Livraison 3-5 jours ouvrables",
    category: "Mode",
  },
  {
    id: 2, name: "Serum Eclat Vitamine C", brand: "Naya Cosmetics", price: 18500, oldPrice: 24000, rating: 4.8, reviews: 127,
    badge: "Best-seller", badgeColor: "#F97316", link: "/produit/2",
    description: "Ce serum concentre en Vitamine C pure a 15% illumine le teint, attenue les taches brunes et protege contre le stress oxydatif. Formule avec des ingredients naturels africains (huile de baobab et extrait de moringa) pour une peau eclatante et unifiee.",
    details: ["15% Vitamine C pure stabilisee", "Enrichi en huile de baobab bio", "Texture legere non grasse", "Convient a toutes les peaux"],
    composition: "Eau, Acide ascorbique, Huile de baobab, Extrait de moringa, Vitamine E",
    delivery: "Livraison 2-4 jours ouvrables",
    category: "Cosmetique",
  },
  {
    id: 3, name: "Boucles d'oreilles Soleil d'Or", brand: "Gold Heritage", price: 35000, rating: 4.9, reviews: 78,
    badge: "Coup de coeur", badgeColor: "#E91E8C", link: "/produit/3",
    description: "Ces boucles d'oreilles statement s'inspirent des motifs solaires Ashanti. Realisees a la main par des artisans ghaneens, elles apportent une touche d'eclat a n'importe quelle tenue. Le plaquage or 18 carats garantit un eclat durable.",
    details: ["Plaquage or 18 carats", "Motifs solaires Ashanti faits main", "Fermoir poussette securise", "Livrees dans un ecrin en cuir"],
    colors: [{ name: "Or", hex: "#D4A017" }, { name: "Or rose", hex: "#B76E79" }],
    composition: "Laiton plaque or 18 carats",
    delivery: "Livraison 3-5 jours ouvrables",
    category: "Accessoires",
  },
  {
    id: 4, name: "Beurre de Karite Pur Ghana", brand: "Mama Africa Beauty", price: 8900, rating: 4.9, reviews: 203,
    badge: "Bio", badgeColor: "#10B981", link: "/produit/4",
    description: "Beurre de karite brut non raffine, recolte et prepare de maniere traditionnelle par des cooperatives de femmes au Ghana. Riche en vitamines A, E et F, il nourrit en profondeur la peau et les cheveux. Un incontournable multi-usage 100% naturel.",
    details: ["100% pur et non raffine", "Issu du commerce equitable", "Multi-usage : peau, cheveux, ongles", "Sans additif ni conservateur"],
    composition: "100% Butyrospermum parkii (beurre de karite)",
    delivery: "Livraison 2-3 jours ouvrables",
    category: "Cosmetique",
  },
  {
    id: 5, name: "Sac en cuir tresse Sahel", brand: "Atelier Cuir Bamako", price: 48000, oldPrice: 62000, rating: 4.8, reviews: 145,
    badge: "Artisanal", badgeColor: "#F97316", link: "/produit/5",
    description: "Ce sac en cuir tresse a la main par des maitres artisans de Bamako incarne le luxe artisanal africain. Cuir pleine fleur tanne vegetalement, tressage traditionnel Sahelien et finitions soignees. Un compagnon elegant pour toutes les occasions.",
    details: ["Cuir pleine fleur tannage vegetal", "Tressage Sahelien fait main", "Poche interieure zippee", "Bandouliere ajustable amovible"],
    colors: [{ name: "Cognac", hex: "#8B4513" }, { name: "Noir", hex: "#1A1A1A" }, { name: "Sable", hex: "#D4B68A" }],
    composition: "Cuir de vachette pleine fleur, doublure coton",
    delivery: "Livraison 4-7 jours ouvrables (fabrication artisanale)",
    category: "Accessoires",
  },
  {
    id: 6, name: "Palette Ombres Terre d'Afrique", brand: "Naya Beauty", price: 22500, rating: 4.9, reviews: 189,
    badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/6",
    description: "12 teintes inspirees des paysages africains, du sable dore du Sahara aux terres rouges du Kenya. Finis mats, satines et metallises pour des looks infinis. Formule enrichie en beurre de cacao pour une application soyeuse et une tenue longue duree.",
    details: ["12 teintes complementaires", "Finis mat, satine et metallise", "Enrichie en beurre de cacao", "Miroir integre + applicateur double"],
    composition: "Talc, Mica, Beurre de cacao, Pigments mineraux, Vitamine E",
    delivery: "Livraison 2-4 jours ouvrables",
    category: "Maquillage",
  },
  {
    id: 7, name: "Sandales dorees Abuja", brand: "NKlass Shoes", price: 28500, rating: 4.7, reviews: 203,
    badge: "Best-seller", badgeColor: "#E91E8C", link: "/produit/7",
    description: "Sandales plates a lanieres dorees, inspirees de l'artisanat d'Abuja. Confort optimal grace a la semelle interieure en cuir matelasse. Parfaites pour les soirees estivales comme pour le quotidien chic.",
    details: ["Cuir dore veritable", "Semelle interieure matelassee", "Talon plat 1.5 cm", "Fabrication artisanale nigeriane"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [{ name: "Or", hex: "#D4A017" }, { name: "Argent", hex: "#C0C0C0" }, { name: "Bronze", hex: "#CD7F32" }],
    composition: "Cuir de chevre, semelle caoutchouc naturel",
    delivery: "Livraison 3-5 jours ouvrables",
    category: "Accessoires",
  },
  {
    id: 8, name: "Coffret Rituel Eclat 5 pieces", brand: "IPPOO Selection", price: 45000, oldPrice: 58000, rating: 4.9, reviews: 64,
    badge: "-22%", badgeColor: "#EF4444", link: "/produit/8",
    description: "Coffret premium regroupant 5 essentiels beaute selectionnes par la redaction IPPOO : nettoyant, serum, creme de jour, huile de nuit et masque eclat. Ingredients 100% naturels et issus de l'agriculture biologique africaine.",
    details: ["Nettoyant doux au moringa", "Serum Vitamine C concentre", "Creme hydratante jour SPF 20", "Huile de nuit au baobab", "Masque eclat hebdomadaire"],
    composition: "Ingredients naturels certifies bio, sans paraben ni silicone",
    delivery: "Livraison 2-4 jours ouvrables",
    category: "Cosmetique",
  },
  {
    id: 9, name: "Turban Wax Royal Collection", brand: "Headwrap Queen", price: 12000, rating: 4.9, reviews: 312,
    badge: "Populaire", badgeColor: "#10B981", link: "/produit/9",
    description: "Turban en wax hollandais premium, pre-forme pour un nouage facile et elegant. Disponible en plusieurs motifs exclusifs. Chaque turban est unique grace aux variations naturelles de l'imprime wax.",
    details: ["Wax hollandais premium", "Pre-forme pour nouage facile", "Dimensions genereuses (2m x 0.5m)", "Finitions couture invisible"],
    colors: [{ name: "Terracotta", hex: "#B86B5A" }, { name: "Bleu roi", hex: "#0066FF" }, { name: "Vert emeraude", hex: "#10B981" }, { name: "Or soleil", hex: "#D4A017" }],
    composition: "100% coton wax hollandais",
    delivery: "Livraison 2-3 jours ouvrables",
    category: "Accessoires",
  },
  {
    id: 10, name: "Rouge a Levres Mat Longue Tenue", brand: "Ose Cosmetics", price: 8900, rating: 4.7, reviews: 234,
    badge: "Tendance", badgeColor: "#E91E8C", link: "/produit/10",
    description: "Rouge a levres mat ultra-pigmente avec une tenue 12 heures sans transfert. Formule hydratante enrichie en beurre de karite et huile de ricin pour un confort absolu. 8 teintes creees specifiquement pour sublimer les peaux africaines.",
    details: ["Tenue 12 heures sans transfert", "Ultra-pigmente des la premiere application", "Enrichi en beurre de karite", "Fini mat velours confortable"],
    colors: [{ name: "Terracotta Nude", hex: "#B86B5A" }, { name: "Rouge Lagos", hex: "#EF4444" }, { name: "Fuchsia Dakar", hex: "#E91E8C" }, { name: "Prune Royale", hex: "#6B2B5A" }],
    composition: "Cires naturelles, beurre de karite, huile de ricin, pigments mineraux",
    delivery: "Livraison 2-3 jours ouvrables",
    category: "Maquillage",
  },
  {
    id: 11, name: "Tissu Wax Premium 6 yards", brand: "Vlisco Heritage", price: 35000, rating: 4.8, reviews: 89,
    badge: "Premium", badgeColor: "#D4B68A", link: "/produit/11",
    description: "6 yards de tissu wax hollandais premium de la maison Vlisco. Imprime recto-verso, couleurs vives et resistant aux lavages. Suffisant pour confectionner un ensemble complet (robe + accessoire ou haut + jupe).",
    details: ["6 yards (5.5 metres)", "Imprime recto-verso identique", "Resistant aux lavages repetes", "Certifie Vlisco authentique"],
    composition: "100% coton premium, impression cire",
    delivery: "Livraison 3-5 jours ouvrables",
    category: "Tissus",
  },
  {
    id: 12, name: "Savon Noir Africain Artisanal", brand: "Osun Naturals", price: 4500, rating: 4.6, reviews: 312,
    badge: "Bio", badgeColor: "#10B981", link: "/produit/12",
    description: "Savon noir traditionnel du Ghana, fabrique a la main a partir de cosses de cacao et d'huile de palme. Nettoie en douceur, purifie les pores et unifie le teint. Utilise depuis des siecles par les femmes d'Afrique de l'Ouest pour une peau eclatante.",
    details: ["Fabrique a la main au Ghana", "A base de cosses de cacao", "Sans produit chimique ni conservateur", "Convient visage et corps"],
    composition: "Cendres de cosses de cacao, huile de palme, beurre de karite, eau",
    delivery: "Livraison 2-3 jours ouvrables",
    category: "Cosmetique",
  },
  { id: 13, name: "Bracelet manchette Ashanti", brand: "Gold Heritage", price: 55000, rating: 4.8, reviews: 67, badge: "Luxe", badgeColor: "#0066FF", link: "/produit/13", description: "Manchette large inspiree des motifs royaux Ashanti. Ciselure a la main par les orfevres de Kumasi.", details: ["Plaquage or 18 carats","Motifs Ashanti ciseles a la main","Largeur 4 cm","Ajustable"], colors: [{name:"Or",hex:"#D4A017"},{name:"Or rose",hex:"#B76E79"}], composition: "Laiton plaque or 18 carats", delivery: "Livraison 3-5 jours ouvrables", category: "Accessoires" },
  { id: 14, name: "Pochette artisanale en cuir", brand: "Atelier Cuir Bamako", price: 22000, rating: 4.6, reviews: 98, badge: "Artisanal", badgeColor: "#F97316", link: "/produit/14", description: "Pochette compacte en cuir tanne vegetalement par les artisans de Bamako.", details: ["Cuir pleine fleur tannage vegetal","Format pochette 25x15 cm","Chaine doree amovible","Doublure coton imprime"], colors: [{name:"Cognac",hex:"#8B4513"},{name:"Noir",hex:"#1A1A1A"}], composition: "Cuir de vachette pleine fleur, doublure coton", delivery: "Livraison 3-5 jours ouvrables", category: "Accessoires" },
  { id: 15, name: "Fond de Teint Eclat SPF 30", brand: "Melanin Pro", price: 18000, oldPrice: 24000, rating: 4.8, reviews: 312, badge: "-25%", badgeColor: "#EF4444", link: "/produit/15", description: "Fond de teint fluide SPF 30 avec 24 teintes pour sous-tons africains.", details: ["SPF 30","24 teintes pour peaux foncees","Couvrance modulable","Tenue 16 heures"], colors: [{name:"Sable Dore",hex:"#C19A6B"},{name:"Cacao",hex:"#8B6914"},{name:"Ebene",hex:"#4A3728"}], composition: "Eau, dioxyde de titane, glycerine, pigments mineraux", delivery: "Livraison 2-4 jours ouvrables", category: "Maquillage" },
  { id: 16, name: "Highlighter Poudre Or", brand: "Glow Africa", price: 14500, rating: 4.6, reviews: 167, badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/16", description: "Poudre illuminatrice ultra-fine au voile dore lumineux.", details: ["Micro-pigments nacres","Enrichi en huile d'argan","Fini lumineux naturel","Longue tenue"], composition: "Mica, silice, huile d'argan, pigments nacres", delivery: "Livraison 2-3 jours ouvrables", category: "Maquillage" },
  { id: 17, name: "Masque Detox Argile Ghassoul", brand: "Terre d'Afrique", price: 12500, rating: 4.7, reviews: 89, badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/17", description: "Masque purifiant a l'argile ghassoul du Maroc enrichi en huile de nigelle et miel.", details: ["Argile ghassoul pure du Maroc","Enrichi en huile de nigelle","Action detox en 10 min","Pour tous types de peau"], composition: "Argile ghassoul, miel, huile de nigelle, eau de rose", delivery: "Livraison 2-4 jours ouvrables", category: "Cosmetique" },
  { id: 18, name: "Lait Corps Hydratant Baobab", brand: "Aduna Beauty", price: 14200, rating: 4.7, reviews: 156, badge: "Naturel", badgeColor: "#10B981", link: "/produit/18", description: "Lait corps onctueux enrichi en huile de baobab et beurre de karite. Hydratation 24h.", details: ["Hydratation 24 heures","Enrichi en huile de baobab bio","Parfum delicat naturel","Sans paraben"], composition: "Beurre de karite, huile de baobab, glycerine vegetale", delivery: "Livraison 2-3 jours ouvrables", category: "Cosmetique" },
  { id: 19, name: "Collier Reine Nzinga", brand: "Maison Adama Joaillerie", price: 1250000, rating: 5.0, reviews: 12, badge: "Piece unique", badgeColor: "#D4B68A", link: "/produit/19", description: "Collier d'exception en hommage a la Reine Nzinga d'Angola. Or 18 carats cisele main avec diamants.", details: ["Or 18 carats massif","Diamants certifies","Piece numerotee","Ecrin bois precieux"], composition: "Or 18 carats, diamants", delivery: "Livraison securisee sous 7 jours", category: "Luxe" },
  { id: 20, name: "Montre Heritage Dakar", brand: "Horloge Africaine", price: 2400000, rating: 5.0, reviews: 8, badge: "Numerotee", badgeColor: "#D4B68A", link: "/produit/20", description: "Montre automatique d'exception en edition limitee de 100 exemplaires.", details: ["Mouvement automatique suisse","Boitier acier, verre saphir","Cadran nacre, index or","Edition limitee 100 ex."], composition: "Acier 316L, verre saphir, cuir d'alligator", delivery: "Livraison securisee sous 10 jours", category: "Luxe" },
  { id: 21, name: "Parfum Nuit de Lagos", brand: "Maison Osun", price: 185000, rating: 4.8, reviews: 67, badge: "Exclusif", badgeColor: "#6B2B5A", link: "/produit/21", description: "Eau de parfum envoûtante aux notes de oud, ylang-ylang et vanille.", details: ["Concentration eau de parfum","Notes : oud, ylang-ylang, vanille","Flacon 100ml","Tenue 8-12 heures"], composition: "Parfum (oud, ylang-ylang, vanille, santal, musc blanc)", delivery: "Livraison 3-5 jours ouvrables", category: "Luxe" },
  { id: 22, name: "Sac Sahel Signature", brand: "Atelier Cuir Bamako", price: 890000, oldPrice: 1100000, rating: 4.9, reviews: 34, badge: "Edition limitee", badgeColor: "#D4B68A", link: "/produit/22", description: "Sac signature en cuir d'autruche avec ferrures or mat. Edition limitee 50 exemplaires.", details: ["Cuir d'autruche veritable","Ferrures or mat 24K","Edition limitee 50 ex.","Doublure daim"], colors: [{name:"Cognac",hex:"#8B4513"},{name:"Noir",hex:"#1A1A1A"}], composition: "Cuir d'autruche, laiton plaque or 24K, daim", delivery: "Livraison securisee sous 7 jours", category: "Luxe" },
  // ─── LUNETTES ─────────────────────────────────────────────────
  { id: 23, name: "Solaires Cat-Eye Abidjan", brand: "Loza Mal\u00e9ombho", price: 65000, rating: 4.9, reviews: 142, badge: "Best-seller", badgeColor: "#E91E8C", link: "/produit/23", description: "Lunettes de soleil cat-eye oversize signees Loza Maleombho. Design afro-futuriste avec monture en acetate bicolore et verres polarises UV400. Un accessoire statement qui transforme n'importe quel look.", details: ["Monture acetate bicolore","Verres polarises UV400","Protection laterale integree","Livrees dans un etui en cuir artisanal"], colors: [{name:"Noir/Or",hex:"#1A1A1A"},{name:"Ecaille/Ambre",hex:"#8B6914"},{name:"Ivoire/Rose",hex:"#F5E6D3"}], composition: "Acetate premium, verres polycarbonate polarises", delivery: "Livraison 3-5 jours ouvrables", category: "Lunettes" },
  { id: 24, name: "Monture Optique Lagos Vintage", brand: "Kya Eyewear", price: 45000, oldPrice: 58000, rating: 4.8, reviews: 87, badge: "-22%", badgeColor: "#EF4444", link: "/produit/24", description: "Monture ronde vintage en bois d'ebene et corne africaine. Chaque paire est unique grace aux veines naturelles du bois. Branches flexibles pour un confort optimal. Compatible verres correcteurs.", details: ["Monture bois d'ebene et corne","Charnieres flex ultra-confort","Compatible verres correcteurs","Chaque paire unique (veines du bois)"], colors: [{name:"Ebene naturel",hex:"#3B2F2F"},{name:"Miel",hex:"#C19A6B"},{name:"Noyer",hex:"#654321"}], composition: "Bois d'ebene, corne de zebu, charnieres acier", delivery: "Livraison 4-7 jours ouvrables (fabrication artisanale)", category: "Lunettes" },
  { id: 25, name: "Aviateur Dakar Gold", brand: "Afrosun Optics", price: 38000, rating: 4.7, reviews: 234, badge: "Populaire", badgeColor: "#10B981", link: "/produit/25", description: "L'intemporel aviateur revisite avec une touche africaine. Monture metal dore leger, verres degrade brun polarises. Le modele unisexe par excellence, adapte a toutes les morphologies de visage.", details: ["Monture metal dore ultralegere","Verres degrade brun polarises UV400","Plaquettes nez ajustables","Etui rigide + chiffon microfibre inclus"], colors: [{name:"Or/Brun",hex:"#D4A017"},{name:"Argent/Gris",hex:"#C0C0C0"},{name:"Or rose/Rose",hex:"#B76E79"}], composition: "Metal dore, verres polycarbonate polarises", delivery: "Livraison 2-4 jours ouvrables", category: "Lunettes" },
  { id: 26, name: "Sport Pro Cyclisme Kigali", brand: "AfriSport Vision", price: 28000, oldPrice: 35000, rating: 4.6, reviews: 156, badge: "-20%", badgeColor: "#EF4444", link: "/produit/26", description: "Lunettes de sport haute performance concues pour le cyclisme et le running en conditions africaines. Verres photochromiques qui s'adaptent automatiquement a la luminosite. Monture flexible incassable avec grip antiderapant.", details: ["Verres photochromiques adaptatifs","Monture flexible incassable TR-90","Grip antiderapant tempes et nez","Ventilation anti-buee integree"], colors: [{name:"Noir/Rouge",hex:"#1A1A1A"},{name:"Blanc/Bleu",hex:"#F5F5F5"},{name:"Jaune/Noir",hex:"#FFD700"}], composition: "TR-90 flexible, verres polycarbonate photochromiques", delivery: "Livraison 2-4 jours ouvrables", category: "Lunettes" },
  { id: 27, name: "Anti-Lumiere Bleue Lagos Pro", brand: "Kya Eyewear", price: 32000, rating: 4.8, reviews: 198, badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/27", description: "Lunettes anti-lumiere bleue haute technologie pour les professionnels. Filtrent 95% de la lumiere bleue nocive des ecrans. Monture ultra-legere en titane avec charnieres flex pour un port prolonge sans fatigue.", details: ["Filtre 95% lumiere bleue nocive","Monture titane ultralegere (18g)","Charnieres flex confort 12h","Anti-reflet et anti-rayures"], colors: [{name:"Noir mat",hex:"#1A1A1A"},{name:"Ecaille",hex:"#8B6914"},{name:"Transparent",hex:"#E8E8E8"}], composition: "Titane, verres mineraux traites anti-lumiere bleue", delivery: "Livraison 2-4 jours ouvrables", category: "Lunettes" },
  { id: 28, name: "Solaires Enfant Accra Fun", brand: "AfriKids Eyewear", price: 15000, rating: 4.9, reviews: 267, badge: "Kids", badgeColor: "#D4568A", link: "/produit/28", description: "Lunettes de soleil pour enfants avec monture flexible incassable et protection UV400 totale. Design colore et amusant, sangles ajustables pour un maintien securise. Approuvees par les ophtalmologues pediatriques.", details: ["Protection UV400 certifiee","Monture flexible incassable","Sangle ajustable incluse","Approuvees ophtalmologues pediatriques"], sizes: ["3-6 ans", "6-10 ans", "10-14 ans"], colors: [{name:"Bleu Ocean",hex:"#0066FF"},{name:"Rose Flamant",hex:"#D4568A"},{name:"Vert Jungle",hex:"#10B981"},{name:"Orange Sunset",hex:"#F97316"}], composition: "TPE flexible, verres polycarbonate UV400", delivery: "Livraison 2-3 jours ouvrables", category: "Lunettes" },
  { id: 29, name: "Kente Premium Oversize", brand: "Kente Frames", price: 75000, rating: 4.9, reviews: 45, badge: "Edition limitee", badgeColor: "#D4B68A", link: "/produit/29", description: "Lunettes oversize d'exception avec branches ornees de tissu kente authentique du Ghana. Chaque paire integre un motif kente unique, tisse a la main par des artisans Ashanti. Verres miroir degrade pour un effet spectaculaire.", details: ["Branches tissu kente authentique","Verres miroir degrade","Monture acetate premium","Piece numerotee, serie limitee 200 ex."], colors: [{name:"Kente Classique",hex:"#D4A017"},{name:"Kente Royal",hex:"#6B2B5A"},{name:"Kente Moderne",hex:"#1A1A1A"}], composition: "Acetate, tissu kente tisse main, verres miroir", delivery: "Livraison 5-7 jours ouvrables (artisanal)", category: "Lunettes" },
  { id: 30, name: "Etui Cuir Artisanal + Kit Entretien", brand: "Atelier Cuir Bamako", price: 12000, rating: 4.7, reviews: 189, badge: "Artisanal", badgeColor: "#F97316", link: "/produit/30", description: "Etui rigide en cuir pleine fleur tanne vegetalement, accompagne d'un kit d'entretien complet : chiffon microfibre, spray nettoyant optique et mini tournevis de precision. Le cadeau ideal pour les amoureux de belles lunettes.", details: ["Etui rigide cuir pleine fleur","Chiffon microfibre premium","Spray nettoyant optique 30ml","Mini tournevis de precision"], colors: [{name:"Cognac",hex:"#8B4513"},{name:"Noir",hex:"#1A1A1A"},{name:"Sable",hex:"#D4B68A"}], composition: "Cuir de vachette tannage vegetal, doublure velours", delivery: "Livraison 2-3 jours ouvrables", category: "Lunettes" },
  // ─── SPORT (IDs 31-42) ──────────────────────────────
  { id: 31, name: "Legging Compression Taille Haute", brand: "AfroFit", price: 28000, oldPrice: 35000, rating: 4.8, reviews: 312, badge: "Best-seller", badgeColor: "#10B981", link: "/produit/31", description: "Legging compression taille haute concu pour le HIIT, la course et la musculation. Tissu technique a sechage rapide avec gousset plat anti-frottement et poches laterales pour telephone. Maintien gainant qui sculpte la silhouette sans comprimer.", details: ["Compression graduee pour maintien optimal","Gousset plat anti-frottement","2 poches laterales pour telephone","Tissu anti-transpiration sechage rapide"], sizes: ["XS","S","M","L","XL","XXL"], colors: [{name:"Noir Intense",hex:"#1A1A1A"},{name:"Bordeaux",hex:"#800020"},{name:"Bleu Nuit",hex:"#191970"},{name:"Vert Foret",hex:"#228B22"}], composition: "78% polyamide, 22% elasthanne, tissu Dri-Move", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 32, name: "Brassiere Maintien Fort Impact", brand: "AfroFit", price: 22000, rating: 4.9, reviews: 278, badge: "Top ventes", badgeColor: "#E91E8C", link: "/produit/32", description: "Brassiere a maintien fort concue pour la course, le HIIT et les sports d'impact. Dos nageur avec bretelles larges ajustables et fermeture avant zippee.", details: ["Maintien fort : course, HIIT, danse","Dos nageur bretelles larges ajustables","Fermeture avant zippee pratique","Bande sous-poitrine anti-remontee"], sizes: ["XS","S","M","L","XL","XXL"], colors: [{name:"Noir",hex:"#1A1A1A"},{name:"Rose Coral",hex:"#E91E8C"},{name:"Blanc",hex:"#FAFAFA"},{name:"Bordeaux",hex:"#800020"}], composition: "72% polyester, 28% elasthanne, doublure mesh", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 33, name: "Running Amorti Pro", brand: "Dakar Run", price: 42000, oldPrice: 52000, rating: 4.7, reviews: 198, badge: "-19%", badgeColor: "#EF4444", link: "/produit/33", description: "Chaussure de course avec amorti dynamique en mousse reactive et drop de 10 mm. Mesh respirant ultra-leger. Semelle Vibram pour adherence route et sentier.", details: ["Amorti mousse reactive dynamique","Drop 10 mm, poids 245 g","Mesh respirant ultra-leger","Semelle Vibram route + sentier"], sizes: ["36","37","38","39","40","41","42","43","44"], colors: [{name:"Noir/Or",hex:"#1A1A1A"},{name:"Blanc/Corail",hex:"#FF6B6B"},{name:"Bleu/Jaune",hex:"#4169E1"}], composition: "Mesh synthetique, mousse EVA, semelle Vibram", delivery: "Livraison 2-4 jours ouvrables", category: "Sport" },
  { id: 34, name: "Ensemble Sport 2 Pieces Harmony", brand: "AfroFit", price: 38000, rating: 4.8, reviews: 156, badge: "Nouveau", badgeColor: "#C9A84C", link: "/produit/34", description: "Ensemble sport 2 pieces : sweat crop zippe + jogging taille haute assortis. Tissu technique stretch anti-boulochage. Du studio au brunch sans effort.", details: ["Sweat crop zippe + jogging taille haute","Tissu technique stretch anti-boulochage","Poches zippees securisees","Style athleisure studio-ville"], sizes: ["XS","S","M","L","XL"], colors: [{name:"Terracotta",hex:"#B86B5A"},{name:"Sauge",hex:"#8FBC8F"},{name:"Noir",hex:"#1A1A1A"},{name:"Beige",hex:"#D4B68A"}], composition: "85% polyester recycle, 15% elasthanne", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 35, name: "Sac de Sport Compartimente Pro", brand: "Dakar Athletics", price: 25000, rating: 4.6, reviews: 203, badge: "Populaire", badgeColor: "#10B981", link: "/produit/35", description: "Sac de sport 40L avec compartiment chaussures ventile, poche humide, pochette interieure zippee et bandouliere rembourrée. Tissu impermeable anti-odeur.", details: ["Compartiment chaussures ventile isole","Poche humide separee","Pochette objets de valeur","Tissu impermeable anti-odeur, 40L"], colors: [{name:"Noir",hex:"#1A1A1A"},{name:"Kaki",hex:"#556B2F"},{name:"Marine",hex:"#191970"}], composition: "Nylon 600D impermeable, zips YKK", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 36, name: "Kit Yoga Premium Complet", brand: "Zen Afrique", price: 32000, rating: 4.8, reviews: 124, badge: "Kit complet", badgeColor: "#9333EA", link: "/produit/36", description: "Kit yoga complet : tapis 6 mm antiderapant TPE ecologique, 2 briques liege naturel, 1 sangle coton bio et 1 sac de transport.", details: ["Tapis TPE 6mm antiderapant ecologique","2 briques liege naturel haute densite","Sangle etirement coton bio 250 cm","Sac de transport toile inclus"], colors: [{name:"Lavande",hex:"#9370DB"},{name:"Terracotta",hex:"#B86B5A"},{name:"Sauge",hex:"#8FBC8F"}], composition: "Tapis TPE, briques liege, sangle coton bio", delivery: "Livraison 3-5 jours ouvrables", category: "Sport" },
  { id: 37, name: "Set Halteres Ajustables 2-20 kg", brand: "FitHome Africa", price: 55000, rating: 4.7, reviews: 89, badge: "Pro", badgeColor: "#1A1A1A", link: "/produit/37", description: "Paire d'halteres ajustables de 2 a 20 kg par increments de 2 kg. Remplace 10 paires classiques. Finition acier inoxydable et caoutchouc.", details: ["Ajustable de 2 a 20 kg par haltere","Systeme de verrouillage rapide","Poignee ergonomique antiderapante","Remplace 10 paires classiques"], colors: [{name:"Noir/Chrome",hex:"#1A1A1A"},{name:"Noir/Or",hex:"#C9A84C"}], composition: "Acier inoxydable, revetement caoutchouc, poignee TPR", delivery: "Livraison 5-7 jours ouvrables", category: "Sport" },
  { id: 38, name: "Maillot Football Abidjan FC", brand: "Afri Sport Pro", price: 18000, rating: 4.6, reviews: 342, badge: "Populaire", badgeColor: "#10B981", link: "/produit/38", description: "Maillot football mesh technique ultra-respirant Dry-Zone, coupe ajustee, impression HD durable. Homme, femme et enfant.", details: ["Mesh technique Dry-Zone","Impression HD 200+ lavages","Coupe ajustee","Homme, femme et enfant"], sizes: ["XS","S","M","L","XL","XXL"], colors: [{name:"Orange/Vert",hex:"#FF6B00"},{name:"Bleu/Blanc",hex:"#0047AB"},{name:"Rouge/Noir",hex:"#DC143C"}], composition: "100% polyester recycle, mesh technique", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 39, name: "Chaussures Randonnee Trek Pro", brand: "Sahel Outdoor", price: 48000, rating: 4.8, reviews: 76, badge: "Outdoor", badgeColor: "#556B2F", link: "/produit/39", description: "Chaussures randonnee mi-montantes impermeables, semelle Vibram Megagrip, tige cuir nubuck. Amorti EVA double densite.", details: ["Membrane impermeable respirante","Semelle Vibram Megagrip","Tige cuir nubuck renforcee","Amorti EVA double densite"], sizes: ["36","37","38","39","40","41","42","43","44","45"], colors: [{name:"Terre/Kaki",hex:"#8B7355"},{name:"Noir/Gris",hex:"#333333"},{name:"Olive",hex:"#556B2F"}], composition: "Cuir nubuck, membrane impermeable, semelle Vibram", delivery: "Livraison 3-5 jours ouvrables", category: "Sport" },
  { id: 40, name: "Gants de Boxe Pro 12 oz", brand: "Afri Fight Club", price: 28000, rating: 4.7, reviews: 134, badge: "Combat", badgeColor: "#DC143C", link: "/produit/40", description: "Gants de boxe 12 oz cuir synthetique haute resistance, mousse multi-couches, fermeture velcro large, doublure anti-transpiration amovible.", details: ["Cuir synthetique haute resistance","Mousse multi-couches absorption impact","Fermeture velcro large poignet","Doublure anti-transpiration amovible"], sizes: ["8 oz","10 oz","12 oz","14 oz","16 oz"], colors: [{name:"Rouge/Noir",hex:"#DC143C"},{name:"Noir/Or",hex:"#1A1A1A"},{name:"Blanc/Bleu",hex:"#FAFAFA"}], composition: "Cuir synthetique PU, mousse EVA multi-couches", delivery: "Livraison 2-4 jours ouvrables", category: "Sport" },
  { id: 41, name: "Ensemble Sport Enfant Runner", brand: "AfriKids Sport", price: 15000, rating: 4.8, reviews: 215, badge: "Kids", badgeColor: "#D4568A", link: "/produit/41", description: "Ensemble sportif enfant 2 pieces t-shirt technique + short stretch, tissu Oeko-Tex, coutures plates. Couleurs vives et motifs ludiques.", details: ["T-shirt technique + short stretch","Tissu certifie Oeko-Tex","Coutures plates anti-irritation","Motifs ludiques pour enfants"], sizes: ["3-4 ans","5-6 ans","7-8 ans","9-10 ans","11-12 ans"], colors: [{name:"Bleu/Jaune",hex:"#4169E1"},{name:"Rose/Violet",hex:"#D4568A"},{name:"Vert/Orange",hex:"#10B981"}], composition: "92% polyester recycle Oeko-Tex, 8% elasthanne", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
  { id: 42, name: "Casquette Sport Dry-Fit", brand: "Dakar Athletics", price: 8000, rating: 4.5, reviews: 287, badge: "Essentiel", badgeColor: "#6B6355", link: "/produit/42", description: "Casquette sport Dry-Fit legere, visiere UV UPF 50+, bande anti-sueur integree, fermeture ajustable. Course, tennis, plein air.", details: ["Technologie Dry-Fit anti-transpiration","Protection UV UPF 50+","Bande anti-sueur integree","Fermeture arriere ajustable"], sizes: ["Taille unique ajustable"], colors: [{name:"Noir",hex:"#1A1A1A"},{name:"Blanc",hex:"#FAFAFA"},{name:"Marine",hex:"#191970"},{name:"Corail",hex:"#FF6B6B"}], composition: "100% polyester Dry-Fit, visiere ABS", delivery: "Livraison 2-3 jours ouvrables", category: "Sport" },
];

const _PRODUCT_IMAGE_CATEGORY: Record<number, ImageCategory> = {
  1: "womenFashion",
  2: "cosmeticsProducts",
  3: "jewelry",
  4: "cosmeticsProducts",
  5: "bags",
  6: "beauty",
  7: "shoes",
  8: "giftBoxes",
  9: "headwraps",
  10: "beauty",
  11: "textiles",
  12: "cosmeticsProducts",
  13: "jewelry",
  14: "bags",
  15: "beauty",
  16: "beauty",
  17: "cosmeticsProducts",
  18: "cosmeticsProducts",
  19: "jewelry",
  20: "watches",
  21: "perfumeProducts",
  22: "bags",
  23: "sunglasses",
  24: "sunglasses",
  25: "sunglasses",
  26: "sunglasses",
  27: "sunglasses",
  28: "sunglasses",
  29: "textiles",
  30: "bags",
  31: "sports",
  32: "sports",
  33: "sports",
  34: "sports",
  35: "sports",
  36: "sports",
  37: "sports",
  38: "sports",
  39: "sports",
  40: "sports",
  41: "sports",
  42: "sports",
};

const allProducts = _allProductsRaw.map((p) => {
  const cat = _PRODUCT_IMAGE_CATEGORY[p.id] ?? "womenFashion";
  return { ...p, image: pickImage(cat, p.id), gallery: pickGallery(cat, 4, p.id) };
});


// Map product names to their IDs for cross-page linking
export const productNameToId: Record<string, number> = {};
allProducts.forEach(p => { productNameToId[p.name] = p.id; });

function getProductById(id: number) {
  return allProducts.find((p) => p.id === id);
}

const customerReviews = [
  { name: "Aminata D.", rating: 5, date: "12 Mars 2026", comment: "Qualite exceptionnelle ! La finition est impeccable et les couleurs sont encore plus vibrantes en vrai. Je recommande sans hesiter.", avatar: "A" },
  { name: "Fatou K.", rating: 5, date: "10 Mars 2026", comment: "Livraison rapide et emballage soigne. Le produit correspond parfaitement a la description. Tres satisfaite de cet achat.", avatar: "F" },
  { name: "Nadia B.", rating: 4, date: "8 Mars 2026", comment: "Tres beau produit, je suis ravie. Une etoile en moins car la livraison a pris un jour de plus que prevu, mais ca en vaut la peine.", avatar: "N" },
];

// ─── Image Gallery Component ───────────────────────────────────
function ProductGallery({ images, badge, badgeColor, liked, onToggleLike }: {
  images: string[];
  badge?: string;
  badgeColor?: string;
  liked: boolean;
  onToggleLike: () => void;
}) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const goTo = (idx: number) => {
    setActiveIndex(idx);
  };
  const goPrev = () => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <>
      <div className="flex flex-col-reverse lg:flex-row gap-3">
        {/* Thumbnails */}
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto lg:max-h-[600px] scrollbar-hide shrink-0">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`shrink-0 w-16 h-16 lg:w-[72px] lg:h-[72px] overflow-hidden border-2 transition-all ${
                activeIndex === i ? "border-[#B86B5A] opacity-100" : "border-transparent opacity-50 hover:opacity-80"
              }`}
            >
              <ImageWithFallback src={img} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="relative flex-1 overflow-hidden bg-[#F5F0EB] aspect-[3/4] sm:aspect-[4/5] cursor-pointer group" onClick={() => setLightboxOpen(true)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <ImageWithFallback src={images[activeIndex]} alt="Produit" className="w-full h-full object-cover" />
            </motion.div>
          </AnimatePresence>

          {/* Badge */}
          {badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-white uppercase tracking-[0.1em] z-10" style={{ fontSize: "10px", fontWeight: 700, backgroundColor: badgeColor || "#1A1A1A" }}>
              {badge}
            </span>
          )}

          {/* Like */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleLike(); }}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors z-10"
          >
            <Heart size={18} className={liked ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
          </button>

          {/* Prev / Next */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors z-10 opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={18} className="text-[#1A1A1A]" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors z-10 opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={18} className="text-[#1A1A1A]" />
              </button>
            </>
          )}

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); goTo(i); }}
                className={`w-2 h-2 rounded-full transition-all ${activeIndex === i ? "bg-[#B86B5A] w-5" : "bg-white/60 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 flex items-center justify-center rounded-full transition-colors z-10"
            >
              <X size={20} className="text-white" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 flex items-center justify-center rounded-full transition-colors z-10"
                >
                  <ChevronLeft size={24} className="text-white" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                  className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 flex items-center justify-center rounded-full transition-colors z-10"
                >
                  <ChevronRight size={24} className="text-white" />
                </button>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="max-w-[90vw] max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <ImageWithFallback src={images[activeIndex]} alt="Zoom" className="max-w-full max-h-[85vh] object-contain" />
              </motion.div>
            </AnimatePresence>

            {/* Bottom counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50" style={{ fontSize: "13px" }}>
              <span className="text-white" style={{ fontWeight: 700 }}>{activeIndex + 1}</span> / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Main Component ──��─────────────────────────────────────────
export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = getProductById(Number(id));
  const [selectedSize, setSelectedSize] = React.useState<string | null>(null);
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [liked, setLiked] = React.useState(false);
  const [addedToCart, setAddedToCart] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"details" | "avis">("details");

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>Produit introuvable</h1>
        <p className="text-[#6B6355] mb-6" style={{ fontSize: "14px" }}>Le produit que vous cherchez n'existe pas ou a ete retire.</p>
        <Link to="/catalogue" className="bg-[#B86B5A] text-white px-6 py-3 uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
          Retour au catalogue
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      product: toCartProduct({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
      }),
      quantity: qty,
      selectedSize: selectedSize || (product.sizes?.[0] ?? ""),
      selectedColor: product.colors?.[selectedColor]?.name ?? "",
      isBulkOrder: false,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        productName: product.name,
        productImage: product.image,
        productPrice: product.price,
        productBrand: product.brand,
        qty,
      },
    });
  };

  return (
    <div>
      <SEO
        title={product.name}
        description={product.description?.slice(0, 160)}
        image={product.image}
        url={`/produit/${product.id}`}
        type="product"
        jsonLd={productJsonLd({
          name: product.name,
          description: product.description,
          image: product.image,
          price: product.price,
          brand: product.brand,
          rating: product.rating,
          reviews: product.reviews,
        })}
      />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <ChevronRight size={10} />
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <ChevronRight size={10} />
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{product.name}</span>
        </div>
      </div>

      {/* Product Main */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
            {/* Gallery */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <ProductGallery
                images={product.gallery}
                badge={product.badge}
                badgeColor={product.badgeColor}
                liked={liked}
                onToggleLike={() => setLiked(!liked)}
              />
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="flex flex-col">
              <span className="text-[#6B6355] uppercase tracking-[0.15em] mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{product.brand}</span>
              <h1 className="text-[#1A1A1A] m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "0.02em", lineHeight: 1.15 }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Sparkles key={i} size={14} className={i < Math.floor(product.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                  ))}
                </div>
                <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{product.rating}</span>
                <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>({product.reviews} avis)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#1A1A1A]" style={{ fontSize: "28px", fontWeight: 700 }}>{formatFCFA(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-[#6B6355] line-through" style={{ fontSize: "16px" }}>{formatFCFA(product.oldPrice)}</span>
                )}
                {product.oldPrice && (
                  <span className="bg-[#EF4444]/10 text-[#EF4444] px-2 py-0.5" style={{ fontSize: "11px", fontWeight: 700 }}>
                    -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-[#6B6355] mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {product.description}
              </p>

              {/* Colors */}
              {product.colors && (
                <div className="mb-5">
                  <span className="text-[#1A1A1A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Couleur : {product.colors[selectedColor].name}
                  </span>
                  <div className="flex gap-2">
                    {product.colors.map((c, i) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(i)}
                        className="w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center"
                        style={{ backgroundColor: c.hex, borderColor: selectedColor === i ? "#1A1A1A" : "transparent" }}
                      >
                        {selectedColor === i && <Check size={14} className="text-white drop-shadow" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && (
                <div className="mb-6">
                  <span className="text-[#1A1A1A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Taille
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className="px-4 py-2 border transition-all"
                        style={{
                          fontSize: "12px", fontWeight: 700,
                          borderColor: selectedSize === s ? "#1A1A1A" : "rgba(0,0,0,0.1)",
                          backgroundColor: selectedSize === s ? "#1A1A1A" : "transparent",
                          color: selectedSize === s ? "#FFFFFF" : "#1A1A1A",
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center border border-black/10">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="w-10 h-10 flex items-center justify-center border-x border-black/10" style={{ fontSize: "13px", fontWeight: 700 }}>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 py-3 text-white uppercase tracking-[0.12em] hover:opacity-90 transition-all"
                  style={{ fontSize: "12px", fontWeight: 700, backgroundColor: addedToCart ? "#10B981" : "#B86B5A" }}
                >
                  {addedToCart ? (
                    <><Check size={16} /> Ajoute au panier</>
                  ) : (
                    <><ShoppingBag size={16} /> Ajouter au panier</>
                  )}
                </button>
                <button className="w-10 h-10 border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors">
                  <Share2 size={16} className="text-[#6B6355]" />
                </button>
              </div>

              {/* Buy now */}
              <button
                onClick={handleBuyNow}
                className="w-full mb-6 bg-[#1A1A1A] text-white py-3 uppercase tracking-[0.12em] hover:bg-black transition-colors"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                Acheter maintenant
              </button>

              {/* Guarantees */}
              <div className="border-t border-black/5 pt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <Truck size={16} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{product.delivery}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield size={16} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Paiement securise · Garantie authenticite</span>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw size={16} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Retour gratuit sous 14 jours</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs: Details / Avis */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
          <div className="flex gap-0 border-b border-black/10 mb-8">
            {(["details", "avis"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-6 py-3 uppercase tracking-[0.12em] transition-colors border-b-2"
                style={{
                  fontSize: "11px", fontWeight: 700,
                  color: activeTab === tab ? "#1A1A1A" : "#6B6355",
                  borderColor: activeTab === tab ? "#B86B5A" : "transparent",
                }}
              >
                {tab === "details" ? "Details du produit" : `Avis clients (${product.reviews})`}
              </button>
            ))}
          </div>

          {activeTab === "details" ? (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>Caracteristiques</h3>
                <ul className="space-y-2.5 m-0 p-0 list-none">
                  {product.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                      <Check size={14} className="text-[#B86B5A] mt-0.5 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                {product.composition && (
                  <div className="mb-6">
                    <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>Composition</h3>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{product.composition}</p>
                  </div>
                )}
                <div>
                  <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>Categorie</h3>
                  <span className="bg-[#B86B5A]/10 text-[#B86B5A] px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{product.category}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-5">
              {customerReviews.map((r, i) => (
                <div key={i} className="bg-white p-5 border border-black/6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-[#B86B5A] text-white flex items-center justify-center" style={{ fontSize: "13px", fontWeight: 700 }}>
                      {r.avatar}
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700 }}>{r.name}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>{r.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 ml-auto">
                      {Array.from({ length: 5 }, (_, j) => (
                        <Sparkles key={j} size={12} className={j < r.rating ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{r.comment}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Related products */}
      <ProductsSection seed={`produit-${id}`} count={8} title="Vous aimerez aussi" subtitle="Recommandations" accentColor="#B86B5A" />
    </div>
  );
}
