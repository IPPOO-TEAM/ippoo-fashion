import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles, Heart, ChevronRight } from "lucide-react";
import { getShopConfig, getShopProducts, getShopFeatured, type ShopProduct } from "../data/shopProducts";

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function ShopCatalogSection({ shopSlug, title, subtitle }: { shopSlug: string; title?: string; subtitle?: string }) {
  const config = getShopConfig(shopSlug);
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const toggleLike = (id: number) => setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  if (!config) return null;
  const accent = config.accentColor;
  const totalProducts = config.categories.length * 100;

  return (
    <section className="bg-white border-t border-black/5">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
        <div className="text-center mb-10">
          <span className="uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Catalogue</span>
          <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>
            {title || `${totalProducts} produits \u00e0 d\u00e9couvrir`}
          </h2>
          {subtitle && <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{subtitle}</p>}
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {config.categories.map((cat, ci) => (
            <div key={cat.slug}>
              <Link to={`/shop/${shopSlug}/${cat.slug}`} className="group block relative overflow-hidden bg-[#1A1A1A]" style={{ aspectRatio: ci < 3 ? "3/4" : "1" }}>
                <ImageWithFallback src={cat.image} alt={cat.label} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                  <span className="px-2 py-0.5 text-white/80 uppercase tracking-[0.1em] mb-2 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: `${accent}40` }}>100 produits</span>
                  <h3 className="text-white m-0 mb-1 group-hover:text-[#E8A830] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(13px, 2vw, 16px)" }}>{cat.label}</h3>
                  <div className="hidden sm:flex flex-wrap gap-1 mb-2">
                    {cat.subcategories.slice(0, 3).map(s => (
                      <span key={s} className="text-white/35" style={{ fontSize: "8px" }}>{s}</span>
                    ))}
                    {cat.subcategories.length > 3 && <span className="text-white/20" style={{ fontSize: "8px" }}>+{cat.subcategories.length - 3}</span>}
                  </div>
                  <span className="flex items-center gap-1 text-white/40 group-hover:text-[#E8A830] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Explorer <ChevronRight size={12} />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Featured products from first 2 categories */}
        {config.categories.slice(0, 2).map(cat => {
          const prods = getShopProducts(shopSlug, cat.slug).slice(0, 4);
          return (
            <div key={cat.slug} className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1A1A1A" }}>{cat.label}</h3>
                <Link to={`/shop/${shopSlug}/${cat.slug}`} className="flex items-center gap-1 hover:underline" style={{ fontSize: "11px", fontWeight: 700, color: accent }}>
                  Voir les 100 produits <ChevronRight size={12} />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {prods.map((item, pi) => (
                  <div key={item.id} className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                    <Link to={`/shop/${shopSlug}/produit/${item.id}`} className="block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        {item.badge && <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}>{item.badge}</span>}
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(item.id); }}
                          className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm">
                          <Heart size={12} className={liked.has(item.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                        </button>
                      </div>
                      <div className="p-3">
                        <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>{item.brand}</span>
                        <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#D4523A] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>{item.name}</h4>
                        <div className="flex items-center gap-1 mb-1">
                          {Array.from({ length: 5 }, (_, si) => (<Sparkles key={si} size={8} className={si < Math.floor(item.rating) ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#E8DCCB]"} />))}
                          <span className="text-[#6B6355] ml-0.5" style={{ fontSize: "9px" }}>({item.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                          {item.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "10px" }}>{formatFCFA(item.oldPrice)}</span>}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}