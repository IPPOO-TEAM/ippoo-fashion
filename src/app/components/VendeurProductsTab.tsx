import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Plus, Search, Edit, Eye } from "lucide-react";

interface ProductsTabProps {
  mockProducts: Array<any>;
  searchProducts: string;
  setSearchProducts: (search: string) => void;
  setShowAddProduct: (show: boolean) => void;
  filteredProducts: Array<any>;
  formatFCFA: (n: number) => string;
}

/**
 * Onglet Products optimisé - rendu memoized pour éviter Long Tasks
 */
export const VendeurProductsTab = React.memo(({
  mockProducts,
  searchProducts,
  setSearchProducts,
  setShowAddProduct,
  filteredProducts,
  formatFCFA
}: ProductsTabProps) => {
  const activeProductsCount = React.useMemo(() =>
    mockProducts.filter(p => p.status === "active").length,
    [mockProducts]
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "20px", fontWeight: 700 }}>Mes produits</h2>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>{mockProducts.length} produits &bull; {activeProductsCount} actifs</p>
        </div>
        <button onClick={() => setShowAddProduct(true)}
          className="flex items-center gap-2 bg-[#B86B5A] text-white px-5 py-2.5 hover:bg-[#9A5548] transition-colors uppercase tracking-[0.12em]"
          style={{ fontSize: "11px", fontWeight: 700 }}>
          <Plus size={14} /> Ajouter un produit
        </button>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
          <input type="text" value={searchProducts} onChange={e => setSearchProducts(e.target.value)} placeholder="Rechercher un produit..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-black/10 text-[#1A1A1A] placeholder-[#6B6355]/40 focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "12px" }} />
        </div>
      </div>

      <div className="bg-white border border-black/5 overflow-hidden">
        {/* Header */}
        <div className="hidden sm:grid grid-cols-[60px_1fr_100px_80px_80px_80px_80px] gap-3 px-5 py-3 bg-[#FAF8F5] border-b border-black/5" style={{ fontSize: "9px", fontWeight: 700, color: "#6B6355" }}>
          <span>IMAGE</span><span>PRODUIT</span><span>PRIX</span><span>STOCK</span><span>VUES</span><span>VENTES</span><span>STATUT</span>
        </div>
        {filteredProducts.map(p => (
          <div key={p.id} className="grid grid-cols-[60px_1fr_auto] sm:grid-cols-[60px_1fr_100px_80px_80px_80px_80px] gap-3 px-5 py-3 items-center border-b border-black/5 last:border-0 hover:bg-[#FAF8F5]/50 transition-colors">
            <div className="w-[50px] h-[50px] overflow-hidden">
              <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 600 }}>{p.name}</div>
              <div className="sm:hidden flex items-center gap-2 mt-0.5">
                <span className="text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 700 }}>{formatFCFA(p.price)}</span>
                <span className={`px-1.5 py-0.5 uppercase tracking-[0.08em] ${p.status === "active" ? "text-[#10B981] bg-[#10B981]/10" : p.status === "out" ? "text-[#EF4444] bg-[#EF4444]/10" : "text-[#6B6355] bg-[#6B6355]/10"}`}
                  style={{ fontSize: "7px", fontWeight: 700 }}>{p.status === "active" ? "Actif" : p.status === "out" ? "Rupture" : "Brouillon"}</span>
              </div>
            </div>
            <span className="hidden sm:block text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(p.price)}</span>
            <span className={`hidden sm:block ${p.stock === 0 ? "text-[#EF4444]" : "text-[#1A1A1A]"}`} style={{ fontSize: "12px", fontWeight: 600 }}>{p.stock === 0 ? "Rupture" : p.stock}</span>
            <span className="hidden sm:flex items-center gap-0.5 text-[#6B6355]" style={{ fontSize: "11px" }}><Eye size={10} /> {p.views}</span>
            <span className="hidden sm:block text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 600 }}>{p.sales}</span>
            <span className={`hidden sm:block px-2 py-0.5 uppercase tracking-[0.08em] text-center ${p.status === "active" ? "text-[#10B981] bg-[#10B981]/10" : p.status === "out" ? "text-[#EF4444] bg-[#EF4444]/10" : "text-[#6B6355] bg-[#6B6355]/10"}`}
              style={{ fontSize: "8px", fontWeight: 700 }}>{p.status === "active" ? "Actif" : p.status === "out" ? "Rupture" : "Brouillon"}</span>
            <div className="flex items-center gap-1 sm:hidden">
              <button className="w-7 h-7 flex items-center justify-center border border-black/10"><Edit size={12} className="text-[#6B6355]" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

VendeurProductsTab.displayName = "VendeurProductsTab";
