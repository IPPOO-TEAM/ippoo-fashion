import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { RequireVendeur } from "../contexts/AuthContext";
import { VendeurOverviewTab } from "../components/VendeurOverviewTab";
import { VendeurProductsTab } from "../components/VendeurProductsTab";
import { VendeurOrdersTab } from "../components/VendeurOrdersTab";
import { VendeurStatsTab } from "../components/VendeurStatsTab";
import {
  Package, ShoppingBag, TrendingUp, BarChart3,
  Bell, Settings, X, Camera, ExternalLink
} from "lucide-react";

const img = {
  product1: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?w=400",
  product2: "https://images.unsplash.com/photo-1772411535203-0cb08dad44f7?w=400",
  product3: "https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?w=400",
  product4: "https://images.unsplash.com/photo-1758188408858-0f5389c35f50?w=400",
  product5: "https://images.unsplash.com/photo-1646457414745-25b782fe1a9c?w=400",
  product6: "https://images.unsplash.com/photo-1620511450270-47162b983078?w=400",
  avatar: "https://images.unsplash.com/photo-1632991727906-8386e1388975?w=200",
};

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

type Tab = "overview" | "products" | "orders" | "stats";

// Tabs définis au niveau module pour éviter recréation
const DASHBOARD_TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Vue d'ensemble", icon: BarChart3 },
  { id: "products", label: "Produits", icon: Package },
  { id: "orders", label: "Commandes", icon: ShoppingBag },
  { id: "stats", label: "Statistiques", icon: TrendingUp },
];

// ── Mock data ──
const mockProducts = [
  { id: 1, name: "Robe Ankara Structur\u00e9e", price: 45000, stock: 12, status: "active" as const, views: 1240, sales: 34, image: img.product1 },
  { id: 2, name: "Collier Peul Or 18k", price: 485000, stock: 3, status: "active" as const, views: 890, sales: 8, image: img.product2 },
  { id: 3, name: "Sandales Dor\u00e9es Abuja", price: 28500, stock: 0, status: "out" as const, views: 670, sales: 45, image: img.product3 },
  { id: 4, name: "Sac Cuir Tress\u00e9 Sahel", price: 48000, stock: 7, status: "active" as const, views: 1560, sales: 22, image: img.product4 },
  { id: 5, name: "S\u00e9rum \u00c9clat Vitamine C", price: 18500, stock: 25, status: "active" as const, views: 2100, sales: 67, image: img.product5 },
  { id: 6, name: "Chemise Ankara Geometric", price: 95000, stock: 5, status: "draft" as const, views: 0, sales: 0, image: img.product6 },
];

const mockOrders = [
  { id: "CMD-2026-4521", date: "18 Mars 2026", customer: "Aminata K.", items: 2, total: 73500, status: "pending" as const },
  { id: "CMD-2026-4520", date: "17 Mars 2026", customer: "Ousmane D.", items: 1, total: 485000, status: "shipped" as const },
  { id: "CMD-2026-4519", date: "17 Mars 2026", customer: "Fatou N.", items: 3, total: 92000, status: "delivered" as const },
  { id: "CMD-2026-4518", date: "16 Mars 2026", customer: "Ibrahim S.", items: 1, total: 28500, status: "delivered" as const },
  { id: "CMD-2026-4517", date: "15 Mars 2026", customer: "Aissata B.", items: 2, total: 63500, status: "delivered" as const },
  { id: "CMD-2026-4516", date: "14 Mars 2026", customer: "Khadija M.", items: 1, total: 48000, status: "cancelled" as const },
  { id: "CMD-2026-4515", date: "13 Mars 2026", customer: "Seydou T.", items: 4, total: 157000, status: "delivered" as const },
  { id: "CMD-2026-4514", date: "12 Mars 2026", customer: "Mariama C.", items: 1, total: 18500, status: "delivered" as const },
];

const orderStatusLabels: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: "En attente", color: "#F97316", bg: "#FFF7ED" },
  shipped: { label: "Exp\u00e9di\u00e9e", color: "#0066FF", bg: "#EFF6FF" },
  delivered: { label: "Livr\u00e9e", color: "#10B981", bg: "#ECFDF5" },
  cancelled: { label: "Annul\u00e9e", color: "#EF4444", bg: "#FEF2F2" },
};

const weeklyRevenue = [
  { day: "Lun", value: 125000 },
  { day: "Mar", value: 89000 },
  { day: "Mer", value: 210000 },
  { day: "Jeu", value: 156000 },
  { day: "Ven", value: 340000 },
  { day: "Sam", value: 485000 },
  { day: "Dim", value: 98000 },
];
const maxRevenue = Math.max(...weeklyRevenue.map(d => d.value));

