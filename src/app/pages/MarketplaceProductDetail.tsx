import React from "react";
import { useParams, Link, useNavigate } from "react-router";
import { motion } from "../utils/motion-shim";
import { useCart, toCartProduct } from "../components/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowLeft, Sparkles, Heart, ShoppingBag, Check, ChevronRight, Truck, Shield, RotateCcw, Package } from "lucide-react";
import { getMarketplaceProduct, getMarketplaceProductsByCategory, marketplaceCategories, type MarketplaceProd } from "../data/marketplaceProducts";

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function MarketplaceProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = React.useMemo(() => id ? getMarketplaceProduct(Number(id)) : undefined, [id]);
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState("");
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [liked, setLiked] = React.useState(false);
  const [addedToCart, setAddedToCart] = React.useState(false);
  const [qty, setQty] = React.useState(1);

  const catSlug = React.useMemo(() => {
    if (!product) return "";
    return marketplaceCategories.find(c => c.label === product.category)?.slug || "";
  }, [product]);

  const similar = React.useMemo(() => {
    if (!product || !catSlug) return [];
    return getMarketplaceProductsByCategory(catSlug)
      .filter(p => p.id !== product.id && p.subcategory === product.subcategory)
      .slice(0, 4);
  }, [product, catSlug]);

  const buildItem = () => {
    if (!product) return null;
    return {
      product: toCartProduct({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: (product as any).brand,
      }),
      quantity: qty,
      selectedSize: selectedSize || product.sizes?.[0] || "",
      selectedColor: product.colors?.[selectedColor]?.name ?? "",
      isBulkOrder: false,
    };
  };

  const handleAddToCart = () => {
    const item = buildItem();
    if (!item) return;
    addItem(item);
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
        productBrand: (product as any).brand || "IPPOO Marketplace",
        qty,
      },
    });
  };

  if (!product) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center">
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>Produit introuvable</h1>
        <Link to="/marketplace" className="text-[#B86B5A] mt-4 inline-block">Retour à la marketplace</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355] flex-wrap" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/marketplace" className="hover:text-[#B86B5A] transition-colors">Marketplace</Link><span>/</span>
          <Link to={`/marketplace/${catSlug}`} className="hover:text-[#B86B5A] transition-colors">{product.category}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative overflow-hidden bg-[#FAF8F5] mb-3" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={product.gallery[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 text-white uppercase tracking-[0.1em]"
                  style={{ fontSize: "9px", fontWeight: 700, backgroundColor: product.badgeColor || "#1A1A1A" }}>{product.badge}</span>
              )}
              <button onClick={() => setLiked(!liked)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-white transition-colors">
                <Heart size={16} className={liked ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
              </button>
            </motion.div>
            <div className="grid grid-cols-3 gap-2">
              {product.gallery.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`overflow-hidden border-2 transition-all ${selectedImage === i ? "border-[#B86B5A]" : "border-transparent hover:border-black/15"}`}
                  style={{ aspectRatio: "1" }}>
                  <ImageWithFallback src={img} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="text-[#B86B5A] uppercase tracking-[0.15em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{product.brand}</span>
            <h1 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Sparkles key={i} size={12} className={i < Math.floor(product.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                ))}
              </div>
              <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{product.rating} ({product.reviews} avis)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-[#1A1A1A]" style={{ fontSize: "28px", fontWeight: 700 }}>{formatFCFA(product.price)}</span>
              {product.oldPrice && (
                <span className="text-[#6B6355] line-through" style={{ fontSize: "16px" }}>{formatFCFA(product.oldPrice)}</span>
              )}
              {product.oldPrice && (
                <span className="text-[#10B981] px-2 py-0.5 bg-[#10B981]/10" style={{ fontSize: "11px", fontWeight: 700 }}>
                  -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="text-[#6B6355] mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.8 }}>
              {product.description}
            </p>

            {/* Colors */}
            <div className="mb-5">
              <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>
                Couleur : {product.colors[selectedColor].name}
              </span>
              <div className="flex items-center gap-2">
                {product.colors.map((c, i) => (
                  <button key={c.name} onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === i ? "border-[#1A1A1A] scale-110" : "border-black/10 hover:border-black/30"}`}
                    style={{ backgroundColor: c.hex }} title={c.name} />
                ))}
              </div>
            </div>

            {/* Sizes */}
            {product.sizes && (
              <div className="mb-5">
                <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Taille</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 border transition-all ${selectedSize === s ? "border-[#1A1A1A] bg-[#1A1A1A] text-white" : "border-black/10 text-[#1A1A1A] hover:border-black/30"}`}
                      style={{ fontSize: "11px", fontWeight: 600 }}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Quantité</span>
              <div className="flex items-center border border-black/10 w-fit">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 text-[#6B6355] hover:bg-[#FAF8F5]" style={{ fontSize: "16px" }}>-</button>
                <span className="px-4 py-2 text-[#1A1A1A] border-x border-black/10" style={{ fontSize: "13px", fontWeight: 700 }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 text-[#6B6355] hover:bg-[#FAF8F5]" style={{ fontSize: "16px" }}>+</button>
              </div>
            </div>

            {/* Add to cart */}
            <button onClick={handleAddToCart}
              className={`w-full py-4 uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 mb-4 ${addedToCart ? "bg-[#10B981] text-white" : "bg-[#1A1A1A] text-white hover:bg-[#333]"}`}
              style={{ fontSize: "12px", fontWeight: 700 }}>
              {addedToCart ? <><Check size={16} /> Ajouté au panier</> : <><ShoppingBag size={16} /> Ajouter au panier - {formatFCFA(product.price * qty)}</>}
            </button>

            {/* Buy now */}
            <button onClick={handleBuyNow}
              className="w-full py-4 uppercase tracking-[0.15em] transition-all border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white mb-4"
              style={{ fontSize: "12px", fontWeight: 700 }}>
              Acheter maintenant
            </button>

            {/* Details */}
            <div className="border border-black/5 p-5 mb-5">
              <h3 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>Caractéristiques</h3>
              <ul className="m-0 p-0 list-none space-y-2">
                {product.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    <Check size={12} className="text-[#10B981] shrink-0 mt-0.5" /><span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              <div className="flex items-center gap-2 p-3 bg-[#FAF8F5]">
                <Truck size={14} className="text-[#B86B5A]" />
                <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>{product.delivery}</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF8F5]">
                <Shield size={14} className="text-[#10B981]" />
                <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>Paiement sécurisé</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF8F5]">
                <RotateCcw size={14} className="text-[#C9A84C]" />
                <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>Retour 14 jours</span>
              </div>
            </div>

            <div className="border-t border-black/5 pt-4">
              <div className="flex items-center justify-between text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>
                <span>Composition</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{product.composition}</span>
              </div>
              <div className="flex items-center justify-between text-[#6B6355]" style={{ fontSize: "11px" }}>
                <span>Catégorie</span><span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{product.subcategory}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="mt-16 pt-12 border-t border-black/5">
            <div className="flex items-center justify-between mb-8">
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>Produits similaires</h2>
              <Link to={`/marketplace/${catSlug}`} className="text-[#B86B5A] flex items-center gap-1 hover:underline" style={{ fontSize: "12px" }}>
                Voir tout <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-5">
              {similar.map((item) => (
                <Link key={item.id} to={`/marketplace/produit/${item.id}`} className="group block bg-white border border-black/6 hover:border-black/15 transition-all">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {item.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.08em]"
                        style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.badgeColor || "#1A1A1A" }}>{item.badge}</span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>{item.brand}</span>
                    <h3 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px", lineHeight: 1.3 }}>{item.name}</h3>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(item.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
