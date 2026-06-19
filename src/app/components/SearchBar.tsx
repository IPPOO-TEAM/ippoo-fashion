import React from "react";
import { Link } from "react-router";
import { Search, X, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { searchProducts } from "../data/friperieProductsLazy";
import type { FriperieProduct } from "../data/friperieProducts";

type SearchResult = {
  type: "product" | "category" | "page";
  title: string;
  subtitle?: string;
  url: string;
  image?: string;
  price?: number;
};

// Pages/catégories statiques recherchables
const searchablePages = [
  { title: "Marketplace", url: "/marketplace", category: "Shopping" },
  { title: "Catalogue", url: "/catalogue", category: "Shopping" },
  { title: "Boutiques", url: "/boutiques", category: "Shopping" },
  { title: "Friperie", url: "/friperie", category: "Shopping" },
  { title: "Nouveautés", url: "/nouveautes", category: "Mode" },
  { title: "Tendances", url: "/tendances", category: "Mode" },
  { title: "Style", url: "/style", category: "Mode" },
  { title: "Luxe", url: "/luxe", category: "Mode" },
  { title: "Beauté", url: "/beaute", category: "Beauté" },
  { title: "Club IPPOO", url: "/club-ippoo", category: "Communauté" },
  { title: "Rencontre", url: "/rencontre", category: "Communauté" },
  { title: "Magazine", url: "/magazines", category: "Contenu" },
  { title: "Podcast", url: "/podcast", category: "Contenu" },
];

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Recherche asynchrone avec debounce
  React.useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    // Debounce de 200ms pour réduire les Long Tasks
    const timeoutId = setTimeout(async () => {
      const searchTerm = query.toLowerCase().trim();
      const foundResults: SearchResult[] = [];

      try {
        // Recherche asynchrone dans les produits (max 5 résultats)
        const matchingProducts = await searchProducts(searchTerm, 5);

        matchingProducts.forEach((product: FriperieProduct) => {
          foundResults.push({
            type: "product",
            title: product.name,
            subtitle: product.brand || product.category,
            url: `/friperie/${product.id}`,
            image: product.image,
            price: product.price,
          });
        });

        // Recherche dans les pages/catégories
        const matchingPages = searchablePages.filter(
          (p) =>
            p.title.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );

        matchingPages.slice(0, 5).forEach((page) => {
          foundResults.push({
            type: "category",
            title: page.title,
            subtitle: page.category,
            url: page.url,
          });
        });

        setResults(foundResults.slice(0, 8));
      } catch (error) {
        console.error("[SearchBar] Error searching products:", error);
        setResults([]);
      }
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const popularSearches = [
    "Vêtements africains",
    "Accessoires mode",
    "Friperie haut de gamme",
    "Tendances 2026",
    "Beauté naturelle",
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString("fr-FR") + " FCFA";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="border-b border-black/5 bg-white shadow-lg"
        >
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
            {/* Barre de recherche */}
            <div className="relative flex items-center gap-3 bg-[#FAFAFA] px-4 py-3 rounded-lg border border-black/10">
              <Search size={20} className="text-[#D4523A] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher produits, articles, boutiques..."
                className="flex-1 bg-transparent border-0 px-2 py-1 text-[#1A1A1A] placeholder-[#6B6355]/50 focus:outline-none"
                style={{ fontSize: "16px" }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setQuery("");
                    onClose();
                  }
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="p-1 hover:bg-black/5 rounded-full transition-colors"
                  aria-label="Effacer"
                >
                  <X size={16} className="text-[#6B6355]" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-black/5 rounded-full transition-colors shrink-0"
                aria-label="Fermer"
              >
                <X size={20} className="text-[#6B6355]" />
              </button>
            </div>

            {/* Résultats ou suggestions */}
            <div className="mt-4">
              {query && results.length > 0 ? (
                <div>
                  <p className="text-[#6B6355] mb-3" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {results.length} résultat{results.length > 1 ? "s" : ""} trouvé{results.length > 1 ? "s" : ""}
                  </p>
                  <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto">
                    {results.map((result, index) => (
                      <Link
                        key={index}
                        to={result.url}
                        onClick={onClose}
                        className="flex items-center gap-4 p-3 hover:bg-[#F5F0EB] rounded transition-colors group"
                      >
                        {result.image ? (
                          <div className="w-16 h-16 bg-[#F5F0EB] rounded overflow-hidden shrink-0">
                            <img
                              src={result.image}
                              alt={result.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-[#D4523A]/10 rounded-full flex items-center justify-center shrink-0">
                            <Search size={18} className="text-[#D4523A]" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-[#1A1A1A] m-0 truncate" style={{ fontSize: "14px", fontWeight: 600 }}>
                            {result.title}
                          </p>
                          {result.subtitle && (
                            <p className="text-[#6B6355] m-0 truncate" style={{ fontSize: "12px" }}>
                              {result.subtitle}
                            </p>
                          )}
                        </div>
                        {result.price && (
                          <div className="text-right shrink-0">
                            <p className="text-[#D4523A] m-0" style={{ fontSize: "14px", fontWeight: 700 }}>
                              {formatPrice(result.price)}
                            </p>
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : query && results.length === 0 ? (
                <div className="text-center py-8">
                  <Search size={40} className="text-[#6B6355]/30 mx-auto mb-3" />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>
                    Aucun résultat pour &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-[#6B6355]/70 m-0 mt-1" style={{ fontSize: "12px" }}>
                    Essayez avec d'autres mots-clés
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp size={14} className="text-[#D4523A]" />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      Recherches populaires
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term, index) => (
                      <button
                        key={index}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 bg-[#F5F0EB] hover:bg-[#D4523A] hover:text-white text-[#1A1A1A] rounded-full transition-colors"
                        style={{ fontSize: "12px" }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
