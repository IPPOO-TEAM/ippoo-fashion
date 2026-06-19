import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import {
  ArrowRight, Calendar, Clock, Eye, Star, Sparkles, Gift, Tag,
  ShoppingBag, Sun, Gem, Shirt, Heart, Zap, TrendingUp, CheckCircle,
  ChevronRight, Crown, Flame, PartyPopper, Timer, Users,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBydW53YXklMjBtb2RlbHN8ZW58MXx8fHwxNzc0MTA5MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shopping: "https://images.unsplash.com/photo-1768212565426-58b089b6386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tZW4lMjBzaG9wcGluZyUyMGNvbG9yZnVsJTIwbWFya2V0fGVufDF8fHx8MTc3NDEwOTA5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  boutique: "https://images.unsplash.com/photo-1680345575812-2f6878d7d775?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZGVzaWduZXIlMjBib3V0aXF1ZSUyMG1vZGVybiUyMHN0eWxlfGVufDF8fHx8MTc3NDEwOTEwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gala: "https://images.unsplash.com/photo-1744972946114-94c43c671fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBldmVuaW5nJTIwZ2FsYXxlbnwxfHx8fDE3NzQxMDkxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1676220849540-b7566a366321?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc3RyZWV0JTIwc3R5bGUlMjB1cmJhbiUyMGZhc2hpb24lMjB3ZWVrZW5kfGVufDF8fHx8MTc3NDEwOTEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  accessories: "https://images.unsplash.com/photo-1543046458-2dc399de1692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMGFjY2Vzc29yaWVzJTIwamV3ZWxyeSUyMGNvbG9yZnVsfGVufDF8fHx8MTc3NDEwOTEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  editorial: "https://images.unsplash.com/photo-1770777352681-2fb5f5677d0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbHV4dXJ5JTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHBob3Rvc2hvb3R8ZW58MXx8fHwxNzc0MTA5MTA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

/* ── UPCOMING EVENTS ── */
const upcomingEvents = [
  {
    id: 1,
    title: "Shopping Week-End Afternoon",
    subtitle: "L'\u00e9v\u00e9nement phare du week-end",
    date: "Chaque samedi & dimanche \u2022 14h-19h",
    image: img.shopping,
    badge: "R\u00e9current",
    badgeColor: "#D4523A",
    desc: "Un temps d\u00e9di\u00e9 \u00e0 la d\u00e9couverte, aux offres cibl\u00e9es, aux s\u00e9lections mises en sc\u00e8ne et \u00e0 une exp\u00e9rience d\u2019achat plus attractive, plus fluide et plus engageante.",
    highlights: ["Offres exclusives week-end", "S\u00e9lections \u00e9ditorialis\u00e9es", "D\u00e9couvertes cr\u00e9ateurs", "Ambiance \u00e9v\u00e9nementielle"],
    featured: true,
  },
  {
    id: 2,
    title: "Fashion Days Friperie Premium",
    subtitle: "La friperie de luxe \u00e0 l\u2019honneur",
    date: "28 - 30 Mars 2026",
    image: img.street,
    badge: "Bient\u00f4t",
    badgeColor: "#E8A830",
    desc: "Trois jours de mises en avant exclusives sur les pi\u00e8ces vintage, le luxe de seconde main et les trouvailles rares s\u00e9lectionn\u00e9es par nos experts.",
    highlights: ["Pi\u00e8ces vintage rares", "Luxe seconde main", "Prix r\u00e9duits"],
  },
  {
    id: 3,
    title: "Journ\u00e9e Jeunes Cr\u00e9ateurs",
    subtitle: "La rel\u00e8ve de la mode africaine",
    date: "5 Avril 2026",
    image: img.boutique,
    badge: "\u00c0 venir",
    badgeColor: "#10B981",
    desc: "Une journ\u00e9e enti\u00e8re consacr\u00e9e aux designers \u00e9mergents du continent. D\u00e9couvrez les talents de demain et soutenez la cr\u00e9ation locale.",
    highlights: ["Cr\u00e9ateurs \u00e9mergents", "Collections exclusives", "Meet & Greet"],
  },
  {
    id: 4,
    title: "S\u00e9lection S\u00e9duction & Accessoires",
    subtitle: "La mode qui s\u00e9duit",
    date: "12 - 13 Avril 2026",
    image: img.accessories,
    badge: "\u00c0 venir",
    badgeColor: "#D4568A",
    desc: "Accessoires, bijoux, parfums et pi\u00e8ces s\u00e9duction mis en lumi\u00e8re dans une s\u00e9lection th\u00e9matique exclusive.",
    highlights: ["Bijoux artisanaux", "S\u00e9lection parfums", "Offres sp\u00e9ciales"],
  },
];

/* ── EVENT CATEGORIES ── */
const eventCategories = [
  { name: "Fashion Days", count: 12, icon: Star, color: "#D4523A", desc: "Temps forts mode et d\u00e9fil\u00e9s" },
  { name: "Shopping Week-End", count: 48, icon: ShoppingBag, color: "#E8A830", desc: "Rendez-vous hebdomadaires" },
  { name: "S\u00e9lections Th\u00e9matiques", count: 24, icon: Gem, color: "#D4568A", desc: "Univers curators exclusifs" },
  { name: "Bons Plans & Promos", count: 36, icon: Tag, color: "#10B981", desc: "Offres limit\u00e9es et r\u00e9ductions" },
  { name: "Cr\u00e9ateurs Spotlight", count: 18, icon: Sparkles, color: "#8B5CF6", desc: "Talents \u00e9mergents africains" },
  { name: "Saisons & F\u00eates", count: 8, icon: Sun, color: "#0066FF", desc: "Collections saisonni\u00e8res" },
];

/* ── SWEA FEATURES ── */
const sweaFeatures = [
  { icon: Timer, title: "Temps d\u00e9di\u00e9", desc: "Un cr\u00e9neau pens\u00e9 pour une exp\u00e9rience d\u2019achat d\u00e9tendue, sans pression, dans l\u2019ambiance du week-end." },
  { icon: Gift, title: "Offres cibl\u00e9es", desc: "Des promotions exclusives, des prix r\u00e9duits et des avantages r\u00e9serv\u00e9s aux participants du Shopping Afternoon." },
  { icon: Crown, title: "S\u00e9lections mises en sc\u00e8ne", desc: "Des collections \u00e9ditorialis\u00e9es, pr\u00e9sent\u00e9es dans des ambiances visuelles soign\u00e9es et immersives." },
  { icon: Zap, title: "D\u00e9couvertes express", desc: "Nouveaut\u00e9s, pi\u00e8ces uniques et coups de c\u0153ur mis en avant pour acc\u00e9l\u00e9rer la d\u00e9couverte." },
];

/* ── ARGUMENTAIRE ── */
const argumentPoints = [
  "Des mises en avant exclusives et une visibilit\u00e9 renforc\u00e9e des univers s\u00e9lectionn\u00e9s.",
  "Une animation r\u00e9guli\u00e8re qui soutient l\u2019engagement de la communaut\u00e9.",
  "Plus de relief aux cat\u00e9gories mises en avant, avec une exp\u00e9rience plus \u00e9ditorialis\u00e9e.",
  "Le Shopping Week-End Afternoon concentre l\u2019attention sur des offres et d\u00e9couvertes pens\u00e9es pour le temps du week-end.",
];

/* ── ARTICLES ── */
const articles = [
  { id: 1, cat: "Fashion Days", title: "Les 10 moments forts des Fashion Days 2026", excerpt: "Retour sur les d\u00e9fil\u00e9s, les lancements et les collections qui ont marqu\u00e9 cette \u00e9dition.", image: img.hero, date: "18 Mars 2026", readTime: "8 min", views: 7840 },
  { id: 2, cat: "Shopping", title: "Shopping Week-End Afternoon : comment en profiter au maximum", excerpt: "Nos conseils pour optimiser votre exp\u00e9rience d\u2019achat lors de nos rendez-vous du week-end.", image: img.shopping, date: "16 Mars 2026", readTime: "6 min", views: 5320 },
  { id: 3, cat: "Friperie", title: "Les trouvailles vintage de la derni\u00e8re \u00e9dition Friperie Premium", excerpt: "Pi\u00e8ces rares, marques de luxe et bonnes affaires : le meilleur de la friperie premium.", image: img.street, date: "14 Mars 2026", readTime: "7 min", views: 4690 },
  { id: 4, cat: "Cr\u00e9ateurs", title: "5 jeunes cr\u00e9ateurs africains \u00e0 suivre en 2026", excerpt: "Ils r\u00e9inventent la mode africaine avec audace et talent. D\u00e9couvrez nos coups de c\u0153ur.", image: img.editorial, date: "12 Mars 2026", readTime: "9 min", views: 6210 },
];

/* ── STATS ── */
const stats = [
  { value: "120+", label: "\u00c9v\u00e9nements par an" },
  { value: "48", label: "Shopping Afternoons" },
  { value: "85K+", label: "Participants" },
  { value: "350+", label: "Cr\u00e9ateurs mis en avant" },
];

export function Evenements() {
  return (
    <div>
      <EditableSection pageId="evenements" slotId="hero" />
      {/* BREADCRUMB */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>&Eacute;v&eacute;nements</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,82,58,0.1) 0%, transparent 70%)" }} />
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4523A" }}>&Eacute;v&eacute;nements</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Fashion Days</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Shopping Week-End</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Des rendez-vous qui font vivre la mode
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Fashion days, s\u00e9lections th\u00e9matiques et Shopping Week-End Afternoon rythment la plateforme tout au long de l&rsquo;ann\u00e9e &agrave; travers des temps forts pens\u00e9s pour faire circuler l&rsquo;envie, la d\u00e9couverte et l&rsquo;achat.
            </p>
            <div className="flex items-center gap-8 flex-wrap">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#E8A830]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* EVENT CATEGORIES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#D4523A]" />
            <div>
              <span className="text-[#D4523A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Cat&eacute;gories</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Nos types d&rsquo;&eacute;v&eacute;nements</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {eventCategories.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="group border border-black/6 p-5 hover:border-black/15 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${c.color}12` }}>
                  <c.icon size={18} style={{ color: c.color }} />
                </div>
                <h4 className="text-[#1A1A1A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{c.name}</h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{c.desc}</p>
                <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} &eacute;v&eacute;nements</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#D4523A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Agenda</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>&Eacute;v&eacute;nements &agrave; venir</h2>
          </div>

          {/* Featured event (SWEA) */}
          {upcomingEvents.filter(e => e.featured).map(ev => (
            <motion.div key={ev.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-white border border-black/6 overflow-hidden mb-8 hover:shadow-md transition-shadow">
              <div className="grid lg:grid-cols-2">
                <div className="overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: ev.badgeColor }}>{ev.badge}</span>
                    <span className="px-2.5 py-1 text-[#E8A830] uppercase tracking-[0.12em] border border-[#E8A830]/30" style={{ fontSize: "8px", fontWeight: 700 }}>Phare</span>
                  </div>
                  <h3 className="text-[#1A1A1A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 26px)" }}>{ev.title}</h3>
                  <p className="text-[#6B6355] m-0 mb-3 flex items-center gap-1.5" style={{ fontSize: "12px" }}><Calendar size={13} /> {ev.date}</p>
                  <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.7 }}>{ev.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {ev.highlights.map(h => (
                      <span key={h} className="px-3 py-1 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 600 }}>{h}</span>
                    ))}
                  </div>
                  <button className="self-start text-white px-5 py-2.5 flex items-center gap-2 hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#D4523A" }}>
                    D&eacute;couvrir <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Other events */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {upcomingEvents.filter(e => !e.featured).map((ev, i) => (
              <motion.div key={ev.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/6 overflow-hidden hover:border-black/15 hover:shadow-sm transition-all cursor-pointer">
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={ev.image} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: ev.badgeColor }}>{ev.badge}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[#6B6355] m-0 mb-1 flex items-center gap-1.5" style={{ fontSize: "10px", fontWeight: 700 }}><Calendar size={11} /> {ev.date}</p>
                  <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#D4523A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{ev.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-3 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{ev.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ev.highlights.map(h => (
                      <span key={h} className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 600 }}>{h}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOPPING WEEK-END AFTERNOON - DEDICATED SECTION */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.gala} alt="" className="w-full h-full object-cover opacity-15" />
        </div>
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(232,168,48,0.08) 0%, transparent 70%)" }} />
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E8A830]/40 text-[#E8A830] uppercase tracking-[0.2em] mb-5" style={{ fontSize: "9px", fontWeight: 700 }}>
              <PartyPopper size={13} /> &Eacute;v&eacute;nement phare
            </span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 40px)" }}>
              Shopping Week-End Afternoon
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              Un rendez-vous r&eacute;current qui concentre l&rsquo;attention sur des offres, des s&eacute;lections et des d&eacute;couvertes pens&eacute;es pour le temps du week-end, dans une ambiance plus attractive et plus &eacute;v&eacute;nementielle.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sweaFeatures.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="border border-white/10 p-6 hover:border-white/20 transition-colors">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(232,168,48,0.12)" }}>
                  <f.icon size={18} className="text-[#E8A830]" />
                </div>
                <h4 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{f.title}</h4>
                <p className="text-white/35 m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-10">
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={img.shopping} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity" />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={img.boutique} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity" />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={img.accessories} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

      {/* TEXTE PRINCIPAL */}
      <section className="bg-white">
        <div className="max-w-[800px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[2px] bg-[#D4523A]" />
            <span className="text-[#D4523A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>Notre vision</span>
          </div>
          <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "14px", lineHeight: 1.9 }}>
            La plateforme s&rsquo;anime autour d&rsquo;&eacute;v&eacute;nements commerciaux et &eacute;ditoriaux con&ccedil;us comme de v&eacute;ritables moments de mise en avant, de visibilit&eacute; et de mouvement. Inspir&eacute;s des grands rendez-vous de la mode tout en affirmant une identit&eacute; visuelle propre, ces temps forts mettent &agrave; l&rsquo;honneur la friperie premium, le luxe, les accessoires, les tissus, les jeunes cr&eacute;ateurs, la s&eacute;duction, les bons plans et les s&eacute;lections saisonni&egrave;res dans une logique plus vivante et plus rythm&eacute;e.
          </p>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px", lineHeight: 1.9 }}>
            Ces &eacute;v&eacute;nements permettent de cr&eacute;er de l&rsquo;attente, de donner une exposition renforc&eacute;e &agrave; certaines cat&eacute;gories et d&rsquo;installer autour de la plateforme une dynamique r&eacute;currente, capable de renouveler l&rsquo;attention du public et d&rsquo;accompagner l&rsquo;&eacute;volution des envies selon les p&eacute;riodes.
          </p>
        </div>
      </section>

      {/* ARGUMENTAIRE */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[#D4523A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Pourquoi nos &eacute;v&eacute;nements</span>
              <h2 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
                Une dynamique qui profite &agrave; tous
              </h2>
              <div className="space-y-3">
                {argumentPoints.map((pt, i) => (
                  <div key={i} className="flex gap-3 items-start bg-white p-4 border border-black/6">
                    <CheckCircle size={16} className="text-[#D4523A] mt-0.5 shrink-0" />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{pt}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <ImageWithFallback src={img.editorial} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden mt-8" style={{ aspectRatio: "3/4" }}>
                <ImageWithFallback src={img.gala} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES / MAGAZINE */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#D4523A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Autour des &eacute;v&eacute;nements</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 overflow-hidden cursor-pointer hover:shadow-sm transition-all">
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-[#D4523A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#D4523A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductsSection seed="evenements" count={8} title="Shopping &eacute;v&eacute;nements" subtitle="S&eacute;lection du moment" accentColor="#D4523A" />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Calendar size={24} className="text-[#E8A830] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>
            Vivez la plateforme au rythme de ses temps forts
          </h2>
          <p className="text-white/35 max-w-lg mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Consultez nos &eacute;v&eacute;nements en cours et suivez nos prochaines s&eacute;lections exclusives.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#D4523A" }}>S&rsquo;abonner</button>
          </div>
        </div>
      </section>
    </div>
  );
}