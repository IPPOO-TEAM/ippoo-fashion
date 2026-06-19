import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import {
  Clock, ArrowRight, Star, Heart, MapPin, Recycle, Tag, ShoppingBag,
  ChevronRight, TrendingUp, Eye, Search, Filter,
  ThumbsUp, Package, Shirt, X,
  Baby, Footprints, Gem, Briefcase, Crown, Home,
} from "lucide-react";
import figBantuKnots from "figma:asset/02a8abb52805f17ffb4cccfde22b7012ab4fe08f.png";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import { loadAllProducts } from "../data/friperieProductsLazy";
import type { FriperieProduct } from "../data/friperieProducts";
import { EditableSection } from "../components/cms/EditableSection";
import { useProgressiveRender } from "../hooks/useDeferredRender";

const img = {
  hero: "https://images.unsplash.com/photo-1751276651319-d311a9d0b8af?w=400&q=80",
  vintage: "https://images.unsplash.com/photo-1696962678565-bee84e6b9cb6?w=400&q=80",
  shopping: "https://images.unsplash.com/photo-1771430906090-a36870a9b8d2?w=400&q=80",
  market: "https://images.unsplash.com/photo-1772411535291-aa5884035934?w=400&q=80",
  eco: "https://images.unsplash.com/photo-1734868032501-448d1457dc38?w=400&q=80",
  denim: "https://images.unsplash.com/photo-1629737168222-baad8ecacebe?w=400&q=80",
  street: "https://images.unsplash.com/photo-1594385464373-91a02a3afeda?w=400&q=80",
  flea: "https://images.unsplash.com/photo-1680801237121-13222ddd73ba?w=400&q=80",
  accessories: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?w=400&q=80",
  circular: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=400&q=80",
};

// ── Catégories Friperie (9 catégories selon le cahier des charges) ──
const categories = [
  { id: "vetements-femme", name: "V\u00eatements Femme", icon: Shirt, color: "#D4568A", desc: "Robes, jupes, tops, pantalons, jeans, lingerie et plus", image: "https://images.unsplash.com/photo-1625646741211-711bdd65c570?w=400&q=80" },
  { id: "vetements-homme", name: "V\u00eatements Homme", icon: Shirt, color: "#0066FF", desc: "T-shirts, chemises, pulls, vestes, costumes et pantalons", image: "https://images.unsplash.com/photo-1567948579347-8d66a02cbf56?w=400&q=80" },
  { id: "vetements-enfants", name: "V\u00eatements Enfants & B\u00e9b\u00e9", icon: Baby, color: "#8B5CF6", desc: "Bodies, grenouill\u00e8res, robes, ensembles de 0 \u00e0 14 ans", image: "https://images.unsplash.com/photo-1552710307-8d1c604d6319?w=400&q=80" },
  { id: "chaussures", name: "Chaussures", icon: Footprints, color: "#F97316", desc: "Sneakers, sandales, talons, boots, bottes et sport", image: "https://images.unsplash.com/photo-1734178313867-30531963c136?w=400&q=80" },
  { id: "accessoires", name: "Accessoires", icon: Gem, color: "#10B981", desc: "Sacs, bijoux, ceintures, montres, lunettes et gants", image: "https://images.unsplash.com/photo-1778194116770-46e475ab3aa6?w=400&q=80" },
  { id: "categories-speciales", name: "Cat\u00e9gories sp\u00e9ciales", icon: Crown, color: "#C9A84C", desc: "Vintage, luxe seconde main, streetwear et grande taille", image: "https://images.unsplash.com/photo-1663044022559-9a0e0215abea?w=400&q=80" },
  { id: "maison-textiles", name: "Maison / Textiles", icon: Home, color: "#92400E", desc: "Draps, rideaux, nappes, plaids et d\u00e9corations", image: "https://images.unsplash.com/photo-1762090275507-3281d3b85366?w=400&q=80" },
  { id: "sacs-bagagerie", name: "Sacs & Bagagerie", icon: Briefcase, color: "#059669", desc: "Sacs \u00e0 main, sacs \u00e0 dos, valises et tote bags", image: "https://images.unsplash.com/photo-1546388556-40e4b23d8392?w=400&q=80" },
  { id: "divers", name: "Divers", icon: Package, color: "#EF4444", desc: "Trouvailles rares, pi\u00e8ces collectors, upcycling et lots", image: "https://images.unsplash.com/photo-1692689386358-910e46764d20?w=400&q=80" },
];

