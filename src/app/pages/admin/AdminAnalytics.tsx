import React from "react";
import { motion } from "../../utils/motion-shim";
import { TrendingUp, Users, ShoppingBag, DollarSign, Download, FileText, FileSpreadsheet } from "lucide-react";
import {
  exportToCSV,
  exportToExcel,
  exportToJSON,
  formatDataForExport,
  generateFilename,
} from "../../utils/export";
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4200000, target: 4000000, orders: 120 },
  { month: "F&eacute;v", revenue: 5100000, target: 4500000, orders: 145 },
  { month: "Mar", revenue: 6800000, target: 5000000, orders: 189 },
  { month: "Avr", revenue: 5900000, target: 5500000, orders: 167 },
  { month: "Mai", revenue: 7200000, target: 6000000, orders: 198 },
  { month: "Juin", revenue: 8500000, target: 6500000, orders: 234 },
  { month: "Juil", revenue: 9200000, target: 7000000, orders: 256 },
  { month: "Ao&ucirc;", revenue: 10100000, target: 7500000, orders: 278 },
  { month: "Sep", revenue: 11300000, target: 8000000, orders: 301 },
  { month: "Oct", revenue: 10800000, target: 8500000, orders: 289 },
  { month: "Nov", revenue: 11900000, target: 9000000, orders: 312 },
  { month: "D&eacute;c", revenue: 12450000, target: 9500000, orders: 284 },
];

const categoryPerformance = [
  { category: "Mode Femme", sales: 4200, revenue: 35000000, growth: 23 },
  { category: "Beaut&eacute;", sales: 2800, revenue: 18500000, growth: 18 },
  { category: "Bijoux", sales: 1900, revenue: 24000000, growth: 32 },
  { category: "Mode Homme", sales: 2300, revenue: 15000000, growth: 12 },
  { category: "Accessoires", sales: 1600, revenue: 12000000, growth: 15 },
  { category: "Chaussures", sales: 1400, revenue: 10500000, growth: 8 },
];

const customerSegments = [
  { segment: "Nouveaux", value: 1250, color: "#E8A830" },
  { segment: "R&eacute;currents", value: 2340, color: "#D4523A" },
  { segment: "VIP", value: 450, color: "#0066FF" },
  { segment: "Inactifs", value: 890, color: "#6B6355" },
];

const trafficSources = [
  { source: "Recherche Google", visits: 3450, conversions: 12.5 },
  { source: "R&eacute;seaux sociaux", visits: 2890, conversions: 8.3 },
  { source: "Direct", visits: 2100, conversions: 15.2 },
  { source: "Email", visits: 1560, conversions: 22.8 },
  { source: "Publicit&eacute;", visits: 980, conversions: 6.7 },
];

const performanceMetrics = [
  { metric: "Conversion", value: 65, fullMark: 100 },
  { metric: "Engagement", value: 78, fullMark: 100 },
  { metric: "Satisfaction", value: 82, fullMark: 100 },
  { metric: "Fid&eacute;lit&eacute;", value: 71, fullMark: 100 },
  { metric: "Recommandation", value: 88, fullMark: 100 },
];

