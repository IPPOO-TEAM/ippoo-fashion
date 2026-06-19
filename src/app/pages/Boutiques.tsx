import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { MapPin, Clock, Star, Phone, ExternalLink, Search, Filter, Heart, ChevronRight, Sparkles, Tag, Store, ArrowRight, CheckCircle, Users, TrendingUp, Globe } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { FeaturesMarketplace } from "../components/FeaturesMarketplace";
import figLuxuryBags from "figma:asset/c1dc9400f81183975c1e070d77f14e446e0d6207.png";
import figGoldenSunglasses from "figma:asset/fed50f3caa586447f07113c1e72d61a4b59d06be.png";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  storefront: "https://images.unsplash.com/photo-1758633854736-8973bcd84dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYm91dGlxdWUlMjBzdG9yZWZyb250JTIwbHV4dXJ5JTIwYWZyaWNhbnxlbnwxfHx8fDE3NzM2MDY2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  interior: "https://images.unsplash.com/photo-1763771757680-f29b71d8bd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlJTIwaW50ZXJpb3IlMjBtb2Rlcm4lMjByYWNrcyUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dresses: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHN0b3JlJTIwY29sb3JmdWwlMjBkcmVzc2VzJTIwZGlzcGxheXxlbnwxfHx8fDE3NzM2MDY2NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1697380582263-ba9f5ef8cefa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwc2hvcCUyMGdvbGQlMjBhY2Nlc3NvcmllcyUyMGRpc3BsYXklMjBlbGVnYW50fGVufDF8fHx8MTc3MzYwNjY1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  atelier: "https://images.unsplash.com/photo-1684259498917-b0cde0133e14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYXRlbGllciUyMHdvcmtzaG9wJTIwc2V3aW5nJTIwZGVzaWduZXIlMjBzdHVkaW98ZW58MXx8fHwxNzczNjA2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  concept: "https://images.unsplash.com/photo-1758631279366-8e8aeaf94082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb25jZXB0JTIwc3RvcmUlMjBtb2Rlcm4lMjBtaW5pbWFsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  market: "https://images.unsplash.com/photo-1545206085-d0e519bdcecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwbWFya2V0JTIwc3RhbGwlMjBhZnJpY2FuJTIwZmFicmljJTIwdmVuZG9yfGVufDF8fHx8MTc3MzYwNjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beauty: "https://images.unsplash.com/photo-1673241073904-686d244b62e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGNvc21ldGljcyUyMHByb2R1Y3RzJTIwc2hlbHZlcyUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shoes: "https://images.unsplash.com/photo-1762463463949-0ee2325a4ff2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9lJTIwc3RvcmUlMjBib3V0aXF1ZSUyMGhlZWxzJTIwY29sbGVjdGlvbiUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  leather: "https://images.unsplash.com/photo-1691437908532-b2cff54f20c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwZ29vZHMlMjBoYW5kYmFnJTIwYXJ0aXNhbiUyMHdvcmtzaG9wJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA2NjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

type Product = {
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
};

type Boutique = {
  id: string;
  name: string;
  city: string;
  country: string;
  category: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  hours: string;
  priceRange: string;
  tags: string[];
  desc: string;
  featured: boolean;
  specialties: string[];
  website: string;
  products: Product[];
  priceFrom: number;
};

function formatFCFA(price: number): string {
  return price.toLocaleString("fr-FR") + " FCFA";
}