// ── Friperies partenaires ──
const friperies = [
  {
    id: 1,
    name: "Frip' Chic Dakar",
    location: "Dakar, Sénégal",
    image: img.hero,
    specialty: "Vintage européen & wax recyclé",
    rating: 4.9,
    reviews: 287,
    priceRange: "500 - 15 000 FCFA",
    badge: "Coup de coeur",
    badgeColor: "#E91E8C",
    items: 1240,
    desc: "La référence de la friperie haut de gamme à Dakar. Sélection pointue de pièces vintage européennes et créations upcyclées en wax.",
  },
  {
    id: 2,
    name: "Seconde Vie Abidjan",
    location: "Abidjan, Côte d'Ivoire",
    image: img.market,
    specialty: "Mode durable & streetwear vintage",
    rating: 4.8,
    reviews: 203,
    priceRange: "1 000 - 25 000 FCFA",
    badge: "Populaire",
    badgeColor: "#F97316",
    items: 890,
    desc: "Spécialiste du streetwear vintage et de la mode durable. Chaque pièce est soigneusement sélectionnée et reconditionnée.",
  },
  {
    id: 3,
    name: "Trésors de Mama",
    location: "Douala, Cameroun",
    image: img.flea,
    specialty: "Fripe traditionnelle & accessoires",
    rating: 4.7,
    reviews: 156,
    priceRange: "300 - 8 000 FCFA",
    badge: "Meilleurs prix",
    badgeColor: "#10B981",
    items: 2100,
    desc: "Le plus grand choix de friperie à Douala. Des milliers de pièces renouvelées chaque semaine à des prix imbattables.",
  },
  {
    id: 4,
    name: "Vintage Lab Lagos",
    location: "Lagos, Nigeria",
    image: img.vintage,
    specialty: "Pièces collector & denim rare",
    rating: 4.9,
    reviews: 342,
    priceRange: "2 000 - 50 000 FCFA",
    badge: "Premium",
    badgeColor: "#0066FF",
    items: 560,
    desc: "Le laboratoire du vintage à Lagos. Pièces rares, denim collector et accessoires d'exception sélectionnés avec expertise.",
  },
  {
    id: 5,
    name: "Éco-Frip' Bamako",
    location: "Bamako, Mali",
    image: img.eco,
    specialty: "Upcycling & créations artisanales",
    rating: 4.6,
    reviews: 98,
    priceRange: "800 - 12 000 FCFA",
    badge: "Éco-responsable",
    badgeColor: "#10B981",
    items: 430,
    desc: "Atelier-friperie qui transforme les textiles de seconde main en créations uniques. Commerce équitable et zéro déchet.",
  },
  {
    id: 6,
    name: "La Bonne Trouvaille",
    location: "Lomé, Togo",
    image: img.shopping,
    specialty: "Mode femme & enfant vintage",
    rating: 4.7,
    reviews: 175,
    priceRange: "500 - 10 000 FCFA",
    badge: "Nouveau",
    badgeColor: "#EF4444",
    items: 780,
    desc: "Friperie spécialisée dans la mode femme et enfant. Arrivages hebdomadaires et sélection soignée pour toute la famille.",
  },
];

// ── Produits vedettes friperie ──
const featuredItems = [
  { id: 101, name: "Veste en Jean Levi's Vintage 90s", price: 8500, oldPrice: 15000, rating: 4.8, reviews: 45, image: img.denim, badge: "-43%", badgeColor: "#EF4444", condition: "Excellent", size: "M", era: "Années 90" },
  { id: 102, name: "Robe Maxi Wax Upcyclée", price: 12000, rating: 4.9, reviews: 32, image: img.vintage, badge: "Unique", badgeColor: "#E91E8C", condition: "Neuf (upcyclé)", size: "S/M", era: "Création 2026" },
  { id: 103, name: "Sac à Main Cuir Vintage", price: 6500, oldPrice: 9000, rating: 4.7, reviews: 67, image: img.accessories, badge: "Best-seller", badgeColor: "#F97316", condition: "Très bon", size: "Unique", era: "Années 80" },
  { id: 104, name: "Ensemble Wax Patchwork", price: 18500, rating: 4.9, reviews: 28, image: img.market, badge: "Collector", badgeColor: "#0066FF", condition: "Comme neuf", size: "L", era: "Vintage revisité" },
  { id: 105, name: "Blazer Oversize Tweed Rétro", price: 9800, oldPrice: 14000, rating: 4.6, reviews: 51, image: img.eco, badge: "-30%", badgeColor: "#EF4444", condition: "Bon état", size: "M/L", era: "Années 2000" },
  { id: 106, name: "Foulard en Soie Imprimé Africain", price: 3500, rating: 4.8, reviews: 89, image: img.flea, badge: "Populaire", badgeColor: "#10B981", condition: "Excellent", size: "Unique", era: "Années 70" },
];

// ��─ Articles/guides ──
const articles = [
  { id: 1, cat: "Guide", title: "Comment chiner comme une pro : 10 astuces pour d\u00e9nicher les meilleures pi\u00e8ces", excerpt: "Les secrets des chineuses expertes pour rep\u00e9rer les tr\u00e9sors cach\u00e9s dans les friperies africaines.", image: "https://images.unsplash.com/photo-1675345555585-e3448d825b12?w=400&q=80", date: "16 Mars 2026", readTime: "8 min", views: 5670 },
  { id: 2, cat: "Tendance", title: "La friperie luxe : quand la seconde main devient premium", excerpt: "Comment les friperies haut de gamme red\u00e9finissent le march\u00e9 du vintage en Afrique.", image: "https://images.unsplash.com/photo-1687052093309-7a14efa58ecb?w=400&q=80", date: "14 Mars 2026", readTime: "6 min", views: 4320 },
  { id: 3, cat: "Dossier", title: "L'\u00e9conomie circulaire de la mode en Afrique de l'Ouest", excerpt: "Du march\u00e9 HLM de Dakar aux concept stores de Lagos : cartographie de la fripe africaine.", image: "https://images.unsplash.com/photo-1650499311129-5dc75c1038e6?w=400&q=80", date: "12 Mars 2026", readTime: "10 min", views: 3890 },
  { id: 4, cat: "Upcycling", title: "Transformer une fripe en pi\u00e8ce de cr\u00e9ateur : 5 tutoriels faciles", excerpt: "Couture, teinture, customisation : donnez une seconde vie \u00e0 vos trouvailles vintage.", image: "https://images.unsplash.com/photo-1744808336885-c6b2425c3f1e?w=400&q=80", date: "10 Mars 2026", readTime: "7 min", views: 2780 },
  { id: 5, cat: "Street Style", title: "Les looks 100% friperie qui font sensation \u00e0 Abidjan", excerpt: "Street style : ces fashion addicts qui composent des looks incroyables uniquement en seconde main.", image: img.street, date: "8 Mars 2026", readTime: "5 min", views: 4560 },
];

