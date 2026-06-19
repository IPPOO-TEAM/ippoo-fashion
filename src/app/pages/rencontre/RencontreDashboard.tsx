import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, Heart, Eye, Star, MessageCircle, Users, TrendingUp, TrendingDown, BarChart3, Target, Zap, Crown, Calendar } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const weeklyViews = [12, 28, 19, 45, 32, 58, 41];
const weeklyLikes = [3, 8, 5, 12, 7, 15, 9];
const weeklyMatches = [0, 1, 0, 2, 1, 3, 1];

const topStats = [
  { icon: Eye, label: "Visites cette semaine", value: "235", change: "+18%", up: true, color: gold },
  { icon: Heart, label: "Likes re&ccedil;us", value: "59", change: "+12%", up: true, color: accent },
  { icon: Star, label: "Super likes", value: "8", change: "+3", up: true, color: "#7C3AED" },
  { icon: Users, label: "Matchs", value: "8", change: "+5", up: true, color: "#22C55E" },
];

const compatibilityBreakdown = [
  { label: "Valeurs partag&eacute;es", value: 92 },
  { label: "Centres d'int&eacute;r&ecirc;t", value: 85 },
  { label: "Style de vie", value: 78 },
  { label: "Localisation", value: 94 },
  { label: "Temp&eacute;rament", value: 81 },
];

const recentActivity = [
  { type: "like", name: "Aminata", time: "Il y a 2h", icon: Heart, color: accent },
  { type: "visit", name: "Kwame", time: "Il y a 3h", icon: Eye, color: gold },
  { type: "super", name: "Aissatou", time: "Il y a 5h", icon: Star, color: "#7C3AED" },
  { type: "match", name: "Ibrahim", time: "Il y a 8h", icon: Users, color: "#22C55E" },
  { type: "message", name: "Nadia", time: "Il y a 12h", icon: MessageCircle, color: "#3B82F6" },
  { type: "like", name: "Moussa", time: "Hier", icon: Heart, color: accent },
  { type: "visit", name: "Fatoumata", time: "Hier", icon: Eye, color: gold },
];

export function RencontreDashboard() {
  const navigate = useNavigate();
  const maxView = Math.max(...weeklyViews);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Tableau de bord</h2>
          <p style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Vos statistiques de la semaine" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Top stats */}
      <div className="px-4 py-4 grid grid-cols-2 gap-3">
        {topStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-4"
            style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: `${stat.color}12` }}>
                <stat.icon size={16} color={stat.color} />
              </div>
              <div className="flex items-center gap-0.5">
                {stat.up ? <TrendingUp size={12} color="#22C55E" /> : <TrendingDown size={12} color="#EF4444" />}
                <span style={{ fontSize: "10px", color: stat.up ? "#22C55E" : "#EF4444", fontWeight: 600 }}>{stat.change}</span>
              </div>
            </div>
            <span className="block" style={{ fontSize: "24px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>{stat.value}</span>
            <span style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: stat.label }} />
          </motion.div>
        ))}
      </div>

      {/* Weekly chart */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 size={16} color={accent} />
              <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Activit&eacute; hebdomadaire" }} />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: gold }} />
                <span style={{ fontSize: "9px", color: "#9B9285" }}>Visites</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                <span style={{ fontSize: "9px", color: "#9B9285" }}>Likes</span>
              </div>
            </div>
          </div>
          {/* Bar chart */}
          <div className="flex items-end gap-2" style={{ height: "140px" }}>
            {weekDays.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col items-center gap-0.5" style={{ height: "110px", justifyContent: "flex-end" }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(weeklyViews[i] / maxView) * 100}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="w-full rounded-t-md"
                    style={{ backgroundColor: `${gold}40`, minHeight: "4px" }}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(weeklyLikes[i] / maxView) * 70}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 + 0.1 }}
                    className="w-3/4 rounded-t-md"
                    style={{ backgroundColor: accent, minHeight: "2px" }}
                  />
                </div>
                <span style={{ fontSize: "9px", color: "#9B9285" }}>{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compatibility breakdown */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center gap-2 mb-4">
            <Target size={16} color={accent} />
            <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Score de compatibilit&eacute; moyen" }} />
          </div>
          {/* Main score */}
          <div className="text-center mb-4">
            <div className="relative mx-auto" style={{ width: "100px", height: "100px" }}>
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#F0EBE4" strokeWidth="8" />
                <motion.circle
                  cx="50" cy="50" r="42" fill="none" stroke={accent} strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - 0.86) }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontSize: "24px", fontWeight: 700, color: accent, fontFamily: "'Playfair Display', serif" }}>86%</span>
              </div>
            </div>
          </div>
          {/* Breakdown */}
          <div className="space-y-2.5">
            {compatibilityBreakdown.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontSize: "11px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: item.label }} />
                  <span style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>{item.value}%</span>
                </div>
                <div className="rounded-full overflow-hidden" style={{ height: "5px", backgroundColor: "#F0EBE4" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.08 }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${accent}, ${gold})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Match rate */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} color={gold} />
            <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }}>Performance</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Taux de match", value: "13.5%", sub: "sur 59 likes" },
              { label: "R&eacute;ponse msg", value: "89%", sub: "temps moyen 12min" },
              { label: "Profil compl.", value: "92%", sub: "8 sections" },
            ].map((m, i) => (
              <div key={i} className="text-center rounded-xl p-3" style={{ backgroundColor: "#FAF8F5" }}>
                <span className="block" style={{ fontSize: "18px", color: accent, fontFamily: "'Playfair Display', serif" }}>{m.value}</span>
                <span className="block mt-0.5" style={{ fontSize: "9px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: m.label }} />
                <span style={{ fontSize: "8px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: m.sub }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center gap-2 px-4 pt-4 pb-2">
            <Calendar size={16} color={accent} />
            <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Activit&eacute; r&eacute;cente" }} />
          </div>
          {recentActivity.map((act, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-2.5" style={{ borderTop: i > 0 ? "1px solid #F0EBE4" : "none" }}>
              <div className="rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${act.color}12` }}>
                <act.icon size={14} color={act.color} />
              </div>
              <div className="flex-1">
                <span style={{ fontSize: "12px", color: "#1A1A1A" }}>
                  <strong dangerouslySetInnerHTML={{ __html: act.name }} />
                  <span dangerouslySetInnerHTML={{ __html: act.type === "like" ? " vous a aim&eacute;(e)" : act.type === "visit" ? " a visit&eacute; votre profil" : act.type === "super" ? " vous a envoy&eacute; un Super Like" : act.type === "match" ? " - Nouveau match !" : " vous a envoy&eacute; un message" }} />
                </span>
              </div>
              <span style={{ fontSize: "9px", color: "#9B9285" }}>{act.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Premium CTA */}
      <div className="px-4">
        <div className="rounded-2xl p-4 text-center" style={{ background: `linear-gradient(135deg, #1A1A1A, #2D2D2D)`, border: `1px solid ${gold}30` }}>
          <Crown size={20} color={gold} className="mx-auto mb-2" />
          <h4 className="text-white mb-1" style={{ fontSize: "13px" }} dangerouslySetInnerHTML={{ __html: "Boostez vos statistiques" }} />
          <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: "Les membres Premium obtiennent en moyenne 3x plus de visites et 2x plus de matchs." }} />
          <button onClick={() => navigate("/rencontre/premium")} className="rounded-full px-5 py-2 mt-3 text-white" style={{ backgroundColor: gold, fontSize: "11px", fontWeight: 700 }}>
            Passer Premium
          </button>
        </div>
      </div>
    </div>
  );
}
