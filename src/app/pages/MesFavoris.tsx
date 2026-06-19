import React from "react";
import { Link } from "react-router";
import { Heart, ShoppingBag, X, Filter } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const img = {
  product1: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=400",
  product2: "https://images.unsplash.com/photo-1772411535203-0cb08dad44f7?w=400",
  product3: "https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?w=400",
  product4: "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=400",
  product5: "https://images.unsplash.com/photo-1646457414745-25b782fe1a9c?w=400",
  product6: "https://images.unsplash.com/photo-1620511450270-47162b983078?w=400",
};

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

export function MesFavoris() {
  const [favorites, setFavorites] = React.useState([
    { id: 1, name: "Robe Ankara Structurée", price: 45000, image: img.product1, category: "Mode", stock: true },
    { id: 2, name: "Collier Peul Or 18k", price: 485000, image: img.product2, category: "Bijoux", stock: true },
    { id: 3, name: "Sandales Dorées Abuja", price: 28500, image: img.product3, category: "Chaussures", stock: false },
    { id: 4, name: "Sac Cuir Tressé Sahel", price: 48000, image: img.product4, category: "Accessoires", stock: true },
    { id: 5, name: "Sérum Éclat Vitamine C", price: 18500, image: img.product5, category: "Beauté", stock: true },
    { id: 6, name: "Chemise Ankara Geometric", price: 95000, image: img.product6, category: "Mode", stock: true },
  ]);

  const handleRemove = (id: number) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Mes favoris</h1>
            <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>{favorites.length} article{favorites.length > 1 ? "s" : ""} sauvegardé{favorites.length > 1 ? "s" : ""}</p>
          </div>
          <button className="flex items-center gap-2 border border-black/10 px-4 py-2 text-[#1A1A1A] hover:bg-white transition-colors" style={{ fontSize: "12px", fontWeight: 600 }}>
            <Filter size={14} /> Filtrer
          </button>
        </div>

        {favorites.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center">
            <Heart size={48} className="text-[#6B6355]/30 mx-auto mb-4" />
            <h2 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "18px", fontWeight: 700 }}>Aucun favori</h2>
            <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px" }}>Vous n'avez pas encore ajouté d'articles à vos favoris</p>
            <Link to="/marketplace" className="inline-flex items-center gap-2 bg-[#D4523A] text-white px-6 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Découvrir la marketplace
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {favorites.map(fav => (
              <div key={fav.id} className="bg-white border border-black/10 group relative">
                <button onClick={() => handleRemove(fav.id)} className="absolute top-2 right-2 w-8 h-8 bg-white border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-[#FEF2F2] hover:border-[#EF4444]">
                  <X size={14} className="text-[#EF4444]" />
                </button>
                <Link to={`/produit/${fav.id}`}>
                  <div className="relative" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback src={fav.image} alt={fav.name} className="w-full h-full object-cover" />
                    {!fav.stock && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-white text-[#1A1A1A] px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                          Rupture de stock
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="text-[#6B6355] mb-1" style={{ fontSize: "10px", fontWeight: 600 }}>{fav.category}</div>
                    <h3 className="text-[#1A1A1A] m-0 mb-2 line-clamp-2" style={{ fontSize: "13px", fontWeight: 600 }}>{fav.name}</h3>
                    <div className="text-[#D4523A]" style={{ fontSize: "14px", fontWeight: 700 }}>{formatFCFA(fav.price)}</div>
                  </div>
                </Link>
                {fav.stock && (
                  <div className="p-3 pt-0">
                    <button className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white py-2 hover:bg-[#D4523A] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <ShoppingBag size={12} /> Ajouter au panier
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
