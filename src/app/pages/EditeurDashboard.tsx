import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { RequireAdmin } from "../contexts/AuthContext";
import {
  FileText,
  Eye,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Calendar,
  Edit,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  BarChart3,
  PieChart,
  ArrowRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Mock data
const stats = [
  {
    label: "Articles publi&eacute;s",
    value: "127",
    change: "+12%",
    trend: "up",
    icon: FileText,
    color: "#0066FF",
  },
  {
    label: "Vues totales",
    value: "45.2K",
    change: "+18%",
    trend: "up",
    icon: Eye,
    color: "#10B981",
  },
  {
    label: "Commentaires",
    value: "892",
    change: "+5%",
    trend: "up",
    icon: MessageSquare,
    color: "#E8A830",
  },
  {
    label: "Brouillons",
    value: "8",
    change: "-3",
    trend: "down",
    icon: Edit,
    color: "#D4523A",
  },
];

const viewsData = [
  { name: "Lun", vues: 3200, clics: 890 },
  { name: "Mar", vues: 4100, clics: 1120 },
  { name: "Mer", vues: 3800, clics: 1050 },
  { name: "Jeu", vues: 5200, clics: 1450 },
  { name: "Ven", vues: 6100, clics: 1680 },
  { name: "Sam", vues: 4800, clics: 1320 },
  { name: "Dim", vues: 3900, clics: 1080 },
];

const contentTypeData = [
  { name: "Articles", value: 45, color: "#0066FF" },
  { name: "Blogs", value: 38, color: "#10B981" },
  { name: "Pages", value: 12, color: "#E8A830" },
  { name: "Newsletters", value: 32, color: "#D4523A" },
];

const topArticles = [
  {
    title: "Les tendances mode africaine 2026",
    type: "Article",
    views: 12400,
    comments: 89,
    status: "Publié",
    date: "20 Mai 2026",
  },
  {
    title: "Guide complet du wax authentique",
    type: "Blog",
    views: 9800,
    comments: 67,
    status: "Publié",
    date: "18 Mai 2026",
  },
  {
    title: "Interview : Designer Aissata Diallo",
    type: "Article",
    views: 8200,
    comments: 54,
    status: "Publié",
    date: "15 Mai 2026",
  },
  {
    title: "Comment porter le boubou moderne",
    type: "Blog",
    views: 7100,
    comments: 43,
    status: "Publié",
    date: "12 Mai 2026",
  },
  {
    title: "Histoire du textile africain",
    type: "Article",
    views: 6800,
    comments: 38,
    status: "Publié",
    date: "10 Mai 2026",
  },
];

const recentContent = [
  {
    title: "Nouveaut&eacute;s collections printemps",
    type: "Blog",
    status: "Brouillon",
    date: "Aujourd'hui, 14:30",
    author: "Vous",
  },
  {
    title: "Les accessoires tendance 2026",
    type: "Article",
    status: "En r&eacute;vision",
    date: "Hier, 16:45",
    author: "Vous",
  },
  {
    title: "Newsletter Mai 2026",
    type: "Newsletter",
    status: "Planifi&eacute;",
    date: "25 Mai 2026, 09:00",
    author: "Vous",
  },
  {
    title: "Guide des tailles africaines",
    type: "Page",
    status: "Publi&eacute;",
    date: "21 Mai 2026, 11:20",
    author: "Vous",
  },
];

const scheduledContent = [
  { title: "Newsletter Mai", date: "25 Mai 2026, 09:00", type: "Newsletter" },
  { title: "Article mode &eacute;t&eacute;", date: "27 Mai 2026, 14:00", type: "Article" },
  { title: "Blog tendances", date: "30 Mai 2026, 10:00", type: "Blog" },
];

function EditeurDashboardInner() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white border-b border-black/8">
        <div className="max-w-[1600px] mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Tableau de Bord &Eacute;diteur
              </h1>
              <p className="text-[#6B6355] text-sm m-0">Bienvenue, Marie Kouassi</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/admin/contenu"
                className="px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors text-sm font-medium flex items-center gap-2"
              >
                <FileText size={16} />
                Nouveau contenu
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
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
                <p className="text-[#6B6355] text-xs uppercase tracking-wider mb-1" dangerouslySetInnerHTML={{ __html: stat.label }} />
                <p className="text-2xl font-bold text-[#1A1A1A] m-0">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Views Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white p-6 rounded-xl border border-black/8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#1A1A1A] m-0 mb-1">Vues et clics</h3>
                <p className="text-sm text-[#6B6355] m-0">7 derniers jours</p>
              </div>
              <select className="px-3 py-2 border border-black/15 rounded-lg text-sm outline-none">
                <option>7 derniers jours</option>
                <option>30 derniers jours</option>
                <option>3 derniers mois</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={viewsData}>
                <defs>
                  <linearGradient id="colorVues" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorClics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B6355" fontSize={12} />
                <YAxis stroke="#6B6355" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="vues" stroke="#0066FF" fillOpacity={1} fill="url(#colorVues)" />
                <Area type="monotone" dataKey="clics" stroke="#10B981" fillOpacity={1} fill="url(#colorClics)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Content Type Pie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-6 rounded-xl border border-black/8"
          >
            <h3 className="text-lg font-bold text-[#1A1A1A] m-0 mb-4">R&eacute;partition par type</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RechartsPie>
                <Pie
                  data={contentTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {contentTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {contentTypeData.map((cat, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-[#6B6355]">{cat.name}</span>
                  </div>
                  <span className="font-semibold text-[#1A1A1A]">{cat.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Articles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl border border-black/8 overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-black/8">
              <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Articles les plus lus</h3>
            </div>
            <div className="divide-y divide-black/8">
              {topArticles.map((article, i) => (
                <div key={i} className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#1A1A1A] m-0 mb-1">{article.title}</p>
                      <span className="text-xs px-2 py-1 bg-[#E8DCCB] text-[#6B6355] rounded-full">
                        {article.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[#6B6355] mt-2">
                    <div className="flex items-center gap-1">
                      <Eye size={12} />
                      <span>{article.views.toLocaleString()} vues</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare size={12} />
                      <span>{article.comments} com.</span>
                    </div>
                    <span className="text-[#6B6355]/60">{article.date}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-black/8">
              <Link to="/admin/contenu" className="flex items-center justify-center gap-2 text-[#D4523A] text-sm font-semibold hover:gap-3 transition-all">
                Voir tous les contenus <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>

          {/* Recent Content & Scheduled */}
          <div className="space-y-6">
            {/* Recent Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-xl border border-black/8 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-black/8">
                <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Contenu r&eacute;cent</h3>
              </div>
              <div className="divide-y divide-black/8">
                {recentContent.map((content, i) => (
                  <div key={i} className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-[#1A1A1A] m-0" dangerouslySetInnerHTML={{ __html: content.title }} />
                        <p className="text-xs text-[#6B6355] m-0 mt-1">{content.type} &bull; {content.author}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        content.status === "Publié" || content.status === "Publi&eacute;" ? "bg-[#D1FAE5] text-[#065F46]" :
                        content.status === "Brouillon" ? "bg-[#FEE2E2] text-[#991B1B]" :
                        content.status === "En r&eacute;vision" ? "bg-[#DBEAFE] text-[#1E40AF]" :
                        "bg-[#FEF3C7] text-[#92400E]"
                      }`} dangerouslySetInnerHTML={{ __html: content.status }}>
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6355]/60">{content.date}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Scheduled Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-xl border border-black/8 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-black/8 flex items-center gap-2">
                <Calendar size={18} className="text-[#D4523A]" />
                <h3 className="text-lg font-bold text-[#1A1A1A] m-0">Contenu planifi&eacute;</h3>
              </div>
              <div className="divide-y divide-black/8">
                {scheduledContent.map((item, i) => (
                  <div key={i} className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#1A1A1A] m-0" dangerouslySetInnerHTML={{ __html: item.title }} />
                        <p className="text-xs text-[#6B6355] m-0 mt-1">{item.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#6B6355] m-0" dangerouslySetInnerHTML={{ __html: item.date }} />
                        <div className="flex items-center gap-1 text-xs text-[#E8A830] mt-1">
                          <Clock size={12} />
                          <span>Planifi&eacute;</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EditeurDashboard() {
  return (
    <RequireAdmin>
      <EditeurDashboardInner />
    </RequireAdmin>
  );
}