const boutiques: Boutique[] = [
  {
    id: "maison-loza", name: "Maison Loza", city: "Abidjan", country: "C\u00f4te d'Ivoire", category: "Pr\u00eat \u00e0 porter de luxe",
    image: img.storefront, gallery: [img.storefront, img.interior, img.dresses],
    rating: 4.9, reviews: 127, address: "Rue du Commerce, Plateau, Abidjan",
    phone: "+225 07 08 09 10", hours: "Lun-Sam 9h-19h", priceRange: "$$$$",
    tags: ["Pr\u00eat \u00e0 porter de luxe", "Sur-mesure", "Mariages"], featured: true,
    desc: "Atelier de pr\u00eat \u00e0 porter de luxe fonde par Aminata Loza, melant heritage ivoirien et elegance parisienne. Chaque piece est confectionnee a la main avec des tissus africains d'exception.",
    specialties: ["Robes de mariee", "Tenues de ceremonie", "Pret-a-porter luxe", "Accessoires sur-mesure"],
    website: "maisonloza.ci",
    priceFrom: 85000,
    products: [
      { name: "Robe de mariee Soleil d'Or", price: 1850000, image: img.dresses, badge: "Best-seller" },
      { name: "Ensemble ceremonie Bazin brode", price: 750000, oldPrice: 890000, image: img.storefront },
      { name: "Robe cocktail Wax Signature", price: 285000, image: img.interior },
      { name: "Bustier brode perles", price: 195000, image: img.dresses },
      { name: "Jupe longue Soie de Korhogo", price: 165000, image: img.concept },
      { name: "Pochette brodee main", price: 85000, image: img.leather, badge: "Nouveau" },
    ],
  },
  {
    id: "studio-adire", name: "Studio Adire", city: "Lagos", country: "Nigeria", category: "Pret-a-porter",
    image: img.dresses, gallery: [img.dresses, img.concept, img.interior],
    rating: 4.7, reviews: 203, address: "Victoria Island, Lagos",
    phone: "+234 801 234 5678", hours: "Lun-Sam 10h-20h", priceRange: "$$$",
    tags: ["Ankara", "Adire", "Contemporain"], featured: true,
    desc: "Concept store dedie a la mode nigeriane contemporaine. Le Studio Adire propose des pieces en tissu adire traditionnel reinvente dans des coupes modernes et audacieuses.",
    specialties: ["Collections capsules", "Adire contemporain", "Ankara luxe", "Collaborations artistes"],
    website: "studioadire.ng",
    priceFrom: 35000,
    products: [
      { name: "Robe Adire Indigo Ocean", price: 185000, image: img.dresses, badge: "Collection 2026" },
      { name: "Chemise Ankara Geometric", price: 95000, image: img.concept },
      { name: "Pantalon large Adire", price: 78000, oldPrice: 98000, image: img.interior },
      { name: "Kimono Tie-Dye Lagoon", price: 125000, image: img.market },
      { name: "Tote bag Adire", price: 35000, image: img.leather, badge: "Nouveau" },
      { name: "Combinaison Ankara Bold", price: 145000, image: img.dresses },
    ],
  },
  {
    id: "or-et-bronze", name: "Or & Bronze", city: "Dakar", country: "Senegal", category: "Bijoux & Accessoires",
    image: img.jewelry, gallery: [img.jewelry, img.leather, img.concept],
    rating: 4.8, reviews: 89, address: "Almadies, Dakar",
    phone: "+221 77 123 4567", hours: "Mar-Sam 10h-18h30", priceRange: "$$$",
    tags: ["Bijoux", "Or", "Artisanal"], featured: false,
    desc: "Bijouterie artisanale specialisee dans les bijoux en or et bronze inspires des ornements traditionnels africains. Chaque piece est unique, fabriquee par des artisans locaux.",
    specialties: ["Bijoux en or", "Bronze sculpte", "Bijoux de mariage", "Personnalisation"],
    website: "oretbronze.sn",
    priceFrom: 15000,
    products: [
      { name: "Collier Peul Or 18k", price: 485000, image: img.jewelry, badge: "Piece unique" },
      { name: "Bracelet Mandjak Bronze", price: 65000, image: img.jewelry },
      { name: "Boucles d'oreilles Serer", price: 125000, oldPrice: 155000, image: img.jewelry },
      { name: "Bague Signet Adinkra Or", price: 195000, image: img.jewelry },
      { name: "Pendentif Baobab Bronze", price: 45000, image: img.jewelry, badge: "Best-seller" },
      { name: "Chaine cheville Cowrie", price: 15000, image: img.jewelry },
    ],
  },
  {
    id: "atelier-kente", name: "Atelier Kente", city: "Accra", country: "Ghana", category: "Tissus & Textiles",
    image: img.market, gallery: [img.market, img.atelier, img.dresses],
    rating: 4.6, reviews: 156, address: "Osu, Oxford Street, Accra",
    phone: "+233 24 567 8901", hours: "Lun-Sam 8h-18h", priceRange: "$$",
    tags: ["Kente", "Tissus", "Artisanat"], featured: false,
    desc: "Atelier-boutique proposant du kente authentique tisse a la main par des maitres tisserands Ashanti. Un lieu ou l'on peut observer le tissage en direct et choisir ses motifs.",
    specialties: ["Kente authentique", "Tissage sur-mesure", "Etoles ceremonielles", "Cours de tissage"],
    website: "atelierkente.gh",
    priceFrom: 25000,
    products: [
      { name: "Kente Royal 6 yards", price: 350000, image: img.market, badge: "Authentique" },
      { name: "Etole Kente ceremonie", price: 125000, image: img.market },
      { name: "Bande Kente decorative (2m)", price: 45000, image: img.atelier },
      { name: "Coupon Wax Ghana (6 yards)", price: 25000, image: img.market },
      { name: "Kente bebe naissance", price: 55000, image: img.market, badge: "Cadeau" },
      { name: "Cours tissage Kente (2h)", price: 35000, image: img.atelier },
    ],
  },
  {
    id: "sahel-concept", name: "Sahel Concept Store", city: "Ouagadougou", country: "Burkina Faso", category: "Concept Store",
    image: img.concept, gallery: [img.concept, img.interior, img.leather],
    rating: 4.5, reviews: 72, address: "Avenue de la Resistance, Ouagadougou",
    phone: "+226 70 12 34 56", hours: "Lun-Sam 9h-19h", priceRange: "$$",
    tags: ["Ethique", "Faso Dan Fani", "Design"], featured: true,
    desc: "Concept store multidisciplinaire qui reunit mode, design et artisanat burkinabe. Le lieu de reference pour la mode ethique et le faso dan fani contemporain.",
    specialties: ["Faso Dan Fani", "Mode ethique", "Decoration", "Design d'objets"],
    website: "sahelconcept.bf",
    priceFrom: 12000,
    products: [
      { name: "Robe Faso Dan Fani ecrue", price: 95000, image: img.concept, badge: "Ethique" },
      { name: "Chemise homme FDF indigo", price: 55000, image: img.interior },
      { name: "Coussin bogolan artisanal", price: 25000, image: img.leather },
      { name: "Sac cabas FDF tisse", price: 38000, oldPrice: 48000, image: img.concept },
      { name: "Sandales cuir & FDF", price: 32000, image: img.shoes },
      { name: "Carnet recycle couvert FDF", price: 12000, image: img.concept, badge: "Idee cadeau" },
    ],
  },
  {
    id: "beaute-noire", name: "Beaute Noire", city: "Abidjan", country: "Côte d'Ivoire", category: "Beaute & Cosmetique",
    image: img.beauty, gallery: [img.beauty, img.concept, img.interior],
    rating: 4.7, reviews: 198, address: "Zone 4, Abidjan",
    phone: "+225 05 06 07 08", hours: "Lun-Sam 8h30-20h", priceRange: "$$",
    tags: ["Cosmetique", "Naturel", "Soin"], featured: false,
    desc: "Espace beaute dedie aux soins naturels pour les peaux noires et metisses. Produits artisanaux au karite, baobab et moringa, fabriques localement.",
    specialties: ["Soin du visage", "Produits karite", "Cosmetique naturelle", "Consultations beaute"],
    website: "beautenoire.ci",
    priceFrom: 3500,
    products: [
      { name: "Beurre de karite pur (200ml)", price: 8500, image: img.beauty, badge: "Best-seller" },
      { name: "Serum visage Baobab & Moringa", price: 18500, image: img.beauty },
      { name: "Huile capillaire Coco & Ricin", price: 12000, oldPrice: 15000, image: img.beauty },
      { name: "Savon noir artisanal (lot 3)", price: 7500, image: img.beauty },
      { name: "Creme hydratante Karite-Aloe", price: 14500, image: img.beauty, badge: "Nouveau" },
      { name: "Baume levres Cacao & Karite", price: 3500, image: img.beauty },
    ],
  },
  {
    id: "cuir-dakar", name: "Cuir de Dakar", city: "Dakar", country: "Senegal", category: "Maroquinerie",
    image: img.leather, gallery: [img.leather, img.shoes, img.concept],
    rating: 4.4, reviews: 65, address: "Medina, Dakar",
    phone: "+221 76 234 5678", hours: "Lun-Ven 9h-18h", priceRange: "$$",
    tags: ["Cuir", "Sacs", "Artisanal"], featured: false,
    desc: "Atelier de maroquinerie artisanale specialise dans les sacs, ceintures et chaussures en cuir tanne vegetalement. Un savoir-faire senegalais transmis depuis trois generations.",
    specialties: ["Sacs a main", "Ceintures", "Sandales", "Sur-mesure cuir"],
    website: "cuirdedakar.sn",
    priceFrom: 15000,
    products: [
      { name: "Sac cabas cuir naturel", price: 95000, image: img.leather, badge: "Fait main" },
      { name: "Ceinture cuir tresse", price: 28000, image: img.leather },
      { name: "Sandales cuir homme", price: 35000, oldPrice: 42000, image: img.shoes },
      { name: "Pochette cuir & wax", price: 45000, image: img.leather },
      { name: "Porte-documents cuir", price: 75000, image: img.leather },
      { name: "Bracelet cuir tresse", price: 15000, image: img.leather, badge: "Nouveau" },
    ],
  },
  {
    id: "lagos-sole", name: "Lagos Sole", city: "Lagos", country: "Nigeria", category: "Chaussures",
    image: img.shoes, gallery: [img.shoes, img.interior, img.concept],
    rating: 4.6, reviews: 114, address: "Lekki Phase 1, Lagos",
    phone: "+234 802 345 6789", hours: "Lun-Sam 10h-21h", priceRange: "$$$",
    tags: ["Chaussures", "Luxe", "Design"], featured: false,
    desc: "Boutique de chaussures de luxe alliant design contemporain et artisanat nigerien. Des creations qui fusionnent les influences africaines avec les tendances internationales.",
    specialties: ["Escarpins", "Sandales luxe", "Chaussures hommes", "Collections limitees"],
    website: "lagossole.ng",
    priceFrom: 45000,
    products: [
      { name: "Escarpins Ankara Luxe", price: 185000, image: img.shoes, badge: "Edition limitee" },
      { name: "Sandales plates dorees", price: 75000, image: img.shoes },
      { name: "Mocassins cuir homme", price: 125000, oldPrice: 155000, image: img.shoes },
      { name: "Mules tissees wax", price: 65000, image: img.shoes },
      { name: "Bottines cuir Afro-chic", price: 165000, image: img.shoes, badge: "Nouveau" },
      { name: "Sneakers Ankara limited", price: 95000, image: img.shoes },
    ],
  },
  {
    id: "bazin-palace", name: "Bazin Palace", city: "Bamako", country: "Mali", category: "Pr\u00eat \u00e0 porter de luxe",
    image: img.atelier, gallery: [img.atelier, img.dresses, img.market],
    rating: 4.8, reviews: 91, address: "Hamdallaye ACI 2000, Bamako",
    phone: "+223 76 12 34 56", hours: "Lun-Sam 8h-18h", priceRange: "$$$",
    tags: ["Bazin", "Boubou", "Ceremonies"], featured: false,
    desc: "La reference du bazin riche et des boubous de ceremonie au Mali. Broderies d'exception, amidon impeccable et coupe sur-mesure pour les grandes occasions.",
    specialties: ["Bazin riche", "Boubous ceremoniels", "Broderie or", "Tenues de mariage"],
    website: "bazinpalace.ml",
    priceFrom: 45000,
    products: [
      { name: "Grand Boubou Bazin brode or", price: 650000, image: img.atelier, badge: "Prestige" },
      { name: "Ensemble 3 pieces Bazin dame", price: 385000, image: img.dresses },
      { name: "Boubou simple Bazin amidonne", price: 175000, oldPrice: 215000, image: img.atelier },
      { name: "Robe Bazin ceremonie brodee", price: 295000, image: img.dresses },
      { name: "Foulard Bazin brode (3m)", price: 65000, image: img.market },
      { name: "Chaussures assorties Bazin", price: 45000, image: img.shoes, badge: "Sur-mesure" },
    ],
  },
];

