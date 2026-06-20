import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Package,
  AlertTriangle,
  CheckCircle,
  Download,
  FileText,
  FileSpreadsheet,
  X,
  Save,
  Upload,
  ImageIcon,
} from "lucide-react";
import {
  exportToCSV,
  exportToExcel,
  exportToJSON,
  formatDataForExport,
  generateFilename,
} from "../../utils/export";
import { useToast } from "../../contexts/ToastContext";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  sales: number;
  image?: string;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Robe Ankara Structurée",
    category: "Mode Femme",
    price: 45000,
    stock: 12,
    status: "Actif",
    sales: 89,
    image: "https://images.unsplash.com/photo-1745572587171-85fbb581bdb4?w=200",
  },
  {
    id: 2,
    name: "Sérum Eclat Vitamine C",
    category: "Beauté",
    price: 18500,
    stock: 45,
    status: "Actif",
    sales: 127,
    image: "https://images.unsplash.com/photo-1621958180509-74e9a29b3758?w=200",
  },
  {
    id: 3,
    name: "Boucles d'oreilles Soleil d'Or",
    category: "Bijoux",
    price: 35000,
    stock: 8,
    status: "Stock bas",
    sales: 78,
    image: "https://images.unsplash.com/photo-1761420570875-b449d17e09fa?w=200",
  },
  {
    id: 4,
    name: "Beurre de Karité Pur Ghana",
    category: "Beauté",
    price: 8900,
    stock: 89,
    status: "Actif",
    sales: 203,
    image: "https://images.unsplash.com/photo-1758745464235-ccb8c1253074?w=200",
  },
  {
    id: 5,
    name: "Sac en cuir tressé Sahel",
    category: "Accessoires",
    price: 48000,
    stock: 3,
    status: "Stock bas",
    sales: 65,
    image: "https://images.unsplash.com/photo-1758171692659-024183c2c272?w=200",
  },
  {
    id: 6,
    name: "Palette Ombres Terre d'Afrique",
    category: "Beauté",
    price: 22500,
    stock: 0,
    status: "Rupture",
    sales: 189,
    image: "https://images.unsplash.com/photo-1600634999623-864991678406?w=200",
  },
  {
    id: 7,
    name: "Sandales dorées Abuja",
    category: "Chaussures",
    price: 28500,
    stock: 34,
    status: "Actif",
    sales: 95,
    image: "https://images.unsplash.com/photo-1762463463949-0ee2325a4ff2?w=200",
  },
  {
    id: 8,
    name: "Coffret Rituel Eclat 5 pièces",
    category: "Beauté",
    price: 45000,
    stock: 21,
    status: "Actif",
    sales: 64,
    image: "https://images.unsplash.com/photo-1765963449601-02d96e3dcfcb?w=200",
  },
];

