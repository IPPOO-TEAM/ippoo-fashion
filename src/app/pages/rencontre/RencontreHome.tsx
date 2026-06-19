import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import {
  Heart, Star, MapPin, BadgeCheck, Sparkles, CalendarHeart, Crown, Users,
  ArrowRight, Eye, Bell, BarChart3, Camera, Shield, MessageCircle, Zap,
  Search, ChevronRight, CheckCircle2, Play, Flame, Globe, Lock, Award,
  BookOpen, Brain, Palette, Headphones, Bookmark, HelpCircle
} from "lucide-react";
import { accent, gold, mockProfiles, mockEvents, kenteStripe } from "./rencontreData";

const heroImg = "https://images.unsplash.com/photo-1596662678434-186ae19d2879?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwZWxlZ2FudCUyMGZhc2hpb24lMjBldmVuaW5nJTIwbG92ZXxlbnwxfHx8fDE3NzQzMjI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const coupleImg = "https://images.unsplash.com/photo-1765292783732-ca81c5b69e25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGxhdWdoaW5nJTIwaGFwcHklMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNzA4MHww&ixlib=rb-4.1.0&q=80&w=1080";
const weddingImg = "https://images.unsplash.com/photo-1773040835767-2a2b6ff87b23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMGNvdXBsZSUyMGNlbGVicmF0aW9uJTIwbG92ZXxlbnwxfHx8fDE3NzQzMTcwODB8MA&ixlib=rb-4.1.0&q=80&w=1080";
const womanImg = "https://images.unsplash.com/photo-1758738181010-22bccb5ee292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwY29uZmlkZW5jZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNzA4MXww&ixlib=rb-4.1.0&q=80&w=1080";
const manImg = "https://images.unsplash.com/photo-1550051414-003c9007794c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwY29uZmlkZW50JTIwc21pbGUlMjBwb3J0cmFpdCUyMGZhc2hpb258ZW58MXx8fHwxNzc0MzE3MDgxfDA&ixlib=rb-4.1.0&q=80&w=1080";

const platformStats = [
  { value: "12 450+", label: "Membres actifs", icon: Users },
  { value: "3 200+", label: "Matchs ce mois", icon: Heart },
  { value: "850+", label: "Couples form&eacute;s", icon: Sparkles },
  { value: "15", label: "Pays africains", icon: Globe },
];

const features = [
  { icon: Search, title: "Algorithme intelligent", desc: "Notre IA analyse vos valeurs, int&eacute;r&ecirc;ts et style de vie pour vous proposer des profils &agrave; haute compatibilit&eacute;.", color: accent, path: "/rencontre/matching" },
  { icon: Shield, title: "Profils v&eacute;rifi&eacute;s", desc: "Chaque membre passe par une v&eacute;rification d'identit&eacute; et de photos pour garantir l'authenticit&eacute;.", color: "#22C55E", path: "/rencontre/verification" },
  { icon: Camera, title: "Stories 24h", desc: "Partagez vos moments de vie en stories &eacute;ph&eacute;m&egrave;res et d&eacute;couvrez la personnalit&eacute; r&eacute;elle de vos matchs.", color: "#EC4899", path: "/rencontre/stories" },
  { icon: CalendarHeart, title: "&Eacute;v&eacute;nements exclusifs", desc: "Soir&eacute;es c&eacute;libataires, speed dating, ateliers cuisine... rencontrez-vous en vrai.", color: "#7C3AED", path: "/rencontre/evenements" },
  { icon: MessageCircle, title: "Messagerie priv&eacute;e", desc: "Discutez en priv&eacute; avec vos matchs par messages, notes vocales et appels vid&eacute;o.", color: "#3B82F6", path: "/rencontre/messagerie" },
  { icon: BarChart3, title: "Tableau de bord", desc: "Suivez vos statistiques : visites, likes, taux de match et score de compatibilit&eacute; en temps r&eacute;el.", color: gold, path: "/rencontre/dashboard" },
];

