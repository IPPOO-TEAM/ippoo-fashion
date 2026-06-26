import React from "react";
import { Link } from "react-router";
import { ChevronRight, ArrowRight, type LucideIcon } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "../utils/motion-shim";
import { SEO } from "./SEO";

/**
 * Layout éditorial réutilisable pour les rubriques "lifestyle" de la
 * plateforme : hero + intro + grille de fonctionnalités + sections de
 * contenu + CTA. Respecte le design system IPPOO FASHION.
 */

export type RubriqueFeature = { icon: LucideIcon; title: string; desc: string; color?: string };
export type RubriqueCard = { title: string; desc?: string; image?: string; tag?: string; to?: string };
export type RubriqueSection = { title: string; intro?: string; cards: RubriqueCard[] };

export type RubriqueProps = {
  breadcrumb: { label: string; to?: string }[];
  badge: string;
  title: string;
  subtitle?: string;
  intro: string;
  heroImage?: string;
  accent?: string;
  features?: RubriqueFeature[];
  sections?: RubriqueSection[];
  ctaTitle?: string;
  ctaDesc?: string;
  ctaLabel?: string;
  ctaTo?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export function RubriqueLayout({
  breadcrumb, badge, title, subtitle, intro, heroImage,
  accent = "#D4523A", features, sections, ctaTitle, ctaDesc, ctaLabel, ctaTo,
  seoTitle, seoDescription,
}: RubriqueProps) {
  return (
    <div>
      <SEO title={seoTitle || title} description={seoDescription || intro.slice(0, 160)} />

      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355] flex-wrap" style={{ fontSize: "11px" }}>
          {breadcrumb.map((b, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={10} />}
              {b.to ? (
                <Link to={b.to} className="hover:text-[var(--accent)] transition-colors" style={{ ["--accent" as any]: accent }}>{b.label}</Link>
              ) : (
                <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        {heroImage && (
          <>
            <ImageWithFallback src={heroImage} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-55" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
          </>
        )}
        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.span
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1.5 uppercase tracking-[0.15em] text-white mb-4"
            style={{ fontSize: "10px", fontWeight: 700, backgroundColor: accent }}
          >
            {badge}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-white m-0 mb-4 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 56px)", lineHeight: 1.1 }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="text-white/75 max-w-2xl m-0"
              style={{ fontSize: "clamp(13px, 1.5vw, 16px)", lineHeight: 1.7 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 lg:px-8 text-center">
          <p className="text-[#3A3A3A] m-0" style={{ fontSize: "16px", lineHeight: 1.9 }}>
            {intro}
          </p>
        </div>
      </section>

      {/* Features */}
      {features && features.length > 0 && (
        <section className="bg-[#F5F0EB] py-12 lg:py-16 border-y border-black/5">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
            <h2 className="text-center text-[#1A1A1A] m-0 mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Ce que vous y trouverez
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((f, i) => {
                const Icon = f.icon;
                const c = f.color || accent;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="bg-white p-6 border border-black/5 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: c + "15" }}>
                      <Icon size={20} style={{ color: c }} />
                    </div>
                    <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }}>{f.title}</h3>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{f.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Sections */}
      {sections?.map((s, si) => (
        <section key={si} className={si % 2 === 0 ? "bg-white py-12 lg:py-16" : "bg-[#FAF8F5] py-12 lg:py-16"}>
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-[#1A1A1A] m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{s.title}</h2>
              {s.intro && <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14px", lineHeight: 1.7 }}>{s.intro}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {s.cards.map((c, ci) => {
                const Wrapper: React.ElementType = c.to ? Link : "div";
                const wrapperProps = c.to ? { to: c.to } : {};
                return (
                  <motion.div
                    key={ci}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: ci * 0.05 }}
                  >
                    <Wrapper {...wrapperProps} className="group block bg-white border border-black/5 overflow-hidden hover:shadow-lg transition-all">
                      {c.image && (
                        <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                          <ImageWithFallback src={c.image} alt={c.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          {c.tag && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }}>{c.tag}</span>
                          )}
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{c.title}</h3>
                        {c.desc && <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{c.desc}</p>}
                        {c.to && (
                          <span className="inline-flex items-center gap-1 mt-3 uppercase tracking-[0.1em] group-hover:gap-2 transition-all" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>
                            Découvrir <ArrowRight size={12} />
                          </span>
                        )}
                      </div>
                    </Wrapper>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      {ctaTitle && (
        <section className="py-14 lg:py-20" style={{ backgroundColor: accent }}>
          <div className="max-w-3xl mx-auto px-4 lg:px-8 text-center text-white">
            <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 36px)" }}>{ctaTitle}</h2>
            {ctaDesc && <p className="text-white/85 max-w-xl mx-auto mb-7 m-0" style={{ fontSize: "14px", lineHeight: 1.8 }}>{ctaDesc}</p>}
            {ctaLabel && ctaTo && (
              <Link to={ctaTo} className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] px-7 py-3.5 uppercase tracking-[0.12em] hover:bg-white/90 transition-colors" style={{ fontSize: "12px", fontWeight: 700 }}>
                {ctaLabel} <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
