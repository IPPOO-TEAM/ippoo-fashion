import React from "react";
import { Link } from "react-router";
import { Package, ChevronRight, ShoppingBag, ArrowRight } from "lucide-react";
import { useAuth, RequireAuth } from "../contexts/AuthContext";
import { listOrders, type Order } from "../data/orders";
import { formatXOF } from "../payments";
import { SEO } from "../components/SEO";
import { EditableSection } from "../components/cms/EditableSection";

const STATUS_LABEL: Record<Order["status"], { label: string; color: string }> = {
  paid: { label: "Payée", color: "#10B981" },
  pending: { label: "En attente", color: "#F97316" },
  shipped: { label: "Expédiée", color: "#0066FF" },
  delivered: { label: "Livrée", color: "#6B6355" },
  cancelled: { label: "Annulée", color: "#EF4444" },
};

function MesCommandesInner() {
  const { user } = useAuth();
  const [orders, setOrders] = React.useState<Order[]>([]);

  React.useEffect(() => {
    setOrders(listOrders(user?.email || null));
  }, [user?.email]);

  return (
    <div>
      <EditableSection pageId="mes-commandes" slotId="hero" />
      <SEO title="Mes commandes" description="Historique de vos commandes IPPOO Fashion" />

      <div className="border-b border-black/5">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <ChevronRight size={10} />
          <Link to="/profile" className="hover:text-[#B86B5A] transition-colors">Mon compte</Link>
          <ChevronRight size={10} />
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Mes commandes</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px,4vw,40px)" }}>
              Mes commandes
            </h1>
            <p className="text-[#6B6355] mt-2 mb-0" style={{ fontSize: "13px" }}>
              {orders.length === 0 ? "Aucune commande pour l'instant" : `${orders.length} commande${orders.length > 1 ? "s" : ""}`}
            </p>
          </div>
          <Link
            to="/catalogue"
            className="hidden sm:inline-flex items-center gap-2 bg-[#B86B5A] text-white px-5 py-2.5 uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <ShoppingBag size={14} /> Continuer mes achats
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#F5F0EB] p-10 lg:p-16 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white mb-4">
              <Package size={28} className="text-[#B86B5A]" />
            </div>
            <h2 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
              Aucune commande
            </h2>
            <p className="text-[#6B6355] mb-6 max-w-sm mx-auto" style={{ fontSize: "13px", lineHeight: 1.6 }}>
              Découvrez notre sélection mode, beauté et lifestyle et passez votre première commande.
            </p>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 uppercase tracking-[0.12em] hover:bg-black transition-colors"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Explorer le catalogue <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => {
              const status = STATUS_LABEL[o.status];
              const date = new Date(o.createdAt).toLocaleDateString("fr-FR", {
                year: "numeric", month: "long", day: "numeric",
              });
              const firstItem = o.items[0];
              const extra = o.items.length - 1;
              return (
                <article key={o.id} className="bg-white border border-black/8 hover:border-black/20 transition-colors">
                  <div className="flex flex-col sm:flex-row gap-4 p-5">
                    {firstItem?.image && (
                      <div className="w-full sm:w-24 h-24 bg-[#F5F0EB] shrink-0 overflow-hidden">
                        <img src={firstItem.image} alt={firstItem.name} loading="lazy" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <span className="text-[#6B6355] uppercase tracking-[0.1em] block" style={{ fontSize: "9px" }}>
                            Référence
                          </span>
                          <p className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>
                            #{o.reference}
                          </p>
                        </div>
                        <span
                          className="px-2.5 py-1 uppercase tracking-[0.1em]"
                          style={{
                            fontSize: "9px",
                            fontWeight: 700,
                            backgroundColor: status.color + "15",
                            color: status.color,
                          }}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="m-0 text-[#1A1A1A] mb-1" style={{ fontSize: "13px" }}>
                        {firstItem?.name}
                        {extra > 0 && (
                          <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>
                            {" "}+ {extra} autre{extra > 1 ? "s" : ""} article{extra > 1 ? "s" : ""}
                          </span>
                        )}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#6B6355]" style={{ fontSize: "11px" }}>
                        <span>{date}</span>
                        <span>·</span>
                        <span className="uppercase tracking-[0.08em]">{o.paymentMethod}</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2 sm:text-right">
                      <span className="text-[#1A1A1A]" style={{ fontSize: "18px", fontWeight: 700 }}>
                        {formatXOF(o.total)}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function MesCommandes() {
  return (
    <RequireAuth>
      <MesCommandesInner />
    </RequireAuth>
  );
}
