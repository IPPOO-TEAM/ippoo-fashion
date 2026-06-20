import React from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

/**
 * Forme minimale d'un produit acceptée par le panier. Tout type de produit de
 * la plateforme (friperie, marketplace, boutique, lunettes...) est compatible
 * tant qu'il fournit ces champs. Utiliser `toCartProduct` pour normaliser.
 */
export type CartProduct = {
  id: number | string;
  name: string;
  price: number;
  image: string;
  stock?: number;
  oldPrice?: number;
  brand?: string;
  canBulkOrder?: boolean;
  bulkDiscount?: number;
};

export type CartItem = {
  product: CartProduct;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  selectedPattern?: string;
  isBulkOrder: boolean;
};

/** Stock par défaut quand le produit n'en déclare pas. */
const DEFAULT_STOCK = 99;

/** Normalise n'importe quel produit en CartProduct pour le panier. */
export function toCartProduct(p: {
  id: number | string;
  name: string;
  price: number;
  image: string;
  stock?: number;
  oldPrice?: number;
  brand?: string;
  canBulkOrder?: boolean;
  bulkDiscount?: number;
}): CartProduct {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    stock: typeof p.stock === "number" ? p.stock : DEFAULT_STOCK,
    oldPrice: p.oldPrice,
    brand: p.brand,
    canBulkOrder: p.canBulkOrder,
    bulkDiscount: p.bulkDiscount,
  };
}

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: number | string) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const CartContext = React.createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

function getItemPrice(item: CartItem): number {
  const basePrice = item.product.price;
  if (item.isBulkOrder && item.product.bulkDiscount) {
    return basePrice * (1 - item.product.bulkDiscount / 100);
  }
  return basePrice;
}

const CART_STORAGE_KEY = "ippoo:cart:v1";

function loadPersistedCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i) =>
        i &&
        typeof i === "object" &&
        i.product &&
        (typeof i.product.id === "number" || typeof i.product.id === "string") &&
        typeof i.quantity === "number"
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>(loadPersistedCart);
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // quota exceeded or storage disabled - fail silently
    }
  }, [items]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CART_STORAGE_KEY) return;
      setItems(loadPersistedCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = React.useCallback((newItem: CartItem) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) =>
          i.product.id === newItem.product.id &&
          i.selectedSize === newItem.selectedSize &&
          i.selectedColor === newItem.selectedColor
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        const combined = updated[existingIndex].quantity + newItem.quantity;
        const maxStock = newItem.product.stock ?? DEFAULT_STOCK;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(combined, maxStock),
          isBulkOrder:
            newItem.product.canBulkOrder === true && combined >= 3,
        };
        return updated;
      }
      return [...prev, newItem];
    });
    setIsOpen(true);
  }, []);

  const removeItem = React.useCallback((productId: number | string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = React.useCallback(
    (productId: number | string, quantity: number) => {
      setItems((prev) =>
        prev.map((item) => {
          if (item.product.id === productId) {
            const isBulk =
              item.product.canBulkOrder === true && quantity >= 3;
            return { ...item, quantity, isBulkOrder: isBulk };
          }
          return item;
        })
      );
    },
    []
  );

  const clearCart = React.useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const totalPrice = items.reduce(
    (sum, i) => sum + getItemPrice(i) * i.quantity,
    0
  );

  const value = React.useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      isOpen,
      setIsOpen,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice, isOpen]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

// ── Mini Cart Drawer ──
export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalPrice, isOpen, setIsOpen, clearCart } = useCart();
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (!isOpen) return null;

  const goToCheckout = () => {
    setIsOpen(false);
    navigate("/checkout", {
      state: {
        cartItems: items.map((i) => ({
          name: i.product.name,
          brand: (i.product as any).brand || "IPPOO Fashion",
          image: i.product.image,
          qty: i.quantity,
          unitPrice: getItemPrice(i),
        })),
      },
    });
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-[999]"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[1000] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-black/8">
          <h2
            className="m-0 text-[#1A1A1A]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {t("cart.title")} ({items.length})
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F0EB] transition-colors"
          >
            <span style={{ fontSize: "18px", fontWeight: 300 }}>×</span>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p
                className="text-[#6B6355]"
                style={{ fontSize: "14px" }}
              >
                {t("cart.empty")}
              </p>
            </div>
          ) : (
            items.map((item) => {
              const unitPrice = getItemPrice(item);
              return (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-3 border border-black/6 p-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4
                      className="m-0 mb-1 text-[#1A1A1A] truncate"
                      style={{ fontSize: "13px", fontWeight: 700 }}
                    >
                      {item.product.name}
                    </h4>
                    <div
                      className="text-[#6B6355] mb-2"
                      style={{ fontSize: "10px" }}
                    >
                      {item.selectedSize} • {item.selectedColor}
                      {item.selectedPattern && ` \u2022 ${item.selectedPattern}`}
                    </div>
                    {item.isBulkOrder && (
                      <span
                        className="inline-block px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] mb-2"
                        style={{ fontSize: "9px", fontWeight: 700 }}
                      >
                        -{item.product.bulkDiscount}% groupé
                      </span>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-black/10">
                        <button
                          onClick={() =>
                            item.quantity <= 1
                              ? removeItem(item.product.id)
                              : updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                          }
                          className="px-2 py-1 hover:bg-[#F5F0EB] transition-colors"
                          style={{ fontSize: "14px" }}
                        >
                          -
                        </button>
                        <span
                          className="px-3 text-[#1A1A1A]"
                          style={{ fontSize: "12px", fontWeight: 700 }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              Math.min(
                                item.product.stock ?? DEFAULT_STOCK,
                                item.quantity + 1
                              )
                            )
                          }
                          className="px-2 py-1 hover:bg-[#F5F0EB] transition-colors"
                          style={{ fontSize: "14px" }}
                        >
                          +
                        </button>
                      </div>
                      <span
                        className="text-[#1A1A1A]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        {(unitPrice * item.quantity).toLocaleString("fr-FR")}{" "}
                        FCFA
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="self-start text-[#6B6355] hover:text-[#EF4444] transition-colors"
                    style={{ fontSize: "16px", lineHeight: 1 }}
                  >
                    ×
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-black/8 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span
                className="text-[#1A1A1A] uppercase tracking-[0.1em]"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                {t("cart.total")}
              </span>
              <span
                className="text-[#1A1A1A]"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "22px",
                  fontWeight: 700,
                }}
              >
                {totalPrice.toLocaleString("fr-FR")} FCFA
              </span>
            </div>
            <button
              onClick={goToCheckout}
              className="w-full bg-[#F97316] text-white py-3.5 uppercase tracking-[0.12em] hover:bg-[#e86a0f] transition-colors"
              style={{ fontSize: "12px", fontWeight: 700 }}
            >
              {t("cart.checkout")}
            </button>
            <button
              onClick={clearCart}
              className="w-full text-[#6B6355] py-2 uppercase tracking-[0.1em] hover:text-[#EF4444] transition-colors"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              {t("cart.clear")}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
