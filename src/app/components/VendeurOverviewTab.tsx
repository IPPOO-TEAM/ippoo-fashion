import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  DollarSign, ShoppingBag, Eye, TrendingUp,
  ArrowUpRight, ArrowDownRight
} from "lucide-react";

interface OverviewTabProps {
  totalRevenue: number;
  monthlyOrders: number;
  totalViews: number;
  conversionRate: number;
  weeklyRevenue: Array<{ day: string; value: number }>;
  mockOrders: Array<any>;
  mockProducts: Array<any>;
  orderStatusLabels: Record<string, { label: string; color: string; bg: string }>;
  formatFCFA: (n: number) => string;
  setActiveTab: (tab: "overview" | "products" | "orders" | "stats") => void;
}

/**
 * Onglet Overview optimisé - rendu memoized pour éviter Long Tasks
 */
export const VendeurOverviewTab = React.memo(({
  totalRevenue,
  monthlyOrders,
  totalViews,
  conversionRate,
  weeklyRevenue,
  mockOrders,
  mockProducts,
  orderStatusLabels,
  formatFCFA,
  setActiveTab
}: OverviewTabProps) => {
  const maxRevenue = React.useMemo(() =>
    Math.max(...weeklyRevenue.map(d => d.value)),
    [weeklyRevenue]
  );

  const activeProducts = React.useMemo(() =>
    mockProducts.filter(p => p.status === "active"),
    [mockProducts]
  );

  const recentOrders = React.useMemo(() =>
    mockOrders.slice(0, 5),
    [mockOrders]
  );

  return (
    <div>
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Chiffre d'affaires", value: formatFCFA(totalRevenue), change: "+18%", up: true, icon: DollarSign, color: "#10B981" },
          { label: "Commandes ce mois", value: monthlyOrders.toString(), change: "+12%", up: true, icon: ShoppingBag, color: "#0066FF" },
          { label: "Visites boutique", value: totalViews.toLocaleString(), change: "+24%", up: true, icon: Eye, color: "#B86B5A" },
          { label: "Taux conversion", value: conversionRate + "%", change: "-0.3%", up: false, icon: TrendingUp, color: "#C9A84C" },
        ].map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white p-5 border border-black/5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${kpi.color}10` }}>
                  <Icon size={14} style={{ color: kpi.color }} />
                </div>
                <span className={`flex items-center gap-0.5 ${kpi.up ? "text-[#10B981]" : "text-[#EF4444]"}`} style={{ fontSize: "10px", fontWeight: 700 }}>
                  {kpi.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {kpi.change}
                </span>
              </div>
              <div className="text-[#1A1A1A] mb-0.5" style={{ fontSize: "20px", fontWeight: 700 }}>{kpi.value}</div>
              <div className="text-[#6B6355]" style={{ fontSize: "10px" }}>{kpi.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-white p-5 border border-black/5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Revenus cette semaine</h3>
            <span className="text-[#10B981]" style={{ fontSize: "11px", fontWeight: 700 }}>+18% vs sem. derni&egrave;re</span>
          </div>
          <div className="flex items-end gap-2 h-[160px]">
            {weeklyRevenue.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[#6B6355]" style={{ fontSize: "8px" }}>{formatFCFA(d.value)}</span>
                <div className="w-full rounded-sm transition-all hover:opacity-80" style={{ height: `${(d.value / maxRevenue) * 120}px`, backgroundColor: d.value === maxRevenue ? "#B86B5A" : "#E8DCCB" }} />
                <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 600 }}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent orders */}
        <div className="bg-white p-5 border border-black/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Derni&egrave;res commandes</h3>
            <button onClick={() => setActiveTab("orders")} className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>Voir tout</button>
          </div>
          <div className="space-y-3">
            {recentOrders.map(order => {
              const st = orderStatusLabels[order.status];
              return (
                <div key={order.id} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
                  <div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 600 }}>{order.id}</div>
                    <div className="text-[#6B6355]" style={{ fontSize: "9px" }}>{order.customer} &bull; {order.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 700 }}>{formatFCFA(order.total)}</div>
                    <span className="px-1.5 py-0.5 uppercase tracking-[0.08em]" style={{ fontSize: "7px", fontWeight: 700, color: st.color, backgroundColor: st.bg }}>{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top products */}
      <div className="bg-white p-5 border border-black/5 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Produits les plus vus</h3>
          <button onClick={() => setActiveTab("products")} className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>G&eacute;rer les produits</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {activeProducts.map(p => (
            <div key={p.id} className="border border-black/5">
              <div className="relative" style={{ aspectRatio: "1" }}>
                <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-2">
                <div className="text-[#1A1A1A] truncate" style={{ fontSize: "10px", fontWeight: 600 }}>{p.name}</div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{formatFCFA(p.price)}</span>
                  <span className="text-[#6B6355] flex items-center gap-0.5" style={{ fontSize: "8px" }}><Eye size={8} /> {p.views}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

VendeurOverviewTab.displayName = "VendeurOverviewTab";
