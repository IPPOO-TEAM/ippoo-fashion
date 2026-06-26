import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles, Heart, ArrowRight } from "lucide-react";
import { motion } from "../utils/motion-shim";

export type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  link: string;
};

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// All available products pool
const allProducts: Product[] = [
  { id: 1, name: "Robe Ankara Structuree", brand: "Maison Loza", price: 45000, oldPrice: 58000, rating: 4.9, reviews: 134, image: "https://images.unsplash.com/photo-1745572587171-85fbb581bdb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMG1vZGVsJTIwY29sb3JmdWwlMjBkcmVzcyUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzM2MDQxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "-22%", badgeColor: "#EF4444", link: "/produit/1" },
  { id: 2, name: "Serum Eclat Vitamine C", brand: "Naya Cosmetics", price: 18500, oldPrice: 24000, rating: 4.8, reviews: 127, image: "https://images.unsplash.com/photo-1621958180509-74e9a29b3758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZXJ1bSUyMG9pbCUyMGRyb3BwZXIlMjBza2luY2FyZSUyMGdvbGRlbnxlbnwxfHx8fDE3NzM2MTA5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Best-seller", badgeColor: "#F97316", link: "/produit/2" },
  { id: 3, name: "Boucles d'oreilles Soleil d'Or", brand: "Gold Heritage", price: 35000, rating: 4.9, reviews: 78, image: "https://images.unsplash.com/photo-1761420570875-b449d17e09fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdGF0ZW1lbnQlMjBlYXJyaW5ncyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzYxMTMzNXww&ixlib=rb-4.1.0&q=80&w=1080", badge: "Coup de coeur", badgeColor: "#E91E8C", link: "/produit/3" },
  { id: 4, name: "Beurre de Karite Pur Ghana", brand: "Mama Africa Beauty", price: 8900, rating: 4.9, reviews: 203, image: "https://images.unsplash.com/photo-1758745464235-ccb8c1253074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2hlYSUyMGJ1dHRlciUyMGNvc21ldGljcyUyMGFmcmljYW4lMjBpbmdyZWRpZW50c3xlbnwxfHx8fDE3NzM2MTA5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Bio", badgeColor: "#10B981", link: "/produit/4" },
  { id: 5, name: "Sac en cuir tresse Sahel", brand: "Atelier Cuir Bamako", price: 48000, oldPrice: 62000, rating: 4.8, reviews: 145, image: "https://images.unsplash.com/photo-1758171692659-024183c2c272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGhhbmRiYWclMjBsZWF0aGVyJTIwbHV4dXJ5JTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM2MTEzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Artisanal", badgeColor: "#F97316", link: "/produit/5" },
  { id: 6, name: "Palette Ombres Terre d'Afrique", brand: "Naya Beauty", price: 22500, rating: 4.9, reviews: 189, image: "https://images.unsplash.com/photo-1600634999623-864991678406?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBwYWxldHRlJTIwYnJ1c2hlcyUyMGNvc21ldGljcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzM2MTEzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/6" },
  { id: 7, name: "Sandales dorees Abuja", brand: "NKlass Shoes", price: 28500, rating: 4.7, reviews: 203, image: "https://images.unsplash.com/photo-1762463463949-0ee2325a4ff2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwaGVlbHMlMjBzaG9lcyUyMGNvbGxlY3Rpb24lMjBlbGVnYW50JTIwZGlzcGxheXxlbnwxfHx8fDE3NzM2MTEzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Best-seller", badgeColor: "#E91E8C", link: "/produit/7" },
  { id: 8, name: "Coffret Rituel Eclat 5 pieces", brand: "IPPOO Selection", price: 45000, oldPrice: 58000, rating: 4.9, reviews: 64, image: "https://images.unsplash.com/photo-1765963449601-02d96e3dcfcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMGdpZnQlMjBib3glMjBiZWF1dHklMjBzZXQlMjBwcmVtaXVtfGVufDF8fHx8MTc3MzYxMDkzNHww&ixlib=rb-4.1.0&q=80&w=1080", badge: "-22%", badgeColor: "#EF4444", link: "/produit/8" },
  { id: 9, name: "Turban Wax Royal Collection", brand: "Headwrap Queen", price: 12000, rating: 4.9, reviews: 312, image: "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB0dXJiYW4lMjBoZWFkd3JhcCUyMGVsZWdhbnQlMjBwb3J0cmFpdCUyMGdvbGR8ZW58MXx8fHwxNzczODE0Mjg5fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Populaire", badgeColor: "#10B981", link: "/produit/9" },
  { id: 10, name: "Rouge a Levres Mat Longue Tenue", brand: "Ose Cosmetics", price: 8900, rating: 4.7, reviews: 234, image: "https://images.unsplash.com/photo-1585519356004-2bd6527d9cbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXBzdGljayUyMGNvbGxlY3Rpb24lMjBiZWF1dHklMjBjb3NtZXRpY3MlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzM2MTEzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Tendance", badgeColor: "#E91E8C", link: "/produit/10" },
  { id: 11, name: "Tissu Wax Premium 6 yards", brand: "Vlisco Heritage", price: 35000, rating: 4.8, reviews: 89, image: "https://images.unsplash.com/photo-1743404025672-3f55573e6c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYXJ0aXNhbiUyMHdlYXZpbmclMjB0ZXh0aWxlJTIwY3JhZnQlMjBoYW5kbWFkZXxlbnwxfHx8fDE3NzM4MTQyODl8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Premium", badgeColor: "#D4B68A", link: "/produit/11" },
  { id: 12, name: "Savon Noir Africain Artisanal", brand: "Osun Naturals", price: 4500, rating: 4.6, reviews: 312, image: "https://images.unsplash.com/photo-1726235812628-23558521686f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc29hcCUyMGhhbmRtYWRlJTIwYXJ0aXNhbiUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzM2MTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Bio", badgeColor: "#10B981", link: "/produit/12" },
  { id: 13, name: "Bracelet manchette Ashanti", brand: "Gold Heritage", price: 55000, rating: 4.8, reviews: 67, image: "https://images.unsplash.com/photo-1758995116383-f51775896add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZ29sZCUyMGJyYWNlbGV0JTIwamV3ZWxyeSUyMGFydGlzYW58ZW58MXx8fHwxNzczNjE2NTc0fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Luxe", badgeColor: "#0066FF", link: "/produit/13" },
  { id: 14, name: "Pochette artisanale en cuir", brand: "Atelier Cuir Bamako", price: 22000, rating: 4.6, reviews: 98, image: "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGxlYXRoZXIlMjBjbHV0Y2glMjBiYWclMjBhcnRpc2FuJTIwaGFuZG1hZGV8ZW58MXx8fHwxNzczNjE2NTc0fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Artisanal", badgeColor: "#F97316", link: "/produit/14" },
  { id: 15, name: "Fond de Teint Eclat SPF 30", brand: "Melanin Pro", price: 18000, oldPrice: 24000, rating: 4.8, reviews: 312, image: "https://images.unsplash.com/photo-1566733015703-b89a6389ff18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3VuZGF0aW9uJTIwbWFrZXVwJTIwYm90dGxlJTIwY29zbWV0aWNzJTIwYmVhdXR5fGVufDF8fHx8MTc3MzYxNjU3NHww&ixlib=rb-4.1.0&q=80&w=1080", badge: "-25%", badgeColor: "#EF4444", link: "/produit/15" },
  { id: 16, name: "Highlighter Poudre Or", brand: "Glow Africa", price: 14500, rating: 4.6, reviews: 167, image: "https://images.unsplash.com/photo-1645626863592-64f915bf19fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdobGlnaHRlciUyMHBvd2RlciUyMGdvbGQlMjBzaGltbWVyJTIwY29zbWV0aWN8ZW58MXx8fHwxNzczNjE2NTc1fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/16" },
  { id: 17, name: "Masque Detox Argile Ghassoul", brand: "Terre d'Afrique", price: 12500, rating: 4.7, reviews: 89, image: "https://images.unsplash.com/photo-1710693547909-ea7ccfc39eb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGF5JTIwbWFzayUyMHNraW5jYXJlJTIwbmF0dXJhbCUyMGJlYXV0eSUyMHByb2R1Y3R8ZW58MXx8fHwxNzczNjE2NTc1fDA&ixlib=rb-4.1.0&q=80&w=1080", badge: "Nouveau", badgeColor: "#0066FF", link: "/produit/17" },
  { id: 18, name: "Lait Corps Hydratant Baobab", brand: "Aduna Beauty", price: 14200, rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1767360963892-3353defd6584?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbG90aW9uJTIwbW9pc3R1cml6ZXIlMjBjcmVhbSUyMGJvdHRsZSUyMGNvc21ldGljfGVufDF8fHx8MTc3MzYxNjU3OHww&ixlib=rb-4.1.0&q=80&w=1080", badge: "Naturel", badgeColor: "#10B981", link: "/produit/18" },
];

/**
 * Get a pseudo-random selection of products based on a seed string.
 * This ensures each page gets a different but consistent set.
 */
export function getRandomProducts(seed: string, count: number = 8): Product[] {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  const shuffled = [...allProducts].sort((a, b) => {
    const ha = ((hash * a.id * 2654435761) >>> 0) % 1000;
    const hb = ((hash * b.id * 2654435761) >>> 0) % 1000;
    return ha - hb;
  });
  return shuffled.slice(0, count);
}

interface ProductsSectionProps {
  seed: string;
  count?: number;
  title?: string;
  subtitle?: string;
  accentColor?: string;
  bgColor?: string;
}

export function ProductsSection({
  seed,
  count = 8,
  title = "Shopping : notre selection",
  subtitle = "Selection IPPOO",
  accentColor = "#B86B5A",
  bgColor = "bg-[#FAFAF8]",
}: ProductsSectionProps) {
  const products = getRandomProducts(seed, count);
  const [liked, setLiked] = React.useState<Set<number>>(new Set());

  return (
    <section className={bgColor}>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span
              className="uppercase tracking-[0.2em] block mb-1"
              style={{ fontSize: "10px", fontWeight: 700, color: accentColor }}
            >
              {subtitle}
            </span>
            <h2
              className="m-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(20px, 3vw, 28px)",
                color: "#1A1A1A",
                letterSpacing: "0.03em",
              }}
            >
              {title}
            </h2>
          </div>
          <Link
            to="/catalogue"
            className="hidden sm:flex items-center gap-2 hover:gap-3 transition-all"
            style={{ color: accentColor }}
          >
            <span className="uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700 }}>
              Tout voir
            </span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                to={p.link}
                className="group block bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {p.badge && (
                    <span
                      className="absolute top-2 left-2 px-2 py-0.5 text-white uppercase tracking-[0.1em]"
                      style={{ fontSize: "8px", fontWeight: 700, backgroundColor: p.badgeColor || "#1A1A1A" }}
                    >
                      {p.badge}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setLiked((prev) => {
                        const n = new Set(prev);
                        n.has(p.id) ? n.delete(p.id) : n.add(p.id);
                        return n;
                      });
                    }}
                    className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm"
                  >
                    <Heart
                      size={12}
                      className={liked.has(p.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"}
                    />
                  </button>
                </div>
                <div className="p-3 lg:p-4">
                  <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "8px" }}>
                    {p.brand}
                  </span>
                  <h4
                    className="text-[#1A1A1A] m-0 mb-1.5 group-hover:text-[#D4523A] transition-colors line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", lineHeight: 1.3 }}
                  >
                    {p.name}
                  </h4>
                  <div className="flex items-center gap-1 mb-1.5">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Sparkles
                          key={i}
                          size={9}
                          className={i < Math.floor(p.rating) ? "text-[#E8A830] fill-[#E8A830]" : "text-[#E8DCCB]"}
                        />
                      ))}
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>
                      ({p.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>
                      {formatFCFA(p.price)}
                    </span>
                    {p.oldPrice && (
                      <span className="text-[#6B6355] line-through" style={{ fontSize: "10px" }}>
                        {formatFCFA(p.oldPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}