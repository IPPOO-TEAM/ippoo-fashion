import React from "react";
import { Link, useParams, useNavigate } from "react-router";
import { motion } from "../utils/motion-shim";
import { useCart } from "../components/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  MapPin,
  Tag,
  Package,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  Info,
  Recycle,
  Award,
  TrendingUp,
} from "lucide-react";
import { loadAllProducts } from "../data/friperieProductsLazy";
import type { FriperieProduct } from "../data/friperieProducts";

export function FriperieProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = React.useState<FriperieProduct | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const [selectedSize, setSelectedSize] = React.useState<string>("");
  const [selectedColor, setSelectedColor] = React.useState<string>("");
  const [selectedPattern, setSelectedPattern] = React.useState<string>("");
  const [quantity, setQuantity] = React.useState(1);
  const [isBulkOrder, setIsBulkOrder] = React.useState(false);
  const [liked, setLiked] = React.useState(false);
  const [addedToCart, setAddedToCart] = React.useState(false);

  // Load product asynchronously
  React.useEffect(() => {
    loadAllProducts()
      .then((products) => {
        const foundProduct = products.find((p) => p.id === Number(id));
        setProduct(foundProduct || null);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("[FriperieProductDetail] Error loading products:", error);
        setIsLoading(false);
      });
  }, [id]);

  React.useEffect(() => {
    if (product) {
      // Sélection automatique de la première taille disponible
      if (Array.isArray(product.size)) {
        setSelectedSize(product.size[0]);
      } else {
        setSelectedSize(product.size);
      }
      // Sélection automatique de la première couleur
      if (product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      // Sélection automatique du premier motif si disponible
      if (product.patterns && product.patterns.length > 0) {
        setSelectedPattern(product.patterns[0]);
      }
    }
  }, [product]);

  React.useEffect(() => {
    // Activer l'achat groupé si quantité >= 3 et que le produit le permet
    if (product?.canBulkOrder && quantity >= 3) {
      setIsBulkOrder(true);
    } else {
      setIsBulkOrder(false);
    }
  }, [quantity, product]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-[#F97316] border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>Chargement du produit...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Produit non trouvé</h1>
          <Link to="/friperie" className="text-[#F97316] underline">
            Retour à la Friperie
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const finalPrice = isBulkOrder && product.bulkDiscount
    ? product.price * (1 - product.bulkDiscount / 100)
    : product.price;

  const totalPrice = finalPrice * quantity;

  const sizes = Array.isArray(product.size) ? product.size : [product.size];

  const buildCartItem = () => {
    if (!product) return null;
    return {
      product,
      quantity,
      selectedSize: selectedSize || (Array.isArray(product.size) ? product.size[0] : product.size),
      selectedColor: selectedColor || product.colors[0] || "",
      selectedPattern: selectedPattern || undefined,
      isBulkOrder,
    };
  };

  const handleAddToCart = () => {
    const item = buildCartItem();
    if (!item) return;
    addItem(item);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    navigate("/checkout", {
      state: {
        cartItems: [{
          name: product.name,
          brand: product.brand || "IPPOO Friperie",
          image: product.image,
          qty: quantity,
          unitPrice: finalPrice,
        }],
      },
    });
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#F97316] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/friperie" className="hover:text-[#F97316] transition-colors">Friperie</Link>
          <span>/</span>
          <Link to={`/friperie?category=${product.category}`} className="hover:text-[#F97316] transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="bg-white py-8 lg:py-12">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <Link
            to="/friperie"
            className="inline-flex items-center gap-2 text-[#6B6355] hover:text-[#F97316] transition-colors mb-6"
            style={{ fontSize: "13px", fontWeight: 600 }}
          >
            <ArrowLeft size={16} />
            Retour à la Friperie
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="relative aspect-[4/5] bg-[#F5F0EB] rounded-sm overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {discount > 0 && (
                  <span
                    className="absolute top-4 left-4 bg-[#EF4444] text-white px-3 py-1.5 uppercase tracking-[0.1em]"
                    style={{ fontSize: "10px", fontWeight: 700 }}
                  >
                    -{discount}%
                  </span>
                )}
                <button
                  onClick={() => setLiked(!liked)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
                >
                  <Heart
                    size={18}
                    className={liked ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"}
                  />
                </button>
              </div>

              {/* Additional Info Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#F5F0EB] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Recycle size={16} className="text-[#10B981]" />
                    <span className="text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                      Seconde Main
                    </span>
                  </div>
                  <p className="text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.4 }}>
                    Pièce unique, mode durable
                  </p>
                </div>
                <div className="bg-[#F5F0EB] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={16} className="text-[#F97316]" />
                    <span className="text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                      État: {product.condition}
                    </span>
                  </div>
                  <p className="text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.4 }}>
                    Vérifié par nos experts
                  </p>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#F97316] uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    {product.subcategory}
                  </span>
                  {product.brand && (
                    <>
                      <span className="text-[#6B6355]">•</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 600 }}>
                        {product.brand}
                      </span>
                    </>
                  )}
                </div>
                <h1
                  className="text-[#1A1A1A] m-0 mb-3"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(24px, 4vw, 36px)",
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"}
                      />
                    ))}
                  </div>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>
                    {product.rating}
                  </span>
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>
                    ({product.reviews} avis)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-[#1A1A1A]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "32px",
                      fontWeight: 700,
                    }}
                  >
                    {finalPrice.toLocaleString("fr-FR")} FCFA
                  </span>
                  {product.oldPrice && (
                    <span className="text-[#6B6355] line-through" style={{ fontSize: "18px" }}>
                      {product.oldPrice.toLocaleString("fr-FR")} FCFA
                    </span>
                  )}
                </div>

                {/* Bulk Order Info */}
                {product.canBulkOrder && (
                  <div className="bg-[#10B981]/10 border border-[#10B981]/20 p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Package size={16} className="text-[#10B981] mt-0.5" />
                      <div>
                        <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "12px", fontWeight: 700 }}>
                          Achat groupé disponible
                        </p>
                        <p className="text-[#6B6355] m-0" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                          -{product.bulkDiscount}% à partir de 3 articles
                          {isBulkOrder && (
                            <span className="block text-[#10B981] mt-1" style={{ fontWeight: 700 }}>
                              ✓ Réduction activée !
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-[#6B6355]" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                  {product.description}
                </p>
              </div>

              {/* Size Selection */}
              <div>
                <label className="block text-[#1A1A1A] mb-3 uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  Taille : {selectedSize}
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 border transition-all ${
                        selectedSize === size
                          ? "border-[#F97316] bg-[#F97316] text-white"
                          : "border-black/15 hover:border-[#F97316] text-[#1A1A1A]"
                      }`}
                      style={{ fontSize: "13px", fontWeight: 600 }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              {product.colors.length > 0 && (
                <div>
                  <label className="block text-[#1A1A1A] mb-3 uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    Couleur : {selectedColor}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2.5 border transition-all ${
                          selectedColor === color
                            ? "border-[#F97316] bg-[#F97316]/10 text-[#F97316]"
                            : "border-black/15 hover:border-[#F97316] text-[#1A1A1A]"
                        }`}
                        style={{ fontSize: "13px", fontWeight: 600 }}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pattern Selection */}
              {product.patterns && product.patterns.length > 0 && (
                <div>
                  <label className="block text-[#1A1A1A] mb-3 uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    Motif : {selectedPattern}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.patterns.map((pattern) => (
                      <button
                        key={pattern}
                        onClick={() => setSelectedPattern(pattern)}
                        className={`px-4 py-2.5 border transition-all ${
                          selectedPattern === pattern
                            ? "border-[#F97316] bg-[#F97316]/10 text-[#F97316]"
                            : "border-black/15 hover:border-[#F97316] text-[#1A1A1A]"
                        }`}
                        style={{ fontSize: "13px", fontWeight: 600 }}
                      >
                        {pattern}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-[#1A1A1A] mb-3 uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  Quantité (Stock: {product.stock})
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-black/15">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-[#F5F0EB] transition-colors"
                      disabled={quantity <= 1}
                    >
                      <Minus size={16} className="text-[#1A1A1A]" />
                    </button>
                    <span className="px-6 text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-3 hover:bg-[#F5F0EB] transition-colors"
                      disabled={quantity >= product.stock}
                    >
                      <Plus size={16} className="text-[#1A1A1A]" />
                    </button>
                  </div>
                  {product.stock <= 5 && (
                    <span className="text-[#EF4444]" style={{ fontSize: "11px", fontWeight: 700 }}>
                      Plus que {product.stock} en stock !
                    </span>
                  )}
                </div>
              </div>

              {/* Total Price */}
              <div className="bg-[#F5F0EB] p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#6B6355]" style={{ fontSize: "13px" }}>Prix unitaire</span>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>
                    {finalPrice.toLocaleString("fr-FR")} FCFA
                  </span>
                </div>
                {isBulkOrder && (
                  <div className="flex items-center justify-between mb-2 text-[#10B981]">
                    <span style={{ fontSize: "12px" }}>Réduction achat groupé ({product.bulkDiscount}%)</span>
                    <span style={{ fontSize: "14px", fontWeight: 700 }}>
                      -{((product.price - finalPrice) * quantity).toLocaleString("fr-FR")} FCFA
                    </span>
                  </div>
                )}
                <div className="border-t border-black/10 pt-3 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "12px", fontWeight: 700 }}>
                      Total
                    </span>
                    <span
                      className="text-[#1A1A1A]"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "24px",
                        fontWeight: 700,
                      }}
                    >
                      {totalPrice.toLocaleString("fr-FR")} FCFA
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#F97316] text-white px-6 py-4 hover:bg-[#e86a0f] transition-all uppercase tracking-[0.1em] disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontSize: "13px", fontWeight: 700 }}
                  >
                    {addedToCart ? (
                      <>
                        <Check size={18} />
                        Ajouté au panier
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={18} />
                        Ajouter au panier
                      </>
                    )}
                  </button>
                  <button className="p-4 border border-black/15 hover:border-[#F97316] hover:bg-[#F97316]/5 transition-all">
                    <Share2 size={18} className="text-[#1A1A1A]" />
                  </button>
                </div>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock <= 0}
                  className="w-full bg-[#1A1A1A] text-white px-6 py-4 hover:bg-black transition-all uppercase tracking-[0.1em] disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ fontSize: "13px", fontWeight: 700 }}
                >
                  {product.stock <= 0 ? "Rupture de stock" : "Acheter maintenant"}
                </button>
              </div>

              {/* Location Info */}
              <div className="border-t border-black/10 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#F97316] mt-1" />
                  <div>
                    <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>
                      {product.friperie}
                    </p>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>
                      {product.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="border-t border-black/10 pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Tag size={14} className="text-[#6B6355]" />
                  <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Tags
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-[#F5F0EB] text-[#6B6355] hover:bg-[#F97316]/10 hover:text-[#F97316] transition-colors cursor-pointer"
                      style={{ fontSize: "11px", fontWeight: 600 }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products (à implémenter) */}
      <section className="bg-[#F5F0EB] py-12">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2
            className="text-[#1A1A1A] mb-8"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(22px, 3vw, 28px)",
              fontWeight: 700,
            }}
          >
            Vous aimerez aussi
          </h2>
          <p className="text-[#6B6355]" style={{ fontSize: "14px" }}>
            Découvrez d'autres pièces similaires dans notre sélection.
          </p>
        </div>
      </section>
    </div>
  );
}