import React from "react";
import { Link, useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  ArrowLeft, ArrowRight, Sparkles, Star, Heart, Palette, Calendar, Moon,
  ChevronLeft, ChevronRight, Flame, Droplets, Wind, Mountain, Gem, Briefcase,
  Shirt, Share2, BookmarkPlus,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { allSigns, elementImages, horoscopeImages } from "../data/horoscopeData";
import type { HoroscopeSign as SignType } from "../data/horoscopeData";
import { ZodiacIcon } from "../components/ZodiacIcon";

const elementIcons: Record<string, React.ReactNode> = {
  Feu: <Flame size={16} />,
  Eau: <Droplets size={16} />,
  Terre: <Mountain size={16} />,
  Air: <Wind size={16} />,
};

const domainIcons = [
  { key: "love" as const, label: "Amour & Relations", icon: <Heart size={18} />, color: "#E91E8C" },
  { key: "career" as const, label: "Carrière & Projets", icon: <Briefcase size={18} />, color: "#F59E0B" },
  { key: "wellness" as const, label: "Bien-Être & Santé", icon: <Sparkles size={18} />, color: "#10B981" },
  { key: "style" as const, label: "Mode & Style", icon: <Shirt size={18} />, color: "#8B5CF6" },
];

export function HoroscopeSign() {
  const { sign: slugParam } = useParams<{ sign: string }>();
  const navigate = useNavigate();
  const [activeDomain, setActiveDomain] = React.useState(0);
  const [shared, setShared] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);

  const signIndex = allSigns.findIndex((s) => s.slug === slugParam);
  const sign = allSigns[signIndex];

  const prevSign = allSigns[(signIndex - 1 + 12) % 12];
  const nextSign = allSigns[(signIndex + 1) % 12];
  const compatSign = sign ? allSigns.find((s) => s.sign === sign.compatibility) : undefined;
  const samElement = sign ? allSigns.filter((s) => s.element === sign.element && s.slug !== sign.slug) : [];

  if (!sign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5]">
        <div className="text-center">
          <ZodiacIcon sign="poissons" size={60} color="#6366F1" />
          <h2 className="text-[#1A1A1A] mt-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
            Signe introuvable
          </h2>
          <Link to="/horoscope" className="text-[#B86B5A] mt-3 inline-block" style={{ fontSize: "14px", fontWeight: 700 }}>
            ← Retour à l'horoscope
          </Link>
        </div>
      </div>
    );
  }

  const domain = domainIcons[activeDomain];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F0A1E 0%, #1A1035 40%, #0D1B2A 100%)" }}>
        {/* Stars */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 0.5,
                height: Math.random() * 2 + 0.5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.4 + 0.1,
              }}
              animate={{ opacity: [0.1, 0.6, 0.1] }}
              transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full" style={{ background: `radial-gradient(circle, ${sign.elementColor}18 0%, transparent 70%)` }} />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,182,138,0.08) 0%, transparent 70%)" }} />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 pt-8 pb-16 lg:pt-12 lg:pb-24">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-8"
          >
            <Link to="/horoscope" className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors" style={{ fontSize: "12px" }}>
              <ArrowLeft size={14} />
              <span>Horoscope</span>
            </Link>
            <ChevronRight size={12} className="text-white/20" />
            <span className="text-[#D4B68A]" style={{ fontSize: "12px", fontWeight: 700 }}>{sign.sign}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Sign info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              {/* Element + Planet */}
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ backgroundColor: sign.elementColor + "18", border: `1px solid ${sign.elementColor}30` }}>
                  <span className="text-white/70">{elementIcons[sign.element]}</span>
                  <span style={{ fontSize: "10px", fontWeight: 700, color: sign.elementColor, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {sign.element}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-white/5 border border-white/10">
                  <Moon size={12} className="text-[#D4B68A]" />
                  <span className="text-white/50" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {sign.planet}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-white/5 border border-white/10">
                  <span className="text-white/50" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {sign.quality}
                  </span>
                </div>
              </div>

              {/* Sign header */}
              <div className="flex items-center gap-5 mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 lg:w-24 lg:h-24 rounded-3xl flex items-center justify-center shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${sign.elementColor}25 0%, ${sign.elementColor}08 100%)`,
                    border: `2px solid ${sign.elementColor}30`,
                    color: sign.elementColor,
                  }}
                >
                  <ZodiacIcon sign={sign.slug} size={48} />
                </motion.div>
                <div>
                  <h1
                    className="text-white m-0"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(32px, 5vw, 50px)",
                      letterSpacing: "0.02em",
                      lineHeight: 1,
                    }}
                  >
                    {sign.sign}
                  </h1>
                  <p className="text-white/35 m-0 mt-1" style={{ fontSize: "14px" }}>{sign.dates}</p>
                </div>
              </div>

              {/* Keyword */}
              <div className="mb-6">
                <span className="text-[#D4B68A] uppercase tracking-[0.2em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                  Mot-clé de la semaine
                </span>
                <p className="text-white m-0 mt-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", fontStyle: "italic" }}>
                  « {sign.keyword} »
                </p>
              </div>

              {/* Main prediction */}
              <p className="text-white/60 m-0 mb-6" style={{ fontSize: "15px", lineHeight: 1.9 }}>
                {sign.prediction}
              </p>

              {/* Affirmation */}
              <div className="rounded-xl p-5 mb-6" style={{ background: "rgba(212,182,138,0.06)", border: "1px solid rgba(212,182,138,0.15)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <Star size={14} className="text-[#D4B68A]" />
                  <span className="text-[#D4B68A] uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                    Affirmation de la semaine
                  </span>
                </div>
                <p className="text-white/80 m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontStyle: "italic", lineHeight: 1.7 }}>
                  "{sign.affirmation}"
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setShared(true); setTimeout(() => setShared(false), 2000); }}
                  className="flex items-center gap-2 rounded-full px-4 py-2 bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  <Share2 size={13} />
                  {shared ? "Copié !" : "Partager"}
                </button>
                <button
                  onClick={() => setBookmarked(!bookmarked)}
                  className="flex items-center gap-2 rounded-full px-4 py-2 transition-all"
                  style={{
                    fontSize: "11px", fontWeight: 700,
                    background: bookmarked ? "rgba(212,182,138,0.15)" : "rgba(255,255,255,0.05)",
                    border: bookmarked ? "1px solid rgba(212,182,138,0.3)" : "1px solid rgba(255,255,255,0.1)",
                    color: bookmarked ? "#D4B68A" : "rgba(255,255,255,0.5)",
                  }}
                >
                  <BookmarkPlus size={13} />
                  {bookmarked ? "Sauvegardé" : "Sauvegarder"}
                </button>
              </div>
            </motion.div>

            {/* Right: Quick stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 space-y-4"
            >
              {/* Energy */}
              <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
                <span className="text-white/30 uppercase tracking-[0.15em] block mb-3" style={{ fontSize: "9px", fontWeight: 700 }}>Énergie mode de la semaine</span>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5 flex-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: i * 0.1 + 0.5, type: "spring" }}
                        className="h-3 flex-1 rounded-full"
                        style={{ backgroundColor: i < sign.moodScore ? sign.elementColor : "rgba(255,255,255,0.08)", transformOrigin: "left" }}
                      />
                    ))}
                  </div>
                  <span className="text-white shrink-0" style={{ fontSize: "20px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                    {sign.moodScore}/5
                  </span>
                </div>
              </div>

              {/* Lucky color */}
              <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: sign.luckyColorHex, boxShadow: `0 4px 20px ${sign.luckyColorHex}40` }}>
                  <Palette size={20} className="text-white mix-blend-overlay" style={{ opacity: 0.8 }} />
                </div>
                <div>
                  <span className="text-white/30 uppercase tracking-[0.15em] block" style={{ fontSize: "9px", fontWeight: 700 }}>Couleur porte-bonheur</span>
                  <span className="text-white block mt-0.5" style={{ fontSize: "16px", fontWeight: 700 }}>{sign.luckyColor}</span>
                </div>
              </div>

              {/* Lucky number + day */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="text-white/30 uppercase tracking-[0.15em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>Chiffre</span>
                  <span className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700 }}>{sign.luckyNumber}</span>
                </div>
                <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="text-white/30 uppercase tracking-[0.15em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>Jour chanceux</span>
                  <span className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>{sign.luckyDay}</span>
                </div>
              </div>

              {/* Cristal */}
              <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center">
                  <Gem size={20} className="text-[#8B5CF6]" />
                </div>
                <div>
                  <span className="text-white/30 uppercase tracking-[0.15em] block" style={{ fontSize: "9px", fontWeight: 700 }}>Cristal protecteur</span>
                  <span className="text-white block mt-0.5" style={{ fontSize: "16px", fontWeight: 700 }}>{sign.cristal}</span>
                </div>
              </div>

              {/* Compatibility */}
              {compatSign && (
                <Link
                  to={`/horoscope/${compatSign.slug}`}
                  className="rounded-2xl p-5 flex items-center gap-4 group transition-all hover:border-[#E91E8C]/30"
                  style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.08)", display: "flex" }}
                >
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-[#E91E8C]/10 border border-[#E91E8C]/20 flex items-center justify-center">
                    <Heart size={20} className="text-[#E91E8C]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-white/30 uppercase tracking-[0.15em] block" style={{ fontSize: "9px", fontWeight: 700 }}>Compatibilité style</span>
                    <span className="text-white block mt-0.5" style={{ fontSize: "16px", fontWeight: 700 }}>
                      <ZodiacIcon sign={compatSign.slug} size={16} className="inline-block mr-1.5 align-middle" color="#E91E8C" />{compatSign.sign}
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-white/20 group-hover:text-[#E91E8C] transition-colors" />
                </Link>
              )}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16" style={{ background: "linear-gradient(to top, #FAF8F5, transparent)" }} />
      </section>

      {/* ═══ DETAILED PREDICTIONS BY DOMAIN ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
            Prédictions détaillées
          </span>
          <h2 className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            Votre semaine en détail
          </h2>
        </motion.div>

        {/* Domain tabs */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {domainIcons.map((d, i) => (
            <button
              key={d.key}
              onClick={() => setActiveDomain(i)}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 transition-all duration-300"
              style={{
                background: activeDomain === i ? d.color + "12" : "transparent",
                border: activeDomain === i ? `2px solid ${d.color}30` : "2px solid rgba(0,0,0,0.06)",
                color: activeDomain === i ? d.color : "#6B6355",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              {d.icon}
              <span className="hidden sm:inline">{d.label}</span>
            </button>
          ))}
        </div>

        {/* Domain content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={domain.key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div
                className="lg:col-span-3 rounded-2xl p-6 lg:p-8"
                style={{ background: `linear-gradient(135deg, ${domain.color}08 0%, ${domain.color}03 100%)`, border: `1px solid ${domain.color}15` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: domain.color + "15", color: domain.color }}>
                    {domain.icon}
                  </div>
                  <div>
                    <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>
                      {domain.label}
                    </h3>
                    <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Semaine du 15 au 21 Mars 2026</span>
                  </div>
                </div>
                <p className="text-[#4A4A4A] m-0" style={{ fontSize: "15px", lineHeight: 2 }}>
                  {sign.weeklyDetail[domain.key]}
                </p>
              </div>

              {/* Side image */}
              <div className="lg:col-span-2 rounded-2xl overflow-hidden relative" style={{ minHeight: "280px" }}>
                <ImageWithFallback
                  src={
                    domain.key === "love" ? horoscopeImages.fashion
                      : domain.key === "career" ? horoscopeImages.silk
                      : domain.key === "wellness" ? horoscopeImages.wellness
                      : horoscopeImages.crystals
                  }
                  alt={domain.label}
                  className="w-full h-full object-cover absolute inset-0"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${domain.color}CC 0%, ${domain.color}40 50%, transparent 100%)` }} />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-white/80 uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>{sign.sign} · {domain.label}</span>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={12} className={j < sign.moodScore ? "text-white" : "text-white/30"} fill={j < sign.moodScore ? "white" : "none"} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ═══ FASHION INSPIRATION ═══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
              Style {sign.sign}
            </span>
            <h2 className="text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Votre garde-robe idéale cette semaine
            </h2>
            <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>{sign.styleTip}</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {sign.fashionInspo.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl p-5 text-center transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                style={{ background: "#FAF8F5", border: "1px solid rgba(0,0,0,0.04)" }}
              >
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${sign.elementColor}15 0%, ${sign.elementColor}05 100%)`,
                    border: `1.5px solid ${sign.elementColor}20`,
                  }}
                >
                  <Shirt size={24} style={{ color: sign.elementColor }} />
                </div>
                <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.5 }}>
                  {item}
                </h4>
                <div className="w-4 h-0.5 rounded-full mx-auto mt-3" style={{ backgroundColor: sign.elementColor }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SAME ELEMENT SIGNS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
            Même élément
          </span>
          <h2 className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>
            Les autres signes de {sign.element}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
          {samElement.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/horoscope/${s.slug}`}
                className="block rounded-2xl overflow-hidden bg-white group hover:shadow-[0_6px_25px_rgba(0,0,0,0.07)] transition-all"
                style={{ border: "1px solid rgba(0,0,0,0.05)" }}
              >
                <div className="p-5" style={{ background: `linear-gradient(135deg, ${s.elementColor}10 0%, ${s.elementColor}03 100%)` }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${s.elementColor}15`, border: `1px solid ${s.elementColor}20`, color: s.elementColor }}>
                      <ZodiacIcon sign={s.slug} size={24} />
                    </div>
                    <div>
                      <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{s.sign}</h3>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{s.dates}</span>
                    </div>
                  </div>
                  <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    {s.prediction.substring(0, 100)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <div key={j} className="w-4 h-1.5 rounded-full" style={{ backgroundColor: j < s.moodScore ? s.elementColor : `${s.elementColor}15` }} />
                      ))}
                    </div>
                    <span className="text-[#B86B5A] group-hover:text-[#a35d4d]" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      Lire <ArrowRight size={10} className="inline" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ NAVIGATION PREV / NEXT ═══ */}
      <section className="border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2">
            <Link
              to={`/horoscope/${prevSign.slug}`}
              className="group flex items-center gap-4 py-8 pr-4 border-r border-black/5 hover:bg-[#FAF8F5] transition-colors"
            >
              <ChevronLeft size={20} className="text-[#B86B5A] shrink-0" />
              <div>
                <span className="text-[#6B6355] uppercase tracking-[0.15em] block" style={{ fontSize: "9px", fontWeight: 700 }}>Précédent</span>
                <span className="text-[#1A1A1A] block mt-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>
                  <ZodiacIcon sign={prevSign.slug} size={16} className="inline-block mr-1.5 align-middle" /> {prevSign.sign}
                </span>
              </div>
            </Link>
            <Link
              to={`/horoscope/${nextSign.slug}`}
              className="group flex items-center gap-4 py-8 pl-4 justify-end text-right hover:bg-[#FAF8F5] transition-colors"
            >
              <div>
                <span className="text-[#6B6355] uppercase tracking-[0.15em] block" style={{ fontSize: "9px", fontWeight: 700 }}>Suivant</span>
                <span className="text-[#1A1A1A] block mt-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>
                  {nextSign.sign} <ZodiacIcon sign={nextSign.slug} size={16} className="inline-block ml-1.5 align-middle" />
                </span>
              </div>
              <ChevronRight size={20} className="text-[#B86B5A] shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}