import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatsTabProps {
  weeklyRevenue: Array<{ day: string; value: number }>;
  formatFCFA: (n: number) => string;
}

/**
 * Onglet Stats optimisé - rendu memoized pour éviter Long Tasks
 */
export const VendeurStatsTab = React.memo(({
  weeklyRevenue,
  formatFCFA
}: StatsTabProps) => {
  const maxRevenue = React.useMemo(() =>
    Math.max(...weeklyRevenue.map(d => d.value)),
    [weeklyRevenue]
  );

  const totalWeekRevenue = React.useMemo(() =>
    weeklyRevenue.reduce((a, b) => a + b.value, 0),
    [weeklyRevenue]
  );

  return (
    <div>
      <h2 className="m-0 mb-6 text-[#1A1A1A]" style={{ fontSize: "20px", fontWeight: 700 }}>Statistiques</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue chart */}
        <div className="bg-white p-6 border border-black/5">
          <h3 className="m-0 mb-5 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Revenus hebdomadaires</h3>
          <div className="flex items-end gap-3 h-[200px]">
            {weeklyRevenue.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>{(d.value / 1000).toFixed(0)}K</span>
                <div className="w-full rounded-sm" style={{ height: `${(d.value / maxRevenue) * 160}px`, backgroundColor: d.value === maxRevenue ? "#B86B5A" : "#E8DCCB" }} />
                <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 600 }}>{d.day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-black/5">
            <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Total semaine</span>
            <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{formatFCFA(totalWeekRevenue)}</span>
          </div>
        </div>

        {/* Top categories */}
        <div className="bg-white p-6 border border-black/5">
          <h3 className="m-0 mb-5 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Ventes par cat&eacute;gorie</h3>
          <div className="space-y-4">
            {[
              { name: "Mode Femme", sales: 67, percent: 43, color: "#D4568A" },
              { name: "Bijoux", sales: 34, percent: 22, color: "#C9A84C" },
              { name: "Accessoires", sales: 28, percent: 18, color: "#10B981" },
              { name: "Chaussures", sales: 18, percent: 12, color: "#F97316" },
              { name: "Beauté", sales: 9, percent: 5, color: "#8B5CF6" },
            ].map(cat => (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 600 }}>{cat.name}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{cat.sales} ventes ({cat.percent}%)</span>
                </div>
                <div className="w-full h-2 bg-[#F5F0EB] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${cat.percent}%`, backgroundColor: cat.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance metrics */}
        <div className="bg-white p-6 border border-black/5">
          <h3 className="m-0 mb-5 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>M&eacute;triques cl&eacute;s</h3>
          <div className="space-y-4">
            {[
              { label: "Panier moyen", value: formatFCFA(18250), change: "+5%", up: true },
              { label: "Taux de retour", value: "2.1%", change: "-0.4%", up: true },
              { label: "Note moyenne", value: "4.8/5", change: "+0.1", up: true },
              { label: "Délai expédition moyen", value: "1.4 jours", change: "-0.2j", up: true },
              { label: "Clients récurrents", value: "34%", change: "+8%", up: true },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
                <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{m.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{m.value}</span>
                  <span className={`flex items-center gap-0.5 ${m.up ? "text-[#10B981]" : "text-[#EF4444]"}`} style={{ fontSize: "9px", fontWeight: 700 }}>
                    {m.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {m.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best clients */}
        <div className="bg-white p-6 border border-black/5">
          <h3 className="m-0 mb-5 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Meilleurs clients</h3>
          <div className="space-y-3">
            {[
              { name: "Aminata K.", orders: 12, total: 485000 },
              { name: "Fatou N.", orders: 8, total: 312000 },
              { name: "Seydou T.", orders: 7, total: 289000 },
              { name: "Aissata B.", orders: 6, total: 214000 },
              { name: "Ibrahim S.", orders: 5, total: 178000 },
            ].map((c, i) => (
              <div key={c.name} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{i + 1}</span>
                  <div>
                    <div className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 600 }}>{c.name}</div>
                    <div className="text-[#6B6355]" style={{ fontSize: "9px" }}>{c.orders} commandes</div>
                  </div>
                </div>
                <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(c.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

VendeurStatsTab.displayName = "VendeurStatsTab";
