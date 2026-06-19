import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProductsSection } from "./ProductsSection";
import { ArrowRight } from "lucide-react";

export type ServiceFeature = {
  icon: React.ElementType;
  title: string;
  desc: string;
};

export type ServiceBlock = {
  type: "image-text" | "text-image" | "quote" | "full-image";
  image?: string;
  imageAlt?: string;
  text?: string;
  quote?: string;
  quoteAuthor?: string;
};

export type ServiceModule = {
  title: string;
  items: string[];
};

export interface ServicePageProps {
  breadcrumb: string;
  tagLabel: string;
  tagColor: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  heroImage: string;
  features: ServiceFeature[];
  blocks: ServiceBlock[];
  modules: ServiceModule[];
  productSeed: string;
  productTitle: string;
  productSubtitle: string;
  ctaIcon: React.ElementType;
  ctaTitle: string;
  ctaText: string;
  ctaLinks: { to: string; label: string; primary?: boolean }[];
}

function Block({ block, accent }: { block: ServiceBlock; accent: string }) {
  if (block.type === "quote") {
    return (
      <div
        className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
        <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: `&laquo; ${block.quote} &raquo;` }} />
        {block.quoteAuthor && <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: `&mdash; ${block.quoteAuthor}` }} />}
      </div>
    );
  }
  if (block.type === "full-image") {
    return (
      <div className="my-10">
        <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
          <ImageWithFallback src={block.image || ""} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          {block.text && <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: block.text }} />}
        </div>
      </div>
    );
  }
  const isImgLeft = block.type === "image-text";
  return (
    <div
      className={`my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center`}>
      <div className={isImgLeft ? "" : "lg:order-2"}>
        <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
          <ImageWithFallback src={block.image || ""} alt="" className="w-full h-full object-cover" />
        </div>
      </div>
      <div className={isImgLeft ? "" : "lg:order-1"}>
        <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: block.text || "" }} />
      </div>
    </div>
  );
}

export function ServicePage(props: ServicePageProps) {
  const CtaIcon = props.ctaIcon;
  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: props.breadcrumb }} />
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={props.heroImage} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="max-w-2xl">
            
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }} dangerouslySetInnerHTML={{ __html: `${props.title} <span style="color:#E8A830">${props.titleAccent}</span>` }} />
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: props.subtitle }} />
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {props.features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i}
                  className="bg-[#FAF8F5] border border-black/5 p-6 hover:shadow-md transition-all group" style={{ borderColor: `transparent` }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors" style={{ backgroundColor: `${props.tagColor}15` }}>
                    <Icon size={20} style={{ color: props.tagColor }} />
                  </div>
                  <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: f.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial blocks */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          
          <h2 className="m-0 mb-10 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: `${props.title} <span style="color:${props.tagColor}">${props.titleAccent}</span>` }} />
          {props.blocks.map((b, i) => <Block key={i} block={b} accent={props.tagColor} />)}
        </div>
      </section>

      {/* Modules / Features */}
      {props.modules.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              
              <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>
                Les modules de cette section
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {props.modules.map((m, i) => (
                <div key={i}
                  className="bg-[#FAF8F5] border border-black/5 p-5">
                  <h4 className="text-[#1A1A1A] m-0 mb-3" style={{ fontSize: "14px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: m.title }} />
                  <ul className="m-0 p-0 list-none space-y-1.5">
                    {m.items.map((it, j) => (
                      <li key={j} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                        <span style={{ color: props.tagColor, marginTop: "2px" }}>&bull;</span>
                        <span dangerouslySetInnerHTML={{ __html: it }} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products */}
      <ProductsSection seed={props.productSeed} count={8} title={props.productTitle} subtitle={props.productSubtitle} accentColor={props.tagColor} />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <CtaIcon size={24} style={{ color: props.tagColor }} className="mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: props.ctaTitle }} />
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: props.ctaText }} />
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {props.ctaLinks.map((l, i) => (
              <Link key={i} to={l.to} className={`inline-flex items-center gap-2 px-6 py-3 uppercase tracking-[0.12em] transition-all ${l.primary ? "text-white hover:opacity-90" : "border border-white/20 text-white hover:bg-white/10"}`}
                style={l.primary ? { fontSize: "11px", fontWeight: 700, backgroundColor: props.tagColor } : { fontSize: "11px", fontWeight: 700 }}>
                <span dangerouslySetInnerHTML={{ __html: l.label }} /> <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}