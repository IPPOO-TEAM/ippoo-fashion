import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import {
  Sparkles, ArrowRight, Moon, Star, Heart, Flame, Droplets, Wind, Mountain,
  Calendar, ChevronRight,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { allSigns, horoscopeImages, elementImages } from "../data/horoscopeData";
import { ZodiacIcon } from "../components/ZodiacIcon";
import { EditableSection } from "../components/cms/EditableSection";

const elementIcons: Record<string, React.ReactNode> = {
  Feu: <Flame size={16} />,
  Eau: <Droplets size={16} />,
  Terre: <Mountain size={16} />,
  Air: <Wind size={16} />,
};

const elementDescriptions: Record<string, string> = {
  Feu: "Passion, énergie, audace et rayonnement. Les signes de Feu illuminent chaque pièce où ils entrent.",
  Eau: "Émotion, intuition, profondeur et sensibilité. Les signes d'Eau ressentent la mode comme une seconde peau.",
  Terre: "Stabilité, élégance naturelle et raffinement. Les signes de Terre investissent dans la qualité intemporelle.",
  Air: "Créativité, liberté et innovation. Les signes d'Air réinventent les codes de la mode avec audace.",
};

export function Horoscope() {
  const [hoveredSign, setHoveredSign] = React.useState<string | null>(null);
  const [activeElement, setActiveElement] = React.useState<string | null>(null);

  const filteredSigns = activeElement
    ? allSigns.filter((s) => s.element === activeElement)
    : allSigns;

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <EditableSection pageId="horoscope" slotId="hero" />
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F0A1E 0%, #1A1035 40%, #0D1B2A 100%)" }}>
        {/* Animated stars */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2.5 + 0.5,
                height: Math.random() * 2.5 + 0.5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
              }}
              animate={{ opacity: [0.1, 0.7, 0.1] }}
              transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, delay: Math.random() * 3 }}
            />
          ))}
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)" }} />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,182,138,0.1) 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 60%)" }} />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-6">
              <Moon size={14} className="text-[#D4B68A]" />
              <span className="text-[#D4B68A] uppercase tracking-[0.25em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                Horoscope Mode · Semaine du 15 Mars 2026
              </span>
            </div>

            <h1
              className="text-white m-0 mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 6vw, 60px)",
                letterSpacing: "0.02em",
                lineHeight: 1.1,
              }}
            >
              Votre Style{" "}
              <span style={{ color: "#D4B68A" }}>selon les Astres</span>
            </h1>

            <p className="text-white/45 max-w-xl mx-auto mb-8" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Découvrez les prédictions mode personnalisées pour chaque signe du zodiaque.
              Les astres vous guident vers votre meilleur style cette semaine.
            </p>

            {/* Zodiac circle preview */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {allSigns.map((s, i) => (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 + 0.4, type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={`/horoscope/${s.slug}`}
                    className="w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-white/70 hover:text-white"
                    style={{
                      background: `linear-gradient(135deg, ${s.elementColor}20 0%, ${s.elementColor}08 100%)`,
                      border: `1.5px solid ${s.elementColor}30`,
                    }}
                    title={s.sign}
                  >
                    <ZodiacIcon sign={s.slug} size={22} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16" style={{ background: "linear-gradient(to top, #FAF8F5, transparent)" }} />
      </section>

      {/* ═══ STATS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: "12", label: "Signes du Zodiaque", icon: <Sparkles size={18} /> },
            { value: "4", label: "Éléments cosmiques", icon: <Flame size={18} /> },
            { value: "52", label: "Prédictions / an", icon: <Calendar size={18} /> },
            { value: "100%", label: "Mode & Lifestyle", icon: <Heart size={18} /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 text-center shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#B86B5A]/10 flex items-center justify-center mx-auto mb-3 text-[#B86B5A]">
                {stat.icon}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: "#1A1A1A" }}>
                {stat.value}
              </div>
              <div className="text-[#6B6355] mt-1" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ ELEMENTS FILTER ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
            Explorez par élément
          </span>
          <h2 className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            Les Quatre Éléments
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {(["Feu", "Eau", "Terre", "Air"] as const).map((el, i) => {
            const isActive = activeElement === el;
            const color = allSigns.find((s) => s.element === el)!.elementColor;
            return (
              <motion.button
                key={el}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveElement(isActive ? null : el)}
                className="relative overflow-hidden rounded-2xl text-left transition-all duration-300 group"
                style={{
                  border: isActive ? `2px solid ${color}` : "2px solid transparent",
                  boxShadow: isActive ? `0 4px 20px ${color}20` : "0 2px 10px rgba(0,0,0,0.04)",
                }}
              >
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={elementImages[el]}
                    alt={el}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${color}DD 0%, ${color}99 100%)` }} />
                </div>
                <div className="relative p-5 lg:p-6">
                  <div className="flex items-center gap-2 mb-2 text-white/80">
                    {elementIcons[el]}
                    <span className="uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>{el}</span>
                  </div>
                  <p className="text-white/70 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    {elementDescriptions[el]}
                  </p>
                  <div className="mt-3 flex gap-1">
                    {allSigns.filter((s) => s.element === el).map((s) => (
                      <span key={s.slug} className="text-white/60"><ZodiacIcon sign={s.slug} size={16} /></span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {activeElement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-6"
          >
            <button
              onClick={() => setActiveElement(null)}
              className="text-[#B86B5A] hover:text-[#a35d4d] transition-colors"
              style={{ fontSize: "13px", fontWeight: 700 }}
            >
              ✕ Voir tous les signes
            </button>
          </motion.div>
        )}

        {/* ═══ ALL SIGNS GRID ═══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {filteredSigns.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              onMouseEnter={() => setHoveredSign(s.slug)}
              onMouseLeave={() => setHoveredSign(null)}
            >
              <Link
                to={`/horoscope/${s.slug}`}
                className="block rounded-2xl overflow-hidden bg-white group transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                style={{ border: "1px solid rgba(0,0,0,0.05)" }}
              >
                {/* Card header */}
                <div
                  className="relative p-6 pb-8"
                  style={{ background: `linear-gradient(135deg, ${s.elementColor}12 0%, ${s.elementColor}04 100%)` }}
                >
                  {/* Element badge */}
                  <div className="absolute top-4 right-4">
                    <div
                      className="flex items-center gap-1.5 rounded-full px-2.5 py-1"
                      style={{ backgroundColor: s.elementColor + "15", border: `1px solid ${s.elementColor}25` }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.elementColor }} />
                      <span style={{ fontSize: "8px", fontWeight: 700, color: s.elementColor, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                        {s.element}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={hoveredSign === s.slug ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${s.elementColor}20 0%, ${s.elementColor}08 100%)`,
                        border: `1.5px solid ${s.elementColor}25`,
                        color: s.elementColor,
                      }}
                    >
                      <ZodiacIcon sign={s.slug} size={32} />
                    </motion.div>
                    <div>
                      <h3
                        className="m-0 text-[#1A1A1A]"
                        style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}
                      >
                        {s.sign}
                      </h3>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "11px" }}>{s.dates}</p>
                      <p className="m-0 mt-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", fontStyle: "italic", color: s.elementColor }}>
                        « {s.keyword} »
                      </p>
                    </div>
                  </div>

                  {/* Mood bar */}
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>Energie</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <div
                          key={j}
                          className="w-5 h-1.5 rounded-full"
                          style={{ backgroundColor: j < s.moodScore ? s.elementColor : `${s.elementColor}15` }}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: s.elementColor }}>{s.moodScore}/5</span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 pt-4">
                  <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                    {s.prediction}
                  </p>

                  {/* Quick info */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center p-2 rounded-lg bg-[#FAF8F5]">
                      <div className="w-5 h-5 rounded-full mx-auto mb-1" style={{ backgroundColor: s.luckyColorHex, boxShadow: `0 2px 8px ${s.luckyColorHex}30` }} />
                      <span className="text-[#6B6355]" style={{ fontSize: "8px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Couleur</span>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[#FAF8F5]">
                      <div className="text-[#1A1A1A] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontWeight: 700 }}>{s.luckyNumber}</div>
                      <span className="text-[#6B6355]" style={{ fontSize: "8px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Chiffre</span>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[#FAF8F5]">
                      <div style={{ fontSize: "14px", color: "#6B6355" }}><ZodiacIcon sign={allSigns.find((x) => x.sign === s.compatibility)?.slug || ""} size={14} className="mx-auto" /></div>
                      <span className="text-[#6B6355]" style={{ fontSize: "8px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Affinité</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-[#B86B5A] group-hover:text-[#a35d4d] transition-colors" style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      Lire la prédiction
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#B86B5A]/10 flex items-center justify-center group-hover:bg-[#B86B5A] transition-colors">
                      <ArrowRight size={12} className="text-[#B86B5A] group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ TODAY'S COSMIC INSIGHT ═══ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1A1035 0%, #0D1B2A 100%)" }}>
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 0.5,
                height: Math.random() * 2 + 0.5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3 + 0.1,
              }}
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-5">
                <Star size={12} className="text-[#D4B68A]" />
                <span className="text-[#D4B68A] uppercase tracking-[0.25em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                  Insight cosmique
                </span>
              </div>
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 34px)", lineHeight: 1.2 }}>
                La Lune en Poissons invite à la{" "}
                <span style={{ color: "#C4B5FD" }}>fluidité</span> et à l'
                <span style={{ color: "#D4B68A" }}>intuition</span>
              </h2>
              <p className="text-white/50 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Cette semaine, la Lune traverse les Poissons avant de rejoindre le Bélier. C'est le moment idéal pour laisser votre intuition guider vos choix vestimentaires. Les tissus fluides, les couleurs douces et les accessoires symboliques seront vos meilleurs alliés.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Tissu de la semaine", value: "Soie naturelle" },
                  { label: "Couleur cosmique", value: "Lavande & Or" },
                  { label: "Accessoire clé", value: "Bijoux en pierres" },
                  { label: "Style dominant", value: "Bohème chic" },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <span className="text-white/30 uppercase tracking-[0.15em] block" style={{ fontSize: "8px", fontWeight: 700 }}>{item.label}</span>
                    <span className="text-white block mt-1" style={{ fontSize: "13px", fontWeight: 700 }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
                <ImageWithFallback
                  src={horoscopeImages.moon}
                  alt="Lune et astres"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,16,53,0.6) 0%, transparent 50%)" }} />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {allSigns.slice(0, 4).map((s) => (
                        <div key={s.slug} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 border border-white/20 text-white/60">
                          <ZodiacIcon sign={s.slug} size={14} />
                        </div>
                      ))}
                    </div>
                    <div>
                      <span className="text-white block" style={{ fontSize: "12px", fontWeight: 700 }}>Signes favorisés</span>
                      <span className="text-white/50" style={{ fontSize: "11px" }}>Poissons, Cancer, Scorpion, Balance</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CRISTALS & RITUALS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
            Guide bien-être
          </span>
          <h2 className="text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            Cristaux & Rituels de la Semaine
          </h2>
          <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Chaque signe possède son cristal protecteur et son rituel bien-être. Découvrez le vôtre.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {allSigns.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to={`/horoscope/${s.slug}`}
                className="block text-center p-4 rounded-xl bg-white hover:shadow-[0_4px_15px_rgba(0,0,0,0.06)] transition-all group"
                style={{ border: "1px solid rgba(0,0,0,0.05)" }}
              >
                <span className="block mb-2"><ZodiacIcon sign={s.slug} size={28} color={s.elementColor} /></span>
                <span className="block text-[#1A1A1A] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px" }}>
                  {s.sign}
                </span>
                <div className="w-4 h-4 rounded-full mx-auto mb-1.5" style={{ backgroundColor: s.luckyColorHex, boxShadow: `0 2px 8px ${s.luckyColorHex}25` }} />
                <span className="block text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{s.cristal}</span>
                <span className="block text-[#B86B5A] mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Découvrir <ChevronRight size={9} className="inline" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ NEWSLETTER CTA ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-14 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden p-8 lg:p-14 text-center"
          style={{ background: "linear-gradient(135deg, #2A1F3D 0%, #1A1035 100%)" }}
        >
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: Math.random() * 2 + 0.5,
                  height: Math.random() * 2 + 0.5,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: 0.2,
                }}
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
              />
            ))}
          </div>

          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-4">
              {allSigns.slice(0, 6).map((s) => (
                <span key={s.slug} className="text-white/50"><ZodiacIcon sign={s.slug} size={20} /></span>
              ))}
            </div>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>
              Recevez votre horoscope mode chaque lundi
            </h2>
            <p className="text-white/40 m-0 mb-6 max-w-md mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Prédictions personnalisées, conseils style et inspiration cosmique directement dans votre boîte mail.
            </p>
            <div className="flex items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/30 rounded-xl"
                style={{ fontSize: "13px" }}
              />
              <button className="bg-[#D4B68A] text-[#1A1A1A] px-6 py-3 rounded-xl hover:bg-[#c5a87b] transition-colors shrink-0" style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                S'abonner
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}