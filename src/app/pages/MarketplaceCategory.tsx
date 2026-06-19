import React from "react";
import { useParams, Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowLeft, Star, Heart, ShoppingBag, ChevronDown, Filter,
  Search, SlidersHorizontal, X, ChevronRight
} from "lucide-react";
import { getMarketplaceProductsByCategory, marketplaceCategories, type MarketplaceProd } from "../data/marketplaceProducts";

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function MarketplaceCategory() {
  const { category } = useParams<{ category: string }>();
  const catMeta = marketplaceCategories.find(c => c.slug === category);
  const allProducts = React.useMemo(() => category ? getMarketplaceProductsByCategory(category) : [], [category]);

  const [search, setSearch] = React.useState("");
  const [selectedSub, setSelectedSub] = React.useState("all");
  const [sortBy, setSortBy] = React.useState<"rating" | "price-asc" | "price-desc">("rating");
  const [showFilters, setShowFilters] = React.useState(false);
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [visibleCount, setVisibleCount] = React.useState(20);

  const subcategories = React.useMemo(() => [...new Set(allProducts.map(p => p.subcategory))], [allProducts]);

  const filtered = React.useMemo(() => {
    let prods = [...allProducts];
    if (selectedSub !== "all") prods = prods.filter(p => p.subcategory === selectedSub);
    if (search) {
      const q = search.toLowerCase();
      prods = prods.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case "price-asc": prods.sort((a, b) => a.price - b.price); break;
      case "price-desc": prods.sort((a, b) => b.price - a.price); break;
      case "rating": prods.sort((a, b) => b.rating - a.rating); break;
    }
    return prods;
  }, [allProducts, selectedSub, search, sortBy]);

  const visible = filtered.slice(0, visibleCount);

  const toggleLike = (id: number) => {
    setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  if (!catMeta || !category) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center">
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>Cat&eacute;gorie introuvable</h1>
        <Link to="/marketplace" className="text-[#B86B5A] mt-4 inline-block">Retour &agrave; la marketplace</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/marketplace" className="hover:text-[#B86B5A] transition-colors">Marketplace</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{catMeta.label}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={catMeta.image} alt={catMeta.label} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 relative z-10">
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-4 transition-colors" style={{ fontSize: "11px" }}>
            <ArrowLeft size={14} /> Retour Marketplace
          </Link>
          <h1 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 42px)" }}>
            {catMeta.label}
          </h1>
          <p className="text-white/50 m-0 mb-4" style={{ fontSize: "14px" }}>
            {filtered.length} produits disponibles
          </p>
          <div className="flex flex-wrap gap-2">
            {subcategories.map(sub => (
              <button key={sub} onClick={() => { setSelectedSub(selectedSub === sub ? "all" : sub); setVisibleCount(20); }}
                className={`px-3 py-1.5 uppercase tracking-[0.1em] transition-all border ${selectedSub === sub ? "border-[#C9A84C] text-[#C9A84C] bg-[#C9A84C]/10" : "border-white/15 text-white/50 hover:border-white/30 hover:text-white/70"}`}
                style={{ fontSize: "9px", fontWeight: 700 }}>{sub}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters bar */}
      <div className="bg-[#FAF8F5] border-b border-black/5 sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px] relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setVisibleCount(20); }}
              placeholder="Rechercher un produit..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-black/10 text-[#1A1A1A] placeholder-[#6B6355]/50 focus:border-[#B86B5A] focus:outline-none transition-colors"
              style={{ fontSize: "12px" }} />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 bg-white border border-black/10 text-[#1A1A1A] focus:outline-none" style={{ fontSize: "12px" }}>
            <option value="rating">Meilleures notes</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix d&eacute;croissant</option>
          </select>
          <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{filtered.length} r&eacute;sultats</span>
        </div>
      </div>

      {/* Products grid */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag size={48} className="text-[#E8DCCB] mx-auto mb-4" />
              <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>Aucun produit trouv&eacute; pour cette recherche.</p>
              <button onClick={() => { setSearch(""); setSelectedSub("all"); }} className="text-[#B86B5A] mt-2" style={{ fontSize: "13px" }}>
                R&eacute;initialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-5">
                {visible.map((item, i) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.4) }}
                    className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                    <Link to={`/marketplace/produit/${item.id}`} className="block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        {item.badge && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]"
                            style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}>{item.badge}</span>
                        )}
                        <button onClick={e => { e.preventDefault(); toggleLike(item.id); }}
                          className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-white/90 hover:bg-white transition-colors">
                          <Heart size={12} className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                        </button>
                      </div>
                      <div className="p-3">
                        <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>{item.brand}</span>
                        <h3 className="text-[#1A1A1A] m-0 mb-1.5 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-1 mb-1.5">
                          {Array.from({ length: 5 }, (_, si) => (
                            <Star key={si} size={8} className={si < Math.floor(item.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                          ))}
                          <span className="text-[#6B6355] ml-0.5" style={{ fontSize: "9px" }}>({item.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                          {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "10px" }}>{formatFCFA(item.oldPrice)}</span>}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="text-center mt-10">
                  <button onClick={() => setVisibleCount(v => v + 20)}
                    className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]"
                    style={{ fontSize: "11px", fontWeight: 700 }}>
                    Charger plus ({Math.min(20, filtered.length - visibleCount)} produits) <ChevronDown size={14} />
                  </button>
                  <p className="text-[#6B6355] mt-2" style={{ fontSize: "11px" }}>
                    {visibleCount} sur {filtered.length} affich&eacute;s
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}