const howItWorks = [
  { step: "01", title: "Cr&eacute;ez votre profil", desc: "Photos, bio, centres d'int&eacute;r&ecirc;t et pr&eacute;f&eacute;rences. Plus votre profil est complet, meilleures seront vos suggestions." },
  { step: "02", title: "D&eacute;couvrez des profils", desc: "Parcourez les suggestions personnalis&eacute;es, explorez la grille, ou swipez en mode matching." },
  { step: "03", title: "Connectez-vous", desc: "Envoyez un like ou un super like. Si c'est r&eacute;ciproque, c'est un match ! Lancez la conversation." },
  { step: "04", title: "Rencontrez-vous", desc: "Passez du virtuel au r&eacute;el lors de nos &eacute;v&eacute;nements ou organisez votre propre rendez-vous." },
];

const testimonials = [
  { name: "Aminata & Kwame", city: "Abidjan", text: "On s'est rencontr&eacute;s sur IPPOO Rencontre il y a 8 mois. Aujourd'hui on pr&eacute;pare notre mariage ! L'algorithme de compatibilit&eacute; ne ment pas.", image: coupleImg },
  { name: "Fatoumata", city: "Dakar", text: "J'ai essay&eacute; plusieurs applis de rencontre, mais IPPOO est la seule qui comprend vraiment la culture africaine. Les profils sont vrais et les &eacute;v&eacute;nements sont g&eacute;niaux.", image: womanImg },
  { name: "Ibrahim", city: "Bamako", text: "Le tableau de bord m'a permis d'am&eacute;liorer mon profil et d'augmenter mes matchs de 300%. L'approche data-driven est top.", image: manImg },
];

const premiumPerks = [
  "Likes illimit&eacute;s chaque jour",
  "Voir qui vous a aim&eacute;(e)",
  "5 Super Likes par jour",
  "Appels vid&eacute;o illimit&eacute;s",
  "Boost de visibilit&eacute; hebdomadaire",
  "Acc&egrave;s aux &eacute;v&eacute;nements VIP",
];