const cities = ["Toutes", "Abidjan", "Lagos", "Dakar", "Accra", "Ouagadougou", "Bamako"];
const categoriesFilter = ["Toutes", "Pr\u00eat \u00e0 porter de luxe", "Pret-a-porter", "Bijoux & Accessoires", "Concept Store", "Beaute & Cosmetique", "Maroquinerie", "Chaussures", "Tissus & Textiles"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={12} className={i < Math.floor(rating) ? "text-[#E8A830] fill-[#E8A830]" : i < rating ? "text-[#E8A830] fill-[#E8A830]/50" : "text-[#E8DCCB]"} />
      ))}
    </div>
  );
}

export function Boutiques() {
  const [cityFilter, setCityFilter] = React.useState("Toutes");
  const [catFilter, setCatFilter] = React.useState("Toutes");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showFilters, setShowFilters] = React.useState(false);
  const [favorites, setFavorites] = React.useState<string[]>([]);

  const filtered = boutiques.filter(b => {
    if (cityFilter !== "Toutes" && b.city !== cityFilter) return false;
    if (catFilter !== "Toutes" && b.category !== catFilter) return false;
    if (searchQuery && !b.name.toLowerCase().includes(searchQuery.toLowerCase()) && !b.city.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const featured = boutiques.filter(b => b.featured);
  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  return (
    <div>
      <EditableSection pageId="boutiques" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Boutiques</span>
        </div>
      </div>

      {/* Header */}
      <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8 overflow-hidden">
        {/* Floating editorial – Luxury bags woman */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 0.12, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden xl:block absolute right-8 -bottom-2 pointer-events-none z-[1]"
        >
          <img src={figLuxuryBags} alt="" className="w-[200px] h-auto" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 relative z-10">
          <div>
            <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
              Boutiques & Ateliers
            </h1>
            <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Notre selection curatee des meilleures adresses mode, beaute et artisanat a travers le continent africain.
            </p>
          </div>
          <div className="text-[#6B6355] shrink-0" style={{ fontSize: "13px" }}>
            <span className="text-[#D4523A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>{boutiques.length}</span> adresses
          </div>
        </div>
      </div>

      {/* Search + Filters Bar */}
      <div className="border-b border-black/8 sticky top-[62px] lg:top-[108px] z-30 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 bg-[#F5F0EB] rounded-full px-4 py-2 flex-1 max-w-sm">
              <Search size={16} className="text-[#6B6355]" />
              <input
                type="text" placeholder="Rechercher une boutique, une ville..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none flex-1 placeholder-[#6B6355]/50 text-[#1A1A1A]" style={{ fontSize: "13px" }}
              />
            </div>
            {/* Filter toggle */}
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 transition-all ${showFilters ? "bg-[#1A1A1A] text-white" : "text-[#6B6355] hover:bg-[#F5F0EB]"}`}
              style={{ fontSize: "11px" }}>
              <Filter size={14} /> Filtres
            </button>
            {/* City pills (desktop) */}
            <div className="hidden lg:flex gap-1 overflow-x-auto scrollbar-hide">
              {cities.map(city => (
                <button key={city} onClick={() => setCityFilter(city)}
                  className={`px-3 py-1.5 whitespace-nowrap transition-all uppercase tracking-wider ${
                    cityFilter === city ? "bg-[#D4523A] text-white" : "text-[#6B6355] hover:bg-[#F5F0EB]"
                  }`} style={{ fontSize: "10px" }}>
                  {city}
                </button>
              ))}
            </div>
          </div>
          {/* Expanded filters */}
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="overflow-hidden pt-3 pb-1 border-t border-black/5 mt-3">
              {/* City pills (mobile) */}
              <div className="lg:hidden mb-3">
                <span className="text-[#6B6355] uppercase tracking-wider block mb-2" style={{ fontSize: "10px" }}>Ville</span>
                <div className="flex gap-1 flex-wrap">
                  {cities.map(city => (
                    <button key={city} onClick={() => setCityFilter(city)}
                      className={`px-3 py-1.5 transition-all uppercase tracking-wider ${
                        cityFilter === city ? "bg-[#D4523A] text-white" : "text-[#6B6355] bg-[#F5F0EB]"
                      }`} style={{ fontSize: "10px" }}>
                      {city}
                    </button>
                  ))}
                </div>
              </div>
              <span className="text-[#6B6355] uppercase tracking-wider block mb-2" style={{ fontSize: "10px" }}>Categorie</span>
              <div className="flex gap-1 flex-wrap">
                {categoriesFilter.map(cat => (
                  <button key={cat} onClick={() => setCatFilter(cat)}
                    className={`px-3 py-1.5 transition-all uppercase tracking-wider ${
                      catFilter === cat ? "bg-[#1A1A1A] text-white" : "text-[#6B6355] bg-[#F5F0EB]"
                    }`} style={{ fontSize: "10px" }}>
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main */}
          <div className="lg:col-span-8">
            {/* Featured boutiques */}
            {cityFilter === "Toutes" && catFilter === "Toutes" && !searchQuery && (
              <div className="mb-8">
                <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A] flex items-center gap-2" style={{ fontSize: "12px" }}>
                  <Sparkles size={14} className="text-[#E8A830]" /> Selection IPPOO
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
                  {featured.map((b, i) => (
                    <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                      <Link to={`/boutiques/${b.id}`} className="group block">
                        <div className="relative aspect-[4/5] overflow-hidden">
                          <ImageWithFallback src={b.image} alt={b.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                          <div className="absolute top-3 right-3">
                            <span className="bg-[#E8A830] text-[#1A1A1A] px-2 py-0.5 uppercase tracking-wider" style={{ fontSize: "8px" }}>Selection</span>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <span className="text-white/60 uppercase tracking-wider" style={{ fontSize: "9px" }}>{b.category}</span>
                            <h4 className="text-white mt-0.5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>{b.name}</h4>
                            <div className="flex items-center gap-1.5 mt-1.5 text-white/50" style={{ fontSize: "10px" }}>
                              <MapPin size={10} /> {b.city}, {b.country}
                            </div>
                            <div className="flex items-center gap-2 mt-1.5">
                              <StarRating rating={b.rating} />
                              <span className="text-white/50" style={{ fontSize: "10px" }}>{b.rating}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-2">
                              <Tag size={10} className="text-[#E8A830]" />
                              <span className="text-[#E8A830]" style={{ fontSize: "10px" }}>A partir de {formatFCFA(b.priceFrom)}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* All boutiques grid */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
              {cityFilter !== "Toutes" ? `Boutiques a ${cityFilter}` : catFilter !== "Toutes" ? catFilter : "Toutes les Boutiques"}
              <span className="text-[#D4523A] ml-2">({filtered.length})</span>
            </h3>

            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-[#F5F0EB]">
                <p className="text-[#6B6355]" style={{ fontSize: "15px" }}>Aucune boutique ne correspond a vos criteres.</p>
                <button onClick={() => { setCityFilter("Toutes"); setCatFilter("Toutes"); setSearchQuery(""); }}
                  className="mt-4 text-[#D4523A] underline" style={{ fontSize: "13px" }}>
                  Reinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {filtered.map((b, i) => (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="group border border-black/5 hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Image */}
                      <Link to={`/boutiques/${b.id}`} className="sm:w-[220px] lg:w-[260px] shrink-0">
                        <div className="aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden">
                          <ImageWithFallback src={b.image} alt={b.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                      </Link>
                      {/* Info */}
                      <div className="flex-1 p-4 lg:p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{b.category}</span>
                              <span className="text-[#6B6355]/30">|</span>
                              <span className="text-[#6B6355]/50" style={{ fontSize: "10px" }}>{b.priceRange}</span>
                            </div>
                            <Link to={`/boutiques/${b.id}`}>
                              <h4 className="group-hover:text-[#D4523A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", lineHeight: 1.3 }}>
                                {b.name}
                              </h4>
                            </Link>
                          </div>
                          <button onClick={() => toggleFavorite(b.id)} className="shrink-0 p-1.5 hover:bg-[#F5F0EB] rounded-full transition-colors">
                            <Heart size={18} className={favorites.includes(b.id) ? "text-[#D4523A] fill-[#D4523A]" : "text-[#6B6355]/30"} />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-1.5 mb-2">
                          <StarRating rating={b.rating} />
                          <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{b.rating} ({b.reviews} avis)</span>
                        </div>

                        <p className="text-[#6B6355] line-clamp-2 mb-3" style={{ fontSize: "13px", lineHeight: 1.6 }}>{b.desc}</p>

                        {/* Price indicator */}
                        <div className="flex items-center gap-2 mb-3 bg-[#F5F0EB] px-3 py-1.5 w-fit">
                          <Tag size={12} className="text-[#D4523A]" />
                          <span className="text-[#1A1A1A]" style={{ fontSize: "12px" }}>A partir de <span className="text-[#D4523A]" style={{ fontFamily: "'Playfair Display', serif" }}>{formatFCFA(b.priceFrom)}</span></span>
                          <span className="text-[#6B6355]/40" style={{ fontSize: "10px" }}>• {b.products.length} produits</span>
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[#6B6355]/70" style={{ fontSize: "11px" }}>
                          <span className="flex items-center gap-1"><MapPin size={11} /> {b.city}, {b.country}</span>
                          <span className="flex items-center gap-1"><Clock size={11} /> {b.hours}</span>
                          <span className="flex items-center gap-1"><Phone size={11} /> {b.phone}</span>
                        </div>

                        <div className="flex gap-1.5 mt-3 flex-wrap">
                          {b.tags.map(t => (
                            <span key={t} className="bg-[#F5F0EB] text-[#6B6355] px-2 py-0.5" style={{ fontSize: "10px" }}>{t}</span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-black/5">
                          <Link to={`/boutiques/${b.id}`}
                            className="text-[#D4523A] hover:text-[#B8432E] transition-colors flex items-center gap-1 uppercase tracking-wider"
                            style={{ fontSize: "11px" }}>
                            Voir la boutique <ChevronRight size={13} />
                          </Link>
                          <a href="#" className="text-[#6B6355]/50 hover:text-[#6B6355] transition-colors flex items-center gap-1" style={{ fontSize: "11px" }}>
                            <ExternalLink size={11} /> {b.website}
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Cities guide */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Villes Mode
              </h4>
              <div className="space-y-4">
                {[
                  { city: "Abidjan", desc: "Capitale ivoirienne du style, entre pr\u00eat \u00e0 porter de luxe et beaute naturelle.", count: boutiques.filter(b => b.city === "Abidjan").length },
                  { city: "Lagos", desc: "Le hub creatif du continent, mode, art et innovation nigeriane.", count: boutiques.filter(b => b.city === "Lagos").length },
                  { city: "Dakar", desc: "Elegance senegalaise entre bijouterie artisanale et maroquinerie.", count: boutiques.filter(b => b.city === "Dakar").length },
                  { city: "Accra", desc: "Le berceau du kente et du design contemporain ghaneenne.", count: boutiques.filter(b => b.city === "Accra").length },
                  { city: "Bamako", desc: "La reference du bazin riche et des ceremonies d'exception.", count: boutiques.filter(b => b.city === "Bamako").length },
                  { city: "Ouagadougou", desc: "Mode ethique et faso dan fani au coeur du Sahel.", count: boutiques.filter(b => b.city === "Ouagadougou").length },
                ].map(c => (
                  <button key={c.city} onClick={() => setCityFilter(c.city)}
                    className={`w-full text-left border-b border-black/5 pb-3 last:border-0 last:pb-0 hover:opacity-80 transition-opacity ${cityFilter === c.city ? "opacity-100" : ""}`}>
                    <div className="flex items-center justify-between mb-0.5">
                      <h5 className={cityFilter === c.city ? "text-[#D4523A]" : ""} style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{c.city}</h5>
                      <span className="text-[#D4523A] bg-white px-2 py-0.5 rounded-full" style={{ fontSize: "10px" }}>{c.count}</span>
                    </div>
                    <p className="text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.5 }}>{c.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white mb-6">
              <h4 className="uppercase tracking-[0.12em] text-[#E8A830] mb-4 pb-3 border-b border-white/15" style={{ fontSize: "12px" }}>
                Par Categorie
              </h4>
              <div className="space-y-2">
                {categoriesFilter.filter(c => c !== "Toutes").map(cat => {
                  const count = boutiques.filter(b => b.category === cat).length;
                  return (
                    <button key={cat} onClick={() => setCatFilter(cat)}
                      className={`w-full flex items-center justify-between py-2 border-b border-white/5 last:border-0 hover:text-[#E8A830] transition-colors ${catFilter === cat ? "text-[#E8A830]" : "text-white/60"}`}
                      style={{ fontSize: "12px" }}>
                      <span>{cat}</span>
                      <span className="text-white/30" style={{ fontSize: "10px" }}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-[#E8DCCB] p-5 lg:p-6">
              <h4 className="uppercase tracking-[0.12em] mb-3" style={{ fontSize: "12px" }}>Nouvelles Adresses</h4>
              <p className="text-[#6B6355] mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Recevez nos decouvertes de boutiques et ateliers chaque mois.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white border border-black/8 px-4 py-2.5 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'inscrire
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Cr&eacute;er ma Boutique / Rejoindre l'&eacute;cosyst&egrave;me */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left — Text */}
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <span className="inline-flex items-center gap-2 bg-[#E8A830]/15 text-[#E8A830] px-4 py-1.5 mb-5 uppercase tracking-[0.15em]" style={{ fontSize: "10px" }}>
                  <Store size={13} /> Espace Vendeur
                </span>
                <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.15, letterSpacing: "0.03em" }}>
                  Cr&eacute;er ma Boutique<br />
                  <span className="text-[#E8A830]">Rejoindre l&rsquo;&eacute;cosyst&egrave;me</span>
                </h2>
                <p className="text-white/60 max-w-lg mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                  Vous &ecirc;tes cr&eacute;ateur, artisan ou commer&ccedil;ant&nbsp;? Rejoignez la premi&egrave;re plateforme d&eacute;di&eacute;e &agrave; la mode africaine.
                  B&eacute;n&eacute;ficiez d&rsquo;une vitrine digitale premium, d&rsquo;outils de gestion complets et d&rsquo;une communaut&eacute; de passionn&eacute;s.
                </p>

                {/* Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    { icon: Globe, title: "Visibilit\u00e9 continentale", desc: "Touchez des clients dans toute l'Afrique et la diaspora" },
                    { icon: Store, title: "Votre vitrine en ligne", desc: "Page boutique personnalis\u00e9e avec votre identit\u00e9 visuelle" },
                    { icon: TrendingUp, title: "Outils de croissance", desc: "Statistiques, promotions et gestion des commandes" },
                    { icon: Users, title: "Communaut\u00e9 IPPOO", desc: "R\u00e9seau de cr\u00e9ateurs, \u00e9v\u00e9nements et collaborations" },
                  ].map((b, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }}
                      className="flex gap-3 items-start bg-white/[0.04] border border-white/[0.06] p-3.5 hover:bg-white/[0.07] transition-colors">
                      <div className="shrink-0 w-8 h-8 bg-[#E8A830]/15 flex items-center justify-center">
                        <b.icon size={15} className="text-[#E8A830]" />
                      </div>
                      <div>
                        <h5 className="text-white mb-0.5" style={{ fontSize: "12px" }}>{b.title}</h5>
                        <p className="text-white/40" style={{ fontSize: "11px", lineHeight: 1.4 }}>{b.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/espace-vendeur"
                    className="inline-flex items-center justify-center gap-2 bg-[#E8A830] text-[#1A1A1A] px-7 py-3.5 hover:bg-[#D4A017] transition-colors uppercase tracking-[0.12em] group"
                    style={{ fontSize: "12px", fontWeight: 700 }}>
                    <Store size={16} />
                    Cr&eacute;er ma boutique
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link to="/espace-vendeur"
                    className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-7 py-3.5 hover:bg-white/5 transition-colors uppercase tracking-[0.12em]"
                    style={{ fontSize: "12px" }}>
                    En savoir plus
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right — Stats + Highlights */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { value: "500+", label: "Boutiques partenaires" },
                  { value: "14", label: "Pays couverts" },
                  { value: "50K+", label: "Clients actifs" },
                ].map((s, i) => (
                  <div key={i} className="bg-white/[0.04] border border-white/[0.06] p-4 text-center">
                    <div className="text-[#E8A830]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", lineHeight: 1 }}>{s.value}</div>
                    <div className="text-white/40 mt-1 uppercase tracking-wider" style={{ fontSize: "9px" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Process steps */}
              <div className="bg-white/[0.04] border border-white/[0.06] p-5 lg:p-6">
                <h4 className="text-[#E8A830] uppercase tracking-[0.12em] mb-4 pb-3 border-b border-white/[0.08]" style={{ fontSize: "11px" }}>
                  Comment &ccedil;a marche
                </h4>
                <div className="space-y-4">
                  {[
                    { step: "01", title: "Cr\u00e9ez votre compte vendeur", desc: "Inscription gratuite en 2 minutes avec vos informations de base." },
                    { step: "02", title: "Configurez votre boutique", desc: "Ajoutez vos produits, photos, prix et personnalisez votre page." },
                    { step: "03", title: "Lancez vos ventes", desc: "Votre boutique est en ligne ! G\u00e9rez commandes et livraisons." },
                    { step: "04", title: "Grandissez avec IPPOO", desc: "Acc\u00e9dez aux outils marketing, promotions et \u00e9v\u00e9nements exclusifs." },
                  ].map((s, i) => (
                    <div key={i} className="flex gap-4 items-start group">
                      <div className="shrink-0 w-9 h-9 bg-[#E8A830]/10 flex items-center justify-center text-[#E8A830] group-hover:bg-[#E8A830] group-hover:text-[#1A1A1A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>
                        {s.step}
                      </div>
                      <div>
                        <h5 className="text-white" style={{ fontSize: "13px" }}>{s.title}</h5>
                        <p className="text-white/35 mt-0.5" style={{ fontSize: "11px", lineHeight: 1.5 }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center gap-2 text-[#E8A830]">
                  <CheckCircle size={14} />
                  <span style={{ fontSize: "11px" }}>Inscription gratuite &mdash; Aucun frais fixe &mdash; Commission uniquement sur les ventes</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturesMarketplace />

      <ProductsSection seed="boutiques" accentColor="#E8A830" title="Shopping boutiques" subtitle="Pieces artisanales" />
    </div>
  );
}
