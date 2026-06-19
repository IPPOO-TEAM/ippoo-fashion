import React from "react";
import { useParams, Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowLeft, Star, Heart, ShoppingBag, ChevronDown, Search, Tag, Recycle
} from "lucide-react";
import { getFriperieByCategory, friperieCategories } from "../data/friperieProductsFull";
import type { FriperieProduct } from "../data/friperieProducts";

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const conditionColor: Record<string, string> = {
  "Comme neuf": "#10B981",
  "Excellent": "#0066FF",
  "Tr\u00e8s bon": "#F97316",
  "Bon \u00e9tat": "#C9A84C",
  "Vintage authentique": "#8B2252",
};

const catImages: Record<string, string> = {
  "vetements-femme": "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=800",
  "vetements-homme": "https://images.unsplash.com/photo-1620511450270-47162b983078?w=800",
  "vetements-enfants": "https://images.unsplash.com/photo-1761510192987-9cf515022e39?w=800",
  "chaussures": "https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?w=800",
  "accessoires": "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=800",
  "categories-speciales": "https://images.unsplash.com/photo-1558769132-cb1aea1c8c6e?w=800",
  "maison-textiles": "https://images.unsplash.com/photo-1669312955962-04309e17c15f?w=800",
  "sacs-bagagerie": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
  "divers": "https://images.unsplash.com/photo-1656911545349-3a775d54f2b0?w=800",
};

export function FriperieCategory() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const catMeta = friperieCategories.find(c => c.id === categoryId);
  const allProducts = React.useMemo(() => categoryId ? getFriperieByCategory(categoryId) : [], [categoryId]);

  const [search, setSearch] = React.useState("");
  const [selectedSub, setSelectedSub] = React.useState("all");
  const [selectedCondition, setSelectedCondition] = React.useState("all");
  const [sortBy, setSortBy] = React.useState<"rating" | "price-asc" | "price-desc">("rating");
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [visibleCount, setVisibleCount] = React.useState(20);

  const subcategories = React.useMemo(() => [...new Set(allProducts.map(p => p.subcategory))], [allProducts]);
  const conditions = React.useMemo(() => [...new Set(allProducts.map(p => p.condition))], [allProducts]);

  const filtered = React.useMemo(() => {
    let prods = [...allProducts];
    if (selectedSub !== "all") prods = prods.filter(p => p.subcategory === selectedSub);
    if (selectedCondition !== "all") prods = prods.filter(p => p.condition === selectedCondition);
    if (search) {
      const q = search.toLowerCase();
      prods = prods.filter(p => p.name.toLowerCase().includes(q) || (p.brand && p.brand.toLowerCase().includes(q)) || p.subcategory.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case "price-asc": prods.sort((a, b) => a.price - b.price); break;
      case "price-desc": prods.sort((a, b) => b.price - a.price); break;
      case "rating": prods.sort((a, b) => b.rating - a.rating); break;
    }
    return prods;
  }, [allProducts, selectedSub, selectedCondition, search, sortBy]);

  const visible = filtered.slice(0, visibleCount);
  const toggleLike = (id: number) => { setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; }); };

  if (!catMeta || !categoryId) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center">
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>Cat&eacute;gorie introuvable</h1>
        <Link to="/friperie" className="text-[#B86B5A] mt-4 inline-block">Retour &agrave; la friperie</Link>
      </div>
    );
  }

  const priceMin = allProducts.length > 0 ? Math.min(...allProducts.map(p => p.price)) : 0;
  const priceMax = allProducts.length > 0 ? Math.max(...allProducts.map(p => p.price)) : 0;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/friperie" className="hover:text-[#B86B5A] transition-colors">Friperie</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{catMeta.category}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={catImages[categoryId] || ""} alt={catMeta.category} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 relative z-10">
          <Link to="/friperie" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-4 transition-colors" style={{ fontSize: "11px" }}>
            <ArrowLeft size={14} /> Retour Friperie
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <Recycle size={20} className="text-[#10B981]" />
            <h1 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 42px)" }}>
              {catMeta.category}
            </h1>
          </div>
          <p className="text-white/50 m-0 mb-2" style={{ fontSize: "14px" }}>
            {filtered.length} articles &bull; {formatFCFA(priceMin)} &ndash; {formatFCFA(priceMax)}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {subcategories.map(sub => (
              <button key={sub} onClick={() => { setSelectedSub(selectedSub === sub ? "all" : sub); setVisibleCount(20); }}
                className={`px-3 py-1.5 uppercase tracking-[0.1em] transition-all border ${selectedSub === sub ? "border-[#10B981] text-[#10B981] bg-[#10B981]/10" : "border-white/15 text-white/50 hover:border-white/30"}`}
                style={{ fontSize: "9px", fontWeight: 700 }}>{sub}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-[#FAF8F5] border-b border-black/5 sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[180px] relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setVisibleCount(20); }}
              placeholder="Rechercher..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-black/10 text-[#1A1A1A] placeholder-[#6B6355]/50 focus:border-[#B86B5A] focus:outline-none"
              style={{ fontSize: "12px" }} />
          </div>
          <select value={selectedCondition} onChange={e => { setSelectedCondition(e.target.value); setVisibleCount(20); }}
            className="px-3 py-2 bg-white border border-black/10 text-[#1A1A1A] focus:outline-none" style={{ fontSize: "12px" }}>
            <option value="all">&Eacute;tat : Tous</option>
            {conditions.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 bg-white border border-black/10 text-[#1A1A1A] focus:outline-none" style={{ fontSize: "12px" }}>
            <option value="rating">Meilleures notes</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix d&eacute;croissant</option>
          </select>
          <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{filtered.length} articles</span>
        </div>
      </div>

      {/* Grid */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag size={48} className="text-[#E8DCCB] mx-auto mb-4" />
              <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>Aucun article trouv&eacute;.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-5">
                {visible.map((item, i) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.4) }}
                    className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                    <Link to={`/friperie/${item.id}`} className="block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]"
                          style={{ fontSize: "7px", fontWeight: 700, backgroundColor: conditionColor[item.condition] || "#6B6355" }}>{item.condition}</span>
                        {item.oldPrice && (
                          <span className="absolute top-2 right-8 px-1.5 py-0.5 bg-[#EF4444] text-white uppercase tracking-[0.08em]"
                            style={{ fontSize: "7px", fontWeight: 700 }}>-{Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)}%</span>
                        )}
                        <button onClick={e => { e.preventDefault(); toggleLike(item.id); }}
                          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-white/90">
                          <Heart size={10} className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                        </button>
                      </div>
                      <div className="p-2.5">
                        {item.brand && <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "7px" }}>{item.brand}</span>}
                        <h3 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px", lineHeight: 1.3 }}>{item.name}</h3>
                        <div className="flex items-center gap-1 mb-1">
                          {Array.from({ length: 5 }, (_, si) => (
                            <Star key={si} size={7} className={si < Math.floor(item.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                          ))}
                          <span className="text-[#6B6355] ml-0.5" style={{ fontSize: "8px" }}>({item.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                          {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "9px" }}>{formatFCFA(item.oldPrice)}</span>}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Tag size={8} className="text-[#10B981]" />
                          <span className="text-[#6B6355]" style={{ fontSize: "8px" }}>{item.friperie}</span>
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
                    Charger plus ({Math.min(20, filtered.length - visibleCount)} articles) <ChevronDown size={14} />
                  </button>
                  <p className="text-[#6B6355] mt-2" style={{ fontSize: "11px" }}>{visibleCount} sur {filtered.length} affich&eacute;s</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
