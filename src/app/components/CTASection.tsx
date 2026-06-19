import React from "react";
import { Link } from "react-router";
import { ArrowRight, ShoppingBag, Calendar, BookOpen, Sparkles, Phone, Send, Crown, Eye, Heart } from "lucide-react";

const accent = "#D4523A";
const gold = "#E8A830";

/* ─── 1. Banner CTA — full-width colored band ─── */
interface BannerCTAProps {
  variant?: "terracotta" | "dark" | "gold" | "gradient";
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonLink: string;
  secondaryText?: string;
  secondaryLink?: string;
  icon?: React.ReactNode;
}

export function BannerCTA({
  variant = "terracotta",
  title,
  subtitle,
  buttonText,
  buttonLink,
  secondaryText,
  secondaryLink,
  icon,
}: BannerCTAProps) {
  const styles: Record<string, { bg: string; text: string; btn: string; btnHover: string; sub: string }> = {
    terracotta: { bg: "bg-[#D4523A]", text: "text-white", btn: "bg-white text-[#D4523A]", btnHover: "hover:bg-[#FFF5F0]", sub: "text-white/70" },
    dark: { bg: "bg-[#1A1A1A]", text: "text-white", btn: "bg-[#D4523A] text-white", btnHover: "hover:bg-[#c0442e]", sub: "text-white/50" },
    gold: { bg: "bg-[#E8A830]", text: "text-[#1A1A1A]", btn: "bg-[#1A1A1A] text-white", btnHover: "hover:bg-[#333]", sub: "text-[#1A1A1A]/60" },
    gradient: { bg: "bg-gradient-to-r from-[#D4523A] to-[#E8A830]", text: "text-white", btn: "bg-white text-[#D4523A]", btnHover: "hover:bg-[#FFF5F0]", sub: "text-white/70" },
  };
  const s = styles[variant];

  return (
    <section className={`${s.bg} py-10 lg:py-14`}>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 text-center">
        {icon && <div className="flex justify-center mb-4">{icon}</div>}
        <h2
          className={`${s.text} m-0 mb-3`}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 4vw, 36px)", lineHeight: 1.2 }}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        {subtitle && (
          <p className={`${s.sub} max-w-xl mx-auto mb-6`} style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: subtitle }} />
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            to={buttonLink}
            className={`${s.btn} ${s.btnHover} inline-flex items-center gap-2 px-7 py-3.5 uppercase tracking-[0.12em] transition-all`}
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <span dangerouslySetInnerHTML={{ __html: buttonText }} />
            <ArrowRight size={14} />
          </Link>
          {secondaryText && secondaryLink && (
            <Link
              to={secondaryLink}
              className={`${s.text} border border-current/30 inline-flex items-center gap-2 px-6 py-3 uppercase tracking-[0.12em] hover:opacity-80 transition-opacity`}
              style={{ fontSize: "11px", fontWeight: 600 }}
            >
              <span dangerouslySetInnerHTML={{ __html: secondaryText }} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── 2. Strip CTA — narrow horizontal bar ─── */
interface StripCTAProps {
  text: string;
  buttonText: string;
  buttonLink: string;
  variant?: "light" | "dark" | "accent";
}

export function StripCTA({ text, buttonText, buttonLink, variant = "light" }: StripCTAProps) {
  const bg = variant === "dark" ? "bg-[#1A1A1A]" : variant === "accent" ? "bg-[#D4523A]" : "bg-[#F5F0EB]";
  const txtColor = variant === "dark" || variant === "accent" ? "text-white" : "text-[#1A1A1A]";
  const btnBg = variant === "accent" ? "bg-white text-[#D4523A]" : variant === "dark" ? "bg-[#D4523A] text-white" : "bg-[#D4523A] text-white";

  return (
    <div className={`${bg} py-4`}>
      <div className={`max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3`}>
        <p className={`${txtColor} m-0`} style={{ fontSize: "13px", fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: text }} />
        <Link
          to={buttonLink}
          className={`${btnBg} shrink-0 inline-flex items-center gap-2 px-5 py-2 uppercase tracking-[0.1em] hover:opacity-90 transition-opacity`}
          style={{ fontSize: "10px", fontWeight: 700 }}
        >
          <span dangerouslySetInnerHTML={{ __html: buttonText }} />
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}

/* ─── 3. Card CTA — small card component to add inside grids/sidebars ─── */
interface CardCTAProps {
  title: string;
  desc?: string;
  buttonText: string;
  buttonLink: string;
  icon?: React.ReactNode;
  variant?: "filled" | "outlined" | "glass";
}

export function CardCTA({ title, desc, buttonText, buttonLink, icon, variant = "filled" }: CardCTAProps) {
  const wrapperClass = variant === "filled"
    ? "bg-[#D4523A] text-white"
    : variant === "glass"
    ? "bg-white/80 backdrop-blur border border-black/8 text-[#1A1A1A]"
    : "border-2 border-[#D4523A] text-[#1A1A1A]";
  const btnClass = variant === "filled"
    ? "bg-white text-[#D4523A] hover:bg-[#FFF5F0]"
    : "bg-[#D4523A] text-white hover:bg-[#c0442e]";
  const descClass = variant === "filled" ? "text-white/70" : "text-[#6B6355]";

  return (
    <div className={`${wrapperClass} p-5 lg:p-6`}>
      {icon && <div className="mb-3">{icon}</div>}
      <h4
        className="m-0 mb-2"
        style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", lineHeight: 1.3 }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {desc && (
        <p className={`${descClass} m-0 mb-4`} style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: desc }} />
      )}
      <Link
        to={buttonLink}
        className={`${btnClass} inline-flex items-center gap-2 px-5 py-2.5 uppercase tracking-[0.1em] transition-colors`}
        style={{ fontSize: "10px", fontWeight: 700 }}
      >
        <span dangerouslySetInnerHTML={{ __html: buttonText }} />
        <ArrowRight size={12} />
      </Link>
    </div>
  );
}