// ── Conseils chinage ──
const tips = [
  { icon: Search, title: "Inspectez minutieusement", desc: "Vérifiez les coutures, fermetures, taches et l'état général avant d'acheter. Un petit défaut peut être réparé, un gros non.", color: "#F97316" },
  { icon: Tag, title: "Négociez avec respect", desc: "La négociation fait partie de la culture, mais restez fair-play. Un bon prix est un prix juste pour les deux parties.", color: "#E91E8C" },
  { icon: Recycle, title: "Pensez transformation", desc: "Une pièce trop grande peut être retouchée, un tissu vintage peut devenir un accessoire. Voyez le potentiel !", color: "#10B981" },
  { icon: TrendingUp, title: "Suivez les arrivages", desc: "Les meilleures pièces partent vite. Suivez vos friperies préférées sur les réseaux pour être alerté(e) des nouveautés.", color: "#0066FF" },
];

// ── Impact chiffres ──
const impact = [
  { label: "Tonnes de textiles sauvés", value: "12 500", unit: "/an", color: "#10B981" },
  { label: "Emplois créés", value: "8 400", unit: "+", color: "#F97316" },
  { label: "Économie moyenne", value: "70", unit: "%", color: "#0066FF" },
  { label: "Pièces uniques", value: "98", unit: "%", color: "#E91E8C" },
];

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// Map local friperie item IDs to ProductDetail IDs
const friperieIdMap: Record<number, number> = { 101: 1, 102: 5, 103: 3, 104: 7, 105: 9, 106: 11 };