export function AdminAnalytics() {
  const [showExportMenu, setShowExportMenu] = React.useState(false);

  const handleExport = (format: "csv" | "excel" | "json") => {
    const data = formatDataForExport(revenueData.map(r => ({
      period: r.month,
      sales: r.revenue,
      orders: r.orders,
      clients: 0,
      conversion: "4.8%",
    })), "analytics");

    const filename = generateFilename("analytics");

    switch (format) {
      case "csv":
        exportToCSV(data, filename);
        break;
      case "excel":
        exportToExcel(data, filename, "Analytics");
        break;
      case "json":
        exportToJSON(data, filename);
        break;
    }

    setShowExportMenu(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Analytics & Rapports
          </h1>
          <p className="text-[#6B6355] text-sm m-0">Analyse d&eacute;taill&eacute;e de vos performances</p>
        </div>
        <div className="flex gap-3">
          <select className="px-4 py-2.5 border border-black/15 rounded-lg text-sm outline-none">
            <option>30 derniers jours</option>
            <option>7 derniers jours</option>
            <option>12 derniers mois</option>
          </select>
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#C03F28] transition-all"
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
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
              <DollarSign size={24} className="text-[#065F46]" />
            </div>
            <span className="text-xs text-[#065F46] bg-[#D1FAE5] px-2 py-1 rounded-full font-semibold">
              +31%
            </span>
          </div>
          <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1">Revenu total</p>
          <p className="text-3xl font-bold text-[#1A1A1A] m-0">89.4M</p>
          <p className="text-xs text-[#6B6355] mt-1">FCFA ce mois</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
              <ShoppingBag size={24} className="text-[#1E40AF]" />
            </div>
            <span className="text-xs text-[#1E40AF] bg-[#DBEAFE] px-2 py-1 rounded-full font-semibold">
              +18%
            </span>
          </div>
          <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1">Commandes</p>
          <p className="text-3xl font-bold text-[#1A1A1A] m-0">3,284</p>
          <p className="text-xs text-[#6B6355] mt-1">ce mois</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
              <Users size={24} className="text-[#92400E]" />
            </div>
            <span className="text-xs text-[#92400E] bg-[#FEF3C7] px-2 py-1 rounded-full font-semibold">
              +24%
            </span>
          </div>
          <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1">Nouveaux clients</p>
          <p className="text-3xl font-bold text-[#1A1A1A] m-0">1,250</p>
          <p className="text-xs text-[#6B6355] mt-1">ce mois</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-[#E0E7FF] rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-[#3730A3]" />
            </div>
            <span className="text-xs text-[#3730A3] bg-[#E0E7FF] px-2 py-1 rounded-full font-semibold">
              +12%
            </span>
          </div>
          <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1">Taux conversion</p>
          <p className="text-3xl font-bold text-[#1A1A1A] m-0">4.8%</p>
          <p className="text-xs text-[#6B6355] mt-1">moyenne</p>
        </motion.div>
      </div>

      {/* Revenue vs Target */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-6">Revenu vs Objectif</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4523A" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4523A" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8A830" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#E8A830" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B6355" fontSize={12} />
              <YAxis stroke="#6B6355" fontSize={12} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenu"
                stroke="#D4523A"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                type="monotone"
                dataKey="target"
                name="Objectif"
                stroke="#E8A830"
                fillOpacity={1}
                fill="url(#colorTarget)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-6">Performance par cat&eacute;gorie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="category" stroke="#6B6355" fontSize={11} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#6B6355" fontSize={12} />
              <Tooltip />
              <Bar dataKey="sales" name="Ventes" fill="#D4523A" radius={[8, 8, 0, 0]} />
              <Bar dataKey="growth" name="Croissance %" fill="#E8A830" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Customer Segments & Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-6">Segments clients</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={customerSegments}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.segment}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {customerSegments.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white p-6 rounded-xl border border-black/8"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-6">M&eacute;triques de performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={performanceMetrics}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="metric" stroke="#6B6355" fontSize={12} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6B6355" fontSize={10} />
              <Radar name="Score" dataKey="value" stroke="#D4523A" fill="#D4523A" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Traffic Sources Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl border border-black/8 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-black/8">
          <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Sources de trafic</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA] border-b border-black/8">
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Source</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Visites</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Taux conversion</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-[#6B6355] uppercase">Progression</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/8">
              {trafficSources.map((source, i) => (
                <tr key={i} className="hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-[#1A1A1A]" dangerouslySetInnerHTML={{ __html: source.source }} />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-[#6B6355]">{source.visits.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-[#1A1A1A]">{source.conversions}%</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="w-full max-w-[120px] ml-auto">
                      <div className="h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#D4523A] to-[#E8A830] rounded-full"
                          style={{ width: `${source.conversions * 4}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
