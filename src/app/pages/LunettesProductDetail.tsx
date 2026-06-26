import React from "react";
import { useParams, Link, useNavigate } from "react-router";
import { motion } from "../utils/motion-shim";
import { useCart, toCartProduct } from "../components/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowLeft, Sparkles, Heart, ShoppingBag, Check, ChevronRight, Truck, Shield, RotateCcw, Glasses, Eye, Ruler, Package } from "lucide-react";
import { getLunettesProduct, getLunettesProductsByCategory, lunettesCategories, type LunetteProduct } from "../data/lunettesProducts";

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function LunettesProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = React.useMemo(() => id ? getLunettesProduct(Number(id)) : undefined, [id]);
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [liked, setLiked] = React.useState(false);
  const [addedToCart, setAddedToCart] = React.useState(false);
  const [qty, setQty] = React.useState(1);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      product: toCartProduct({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: (product as any).brand,
      }),
      quantity: qty,
      selectedSize: "",
      selectedColor: product.colors?.[selectedColor]?.name ?? "",
      isBulkOrder: false,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    navigate("/checkout", {
      state: {
        productName: product.name,
        productImage: product.image,
        productPrice: product.price,
        productBrand: (product as any).brand || "IPPOO Lunettes",
        qty,
      },
    });
  };

  const catSlug = React.useMemo(() => {
    if (!product) return "";
    const cat = lunettesCategories.find(c => c.label === product.category);
    return cat?.slug || "";
  }, [product]);

  const related = React.useMemo(() => {
    if (!product || !catSlug) return [];
    return getLunettesProductsByCategory(catSlug).filter(p => p.id !== product.id && p.subcategory === product.subcategory).slice(0, 4);
  }, [product, catSlug]);

  if (!product) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center">
        <Glasses size={48} className="text-[#E8DCCB] mx-auto mb-4" />
        <h1 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1A1A1A" }}>Produit introuvable</h1>
        <Link to="/lunettes" className="text-[#C9A84C]">Retour aux lunettes</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/lunettes" className="hover:text-[#B86B5A] transition-colors">Lunettes</Link><span>/</span>
          {catSlug && <><Link to={`/lunettes/${catSlug}`} className="hover:text-[#B86B5A] transition-colors">{product.category}</Link><span>/</span></>}
          <span className="text-[#1A1A1A] truncate max-w-[200px]" style={{ fontWeight: 700 }}>{product.name}</span>
        </div>
      </div>

      {/* Product */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-14">
          <Link to={catSlug ? `/lunettes/${catSlug}` : "/lunettes"} className="inline-flex items-center gap-2 text-[#6B6355] hover:text-[#C9A84C] mb-6 transition-colors" style={{ fontSize: "11px" }}>
            <ArrowLeft size={14} /> Retour {product.category}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
            {/* Gallery */}
            <div>
              <motion.div key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative overflow-hidden bg-[#FAF8F5] mb-3" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={product.gallery[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: product.badgeColor || "#1A1A1A" }}>
                    {product.badge}
                  </span>
                )}
                <button onClick={() => setLiked(!liked)} className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm">
                  <Heart size={16} className={liked ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                </button>
              </motion.div>
              <div className="flex gap-2">
                {product.gallery.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`flex-1 overflow-hidden border-2 transition-colors ${selectedImage === i ? "border-[#C9A84C]" : "border-transparent hover:border-black/10"}`}
                    style={{ aspectRatio: "1" }}>
                    <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#C9A84C] uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700 }}>{product.brand}</span>
                <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>•</span>
                <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "10px" }}>{product.subcategory}</span>
              </div>

              <h1 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Sparkles key={i} size={14} className={i < Math.floor(product.rating) ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#E8DCCB]"} />
                  ))}
                </div>
                <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{product.rating}/5 ({product.reviews} avis)</span>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-[#1A1A1A]" style={{ fontSize: "28px", fontWeight: 700 }}>{formatFCFA(product.price)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-[#6B6355] line-through" style={{ fontSize: "16px" }}>{formatFCFA(product.oldPrice)}</span>
                    <span className="px-2 py-0.5 bg-[#EF4444]/10 text-[#EF4444]" style={{ fontSize: "11px", fontWeight: 700 }}>
                      -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {product.description}
              </p>

              {/* Key specs */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-[#FAF8F5] p-3 text-center">
                  <Ruler size={14} className="text-[#C9A84C] mx-auto mb-1" />
                  <span className="text-[#1A1A1A] block" style={{ fontSize: "11px", fontWeight: 700 }}>{product.weight}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>Poids</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 text-center">
                  <Shield size={14} className="text-[#C9A84C] mx-auto mb-1" />
                  <span className="text-[#1A1A1A] block" style={{ fontSize: "11px", fontWeight: 700 }}>{product.protection}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>Protection</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 text-center">
                  <Eye size={14} className="text-[#C9A84C] mx-auto mb-1" />
                  <span className="text-[#1A1A1A] block" style={{ fontSize: "11px", fontWeight: 700 }}>{product.material}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>Matériau</span>
                </div>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Couleur : {product.colors[selectedColor]?.name}
                </span>
                <div className="flex gap-2">
                  {product.colors.map((c, i) => (
                    <button key={c.hex} onClick={() => setSelectedColor(i)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === i ? "border-[#C9A84C] scale-110" : "border-black/10 hover:border-black/25"}`}
                      style={{ backgroundColor: c.hex }} title={c.name} />
                  ))}
                </div>
              </div>

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center border border-black/10">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-[#6B6355] hover:bg-[#FAF8F5]" style={{ fontSize: "16px" }}>-</button>
                  <span className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] border-x border-black/10" style={{ fontSize: "13px", fontWeight: 700 }}>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-[#6B6355] hover:bg-[#FAF8F5]" style={{ fontSize: "16px" }}>+</button>
                </div>
                <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 text-[#1A1A1A] py-3 hover:bg-[#D4B68A] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700, backgroundColor: addedToCart ? "#10B981" : "#C9A84C" }}>
                  {addedToCart ? <><Check size={16} /> Ajouté au panier</> : <><ShoppingBag size={16} /> Ajouter au panier</>}
                </button>
              </div>

              {/* Buy now */}
              <button onClick={handleBuyNow} className="w-full mb-6 border border-[#1A1A1A] text-[#1A1A1A] py-3 hover:bg-[#1A1A1A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                Acheter maintenant
              </button>

              {/* Guarantees */}
              <div className="space-y-2">
                {[
                  { icon: Truck, text: product.delivery },
                  { icon: RotateCcw, text: "Retour gratuit sous 14 jours" },
                  { icon: Shield, text: "Garantie monture 2 ans" },
                ].map((g) => {
                  const Icon = g.icon;
                  return (
                    <div key={g.text} className="flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
                      <Icon size={14} className="text-[#C9A84C]" /> {g.text}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="bg-[#FAF8F5] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <h2 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>
            Caractéristiques techniques
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {product.details.map((d, i) => {
              const [label, value] = d.split(" : ");
              return (
                <div key={i} className="bg-white p-4 border border-black/5">
                  <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px", fontWeight: 700 }}>{label}</span>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 600 }}>{value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-white border-t border-black/5">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>
                Modèles similaires
              </h2>
              {catSlug && (
                <Link to={`/lunettes/${catSlug}`} className="text-[#C9A84C] flex items-center gap-1 hover:underline" style={{ fontSize: "12px", fontWeight: 700 }}>
                  Voir tout <ChevronRight size={14} />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((item) => (
                <Link key={item.id} to={`/lunettes/produit/${item.id}`} className="group bg-white border border-black/6 hover:border-black/15 transition-all">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {item.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "8px" }}>{item.brand}</span>
                    <h3 className="text-[#1A1A1A] m-0 my-1 group-hover:text-[#C9A84C] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>{item.name}</h3>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
