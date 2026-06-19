import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Search, Star, Heart, ShoppingBag, ChevronRight, ChevronDown,
  Tag, Package, X, SlidersHorizontal, Sparkles,
  Shirt, Gem, Footprints, Crown, Gift, Palette, ArrowRight, Store,
} from "lucide-react";
import { marketplaceCategories, getMarketplaceProductsByCategory, getAllMarketplaceProducts, type MarketplaceProd } from "../data/marketplaceProducts";
import { getAfricanImage } from "../utils/africanImages";
import { EditableSection } from "../components/cms/EditableSection";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// ── Cat&eacute;gory metadata ──
const categoryMeta: Record<string, { icon: React.ElementType; color: string; desc: string }> = {
  "mode-femme": { icon: Shirt, color: "#D4568A", desc: "Robes, jupes, tops, pantalons, vestes et ensembles" },
  "mode-homme": { icon: Shirt, color: "#0066FF", desc: "Chemises, t-shirts, pantalons, vestes et costumes" },
  "bijoux": { icon: Gem, color: "#C9A84C", desc: "Colliers, boucles d'oreilles, bracelets et bagues" },
  "beaute": { icon: Palette, color: "#E91E8C", desc: "Soins visage, corps, maquillage, cheveux et parfums" },
  "accessoires": { icon: Gift, color: "#10B981", desc: "Sacs, headwraps, ceintures et lunettes" },
  "chaussures": { icon: Footprints, color: "#F97316", desc: "Sandales, sneakers, talons et bottines" },
  "seduction": { icon: Sparkles, color: "#8B2252", desc: "Lingerie, nuisettes, parfums et coffrets" },
};