function VendeurDashboardInner() {
  const [activeTab, setActiveTab] = React.useState<Tab>("overview");
  const [searchProducts, setSearchProducts] = React.useState("");
  const [showAddProduct, setShowAddProduct] = React.useState(false);
  const [notifications] = React.useState(3);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [uploadedImages, setUploadedImages] = React.useState<string[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const notifButtonRef = React.useRef<HTMLButtonElement>(null);

  const totalRevenue = 2847500;
  const monthlyOrders = 156;
  const totalViews = 12450;
  const conversionRate = 3.8;

  // Wrap setters in useCallback pour stabilité
  const handleSetActiveTab = React.useCallback((tab: Tab) => setActiveTab(tab), []);
  const handleSetSearchProducts = React.useCallback((search: string) => setSearchProducts(search), []);
  const handleSetShowAddProduct = React.useCallback((show: boolean) => setShowAddProduct(show), []);

  // Memoize filtered products pour éviter recalcul à chaque render
  const filteredProducts = React.useMemo(() =>
    mockProducts.filter(p =>
      p.name.toLowerCase().includes(searchProducts.toLowerCase())
    ),
    [searchProducts]
  );

  const handleFileUpload = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const maxFiles = 5;
    const remainingSlots = maxFiles - uploadedImages.length;

    if (remainingSlots <= 0) {
      alert("Vous avez atteint le maximum de 5 photos");
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);

    filesToProcess.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        alert(`${file.name} n'est pas une image valide`);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} est trop volumineux (max 5MB)`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  }, [uploadedImages.length]);

  const handleRemoveImage = React.useCallback((index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  }, []);

  const handleDragOver = React.useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = React.useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    // Simuler un événement onChange pour réutiliser handleFileUpload
    const fakeEvent = {
      target: { files }
    } as React.ChangeEvent<HTMLInputElement>;

    handleFileUpload(fakeEvent);
  }, [handleFileUpload]);

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Top bar */}
      <div className="bg-white border-b border-black/5 sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#B86B5A]">
              <ImageWithFallback src={img.avatar} alt="Boutique" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-[#1A1A1A] flex items-center gap-1.5" style={{ fontSize: "13px", fontWeight: 700 }}>
                Ma Boutique IPPOO
                <span className="px-1.5 py-0.5 bg-[#10B981]/10 text-[#10B981] rounded-full" style={{ fontSize: "8px", fontWeight: 700 }}>PRO</span>
              </div>
              <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>Dakar, S&eacute;n&eacute;gal</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button ref={notifButtonRef} onClick={() => setShowNotifications(!showNotifications)} className="relative w-9 h-9 flex items-center justify-center border border-black/10 hover:border-black/20 transition-colors">
                <Bell size={16} className="text-[#6B6355]" />
                {notifications > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF4444] text-white text-[8px] font-bold rounded-full flex items-center justify-center">{notifications}</span>}
              </button>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-black/10 shadow-lg z-50">
                    <div className="p-4 border-b border-black/5">
                      <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Notifications</div>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      <div className="p-4 border-b border-black/5 hover:bg-[#FAF8F5] cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-[#D4523A] rounded-full mt-1.5" />
                          <div className="flex-1">
                            <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "12px", fontWeight: 600 }}>Nouvelle commande</div>
                            <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Commande #CMD-2026-4521 - 73,500 FCFA</div>
                            <div className="text-[#6B6355] mt-1" style={{ fontSize: "9px" }}>Il y a 5 minutes</div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border-b border-black/5 hover:bg-[#FAF8F5] cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-[#D4523A] rounded-full mt-1.5" />
                          <div className="flex-1">
                            <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "12px", fontWeight: 600 }}>Produit en rupture</div>
                            <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Sandales Dorées Abuja - Stock épuisé</div>
                            <div className="text-[#6B6355] mt-1" style={{ fontSize: "9px" }}>Il y a 2 heures</div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 hover:bg-[#FAF8F5] cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-[#6B6355]/30 rounded-full mt-1.5" />
                          <div className="flex-1">
                            <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "12px", fontWeight: 600 }}>Nouveau message</div>
                            <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Question sur le Collier Peul Or 18k</div>
                            <div className="text-[#6B6355] mt-1" style={{ fontSize: "9px" }}>Hier à 16:30</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-black/5 text-center">
                      <button className="text-[#B86B5A] hover:text-[#9A5548] uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                        Voir toutes les notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
            <Link to="/parametres" className="w-9 h-9 flex items-center justify-center border border-black/10 hover:border-black/20 transition-colors">
              <Settings size={16} className="text-[#6B6355]" />
            </Link>
            <Link to="/marketplace" className="hidden sm:flex items-center gap-1 text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px" }}>
              <ExternalLink size={12} /> Voir ma boutique
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {DASHBOARD_TABS.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.id} onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-1.5 px-4 py-3 border-b-2 transition-all shrink-0 ${activeTab === t.id ? "border-[#B86B5A] text-[#B86B5A]" : "border-transparent text-[#6B6355] hover:text-[#1A1A1A]"}`}
                  style={{ fontSize: "12px", fontWeight: 700 }}>
                  <Icon size={14} /> {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-10">
        {/* ══ OVERVIEW ══ */}
        {activeTab === "overview" && (
          <VendeurOverviewTab
            totalRevenue={totalRevenue}
            monthlyOrders={monthlyOrders}
            totalViews={totalViews}
            conversionRate={conversionRate}
            weeklyRevenue={weeklyRevenue}
            mockOrders={mockOrders}
            mockProducts={mockProducts}
            orderStatusLabels={orderStatusLabels}
            formatFCFA={formatFCFA}
            setActiveTab={handleSetActiveTab}
          />
        )}

        {/* ══ PRODUCTS ══ */}
        {activeTab === "products" && (
          <VendeurProductsTab
            mockProducts={mockProducts}
            searchProducts={searchProducts}
            setSearchProducts={handleSetSearchProducts}
            setShowAddProduct={handleSetShowAddProduct}
            filteredProducts={filteredProducts}
            formatFCFA={formatFCFA}
          />
        )}

        {/* ══ ORDERS ══ */}
        {activeTab === "orders" && (
          <VendeurOrdersTab
            mockOrders={mockOrders}
            orderStatusLabels={orderStatusLabels}
            formatFCFA={formatFCFA}
          />
        )}

        {/* ══ STATS ══ */}
        {activeTab === "stats" && (
          <VendeurStatsTab
            weeklyRevenue={weeklyRevenue}
            formatFCFA={formatFCFA}
          />
        )}
      </div>

      {/* ══ Add Product Modal ══ */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAddProduct(false)}>
          <div className="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-black/5 p-5 flex items-center justify-between z-10">
              <h3 className="m-0 text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>Ajouter un produit</h3>
              <button onClick={() => setShowAddProduct(false)}><X size={18} className="text-[#6B6355]" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Nom du produit *</label>
                <input type="text" placeholder="Ex: Robe Ankara Structur&eacute;e" className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Prix (FCFA) *</label>
                  <input type="number" placeholder="45000" className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                </div>
                <div>
                  <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Ancien prix</label>
                  <input type="number" placeholder="58000" className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                </div>
              </div>
              <div>
                <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Cat&eacute;gorie *</label>
                <select className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }}>
                  <option>Mode Femme</option><option>Mode Homme</option><option>Bijoux</option><option>Beaut&eacute;</option><option>Accessoires</option><option>Chaussures</option>
                </select>
              </div>
              <div>
                <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Description *</label>
                <textarea rows={3} placeholder="D&eacute;crivez votre produit..." className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none resize-none" style={{ fontSize: "13px" }} />
              </div>
              <div>
                <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>
                  Photos du produit ({uploadedImages.length}/5)
                </label>

                {/* Upload zone */}
                <div
                  className="border-2 border-dashed border-black/10 hover:border-[#B86B5A]/30 transition-colors p-6 text-center cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <Camera size={20} className="text-[#6B6355]/30 mx-auto mb-2" />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "11px" }}>
                    Cliquez ou glissez vos photos (max 5, 5MB chacune)
                  </p>
                  <p className="text-[#6B6355]/60 m-0 mt-1" style={{ fontSize: "9px" }}>
                    Formats accept&eacute;s: JPG, PNG, WebP
                  </p>
                </div>

                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {/* Preview uploaded images */}
                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    {uploadedImages.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover border border-black/10"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-1 right-1 w-6 h-6 bg-[#EF4444] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Supprimer l'image"
                        >
                          <X size={14} />
                        </button>
                        {index === 0 && (
                          <span
                            className="absolute bottom-1 left-1 bg-[#10B981] text-white px-1.5 py-0.5 text-[8px] font-bold uppercase"
                          >
                            Principale
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Stock</label>
                  <input type="number" placeholder="10" className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                </div>
                <div>
                  <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Tailles</label>
                  <input type="text" placeholder="S, M, L, XL" className="w-full px-4 py-2.5 border border-black/10 text-[#1A1A1A] focus:border-[#B86B5A] focus:outline-none" style={{ fontSize: "13px" }} />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-black/5">
                <button
                  type="button"
                  onClick={() => {
                    alert("Produit sauvegardé en brouillon ! (fonctionnalité de démo)");
                    setShowAddProduct(false);
                    setUploadedImages([]);
                  }}
                  className="flex-1 py-3 bg-[#6B6355]/10 text-[#6B6355] uppercase tracking-[0.12em] hover:bg-[#6B6355]/20 transition-colors"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  Brouillon
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (uploadedImages.length === 0) {
                      alert("Veuillez ajouter au moins une photo du produit");
                      return;
                    }
                    alert(`Produit publié avec ${uploadedImages.length} photo(s) ! (fonctionnalité de démo)`);
                    setShowAddProduct(false);
                    setUploadedImages([]);
                  }}
                  className="flex-1 py-3 bg-[#B86B5A] text-white uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function VendeurDashboard() {
  return (
    <RequireVendeur>
      <VendeurDashboardInner />
    </RequireVendeur>
  );
}
