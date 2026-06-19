import React from "react";
import { Link } from "react-router";
import { motion } from "../../utils/motion-shim";
import {
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Eye,
  Heart,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

// Mock data
const stats = [
  {
    label: "Ventes du mois",
    value: "12 450 000",
    unit: "FCFA",
    change: "+23%",
    trend: "up",
    icon: DollarSign,
    color: "#10B981",
  },
  {
    label: "Commandes",
    value: "284",
    change: "+12%",
    trend: "up",
    icon: ShoppingCart,
    color: "#0066FF",
  },
  {
    label: "Nouveaux clients",
    value: "156",
    change: "+8%",
    trend: "up",
    icon: Users,
    color: "#E8A830",
  },
  {
    label: "Produits actifs",
    value: "1,247",
    change: "-2%",
    trend: "down",
    icon: Package,
    color: "#D4523A",
  },
];

const salesData = [
  { name: "Jan", ventes: 4200000, commandes: 120 },
  { name: "F&eacute;v", ventes: 5100000, commandes: 145 },
  { name: "Mar", ventes: 6800000, commandes: 189 },
  { name: "Avr", ventes: 5900000, commandes: 167 },
  { name: "Mai", ventes: 7200000, commandes: 198 },
  { name: "Juin", ventes: 8500000, commandes: 234 },
  { name: "Juil", ventes: 9200000, commandes: 256 },
  { name: "Ao&ucirc;", ventes: 10100000, commandes: 278 },
  { name: "Sep", ventes: 11300000, commandes: 301 },
  { name: "Oct", ventes: 10800000, commandes: 289 },
  { name: "Nov", ventes: 11900000, commandes: 312 },
  { name: "D&eacute;c", ventes: 12450000, commandes: 284 },
];

const categoryData = [
  { name: "Mode Femme", value: 4200, color: "#D4523A" },
  { name: "Mode Homme", value: 2800, color: "#0066FF" },
  { name: "Bijoux", value: 1900, color: "#E8A830" },
  { name: "Beaut&eacute;", value: 2300, color: "#E91E8C" },
  { name: "Accessoires", value: 1600, color: "#10B981" },
];

const topProducts = [
  { name: "Robe Ankara Structur&eacute;e", sales: 89, revenue: 4005000, stock: 12 },
  { name: "S&eacute;rum Eclat Vitamine C", sales: 127, revenue: 2349500, stock: 45 },
  { name: "Boucles Soleil d'Or", sales: 78, revenue: 2730000, stock: 8 },
  { name: "Beurre de Karit&eacute; Pur", sales: 203, revenue: 1806700, stock: 89 },
  { name: "Sac cuir tress&eacute; Sahel", sales: 65, revenue: 3120000, stock: 3 },
];

const recentOrders = [
  { id: "#CMD-2847", customer: "Aminata Diallo", amount: 125000, status: "En cours", date: "Il y a 5 min" },
  { id: "#CMD-2846", customer: "Koffi Mensah", amount: 89000, status: "Livr&eacute;", date: "Il y a 23 min" },
  { id: "#CMD-2845", customer: "Fatou Ba", amount: 234000, status: "En cours", date: "Il y a 1h" },
  { id: "#CMD-2844", customer: "Ibrahim Traor&eacute;", amount: 56000, status: "Annul&eacute;", date: "Il y a 2h" },
  { id: "#CMD-2843", customer: "Awa Sow", amount: 178000, status: "Livr&eacute;", date: "Il y a 3h" },
];

export function AdminDashboard() {
  const [period, setPeriod] = React.useState<"3" | "6" | "12">("12");

  // Filtrer les données de ventes selon la période
  const getFilteredSalesData = () => {
    const monthsToShow = parseInt(period);
    return salesData.slice(-monthsToShow);
  };

  // Calculer les stats dynamiquement
  const getStats = () => {
    const filteredData = getFilteredSalesData();
    const totalSales = filteredData.reduce((sum, d) => sum + d.ventes, 0);
    const totalOrders = filteredData.reduce((sum, d) => sum + d.commandes, 0);

    // Calculer les changements en pourcentage (comparaison avec période précédente)
    const prevPeriodData = salesData.slice(-parseInt(period) * 2, -parseInt(period));
    const prevTotalSales = prevPeriodData.reduce((sum, d) => sum + d.ventes, 0);
    const prevTotalOrders = prevPeriodData.reduce((sum, d) => sum + d.commandes, 0);

    const salesChange = prevTotalSales > 0
      ? Math.round(((totalSales - prevTotalSales) / prevTotalSales) * 100)
      : 0;
    const ordersChange = prevTotalOrders > 0
      ? Math.round(((totalOrders - prevTotalOrders) / prevTotalOrders) * 100)
      : 0;

    return [
      {
        label: "Ventes de la période",
        value: (totalSales / 1000000).toFixed(1) + "M",
        unit: "FCFA",
        change: `${salesChange >= 0 ? '+' : ''}${salesChange}%`,
        trend: salesChange >= 0 ? "up" : "down",
        icon: DollarSign,
        color: "#10B981",
      },
      {
        label: "Commandes",
        value: totalOrders.toString(),
        change: `${ordersChange >= 0 ? '+' : ''}${ordersChange}%`,
        trend: ordersChange >= 0 ? "up" : "down",
        icon: ShoppingCart,
        color: "#0066FF",
      },
      {
        label: "Nouveaux clients",
        value: "156",
        change: "+8%",
        trend: "up",
        icon: Users,
        color: "#E8A830",
      },
      {
        label: "Produits actifs",
        value: "1,247",
        change: "-2%",
        trend: "down",
        icon: Package,
        color: "#D4523A",
      },
    ];
  };

  const filteredSalesData = getFilteredSalesData();
  const dynamicStats = getStats();

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Dashboard
        </h1>
        <p className="text-[#6B6355] text-sm m-0">Vue d'ensemble de votre activit&eacute;</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {dynamicStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-xl border border-black/8 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + "15" }}>
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                  stat.trend === "up" ? "bg-[#D1FAE5] text-[#065F46]" : "bg-[#FEE2E2] text-[#991B1B]"
                }`}>
                  {stat.trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change}
                </div>
              </div>
              <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-[#1A1A1A] m-0">
                {stat.value} <span className="text-sm text-[#6B6355] font-normal">{stat.unit}</span>
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white p-6 rounded-xl border border-black/8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-[#1A1A1A] m-0 mb-1">Ventes mensuelles</h3>
              <p className="text-sm text-[#6B6355] m-0">Ann&eacute;e 2026</p>
            </div>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as "3" | "6" | "12")}
              className="px-3 py-2 border border-black/15 rounded-lg text-sm outline-none"
            >
              <option value="12">12 derniers mois</option>
              <option value="6">6 derniers mois</option>
              <option value="3">3 derniers mois</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={filteredSalesData}>
              <defs>
                <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4523A" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#D4523A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B6355" fontSize={12} />
              <YAxis stroke="#6B6355" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="ventes" stroke="#D4523A" fillOpacity={1} fill="url(#colorVentes)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] m-0 mb-4">Ventes par cat&eacute;gorie</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-[#6B6355]" dangerouslySetInnerHTML={{ __html: cat.name }} />
                </div>
                <span className="font-semibold text-[#1A1A1A]">{cat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl border border-black/8 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-black/8">
            <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Top produits</h3>
          </div>
          <div className="divide-y divide-black/8">
            {topProducts.map((product, i) => (
              <div key={i} className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm font-semibold text-[#1A1A1A] m-0 flex-1" dangerouslySetInnerHTML={{ __html: product.name }} />
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    product.stock < 10 ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#D1FAE5] text-[#065F46]"
                  }`}>
                    Stock: {product.stock}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#6B6355]">
                  <span>{product.sales} ventes</span>
                  <span>&bull;</span>
                  <span className="font-semibold text-[#1A1A1A]">{formatFCFA(product.revenue)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-black/8">
            <Link to="/admin/produits" className="flex items-center justify-center gap-2 text-[#D4523A] text-sm font-semibold hover:gap-3 transition-all">
              Voir tous les produits <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl border border-black/8 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-black/8">
            <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Commandes r&eacute;centes</h3>
          </div>
          <div className="divide-y divide-black/8">
            {recentOrders.map((order, i) => (
              <div key={i} className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-[#1A1A1A] m-0">{order.id}</p>
                    <p className="text-xs text-[#6B6355] m-0" dangerouslySetInnerHTML={{ __html: order.customer }} />
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === "Livr&eacute;" ? "bg-[#D1FAE5] text-[#065F46]" :
                    order.status === "En cours" ? "bg-[#DBEAFE] text-[#1E40AF]" :
                    "bg-[#FEE2E2] text-[#991B1B]"
                  }`} dangerouslySetInnerHTML={{ __html: order.status }}>
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6B6355]">{order.date}</span>
                  <span className="font-semibold text-[#1A1A1A]">{formatFCFA(order.amount)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-black/8">
            <Link to="/admin/commandes" className="flex items-center justify-center gap-2 text-[#D4523A] text-sm font-semibold hover:gap-3 transition-all">
              Voir toutes les commandes <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