export function Marketplace() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [liked, setLiked] = React.useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLiked((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  // Get 4 featured products per category for the overview
  const featuredByCategory = React.useMemo(() => {
    return marketplaceCategories.map(cat => {
      const products = getMarketplaceProductsByCategory(cat.slug);
      return {
        ...cat,
        meta: categoryMeta[cat.slug] || { icon: Tag, color: "#6B6355", desc: "" },
        featured: products.slice(0, 4),
        total: products.length,
      };
    });
  }, []);

  const totalProducts = React.useMemo(() => featuredByCategory.reduce((a, c) => a + c.total, 0), [featuredByCategory]);

  // Search across all products
  const searchResults = React.useMemo(() => {
    if (!searchQuery || searchQuery.length < 2) return null;
    const q = searchQuery.toLowerCase();
    const all = getAllMarketplaceProducts();
    return all.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [searchQuery]);

  return (
    <div>
      <EditableSection pageId="marketplace" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Marketplace</span>
        </div>
      </div>

      {/* ══ HERO ══ */}
      <section className="relative bg-[#1A1A1A] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={getAfricanImage("runway", "marketplace-hero")} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Marketplace IPPOO</span>
              <span className="text-white/40 uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                <strong className="text-white" style={{ fontWeight: 700 }}>{totalProducts}</strong> produits &bull; 7 cat&eacute;gories
              </span>
            </div>
            <h1 className="text-white uppercase m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.08, fontWeight: 700 }}>
              La plus grande vitrine de mode africaine
            </h1>
            <p className="text-white/45 mb-8 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              700 produits authentiques &agrave; travers 7 univers : mode femme &amp; homme, bijoux, beaut&eacute;, accessoires, chaussures et s&eacute;duction. Chaque pi&egrave;ce raconte l'Afrique.
            </p>

            {/* Search */}
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit, une marque..."
                className="w-full pl-11 pr-4 py-3.5 bg-white/10 border border-white/15 text-white placeholder-white/30 focus:border-[#B86B5A] focus:outline-none backdrop-blur-sm"
                style={{ fontSize: "13px" }}
              />
            </div>

            {/* Quick stats */}
            <div className="flex items-center gap-8 mt-8">
              {[
                { label: "Cat\u00e9gories", value: "7" },
                { label: "Produits/cat.", value: "100" },
                { label: "Marques", value: "40+" },
                { label: "Pays", value: "18" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.12em] mt-0.5" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ SEARCH RESULTS OVERLAY ══ */}
      {searchResults && searchResults.length > 0 && (
        <section className="bg-white border-b border-black/5">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="m-0 text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>
                {searchResults.length} r&eacute;sultat{searchResults.length > 1 ? "s" : ""} pour &laquo;&nbsp;{searchQuery}&nbsp;&raquo;
              </h2>
              <button onClick={() => setSearchQuery("")} className="text-[#6B6355] flex items-center gap-1 hover:text-[#B86B5A]" style={{ fontSize: "11px" }}>
                <X size={12} /> Fermer
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {searchResults.map((item) => (
                <Link key={item.id} to={`/marketplace/produit/${item.id}`} className="group flex gap-3 bg-[#FAF8F5] p-3 hover:bg-[#F5F0EB] transition-colors">
                  <div className="w-16 h-16 shrink-0 overflow-hidden">
                    <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em] block" style={{ fontSize: "8px" }}>{item.brand}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-0.5 truncate group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px", fontWeight: 600 }}>{item.name}</h4>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ CATEGORIES QUICK NAV ══ */}
      <section className="bg-white border-b border-black/5 sticky top-[62px] lg:top-[108px] z-30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
            {featuredByCategory.map((cat) => {
              const Icon = cat.meta.icon;
              return (
                <Link
                  key={cat.slug}
                  to={`/marketplace/${cat.slug}`}
                  className="shrink-0 flex items-center gap-1.5 px-4 py-2 uppercase tracking-[0.1em] transition-all bg-[#F5F0EB] text-[#6B6355] hover:text-white"
                  style={{ fontSize: "10px", fontWeight: 700 }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = cat.meta.color; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#F5F0EB"; (e.currentTarget as HTMLElement).style.color = "#6B6355"; }}
                >
                  <Icon size={12} /> {cat.label} ({cat.total})
                </Link>
              );
            })}
            <Link to="/friperie" className="shrink-0 flex items-center gap-1.5 px-4 py-2 uppercase tracking-[0.1em] bg-[#F5F0EB] text-[#6B6355] hover:bg-[#10B981] hover:text-white transition-all" style={{ fontSize: "10px", fontWeight: 700 }}>
              <Package size={12} /> Friperie (900+)
            </Link>
          </div>
        </div>
      </section>

      {/* ══ CATEGORY CARDS GRID ══ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
          <div className="text-center mb-10">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>7 univers &bull; 700 produits</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 34px)", color: "#1A1A1A" }}>
              Parcourez nos cat&eacute;gories
            </h2>
            <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Chaque cat&eacute;gorie propose 100 produits soigneusement s&eacute;lectionn&eacute;s. Cliquez pour d&eacute;couvrir l'int&eacute;gralit&eacute; de la collection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredByCategory.map((cat, i) => {
              const Icon = cat.meta.icon;
              return (
                <motion.div key={cat.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <Link to={`/marketplace/${cat.slug}`} className="group block bg-[#1A1A1A] overflow-hidden relative" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={cat.image} alt={cat.label} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.meta.color}30` }}>
                          <Icon size={14} style={{ color: cat.meta.color }} />
                        </div>
                        <span className="px-2 py-0.5 text-white/70 uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "rgba(255,255,255,0.1)" }}>
                          {cat.total} produits
                        </span>
                      </div>
                      <h3 className="text-white m-0 mb-1 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700 }}>
                        {cat.label}
                      </h3>
                      <p className="text-white/50 m-0 mb-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                        {cat.meta.desc}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {cat.subcategories.slice(0, 4).map(sub => (
                          <span key={sub} className="px-2 py-0.5 text-white/50 bg-white/8" style={{ fontSize: "8px", fontWeight: 600 }}>{sub}</span>
                        ))}
                        {cat.subcategories.length > 4 && <span className="px-2 py-0.5 text-white/30" style={{ fontSize: "8px" }}>+{cat.subcategories.length - 4}</span>}
                      </div>
                      <div className="flex items-center gap-1 text-white/40 group-hover:text-[#D4B68A] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                        <span className="uppercase tracking-[0.1em]">Voir les {cat.total} produits</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ FEATURED PRODUCTS PER CATEGORY ══ */}
      {featuredByCategory.map((cat, ci) => {
        const Icon = cat.meta.icon;
        return (
          <section key={cat.slug} className={ci % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]"}>
            <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.meta.color}15` }}>
                    <Icon size={16} style={{ color: cat.meta.color }} />
                  </div>
                  <div>
                    <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>{cat.label}</h2>
                    <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{cat.total} produits disponibles</span>
                  </div>
                </div>
                <Link to={`/marketplace/${cat.slug}`} className="group flex items-center gap-1 hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px", fontWeight: 700, color: cat.meta.color }}>
                  Voir tout <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {cat.featured.map((product, pi) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: pi * 0.06 }}
                    className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                    <Link to={`/marketplace/produit/${product.id}`} className="block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                        <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        {product.badge && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: product.badgeColor || "#1A1A1A" }}>{product.badge}</span>
                        )}
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(product.id); }}
                          className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-white flex items-center justify-center transition-colors">
                          <Heart size={12} className={liked.has(product.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                        </button>
                      </div>
                      <div className="p-3">
                        <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>{product.brand}</span>
                        <h3 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-1 mb-1">
                          {Array.from({ length: 5 }, (_, si) => (
                            <Star key={si} size={8} className={si < Math.floor(product.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                          ))}
                          <span className="text-[#6B6355] ml-0.5" style={{ fontSize: "9px" }}>({product.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{formatFCFA(product.price)}</span>
                          {product.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "10px" }}>{formatFCFA(product.oldPrice)}</span>}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* ══ ALSO EXPLORE ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="text-center mb-8">
            <h2 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
              Explorez aussi
            </h2>
            <p className="text-white/40 m-0" style={{ fontSize: "13px" }}>D'autres espaces de la plateforme IPPOO Fashion</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link to="/friperie" className="group flex items-center gap-2 text-white hover:text-[#F97316] transition-colors">
              <Package size={16} className="text-white/30 group-hover:text-[#F97316]" />
              <span className="uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>Friperie (900+ articles)</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <span className="hidden sm:inline text-white/20">|</span>
            <Link to="/boutiques" className="group flex items-center gap-2 text-white hover:text-[#D4B68A] transition-colors">
              <Store size={16} className="text-white/30 group-hover:text-[#D4B68A]" />
              <span className="uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>Nos Boutiques</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <span className="hidden sm:inline text-white/20">|</span>
            <Link to="/espace-vendeur" className="group flex items-center gap-2 text-white hover:text-[#B86B5A] transition-colors">
              <Sparkles size={16} className="text-white/30 group-hover:text-[#B86B5A]" />
              <span className="uppercase tracking-[0.15em]" style={{ fontSize: "11px", fontWeight: 700 }}>Cr&eacute;er ma Boutique</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
