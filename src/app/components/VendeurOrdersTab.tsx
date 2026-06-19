import React from "react";
import { Download, Clock, Truck, Check, X } from "lucide-react";

interface OrdersTabProps {
  mockOrders: Array<any>;
  orderStatusLabels: Record<string, { label: string; color: string; bg: string }>;
  formatFCFA: (n: number) => string;
}

/**
 * Onglet Orders optimisé - rendu memoized pour éviter Long Tasks
 */
export const VendeurOrdersTab = React.memo(({
  mockOrders,
  orderStatusLabels,
  formatFCFA
}: OrdersTabProps) => {
  const orderStats = React.useMemo(() => ({
    pending: mockOrders.filter(o => o.status === "pending").length,
    shipped: mockOrders.filter(o => o.status === "shipped").length,
    delivered: mockOrders.filter(o => o.status === "delivered").length,
    cancelled: mockOrders.filter(o => o.status === "cancelled").length,
  }), [mockOrders]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "20px", fontWeight: 700 }}>Commandes</h2>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>{mockOrders.length} commandes ce mois</p>
        </div>
        <button className="flex items-center gap-2 border border-black/10 px-4 py-2 text-[#1A1A1A] hover:border-black/20 transition-colors" style={{ fontSize: "11px", fontWeight: 600 }}>
          <Download size={14} /> Exporter CSV
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "En attente", count: orderStats.pending, color: "#F97316" },
          { label: "Expédiées", count: orderStats.shipped, color: "#0066FF" },
          { label: "Livrées", count: orderStats.delivered, color: "#10B981" },
          { label: "Annulées", count: orderStats.cancelled, color: "#EF4444" },
        ].map(s => (
          <div key={s.label} className="bg-white p-4 border border-black/5 text-center">
            <div style={{ fontSize: "24px", fontWeight: 700, color: s.color }}>{s.count}</div>
            <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-black/5">
        {mockOrders.map(order => {
          const st = orderStatusLabels[order.status];
          return (
            <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b border-black/5 last:border-0 hover:bg-[#FAF8F5]/50 transition-colors gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: st.bg }}>
                  {order.status === "pending" && <Clock size={14} style={{ color: st.color }} />}
                  {order.status === "shipped" && <Truck size={14} style={{ color: st.color }} />}
                  {order.status === "delivered" && <Check size={14} style={{ color: st.color }} />}
                  {order.status === "cancelled" && <X size={14} style={{ color: st.color }} />}
                </div>
                <div>
                  <div className="text-[#1A1A1A] flex items-center gap-2" style={{ fontSize: "12px", fontWeight: 700 }}>
                    {order.id}
                    <span className="px-1.5 py-0.5 uppercase tracking-[0.08em]" style={{ fontSize: "7px", fontWeight: 700, color: st.color, backgroundColor: st.bg }}>{st.label}</span>
                  </div>
                  <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>{order.customer} &bull; {order.items} article{order.items > 1 ? "s" : ""} &bull; {order.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 pl-11 sm:pl-0">
                <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{formatFCFA(order.total)}</span>
                {order.status === "pending" && (
                  <button className="px-3 py-1.5 bg-[#B86B5A] text-white uppercase tracking-[0.1em] hover:bg-[#9A5548] transition-colors" style={{ fontSize: "9px", fontWeight: 700 }}>
                    Traiter
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

VendeurOrdersTab.displayName = "VendeurOrdersTab";