/* ─── 4. Article CTA — "Lire l'article" button for article cards ─── */
interface ArticleCTAProps {
  link?: string;
  text?: string;
}

export function ArticleCTA({ link = "/blog", text = "Lire l'article" }: ArticleCTAProps) {
  return (
    <Link
      to={link}
      className="inline-flex items-center gap-1.5 text-[#D4523A] mt-2 group/cta hover:gap-2.5 transition-all"
      style={{ fontSize: "12px", fontWeight: 600 }}
    >
      <span dangerouslySetInnerHTML={{ __html: text }} />
      <ArrowRight size={12} className="transition-transform group-hover/cta:translate-x-0.5" />
    </Link>
  );
}

/* ─── 5. Floating Action Button ─── */
interface FloatingCTAProps {
  text: string;
  link: string;
  icon?: React.ReactNode;
}

export function FloatingCTA({ text, link, icon }: FloatingCTAProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link
        to={link}
        className="bg-[#D4523A] text-white px-5 py-3 shadow-lg shadow-[#D4523A]/30 inline-flex items-center gap-2 hover:bg-[#c0442e] transition-colors rounded-full"
        style={{ fontSize: "12px", fontWeight: 700 }}
      >
        {icon || <ShoppingBag size={16} />}
        <span dangerouslySetInnerHTML={{ __html: text }} />
      </Link>
    </div>
  );
}

/* ─── 6. Dual CTA Section — side by side ─── */
interface DualCTAProps {
  leftTitle: string;
  leftDesc: string;
  leftButton: string;
  leftLink: string;
  leftIcon?: React.ReactNode;
  rightTitle: string;
  rightDesc: string;
  rightButton: string;
  rightLink: string;
  rightIcon?: React.ReactNode;
}

export function DualCTA({
  leftTitle, leftDesc, leftButton, leftLink, leftIcon,
  rightTitle, rightDesc, rightButton, rightLink, rightIcon,
}: DualCTAProps) {
  return (
    <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#1A1A1A] text-white p-6 lg:p-8 flex flex-col">
          {leftIcon && <div className="mb-3">{leftIcon}</div>}
          <h3
            className="m-0 mb-2"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1.3 }}
            dangerouslySetInnerHTML={{ __html: leftTitle }}
          />
          <p className="text-white/50 m-0 mb-5 flex-1" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: leftDesc }} />
          <Link
            to={leftLink}
            className="bg-[#D4523A] text-white inline-flex items-center gap-2 px-6 py-3 uppercase tracking-[0.1em] hover:bg-[#c0442e] transition-colors self-start"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <span dangerouslySetInnerHTML={{ __html: leftButton }} /> <ArrowRight size={13} />
          </Link>
        </div>
        <div className="bg-[#F5F0EB] p-6 lg:p-8 flex flex-col">
          {rightIcon && <div className="mb-3">{rightIcon}</div>}
          <h3
            className="m-0 mb-2 text-[#1A1A1A]"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1.3 }}
            dangerouslySetInnerHTML={{ __html: rightTitle }}
          />
          <p className="text-[#6B6355] m-0 mb-5 flex-1" style={{ fontSize: "13px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: rightDesc }} />
          <Link
            to={rightLink}
            className="bg-[#1A1A1A] text-white inline-flex items-center gap-2 px-6 py-3 uppercase tracking-[0.1em] hover:bg-[#333] transition-colors self-start"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <span dangerouslySetInnerHTML={{ __html: rightButton }} /> <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