export function Friperie() {
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = React.useState("");

  // Async product loading
  const [allFriperieProducts, setAllFriperieProducts] = React.useState<FriperieProduct[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = React.useState(true);

  // Advanced product filters
  const [showFilters, setShowFilters] = React.useState(false);
  const [productSearch, setProductSearch] = React.useState("");
  const [debouncedProductSearch, setDebouncedProductSearch] = React.useState("");
  const [filterCondition, setFilterCondition] = React.useState("all");

  // Debounce product search to reduce filtering Long Tasks
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedProductSearch(productSearch);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [productSearch]);
  const [filterPriceMin, setFilterPriceMin] = React.useState(0);
  const [filterPriceMax, setFilterPriceMax] = React.useState(200000);
  const [filterSort, setFilterSort] = React.useState<"price-asc" | "price-desc" | "rating" | "newest">("rating");
  const [filterCategory, setFilterCategory] = React.useState("all");
  const [cataloguePage, setCataloguePage] = React.useState(1);
  const ITEMS_PER_PAGE = 12;

  // Load products asynchronously
  React.useEffect(() => {
    loadAllProducts()
      .then((products) => {
        setAllFriperieProducts(products);
        setIsLoadingProducts(false);
      })
      .catch((error) => {
        console.error("[Friperie] Error loading products:", error);
        setIsLoadingProducts(false);
      });
  }, []);

  const conditions = ["all", "Comme neuf", "Excellent", "Très bon", "Bon état", "Vintage authentique"] as const;
  const productCategories = ["all", "Vêtements Femme", "Vêtements Homme", "Vêtements Enfants & Bébé", "Chaussures", "Accessoires", "Catégories spéciales", "Maison / Textiles", "Sacs & Bagagerie", "Divers"];

  // État pour les produits filtrés avec calcul asynchrone
  const [filteredProducts, setFilteredProducts] = React.useState<FriperieProduct[]>([]);
  const [isFiltering, setIsFiltering] = React.useState(false);

  // Filtrage asynchrone pour éviter les Long Tasks
  React.useEffect(() => {
    if (allFriperieProducts.length === 0) {
      setFilteredProducts([]);
      return;
    }

    setIsFiltering(true);

    const filterAsync = () => {
      return new Promise<FriperieProduct[]>((resolve) => {
        const runFilter = () => {
          let products = [...allFriperieProducts];

          // Applique les filtres de manière séquentielle
          if (filterCategory !== "all") {
            products = products.filter((p) => p.category === filterCategory);
          }
          if (filterCondition !== "all") {
            products = products.filter((p) => p.condition === filterCondition);
          }
          products = products.filter((p) => p.price >= filterPriceMin && p.price <= filterPriceMax);

          if (debouncedProductSearch) {
            const q = debouncedProductSearch.toLowerCase();
            products = products.filter((p) =>
              p.name.toLowerCase().includes(q) ||
              p.subcategory.toLowerCase().includes(q) ||
              p.tags.some((t) => t.toLowerCase().includes(q))
            );
          }

          // Tri
          switch (filterSort) {
            case "price-asc": products.sort((a, b) => a.price - b.price); break;
            case "price-desc": products.sort((a, b) => b.price - a.price); break;
            case "rating": products.sort((a, b) => b.rating - a.rating); break;
            case "newest": products.sort((a, b) => b.id - a.id); break;
          }

          resolve(products);
        };

        // Utilise requestIdleCallback si disponible, sinon setTimeout
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(() => runFilter(), { timeout: 200 });
        } else {
          setTimeout(runFilter, 16); // ~1 frame à 60fps
        }
      });
    };

    filterAsync().then((products) => {
      setFilteredProducts(products);
      setIsFiltering(false);
    });
  }, [allFriperieProducts, filterCategory, filterCondition, filterPriceMin, filterPriceMax, debouncedProductSearch, filterSort]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice((cataloguePage - 1) * ITEMS_PER_PAGE, cataloguePage * ITEMS_PER_PAGE);

  // Rendu progressif pour éviter les Long Tasks - paramètres optimisés
  const visibleProducts = useProgressiveRender(paginatedProducts, 6, 3, 30);

  const resetFilters = () => {
    setFilterCategory("all"); setFilterCondition("all"); setFilterPriceMin(0); setFilterPriceMax(200000); setProductSearch(""); setDebouncedProductSearch(""); setFilterSort("rating"); setCataloguePage(1);
  };

  const activeFilterCount = [filterCategory !== "all", filterCondition !== "all", filterPriceMin > 0, filterPriceMax < 200000, debouncedProductSearch !== ""].filter(Boolean).length;

  // Calcul optimisé du nombre de produits par catégorie
  const productCountByCategory = React.useMemo(() => {
    if (allFriperieProducts.length === 0) return {};
    const counts: Record<string, number> = {};
    allFriperieProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [allFriperieProducts]);

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredFriperies = friperies.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Rendu progressif pour catégories et items vedettes - rendu plus rapide
  const visibleCategories = useProgressiveRender(categories, 6, 3, 20);
  const visibleFeaturedItems = useProgressiveRender(featuredItems, 3, 3, 30);
  const visibleFriperies = useProgressiveRender(filteredFriperies, 3, 3, 30);

  return (
    <div>
      <EditableSection pageId="friperie" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div
          className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]"
          style={{ fontSize: "11px" }}
        >
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>
            Friperie
          </span>
        </div>
      </div>

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={img.hero}
            alt="Friperie africaine"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>

        {/* Decorative circles */}
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 left-1/4 w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)" }}
        />

        {/* Floating editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.18, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block absolute right-12 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figBantuKnots} alt="" className="w-[260px] h-auto" style={{ filter: "saturate(0.7)" }} />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span
                className="px-3 py-1.5 text-white uppercase tracking-[0.15em]"
                style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#F97316" }}
              >
                Friperie
              </span>
              <span
                className="text-white/50 uppercase tracking-[0.15em]"
                style={{ fontSize: "9px", fontWeight: 700 }}
              >
                <strong className="text-white" style={{ fontWeight: 700 }}>9</strong> catégories &bull; <strong className="text-white" style={{ fontWeight: 700 }}>400+</strong> pièces
              </span>
            </div>

            <h1
              className="text-white uppercase m-0 mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 6vw, 56px)",
                letterSpacing: "0.06em",
                lineHeight: 1.05,
                fontWeight: 700,
              }}
            >
              La mode seconde main d'exception
            </h1>

            <p
              className="text-white/50 mb-8 max-w-lg"
              style={{ fontSize: "15px", lineHeight: 1.8 }}
            >
              Découvrez les meilleures friperies d'Afrique, des pièces vintage uniques et l'art
              du chinage. Mode durable, prix accessibles, style incomparable.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-8 lg:gap-12">
              {[
                { value: "6", label: "Friperies" },
                { value: "5 200", label: "Pièces" },
                { value: "70%", label: "Économie moy." },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-[#D4B68A]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(22px, 3vw, 32px)",
                      fontWeight: 700,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-white/30 uppercase tracking-[0.15em] mt-1"
                    style={{ fontSize: "9px" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ CATÉGORIES VISUELLES ══════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
              {isLoadingProducts ? "Chargement..." : isFiltering ? "Filtrage..." : `${allFriperieProducts.length} articles disponibles`}
            </span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", fontWeight: 700 }}>
              Explorer les cat&eacute;gories
            </h2>
            <p className="text-[#6B6355] m-0 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Choisissez une cat&eacute;gorie pour d&eacute;couvrir tous les articles disponibles en seconde main.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCategories.map((cat, i) => {
              const count = productCountByCategory[cat.name] || 0;
              return (
                <div key={cat.id}>
                <Link
                  to={`/friperie/categorie/${cat.id}`}
                  className="group relative overflow-hidden text-left bg-[#1A1A1A] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all block"
                  style={{ aspectRatio: "16/10" }}
                >
                  <ImageWithFallback src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.color}30` }}>
                        <cat.icon size={14} style={{ color: cat.color }} />
                      </div>
                      <span className="px-2 py-0.5 text-white/80 uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "rgba(255,255,255,0.1)" }}>
                        {count} articles
                      </span>
                    </div>
                    <h3 className="text-white m-0 mb-1 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700 }}>
                      {cat.name}
                    </h3>
                    <p className="text-white/50 m-0" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                      {cat.desc}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-white/40 group-hover:text-[#D4B68A] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <span className="uppercase tracking-[0.1em]">Voir les 100 articles</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════ CATALOGUE COMPLET + FILTRES AVANCÉS ══════════════════ */}
      <section id="catalogue" className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
                {filteredProducts.length} articles trouvés
              </span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", fontWeight: 700 }}>
                Parcourir le catalogue
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 border transition-all ${showFilters ? "bg-[#F97316] text-white border-[#F97316]" : "bg-white text-[#1A1A1A] border-black/10 hover:border-[#F97316]/40"}`}
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                <Filter size={14} />
                Filtres {activeFilterCount > 0 && <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center" style={{ fontSize: "9px" }}>{activeFilterCount}</span>}
              </button>
              <select
                value={filterSort}
                onChange={(e) => { setFilterSort(e.target.value as any); setCataloguePage(1); }}
                className="px-4 py-2.5 border border-black/10 bg-white text-[#1A1A1A] outline-none"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                <option value="rating">Meilleures notes</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="newest">Plus récents</option>
              </select>
            </div>
          </div>

          {/* Filters panel */}
          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-8 p-5 bg-[#FAFAF8] border border-black/6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Search */}
                <div>
                  <label className="block text-[#1A1A1A] mb-2" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Rechercher</label>
                  <div className="flex items-center gap-2 bg-white border border-black/10 px-3 py-2">
                    <Search size={14} className="text-[#6B6355]/40" />
                    <input type="text" value={productSearch} onChange={(e) => { setProductSearch(e.target.value); setCataloguePage(1); }} placeholder="Nom, style, tag..." className="bg-transparent outline-none flex-1 text-[#1A1A1A]" style={{ fontSize: "12px" }} />
                  </div>
                </div>
                {/* Category */}
                <div>
                  <label className="block text-[#1A1A1A] mb-2" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Catégorie</label>
                  <select value={filterCategory} onChange={(e) => { setFilterCategory(e.target.value); setCataloguePage(1); }} className="w-full px-3 py-2 border border-black/10 bg-white text-[#1A1A1A] outline-none" style={{ fontSize: "12px" }}>
                    {productCategories.map((c) => <option key={c} value={c}>{c === "all" ? "Toutes les catégories" : c}</option>)}
                  </select>
                </div>
                {/* Condition */}
                <div>
                  <label className="block text-[#1A1A1A] mb-2" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>État</label>
                  <select value={filterCondition} onChange={(e) => { setFilterCondition(e.target.value); setCataloguePage(1); }} className="w-full px-3 py-2 border border-black/10 bg-white text-[#1A1A1A] outline-none" style={{ fontSize: "12px" }}>
                    {conditions.map((c) => <option key={c} value={c}>{c === "all" ? "Tous les états" : c}</option>)}
                  </select>
                </div>
                {/* Price range */}
                <div>
                  <label className="block text-[#1A1A1A] mb-2" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Prix (FCFA)</label>
                  <div className="flex items-center gap-2">
                    <input type="number" value={filterPriceMin || ""} onChange={(e) => { setFilterPriceMin(Number(e.target.value) || 0); setCataloguePage(1); }} placeholder="Min" className="w-full px-3 py-2 border border-black/10 bg-white text-[#1A1A1A] outline-none" style={{ fontSize: "12px" }} />
                    <span className="text-[#6B6355]">·</span>
                    <input type="number" value={filterPriceMax === 200000 ? "" : filterPriceMax} onChange={(e) => { setFilterPriceMax(Number(e.target.value) || 200000); setCataloguePage(1); }} placeholder="Max" className="w-full px-3 py-2 border border-black/10 bg-white text-[#1A1A1A] outline-none" style={{ fontSize: "12px" }} />
                  </div>
                </div>
              </div>
              {activeFilterCount > 0 && (
                <button onClick={resetFilters} className="mt-4 flex items-center gap-1 text-[#F97316] hover:text-[#D4680A] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
                  <X size={12} /> Réinitialiser les filtres
                </button>
              )}
            </motion.div>
          )}

          {/* Product grid */}
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {visibleProducts.map((product, i) => (
                  <div
                    key={product.id}
                    className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
                  >
                    <Link to={`/friperie/${product.id}`} className="block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                        <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        {product.oldPrice && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#EF4444" }}>
                            -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                          </span>
                        )}
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/90 text-[#1A1A1A] uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700 }}>
                          {product.condition}
                        </span>
                        <button
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(product.id); }}
                          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
                        >
                          <Heart size={14} className={liked.has(product.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "9px" }}>{product.category}</span>
                          <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>•</span>
                          <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>{product.subcategory}</span>
                        </div>
                        <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#F97316] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3, fontWeight: 700 }}>
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }, (_, si) => (
                              <Star key={si} size={10} className={si < Math.floor(product.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                            ))}
                          </div>
                          <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>({product.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{formatFCFA(product.price)}</span>
                          {product.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "11px" }}>{formatFCFA(product.oldPrice)}</span>}
                        </div>
                        {product.canBulkOrder && (
                          <div className="flex items-center gap-1 mt-2 text-[#10B981]" style={{ fontSize: "9px", fontWeight: 700 }}>
                            <Package size={10} /> Achat groupé -{product.bulkDiscount}%
                          </div>
                        )}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Loading indicator for progressive render */}
              {visibleProducts.length < paginatedProducts.length && (
                <div className="text-center py-6">
                  <div className="animate-spin w-8 h-8 border-3 border-[#F97316] border-t-transparent rounded-full mx-auto" />
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setCataloguePage(Math.max(1, cataloguePage - 1))}
                    disabled={cataloguePage === 1}
                    className="px-3 py-2 border border-black/10 text-[#6B6355] hover:border-[#F97316] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    ← Précédent
                  </button>
                  {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCataloguePage(page)}
                        className={`w-9 h-9 flex items-center justify-center border transition-colors ${cataloguePage === page ? "bg-[#F97316] text-white border-[#F97316]" : "border-black/10 text-[#6B6355] hover:border-[#F97316]"}`}
                        style={{ fontSize: "12px", fontWeight: 700 }}
                      >
                        {page}
                      </button>
                    );
                  })}
                  {totalPages > 7 && <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>...</span>}
                  <button
                    onClick={() => setCataloguePage(Math.min(totalPages, cataloguePage + 1))}
                    disabled={cataloguePage === totalPages}
                    className="px-3 py-2 border border-black/10 text-[#6B6355] hover:border-[#F97316] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    Suivant →
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <Search size={32} className="text-[#6B6355]/20 mx-auto mb-4" />
              <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>Aucun article ne correspond à vos critères</p>
              <button onClick={resetFilters} className="mt-3 text-[#F97316] hover:underline" style={{ fontSize: "12px", fontWeight: 700 }}>Réinitialiser les filtres</button>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════ PRODUITS VEDETTES ══════════════════ */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span
                className="text-[#F97316] uppercase tracking-[0.2em] block mb-2"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Trouvailles de la semaine
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 32px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                  fontWeight: 700,
                }}
              >
                Pièces coup de coeur
              </h2>
            </div>
            <Link
              to="/catalogue"
              className="hidden sm:flex items-center gap-2 text-[#F97316] hover:gap-3 transition-all"
            >
              <span
                className="uppercase tracking-[0.12em]"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Tout voir
              </span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFeaturedItems.map((item, i) => (
              <div
                key={item.id}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
              >
                <Link to={`/produit/${friperieIdMap[item.id] || 1}`} className="block">
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {item.badge && (
                      <span
                        className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]"
                        style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}
                      >
                        {item.badge}
                      </span>
                    )}
                    {/* Condition badge */}
                    <span
                      className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/90 text-[#1A1A1A] uppercase tracking-[0.08em]"
                      style={{ fontSize: "8px", fontWeight: 700 }}
                    >
                      {item.condition}
                    </span>
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(item.id); }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
                    >
                      <Heart
                        size={14}
                        className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"}
                      />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4 lg:p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "9px" }}>
                        {item.era}
                      </span>
                      <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>•</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>
                        Taille {item.size}
                      </span>
                    </div>
                    <h3
                      className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#F97316] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "16px",
                        lineHeight: 1.3,
                        fontWeight: 700,
                      }}
                    >
                      {item.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }, (_, si) => (
                          <Star
                            key={si}
                            size={11}
                            className={si < Math.floor(item.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"}
                          />
                        ))}
                      </div>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>
                        {item.rating}
                      </span>
                      <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>
                        ({item.reviews} avis)
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>
                        {formatFCFA(item.price)}
                      </span>
                      {item.oldPrice && (
                        <span className="text-[#6B6355] line-through" style={{ fontSize: "12px" }}>
                          {formatFCFA(item.oldPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FRIPERIES PARTENAIRES ══════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <span
                className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Adresses incontournables
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 32px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                  fontWeight: 700,
                }}
              >
                Friperies partenaires
              </h2>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 bg-[#F5F0EB] px-4 py-2.5 w-full sm:w-auto sm:min-w-[280px]">
              <Search size={15} className="text-[#6B6355]/50" />
              <input
                type="text"
                placeholder="Rechercher une friperie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none flex-1 text-[#1A1A1A] placeholder-[#6B6355]/40"
                style={{ fontSize: "12px" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFriperies.map((frip, i) => (
              <div key={frip.id}>
                <Link
                  to={`/friperie/${frip.id}`}
                  className="group block bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    <ImageWithFallback
                      src={frip.image}
                      alt={frip.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    {frip.badge && (
                      <span
                        className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]"
                        style={{ fontSize: "8px", fontWeight: 700, backgroundColor: frip.badgeColor }}
                      >
                        {frip.badge}
                      </span>
                    )}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
                      <MapPin size={12} />
                      <span style={{ fontSize: "11px", fontWeight: 700 }}>{frip.location}</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3
                      className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#F97316] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "18px",
                        fontWeight: 700,
                      }}
                    >
                      {frip.name}
                    </h3>
                    <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                      {frip.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <span className="bg-[#F5F0EB] text-[#6B6355] px-2.5 py-1" style={{ fontSize: "9px", fontWeight: 700 }}>
                        {frip.specialty}
                      </span>
                      <span className="bg-[#F5F0EB] text-[#6B6355] px-2.5 py-1" style={{ fontSize: "9px", fontWeight: 700 }}>
                        {frip.priceRange}
                      </span>
                    </div>

                    {/* Bottom row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-[#D4B68A] fill-[#D4B68A]" />
                          <span style={{ fontSize: "12px", fontWeight: 700 }}>{frip.rating}</span>
                          <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>({frip.reviews})</span>
                        </div>
                        <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>
                          <strong style={{ fontWeight: 700 }}>{frip.items}</strong> articles
                        </span>
                      </div>
                      <ChevronRight size={16} className="text-[#6B6355]/30 group-hover:text-[#F97316] transition-colors" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {filteredFriperies.length === 0 && (
            <div className="text-center py-16">
              <Search size={32} className="text-[#6B6355]/20 mx-auto mb-4" />
              <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>
                Aucune friperie trouvée pour « {searchQuery} »
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════ IMPACT CHIFFRES ══════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span
              className="text-[#10B981] uppercase tracking-[0.2em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Impact positif
            </span>
            <h2
              className="text-white m-0 mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                letterSpacing: "0.04em",
                fontWeight: 700,
              }}
            >
              La friperie, un geste pour la planète
            </h2>
            <p className="text-white/40 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Chaque pièce achetée en seconde main est un pas vers une mode plus responsable.
              Voici l'impact concret de la communauté IPPOO Friperie.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {impact.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center bg-white/5 border border-white/8 p-6"
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    fontWeight: 700,
                    color: item.color,
                  }}
                >
                  {item.value}
                  <span style={{ fontSize: "clamp(14px, 2vw, 18px)" }}>{item.unit}</span>
                </div>
                <p className="text-white/40 m-0 mt-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CONSEILS CHINAGE ══════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <ImageWithFallback
                  src={img.shopping}
                  alt="Chiner en friperie"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 lg:right-8 bg-[#1A1A1A] text-white px-5 py-4 shadow-lg"
                style={{ maxWidth: "200px" }}
              >
                <div
                  className="text-[#D4B68A]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "28px",
                    fontWeight: 700,
                  }}
                >
                  4/5
                </div>
                <p className="text-white/60 m-0" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                  acheteuses déclarent que la fripe est devenue leur mode d'achat principal
                </p>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="text-[#F97316] uppercase tracking-[0.2em] block mb-3"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Guide du chinage
              </span>
              <h2
                className="m-0 mb-5"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3vw, 30px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                  lineHeight: 1.2,
                  fontWeight: 700,
                }}
              >
                L'art de dénicher des trésors en friperie
              </h2>
              <p className="text-[#6B6355] mb-8" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                La friperie est bien plus qu'un mode d'achat. C'est une aventure, une chasse aux trésors
                où patience et flair sont vos meilleurs atouts. Voici nos conseils pour chiner comme une pro.
              </p>

              <div className="space-y-4">
                {tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${tip.color}12` }}
                    >
                      <tip.icon size={16} style={{ color: tip.color }} />
                    </div>
                    <div>
                      <h4
                        className="m-0 mb-0.5 text-[#1A1A1A]"
                        style={{ fontSize: "14px", fontWeight: 700 }}
                      >
                        {tip.title}
                      </h4>
                      <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                        {tip.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════ ARTICLES ÉDITORIAUX ══════════════════ */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span
              className="text-[#E91E8C] uppercase tracking-[0.2em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Magazine
            </span>
            <h2
              className="m-0 mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                color: "#1A1A1A",
                letterSpacing: "0.03em",
                fontWeight: 700,
              }}
            >
              Articles & guides friperie
            </h2>
            <p className="text-[#6B6355] max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Conseils, tendances et inspirations pour maîtriser l'art de la seconde main.
            </p>
          </div>

          {/* Articles grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Main featured article */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span
                    className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block"
                    style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}
                  >
                    {articles[0].cat}
                  </span>
                  <h3
                    className="text-white m-0 mb-3"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(18px, 2.5vw, 24px)",
                      lineHeight: 1.3,
                      fontWeight: 700,
                    }}
                  >
                    {articles[0].title}
                  </h3>
                  <p className="text-white/50 mb-3 hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    {articles[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Clock size={11} /> {articles[0].readTime}
                    </span>
                    <span style={{ fontSize: "10px", fontWeight: 700 }}>{articles[0].date}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Eye size={11} /> {articles[0].views.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Side articles */}
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 4).map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm"
                >
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span
                      className="text-[#F97316] uppercase tracking-[0.1em] block mb-1"
                      style={{ fontSize: "8px", fontWeight: 700 }}
                    >
                      {article.cat}
                    </span>
                    <h4
                      className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "14px",
                        lineHeight: 1.3,
                        fontWeight: 700,
                      }}
                    >
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                        <Clock size={10} /> {article.readTime}
                      </span>
                      <span style={{ fontSize: "10px", fontWeight: 700 }}>{article.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom article */}
          {articles[4] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mt-5 group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-4 transition-all cursor-pointer hover:shadow-sm"
            >
              <div className="w-28 h-28 shrink-0 overflow-hidden">
                <ImageWithFallback
                  src={articles[4].image}
                  alt={articles[4].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className="text-[#E91E8C] uppercase tracking-[0.1em] block mb-1"
                  style={{ fontSize: "8px", fontWeight: 700 }}
                >
                  {articles[4].cat}
                </span>
                <h4
                  className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "15px",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {articles[4].title}
                </h4>
                <p className="text-[#6B6355] m-0 mb-2 hidden sm:block" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                  {articles[4].excerpt}
                </p>
                <div className="flex items-center gap-3 text-[#6B6355]">
                  <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <Clock size={10} /> {articles[4].readTime}
                  </span>
                  <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <Eye size={10} /> {articles[4].views.toLocaleString()}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ══════════════════ MODE CIRCULAIRE ══════════════════ */}
      <section className="bg-white border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#10B981]" />
            <div>
              <span
                className="text-[#10B981] uppercase tracking-[0.2em] block mb-1"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Économie circulaire
              </span>
              <h2
                className="m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(20px, 3vw, 28px)",
                  color: "#1A1A1A",
                  letterSpacing: "0.03em",
                  fontWeight: 700,
                }}
              >
                Comment fonctionne la friperie en Afrique
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Collecte", desc: "Les vêtements sont collectés en Europe, en Amérique et en Asie, puis triés par qualité et catégorie.", color: "#F97316", icon: Package },
              { step: "02", title: "Sélection", desc: "Les meilleures pièces sont sélectionnées, nettoyées et reconditionnées avec soin par les fripiers.", color: "#0066FF", icon: ThumbsUp },
              { step: "03", title: "Distribution", desc: "Les vêtements arrivent sur les marchés et dans les boutiques spécialisées du continent.", color: "#E91E8C", icon: ShoppingBag },
              { step: "04", title: "Seconde vie", desc: "Chaque pièce trouve un nouveau propriétaire, prolongeant sa durée de vie et réduisant le gaspillage.", color: "#10B981", icon: Recycle },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group border border-black/6 hover:border-black/15 p-5 transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-white w-8 h-8 flex items-center justify-center"
                    style={{ fontSize: "11px", fontWeight: 700, backgroundColor: item.color }}
                  >
                    {item.step}
                  </span>
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <h3
                  className="m-0 mb-2 text-[#1A1A1A]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  {item.title}
                </h3>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA NEWSLETTER ══════════════════ */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 0.12, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block absolute left-6 bottom-0 pointer-events-none z-[1]"
        >
          <img src={figTwoWomen} alt="" className="w-[220px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center relative z-10">
          <Recycle size={24} className="text-[#10B981] mx-auto mb-4" />
          <h2
            className="text-white m-0 mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(20px, 3vw, 30px)",
              letterSpacing: "0.04em",
              fontWeight: 700,
            }}
          >
            Alertes arrivages & bons plans friperie
          </h2>
          <p
            className="text-white/35 max-w-md mx-auto mb-8"
            style={{ fontSize: "13px", lineHeight: 1.7 }}
          >
            Recevez en avant-première les nouveaux arrivages, nos sélections vintage
            et les meilleures adresses friperie d'Afrique.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]"
            />
            <button
              className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity"
              style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#F97316" }}
            >
              S'abonner
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════ LIEN CATALOGUE ══════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link
              to="/mode-durable"
              className="group flex items-center gap-2 text-[#1A1A1A] hover:text-[#10B981] transition-colors"
            >
              <span className="uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                Découvrir la mode durable
              </span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <span className="hidden sm:inline text-[#6B6355]/30">|</span>
            <Link
              to="/boutiques"
              className="group flex items-center gap-2 text-[#1A1A1A] hover:text-[#F97316] transition-colors"
            >
              <span className="uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                Voir toutes les boutiques
              </span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <EditorialSection
        accentColor="#F97316"
        tag="Friperie, vintage et transmission"
        title="Le v&ecirc;tement comme"
        titleAccent="archive populaire"
        heroImage="https://images.unsplash.com/photo-1578583938321-efff7f124123?w=400&q=80"
        heroImageAlt="Portants de v&ecirc;tements vintage"
        subtitle="La friperie n'est pas seulement un march&eacute; du pass&eacute; : elle est une biblioth&egrave;que de tissus, un mus&eacute;e vivant du quotidien."
        topics={["Friperie", "Vintage", "Seconde main", "Classement des v&ecirc;tements", "V&ecirc;tement comme archive", "La fripe comme m&eacute;moire"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1681545303529-b6beb2e19f02?w=400&q=80",
            imageAlt: "Textiles et savoir-faire",
            text: "C'est pour cela qu'un classement des v&ecirc;tements, m&ecirc;me dans un espace contemporain comme celui de la friperie, du vintage, de la seconde main ou de la revente par cat&eacute;gories, ne devrait pas seulement ob&eacute;ir &agrave; une logique marchande ou d&eacute;corative. Il pourrait aussi raconter une histoire. Chaque pi&egrave;ce qui entre dans un march&eacute; de fripe arrive avec un pass&eacute;, un voyage, une provenance.",
          },
          {
            type: "quote",
            quote: "La fripe n'est pas seulement un march&eacute; du pass&eacute; ; elle est parfois une biblioth&egrave;que de tissus, une archive populaire, un mus&eacute;e vivant du quotidien. Elle fait circuler des h&eacute;ritages sans toujours les nommer. Chaque portant est une &eacute;tag&egrave;re de m&eacute;moire.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1776153380872-108ba14dc63d?w=400&q=80",
            imageAlt: "March&eacute; de textiles",
            text: "Sur les march&eacute;s de Cotonou, de Nairobi ou de Dakar, les ballots de fripe trouvent une seconde vie, r&eacute;interpr&eacute;t&eacute;s par le go&ucirc;t local.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1680713660046-67b7350ed679?w=400&q=80",
            imageAlt: "Transmission culturelle",
            text: "Redonner du sens &agrave; ces objets permet de faire comprendre que le v&ecirc;tement est aussi un instrument de transmission, un support de lecture du monde, un t&eacute;moin de ce que les soci&eacute;t&eacute;s ont v&eacute;cu, souffert, c&eacute;l&eacute;br&eacute; ou transform&eacute;. La friperie, quand elle est pens&eacute;e avec conscience, devient un acte de respect envers le v&ecirc;tement et envers ceux qui l'ont port&eacute; avant nous.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1746190362005-ee40a3bd67d1?w=400&q=80",
            imageAlt: "Artisanat textile",
            text: "En Afrique, la fripe cohabite avec une tradition textile vivante et vibrante. Les tailleurs des march&eacute;s transforment les pi&egrave;ces de seconde main en cr&eacute;ations uniques, ajoutent du wax &agrave; un jean, retaillent une veste europ&eacute;enne pour en faire une pi&egrave;ce hybride et audacieuse. C'est dans cette alchimie que na&icirc;t le style africain contemporain.",
          },
        ]}
      />

      <StripCTA
        text="Friperie haut de gamme &mdash; pi&egrave;ces vintage certifi&eacute;es et s&eacute;lectionn&eacute;es"
        buttonText="Voir la friperie premium"
        buttonLink="/friperie-haut-de-gamme"
        variant="accent"
      />

      <BannerCTA
        variant="dark"
        title="Vendez vos v&ecirc;tements sur IPPOO"
        subtitle="Donnez une seconde vie &agrave; vos pi&egrave;ces. D&eacute;posez vos articles en quelques clics et touchez des milliers d'acheteuses."
        buttonText="D&eacute;poser un article"
        buttonLink="/espace-vendeur"
        secondaryText="Comment &ccedil;a marche ?"
        secondaryLink="/reprise-seconde-vie"
      />
    </div>
  );
}