export function AdminProduits() {
  const toast = useToast();
  const [products, setProducts] = React.useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("Tous");
  const [showExportMenu, setShowExportMenu] = React.useState(false);
  const [showEditor, setShowEditor] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);

  // Form fields
  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState("Mode Femme");
  const [price, setPrice] = React.useState("");
  const [stock, setStock] = React.useState("");
  const [image, setImage] = React.useState<string>("");
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleImageFile = (file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Veuillez sélectionner un fichier image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image trop volumineuse (max 5 Mo)");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => toast.error("Erreur de lecture du fichier");
    reader.readAsDataURL(file);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleExport = (format: "csv" | "excel" | "json") => {
    const data = formatDataForExport(filteredProducts.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      stock: p.stock,
      sales: p.sales,
      status: p.status,
    })), "products");

    const filename = generateFilename("produits");

    switch (format) {
      case "csv":
        exportToCSV(data, filename);
        break;
      case "excel":
        exportToExcel(data, filename, "Produits");
        break;
      case "json":
        exportToJSON(data, filename);
        break;
    }

    setShowExportMenu(false);
  };

  const handleNewProduct = () => {
    setEditingProduct(null);
    setName("");
    setCategory("Mode Femme");
    setPrice("");
    setStock("");
    setImage("");
    setShowEditor(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setName(product.name ?? "");
    setCategory(product.category ?? "Mode Femme");
    setPrice(product.price != null ? String(product.price) : "");
    setStock(product.stock != null ? String(product.stock) : "");
    setImage(product.image ?? "");
    setShowEditor(true);
  };

  const handleSaveProduct = () => {
    if (!name.trim() || !price || !stock) {
      toast.warning("Veuillez remplir tous les champs");
      return;
    }

    const priceNum = parseInt(price);
    const stockNum = parseInt(stock);

    if (isNaN(priceNum) || isNaN(stockNum)) {
      toast.error("Prix et stock doivent être des nombres");
      return;
    }

    let status = "Actif";
    if (stockNum === 0) status = "Rupture";
    else if (stockNum < 10) status = "Stock bas";

    if (editingProduct) {
      // Modification
      setProducts(products.map(p =>
        p.id === editingProduct.id
          ? { ...p, name, category, price: priceNum, stock: stockNum, status, image: image || p.image }
          : p
      ));
      toast.success("Produit modifié avec succès !");
    } else {
      // Création
      const newProduct: Product = {
        id: Math.max(...products.map(p => p.id)) + 1,
        name,
        category,
        price: priceNum,
        stock: stockNum,
        status,
        sales: 0,
        image: image || undefined,
      };
      setProducts([newProduct, ...products]);
      toast.success("Produit ajouté avec succès !");
    }

    setShowEditor(false);
  };

  const handleDeleteProduct = (id: number) => {
    const product = products.find(p => p.id === id);
    if (product && confirm(`Êtes-vous sûr de vouloir supprimer ${product.name} ?`)) {
      setProducts(products.filter(p => p.id !== id));
      toast.success("Produit supprimé avec succès !");
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Gestion des Produits
          </h1>
          <p className="text-[#6B6355] text-sm m-0">{products.length} produits au catalogue</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 border border-[#D4523A] text-[#D4523A] px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#D4523A]/5 transition-all"
            >
              <Download size={18} />
              Exporter
            </button>
            {showExportMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden z-10">
                <button
                  onClick={() => handleExport("csv")}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <FileText size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-900">CSV</span>
                </button>
                <button
                  onClick={() => handleExport("excel")}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <FileSpreadsheet size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-900">Excel</span>
                </button>
                <button
                  onClick={() => handleExport("json")}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <FileText size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-900">JSON</span>
                </button>
              </div>
            )}
          </div>
          <button
            onClick={handleNewProduct}
            className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#C03F28] transition-all"
          >
            <Plus size={18} />
            Ajouter un produit
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-black/8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
              <CheckCircle size={20} className="text-[#065F46]" />
            </div>
            <div>
              <p className="text-xs text-[#6B6355] m-0">Actifs</p>
              <p className="text-lg font-bold text-[#1A1A1A] m-0">
                {products.filter(p => p.status === "Actif").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-black/8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
              <AlertTriangle size={20} className="text-[#92400E]" />
            </div>
            <div>
              <p className="text-xs text-[#6B6355] m-0">Stock bas</p>
              <p className="text-lg font-bold text-[#1A1A1A] m-0">
                {products.filter(p => p.status === "Stock bas").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-black/8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
              <Package size={20} className="text-[#991B1B]" />
            </div>
            <div>
              <p className="text-xs text-[#6B6355] m-0">Rupture</p>
              <p className="text-lg font-bold text-[#1A1A1A] m-0">
                {products.filter(p => p.status === "Rupture").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-black/8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
              <Package size={20} className="text-[#1E40AF]" />
            </div>
            <div>
              <p className="text-xs text-[#6B6355] m-0">Total stock</p>
              <p className="text-lg font-bold text-[#1A1A1A] m-0">
                {products.reduce((acc, p) => acc + p.stock, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border border-black/8 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full pl-11 pr-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2.5 border border-black/15 rounded-lg outline-none text-sm min-w-[180px]"
          >
            <option>Tous</option>
            <option>Mode Femme</option>
            <option>Mode Homme</option>
            <option>Bijoux</option>
            <option>Beauté</option>
            <option>Accessoires</option>
            <option>Chaussures</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-black/8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F9FA] border-b border-black/8">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Produit</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Catégorie</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Prix</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Ventes</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Statut</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-[#6B6355] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-black/8 hover:bg-[#F8F9FA] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                      )}
                      <span className="text-sm font-medium text-[#1A1A1A]">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#6B6355]">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-[#1A1A1A]">
                    {formatFCFA(product.price)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${
                      product.stock === 0
                        ? "bg-[#FEE2E2] text-[#991B1B]"
                        : product.stock < 10
                        ? "bg-[#FEF3C7] text-[#92400E]"
                        : "bg-[#D1FAE5] text-[#065F46]"
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#6B6355]">{product.sales}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                      product.status === "Actif"
                        ? "bg-[#D1FAE5] text-[#065F46]"
                        : product.status === "Stock bas"
                        ? "bg-[#FEF3C7] text-[#92400E]"
                        : "bg-[#FEE2E2] text-[#991B1B]"
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toast.info(`${product.name} - Prix: ${formatFCFA(product.price)} - Stock: ${product.stock} - Ventes: ${product.sales}`)}
                        className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                        title="Voir les détails"
                      >
                        <Eye size={16} className="text-[#6B6355]" />
                      </button>
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                        title="Éditer"
                      >
                        <Edit size={16} className="text-[#0066FF]" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={16} className="text-[#EF4444]" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-2xl shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingProduct ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button
                onClick={() => setShowEditor(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Image du produit
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageFile(e.target.files?.[0])}
                />
                <div
                  onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleImageFile(e.dataTransfer.files?.[0]);
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="relative w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {image ? (
                      <>
                        <img src={image} alt="Aperçu" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setImage("")}
                          className="absolute top-1 right-1 p-1 bg-black/60 hover:bg-black/80 text-white rounded-full"
                          aria-label="Retirer l'image"
                        >
                          <X size={12} />
                        </button>
                      </>
                    ) : (
                      <ImageIcon size={28} className="text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700"
                    >
                      <Upload size={16} />
                      {image ? "Changer l'image" : "Téléverser une image"}
                    </button>
                    <p className="text-xs text-gray-500 mt-2">PNG, JPG, WEBP - max 5 Mo. Glissez-déposez accepté.</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nom du produit
                </label>
                <input
                  type="text"
                  value={name ?? ""}
                  onChange={(e) => setName(e.target.value ?? "")}
                  placeholder="Ex: Robe Ankara Structurée"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={category ?? "Mode Femme"}
                  onChange={(e) => setCategory(e.target.value ?? "Mode Femme")}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                >
                  <option>Mode Femme</option>
                  <option>Mode Homme</option>
                  <option>Bijoux</option>
                  <option>Beauté</option>
                  <option>Accessoires</option>
                  <option>Chaussures</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prix (FCFA)
                  </label>
                  <input
                    type="number"
                    value={price ?? ""}
                    onChange={(e) => setPrice(e.target.value ?? "")}
                    placeholder="45000"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={stock ?? ""}
                    onChange={(e) => setStock(e.target.value ?? "")}
                    placeholder="12"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowEditor(false)}
                className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveProduct}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
              >
                <Save size={16} />
                Enregistrer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