export function RencontreHome() {
  const navigate = useNavigate();
  const suggested = mockProfiles.filter(p => p.compat >= 90);
  const nearby = mockProfiles.filter(p => p.online);
  const newProfiles = mockProfiles.slice(0, 4);
  const notifCount = 4;

  return (
    <div className="max-w-[600px] mx-auto">

      {/* ═══════════════════ HERO ═══════════════════ */}
      <div className="relative overflow-hidden" style={{ height: "360px" }}>
        <ImageWithFallback src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />

        {/* Top bar */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: accent, boxShadow: "0 2px 8px rgba(255,51,102,0.3)" }}>
              <Heart size={14} color="#FFF" fill="#FFF" />
            </div>
            
          </div>
          <button onClick={() => navigate("/rencontre/notifications")} className="relative rounded-full w-9 h-9 flex items-center justify-center transition-all hover:scale-105" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
            <Bell size={18} color="#FFF" />
            {notifCount > 0 && (
              <div className="absolute -top-1 -right-1 rounded-full flex items-center justify-center" style={{ width: "18px", height: "18px", backgroundColor: accent, border: "2px solid rgba(0,0,0,0.3)" }}>
                <span style={{ fontSize: "8px", color: "#FFF", fontWeight: 700 }}>{notifCount}</span>
              </div>
            )}
          </button>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-6 left-4 right-4 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            
            <h1 className="text-white mb-2" style={{ fontSize: "28px", fontFamily: "'Playfair Display', serif", lineHeight: 1.15 }}>
              <span dangerouslySetInnerHTML={{ __html: "Trouvez votre " }} />
              <span style={{ color: gold }} dangerouslySetInnerHTML={{ __html: "&acirc;me s&oelig;ur" }} />
              <span dangerouslySetInnerHTML={{ __html: " parmi " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "12 450" }} />
              <span dangerouslySetInnerHTML={{ __html: " c&oelig;urs qui battent" }} />
            </h1>
            <p className="text-white/80 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "L'algorithme qui comprend vos valeurs, votre culture et vos aspirations. Des matchs authentiques, des rencontres vraies." }} />
            <div className="flex gap-2">
              <button onClick={() => navigate("/rencontre/matching")} className="rounded-full px-5 py-2.5 flex items-center gap-2 text-white transition-all hover:scale-105" style={{ backgroundColor: accent, fontSize: "12px", fontWeight: 700, boxShadow: "0 4px 12px rgba(255,51,102,0.4)" }}>
                <Heart size={14} fill="#FFF" />
                <span dangerouslySetInnerHTML={{ __html: "Commencer le matching" }} />
              </button>
              <button onClick={() => navigate("/rencontre/explorer")} className="rounded-full px-4 py-2.5 flex items-center gap-2 transition-all hover:scale-105" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: "rgba(255,255,255,0.15)", color: "#FFF", border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(8px)" }}>
                <Search size={14} />
                Explorer
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Kente stripe */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ═══════════════════ STATS BAR ═══════════════════ */}
      <div className="px-4 py-5" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="grid grid-cols-4 gap-2">
          {platformStats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="text-center">
              <s.icon size={16} color={accent} className="mx-auto mb-1" />
              <span className="block" style={{ fontSize: "15px", fontFamily: "'Playfair Display', serif", color: "#333333" }}>{s.value}</span>
              <span style={{ fontSize: "8px", color: "#999999" }} dangerouslySetInnerHTML={{ __html: s.label }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ═══════════════════ STORIES PREVIEW ═══════════════════ */}
      <section className="px-4 py-5" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Camera size={16} color="#EC4899" />
            <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Stories du jour</h3>
          </div>
          <button onClick={() => navigate("/rencontre/stories")} className="flex items-center gap-1" style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>
            Voir tout <ArrowRight size={12} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {/* My story bubble */}
          <div className="flex-shrink-0 text-center cursor-pointer" onClick={() => navigate("/rencontre/stories")}>
            <div className="relative mx-auto" style={{ width: "62px", height: "62px" }}>
              <div className="rounded-full overflow-hidden w-full h-full" style={{ border: "2px dashed #D4D0CA" }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="" className="w-full h-full object-cover opacity-50" />
              </div>
              <div className="absolute bottom-0 right-0 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: accent, border: "2px solid #FAF8F5" }}>
                <span style={{ fontSize: "12px", color: "#FFF", lineHeight: 1 }}>+</span>
              </div>
            </div>
            <span className="block mt-1" style={{ fontSize: "9px", color: "#9B9285" }}>Ma story</span>
          </div>
          {/* Profile stories */}
          {mockProfiles.slice(0, 7).map((p) => (
            <div key={p.id} className="flex-shrink-0 text-center cursor-pointer" onClick={() => navigate("/rencontre/stories")}>
              <div className="mx-auto" style={{ width: "62px", height: "62px" }}>
                <div className="rounded-full overflow-hidden w-full h-full p-[2.5px]" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})` }}>
                  <div className="rounded-full overflow-hidden w-full h-full" style={{ border: "2px solid #FAF8F5" }}>
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              <span className="block mt-1 truncate" style={{ fontSize: "9px", color: "#6B6355", maxWidth: "62px" }} dangerouslySetInnerHTML={{ __html: p.name }} />
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ QUICK NAV GRID ═══════════════════ */}
      <div className="px-4 py-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Acc&egrave;s rapide" }} />
        <div className="grid grid-cols-4 gap-2 mb-2">
          {[
            { icon: Heart, label: "Matching", color: accent, path: "/rencontre/matching" },
            { icon: Users, label: "Explorer", color: gold, path: "/rencontre/explorer" },
            { icon: Camera, label: "Stories", color: "#EC4899", path: "/rencontre/stories" },
            { icon: Search, label: "Recherche", color: "#3B82F6", path: "/rencontre/recherche" },
          ].map((a, i) => (
            <button key={i} onClick={() => navigate(a.path)} className="rounded-xl p-3 text-center transition-all hover:scale-105" style={{ backgroundColor: `${a.color}08`, border: `1px solid ${a.color}18` }}>
              <a.icon size={20} color={a.color} className="mx-auto mb-1" />
              <span style={{ fontSize: "9px", color: a.color, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: a.label }} />
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2 mb-2">
          {[
            { icon: CalendarHeart, label: "&Eacute;v&eacute;nements", color: "#7C3AED", path: "/rencontre/evenements" },
            { icon: Brain, label: "Tests", color: "#EC4899", path: "/rencontre/questionnaires" },
            { icon: MessageCircle, label: "&Eacute;changes", color: "#22C55E", path: "/rencontre/echanges-guides" },
            { icon: Palette, label: "Communaut&eacute;s", color: gold, path: "/rencontre/communautes" },
          ].map((a, i) => (
            <button key={i} onClick={() => navigate(a.path)} className="rounded-xl p-3 text-center transition-all hover:scale-105" style={{ backgroundColor: `${a.color}08`, border: `1px solid ${a.color}18` }}>
              <a.icon size={20} color={a.color} className="mx-auto mb-1" />
              <span style={{ fontSize: "9px", color: a.color, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: a.label }} />
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: BarChart3, label: "Dashboard", color: "#3B82F6", path: "/rencontre/dashboard" },
            { icon: Headphones, label: "Conseils", color: "#7C3AED", path: "/rencontre/accompagnement" },
            { icon: BookOpen, label: "Articles", color: accent, path: "/rencontre/editorial" },
            { icon: Crown, label: "Premium", color: gold, path: "/rencontre/premium" },
          ].map((a, i) => (
            <button key={i} onClick={() => navigate(a.path)} className="rounded-xl p-3 text-center transition-all hover:scale-105" style={{ backgroundColor: `${a.color}08`, border: `1px solid ${a.color}18` }}>
              <a.icon size={20} color={a.color} className="mx-auto mb-1" />
              <span style={{ fontSize: "9px", color: a.color, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: a.label }} />
            </button>
          ))}
        </div>
      </div>

      {/* Separator */}
      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* ═══════════════════ SUGGESTIONS DU JOUR ═══════════════════ */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} color={accent} />
            <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Suggestions du jour" }} />
          </div>
          <button onClick={() => navigate("/rencontre/explorer")} className="flex items-center gap-1" style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>
            Voir tout <ArrowRight size={12} />
          </button>
        </div>
        <p className="mb-3" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "S&eacute;lectionn&eacute;s par notre algorithme en fonction de votre compatibilit&eacute;, vos int&eacute;r&ecirc;ts et votre localisation." }} />
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {suggested.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              onClick={() => navigate(`/rencontre/profil/${p.id}`)}
              className="flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer group" style={{ width: "155px", border: "1px solid #E8E2D8" }}>
              <div className="relative" style={{ height: "200px" }}>
                <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                {p.online && <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white", boxShadow: "0 0 6px rgba(34,197,94,0.5)" }} />}
                {p.verified && <div className="absolute top-2.5 right-2.5 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}><BadgeCheck size={12} color="#FFF" /></div>}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <div className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}><span dangerouslySetInnerHTML={{ __html: p.name }} />, {p.age}</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={9} color={gold} />
                    <span className="text-white/70" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.city }} />
                  </div>
                  <span className="text-white/50 block mt-0.5" style={{ fontSize: "8px" }} dangerouslySetInnerHTML={{ __html: p.style }} />
                </div>
              </div>
              <div className="p-2.5 flex items-center justify-between" style={{ backgroundColor: "#FFF" }}>
                <span className="rounded-full px-2.5 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}12`, color: accent }}>{p.compat}% match</span>
                <Heart size={14} color="#E8E2D8" className="hover:text-red-400 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ EN LIGNE MAINTENANT ═══════════════════ */}
      <section className="px-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#22C55E" }} />
            <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "En ligne maintenant" }} />
          </div>
          <span style={{ fontSize: "10px", color: "#9B9285" }}>{nearby.length} membres</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {nearby.map((p) => (
            <div key={p.id} onClick={() => navigate(`/rencontre/profil/${p.id}`)} className="flex-shrink-0 text-center cursor-pointer group">
              <div className="relative mx-auto" style={{ width: "64px", height: "64px" }}>
                <div className="rounded-full overflow-hidden w-full h-full transition-transform duration-300 group-hover:scale-110" style={{ border: `2.5px solid ${accent}` }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2.5px solid white" }} />
              </div>
              <span className="block mt-1" style={{ fontSize: "10px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: p.name }} />
              <span style={{ fontSize: "8px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: p.city }} />
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ COMMENT CA MARCHE ═══════════════════ */}
      <section className="py-6" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="px-4">
          <div className="text-center mb-5">
            
            <h3 style={{ fontSize: "20px", fontFamily: "'Playfair Display', serif", color: "#333333" }} dangerouslySetInnerHTML={{ __html: "4 &eacute;tapes vers l'amour" }} />
          </div>
          <div className="space-y-4">
            {howItWorks.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
                className="flex gap-3 items-start">
                <div className="flex-shrink-0 rounded-full w-11 h-11 flex items-center justify-center" style={{ backgroundColor: accent, boxShadow: "0 2px 8px rgba(255,51,102,0.25)" }}>
                  <span className="text-white" style={{ fontSize: "14px", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{step.step}</span>
                </div>
                <div className="flex-1 pb-3" style={{ borderBottom: i < howItWorks.length - 1 ? "1px solid #E8E2D8" : "none" }}>
                  <h4 className="mb-0.5" style={{ fontSize: "13px", fontWeight: 600, color: "#333333" }} dangerouslySetInnerHTML={{ __html: step.title }} />
                  <p style={{ fontSize: "11px", color: "#999999", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: step.desc }} />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-5">
            <button onClick={() => navigate("/rencontre/matching")} className="rounded-full px-6 py-2.5 text-white transition-all hover:scale-105" style={{ backgroundColor: accent, fontSize: "12px", fontWeight: 700, boxShadow: "0 4px 12px rgba(255,51,102,0.3)" }}>
              <span dangerouslySetInnerHTML={{ __html: "Commencer maintenant &#x2192;" }} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FONCTIONNALITES ═══════════════════ */}
      <section className="px-4 py-6">
        <div className="text-center mb-5">
          
          <h3 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Tout ce qu'il faut pour trouver l'amour" }} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06 }}
              onClick={() => navigate(f.path)} className="rounded-2xl p-4 cursor-pointer hover:scale-[1.02] transition-transform" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-lg w-9 h-9 flex items-center justify-center mb-2.5" style={{ backgroundColor: `${f.color}10` }}>
                <f.icon size={18} color={f.color} />
              </div>
              <h4 className="mb-1" style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: f.title }} />
              <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ NOUVEAUX PROFILS ═══════════════════ */}
      <section className="px-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Flame size={16} color={accent} />
            <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Nouveaux profils" }} />
          </div>
          <button onClick={() => navigate("/rencontre/explorer")} className="flex items-center gap-1" style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>
            Voir tout <ArrowRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {newProfiles.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              onClick={() => navigate(`/rencontre/profil/${p.id}`)} className="rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid #E8E2D8" }}>
              <div className="relative" style={{ height: "190px" }}>
                <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-2 left-2">
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "rgba(255,255,255,0.15)", color: "#FFF", backdropFilter: "blur(4px)" }}>Nouveau</span>
                </div>
                {p.verified && <div className="absolute top-2 right-2 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}><BadgeCheck size={12} color="#FFF" /></div>}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <div className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}><span dangerouslySetInnerHTML={{ __html: p.name }} />, {p.age}</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={9} color={gold} />
                    <span className="text-white/60" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: `${p.city}, ${p.country}` }} />
                  </div>
                  <span className="text-white/50 block mt-0.5" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.style }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ TEMOIGNAGES ═══════════════════ */}
      <section className="py-6" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="px-4">
          <div className="text-center mb-5">
            <h3 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Ils se sont trouv&eacute;s sur IPPOO" }} />
          </div>
          <div className="space-y-3">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
                className="rounded-2xl p-4 flex gap-3" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
                <div className="rounded-full overflow-hidden flex-shrink-0" style={{ width: "48px", height: "48px", border: `2px solid ${gold}30` }}>
                  <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: t.name }} />
                    <span style={{ fontSize: "9px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: `&bull; ${t.city}` }} />
                  </div>
                  <div className="flex gap-0.5 mb-1.5">
                    {[...Array(5)].map((_, s) => <Star key={s} size={10} color={gold} fill={gold} />)}
                  </div>
                  <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: t.text }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ GALERIE COUPLES & SOIREES ═══════════════════ */}
      <section className="px-4 py-6">
        <div className="text-center mb-4">
          <Heart size={18} color={accent} className="mx-auto mb-2" />
          <h3 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "L'amour en images" }} />
          <p style={{ fontSize: "11px", color: "#9B9285", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: "Couples, soir&eacute;es, &eacute;v&eacute;nements... la magie IPPOO" }} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { img: coupleImg, label: "Couple heureux", path: "/rencontre/explorer" },
            { img: "https://images.unsplash.com/photo-1653242832879-d730d48617f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwcm9tYW50aWMlMjBkaW5uZXIlMjBkYXRlfGVufDF8fHx8MTc3NDMyMjQ4OXww&ixlib=rb-4.1.0&q=80&w=1080", label: "D&icirc;ner romantique", path: "/rencontre/evenements" },
            { img: "https://images.unsplash.com/photo-1773040835786-bc72d16c3e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc2luZ2xlcyUyMHBhcnR5JTIwc29jaWFsJTIwZXZlbnQlMjBuaWdodHxlbnwxfHx8fDE3NzQzMjI0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Soir&eacute;e", path: "/rencontre/evenements" },
            { img: weddingImg, label: "Mariage", path: "/rencontre/editorial" },
            { img: "https://images.unsplash.com/photo-1685575002758-9d01a2027f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwY29mZmVlJTIwY2FmZSUyMGNvbnZlcnNhdGlvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Speed dating", path: "/rencontre/evenements" },
            { img: "https://images.unsplash.com/photo-1716475816753-0a61b8fb13bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGhvbGRpbmclMjBoYW5kcyUyMHdhbGtpbmclMjBzdW5zZXR8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Promenade", path: "/rencontre/matching" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
              onClick={() => navigate(item.path)}
              className="rounded-2xl overflow-hidden relative group cursor-pointer" style={{ aspectRatio: i === 0 || i === 3 ? "1/1.2" : "1/1" }}>
              <ImageWithFallback src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="rounded-full px-2 py-0.5" style={{ fontSize: "8px", fontWeight: 600, backgroundColor: "rgba(255,255,255,0.2)", color: "#FFF", backdropFilter: "blur(4px)" }} dangerouslySetInnerHTML={{ __html: item.label }} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ EVENEMENTS A VENIR ═══════════════════ */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CalendarHeart size={16} color="#7C3AED" />
            <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "&Eacute;v&eacute;nements &agrave; venir" }} />
          </div>
          <button onClick={() => navigate("/rencontre/evenements")} className="flex items-center gap-1" style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>
            Voir tout <ArrowRight size={12} />
          </button>
        </div>
        <p className="mb-3" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Rencontrez-vous en vrai lors de nos &eacute;v&eacute;nements organis&eacute;s dans toute l'Afrique." }} />
        {mockEvents.slice(0, 3).map((ev, i) => (
          <motion.div key={ev.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            onClick={() => navigate("/rencontre/evenements")} className="rounded-2xl overflow-hidden mb-3 cursor-pointer group" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
            <div className="flex">
              <div className="relative flex-shrink-0" style={{ width: "110px", height: "95px" }}>
                <ImageWithFallback src={ev.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
              </div>
              <div className="p-3 flex-1">
                <span className="rounded-full px-2 py-0.5 inline-block mb-1" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#7C3AED15", color: "#7C3AED" }} dangerouslySetInnerHTML={{ __html: ev.type }} />
                <h4 style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: ev.title }} />
                <p style={{ fontSize: "10px", color: "#9B9285", marginTop: "2px" }} dangerouslySetInnerHTML={{ __html: `${ev.date} &bull; ${ev.city}` }} />
                <p style={{ fontSize: "10px", color: accent, fontWeight: 600, marginTop: "3px" }} dangerouslySetInnerHTML={{ __html: ev.price }} />
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ═══════════════════ PREMIUM CTA ═══════════════════ */}
      <section className="px-4 pb-6">
        <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #1A1A1A, #2D2D2D)", border: `1px solid ${gold}25` }}>
          <div className="p-5 text-center">
            <div className="rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-3" style={{ background: `linear-gradient(135deg, ${gold}30, ${gold}10)`, border: `1px solid ${gold}30` }}>
              <Crown size={26} color={gold} />
            </div>
            <h3 className="text-white mb-1" style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif" }}>IPPOO Premium</h3>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5, marginBottom: "12px" }} dangerouslySetInnerHTML={{ __html: "Multipliez vos chances de trouver l'amour avec des fonctionnalit&eacute;s exclusives." }} />
            <div className="grid grid-cols-2 gap-2 text-left mb-4">
              {premiumPerks.map((perk, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 size={12} color={gold} />
                  <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)" }} dangerouslySetInnerHTML={{ __html: perk }} />
                </div>
              ))}
            </div>
            <div className="flex gap-2 justify-center">
              <button onClick={() => navigate("/rencontre/premium")} className="rounded-full px-6 py-2.5 text-white" style={{ backgroundColor: gold, fontSize: "12px", fontWeight: 700 }}>
                <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir les offres" }} />
              </button>
              <button onClick={() => navigate("/rencontre/premium")} className="rounded-full px-4 py-2.5" style={{ fontSize: "11px", color: gold, border: `1px solid ${gold}40` }}>
                <span dangerouslySetInnerHTML={{ __html: "Comparer" }} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ DASHBOARD CTA ═══════════════════ */}
      <section className="px-4 pb-6">
        <div className="rounded-2xl p-4" style={{ border: `1px solid ${accent}20`, backgroundColor: `${accent}04` }}>
          <div className="flex items-center gap-3">
            <div className="rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}10` }}>
              <BarChart3 size={22} color={accent} />
            </div>
            <div className="flex-1">
              <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Vos statistiques de la semaine" }} />
              <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: "235 visites &bull; 59 likes &bull; 8 matchs &bull; +18% par rapport &agrave; la semaine derni&egrave;re" }} />
            </div>
            <button onClick={() => navigate("/rencontre/dashboard")} className="rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: accent }}>
              <ArrowRight size={14} color="#FFF" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════ CONFIANCE & SECURITE ═══════════════════ */}
      <section className="py-6" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="px-4 text-center">
          <Shield size={28} color="#22C55E" className="mx-auto mb-2" />
          <h3 className="mb-1" style={{ fontSize: "16px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Votre s&eacute;curit&eacute;, notre priorit&eacute;" }} />
          <p style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.6, maxWidth: "350px", margin: "0 auto" }} dangerouslySetInnerHTML={{ __html: "Tous les profils sont v&eacute;rifi&eacute;s, vos donn&eacute;es sont chiffr&eacute;es, et notre &eacute;quipe de mod&eacute;ration veille 24h/24." }} />
          <div className="flex justify-center gap-6 mt-4">
            {[
              { icon: BadgeCheck, label: "Profils v&eacute;rifi&eacute;s", color: "#22C55E" },
              { icon: Lock, label: "Donn&eacute;es chiffr&eacute;es", color: "#3B82F6" },
              { icon: Award, label: "Mod&eacute;ration 24/7", color: "#7C3AED" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-1" style={{ backgroundColor: `${item.color}10` }}>
                  <item.icon size={18} color={item.color} />
                </div>
                <span style={{ fontSize: "9px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: item.label }} />
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/rencontre/securite")} className="rounded-full px-5 py-2 mt-4" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: "#22C55E10", color: "#22C55E", border: "1px solid #22C55E25" }} dangerouslySetInnerHTML={{ __html: "En savoir plus" }} />
        </div>
      </section>

      {/* ═══════════════════ FOOTER CTA ═══════════════════ */}
      <section className="px-4 py-8 text-center">
        <h3 className="mb-2" style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Pr&ecirc;t(e) &agrave; trouver l'amour ?" }} />
        <p className="mb-4" style={{ fontSize: "12px", color: "#9B9285", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Rejoignez des milliers de c&eacute;libataires africains qui ont d&eacute;j&agrave; trouv&eacute; leur moiti&eacute; sur IPPOO Rencontre." }} />
        <button onClick={() => navigate("/rencontre/matching")} className="rounded-full px-8 py-3 text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, fontSize: "14px", fontWeight: 700 }}>
          <span dangerouslySetInnerHTML={{ __html: "Trouver mon match &#x2764;&#xFE0F;" }} />
        </button>
        <p className="mt-3" style={{ fontSize: "10px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "Gratuit &bull; Sans engagement &bull; 12 450+ membres actifs" }} />
      </section>

      {/* Bottom kente */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />
    </div>
  );
}