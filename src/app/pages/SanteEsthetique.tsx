import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, HeartPulse, Apple, Eye, Sparkles, Sun, Stethoscope } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ── IMAGES (toutes uniques) ── */
const IMG = {
  hero: "https://images.unsplash.com/photo-1684215289415-7a1d9f7de879?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB3ZWxsbmVzcyUyMHNwYSUyMHNraW5jYXJlJTIwYmVhdXR5fGVufDF8fHx8MTc3NDMwNDk3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glowingSkin: "https://images.unsplash.com/photo-1765607476376-9574ea76b2ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMHBvcnRyYWl0JTIwbmF0dXJhbHxlbnwxfHx8fDE3NzQzMjg5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  faceMask: "https://images.unsplash.com/photo-1670201203614-cdb9b8fdf4c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNraW5jYXJlJTIwcm91dGluZSUyMGZhY2UlMjBtYXNrJTIwc2VsZiUyMGNhcmV8ZW58MXx8fHwxNzc0MzI4OTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  nutrition: "https://images.unsplash.com/photo-1620256151063-f22d3cf8c245?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMGJvd2wlMjBmcnVpdHMlMjB2ZWdldGFibGVzJTIwbnV0cml0aW9ufGVufDF8fHx8MTc3NDMyODk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fitness: "https://images.unsplash.com/photo-1679747566898-29d4f20ebb00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBydW5uaW5nJTIwZml0bmVzcyUyMG91dGRvb3IlMjBleGVyY2lzZXxlbnwxfHx8fDE3NzQzMjg5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sheaButter: "https://images.unsplash.com/photo-1646457417181-cb62c7194d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwY29zbWV0aWNzJTIwc2hlYSUyMGJ1dHRlciUyMGluZ3JlZGllbnRzJTIwQWZyaWNhbnxlbnwxfHx8fDE3NzQzMjg5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glasses: "https://images.unsplash.com/photo-1682664175900-7771b38e1585?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwZXllZ2xhc3NlcyUyMGZyYW1lcyUyMGRpc3BsYXklMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc3NDMyODk0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  braids: "https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyJTIwc2Fsb24lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzI4OTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  spa: "https://images.unsplash.com/photo-1706795033849-7ca391f007c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwcmVsYXhhdGlvbiUyMGNhbmRsZSUyMGFyb21hdGhlcmFweSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3NDMyODk0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  yoga: "https://images.unsplash.com/photo-1640797881028-707994ea430b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB5b2dhJTIwbWVkaXRhdGlvbiUyMHdlbGxuZXNzJTIwcGVhY2VmdWx8ZW58MXx8fHwxNzc0MzA2MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  skincare: "https://images.unsplash.com/photo-1744040866609-2b8952159e1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzJTIwbmF0dXJhbCUyMGJlYXV0eSUyMEFmcmljYW4lMjB3b21hbiUyMGZhY2V8ZW58MXx8fHwxNzc0MzA2MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hairSalon: "https://images.unsplash.com/photo-1702236240794-58dc4c6895e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBnZXR0aW5nJTIwc3R5bGVkJTIwaGFpciUyMHNhbG9uJTIwYnJhaWRzfGVufDF8fHx8MTc3NDMwNTk5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glassesDisplay: "https://images.unsplash.com/photo-1759910546772-73e4bb7fdadd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZXllZ2xhc3NlcyUyMGZyYW1lcyUyMGNvbGxlY3Rpb24lMjBkaXNwbGF5fGVufDF8fHx8MTc3NDMwNDk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#10B981";

const features = [
  { icon: Stethoscope, title: "Votre peau m&eacute;rite de l'attention", desc: "Que vous ayez la peau s&egrave;che, grasse, mixte ou sensible, nous vous orientons vers des soins adapt&eacute;s. Une peau saine, c'est le premier accessoire de beaut&eacute;.", image: IMG.faceMask },
  { icon: Apple, title: "Mangez bien, brillez plus", desc: "L'&eacute;clat de votre teint, la force de vos cheveux, votre &eacute;nergie au quotidien : tout passe aussi par l'assiette. Nourrir votre beaut&eacute; de l'int&eacute;rieur.", image: IMG.nutrition },
  { icon: Eye, title: "Vos yeux, votre charme", desc: "Les lunettes ne sont pas qu'un outil de vision, c'est un vrai accessoire de style. Trouvez les montures qui transforment votre regard.", image: IMG.glasses },
  { icon: Sun, title: "L'esth&eacute;tique &agrave; votre rythme", desc: "Pas de pression, pas de jugement. Soin du visage, conseil capillaire ou orientation esth&eacute;tique : nous vous accompagnons vers des professionnels de confiance.", image: IMG.spa },
  { icon: HeartPulse, title: "Un &eacute;quilibre qui se voit", desc: "Mode, soin, nutrition, mouvement. Quand tout s'harmonise, votre confiance en vous devient palpable. C'est cette vision holistique que nous portons.", image: IMG.fitness },
  { icon: Sparkles, title: "Des experts &agrave; votre port&eacute;e", desc: "Nous collaborons avec des dermatologues, des nutritionnistes et des esth&eacute;ticiens qui partagent notre vision. Vous n'&ecirc;tes jamais seul(e).", image: IMG.sheaButter },
];

const articles = [
  {
    title: "Routine beauté : 5 gestes simples pour une peau lumineuse au quotidien",
    cat: "Skincare",
    image: IMG.skincare,
    time: "8 min",
    link: "/beaute",
  },
  {
    title: "Cheveux naturels : les soins qui changent tout, du lavage au coiffage",
    cat: "Capillaire",
    image: IMG.hairSalon,
    time: "10 min",
    link: "/coiffure",
  },
  {
    title: "Bien choisir ses lunettes : la monture qui &eacute;pouse votre visage",
    cat: "Optique",
    image: IMG.glassesDisplay,
    time: "6 min",
    link: "/lunettes",
  },
  {
    title: "Nutrition et &eacute;clat : ce que votre assiette fait &agrave; votre peau",
    cat: "Nutrition",
    image: IMG.nutrition,
    time: "9 min",
    link: "/forme",
  },
];

export function SanteEsthetique() {
  return (
    <div>
      <EditableSection pageId="sante-esthetique" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Sant&eacute;, bien-&ecirc;tre &amp; esth&eacute;tique" }} />
        </div>
      </div>

      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.hero} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="max-w-2xl">
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }}>Bien-&ecirc;tre</span>
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              <span>Prenez soin de vous. </span>
              <span className="text-[#E8A830]">Tout le reste suivra.</span>
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Quand vous dormez bien, quand votre peau est lumineuse, quand vous vous sentez en forme, tout change. Votre d&eacute;marche, votre assurance, la mani&egrave;re dont vous portez vos v&ecirc;tements. Chez IPPOO FASHION, nous pensons la beaut&eacute; dans sa globalit&eacute;." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/beaute" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span dangerouslySetInnerHTML={{ __html: "Univers beaut&eacute;" }} />
                <ArrowRight size={14} />
              </Link>
              <Link to="/zen" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>Espace Zen</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ GALERIE IMMERSIVE ══ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "Harmonie du corps" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "La beaut&eacute; se cultive, se nourrit, se vit" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque geste de soin est un geste d'amour envers soi-m&ecirc;me. D&eacute;couvrez nos piliers du bien-&ecirc;tre." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.glowingSkin, label: "Peau lumineuse", aspect: "aspect-[3/4]" },
              { src: IMG.spa, label: "D&eacute;tente absolue", aspect: "aspect-square" },
              { src: IMG.nutrition, label: "Nutrition &eacute;clat", aspect: "aspect-[3/4]" },
              { src: IMG.braids, label: "Coiffure &amp; style", aspect: "aspect-square" },
              { src: IMG.fitness, label: "Corps en mouvement", aspect: "aspect-square" },
              { src: IMG.sheaButter, label: "Soins naturels", aspect: "aspect-[3/4]" },
              { src: IMG.glasses, label: "Regard sublim&eacute;", aspect: "aspect-square" },
              { src: IMG.faceMask, label: "Rituel de soin", aspect: "aspect-[3/4]" },
            ].map((item, i) => (
              <div key={i} className={`relative overflow-hidden ${item.aspect}`}>
                <ImageWithFallback src={item.src} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <span className="text-white" style={{ fontSize: "11px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: item.label }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SLOGAN INTERLUDE ══ */}
      <section style={{ backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <div className="w-12 h-0.5 mx-auto mb-6" style={{ backgroundColor: accent }} />
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; La vraie &eacute;l&eacute;gance ne commence pas dans la garde-robe.<br/>Elle commence dans la mani&egrave;re dont vous vous sentez<br/>quand vous ouvrez les yeux le matin. &raquo;" }} />
          <p className="mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>IPPOO FASHION</p>
        </div>
      </section>

      {/* ══ FEATURE CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Nos engagements</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Six dimensions du bien-&ecirc;tre" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Parce que la beaut&eacute; est un &eacute;cosyst&egrave;me : peau, cheveux, regard, nutrition, mouvement et accompagnement." }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-[#FAF8F5] border border-black/5 overflow-hidden">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <ImageWithFallback src={f.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                      <Icon size={18} style={{ color: accent }} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: f.title }} />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HERO IMAGE MID ══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "360px" }}>
        <ImageWithFallback src={IMG.yoga} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Votre corps est votre premier v&ecirc;tement.<br/>Habillez-le de soin." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "La plus belle robe du monde ne remplacera jamais une peau &eacute;clatante, un corps en &eacute;quilibre, un esprit apais&eacute;. Le bien-&ecirc;tre est le fondement du style." }} />
            <Link to="/sport" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir Sport &amp; Forme" }} />
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EDITORIAL BLOCKS ══ */}
      <section style={{ backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="mb-8">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&Eacute;ditorial" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              <span>Prenez soin de vous. </span>
              <span style={{ color: accent }}>Tout le reste suivra.</span>
            </h2>
          </div>

          {/* Block 1 : image-text */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.glowingSkin} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Vous avez beau porter la plus belle robe du monde, si vous &ecirc;tes fatigu&eacute;(e), si votre peau est terne, si vous vous sentez en d&eacute;calage avec votre corps, &ccedil;a se voit. Et surtout, &ccedil;a se ressent. La mode et le bien-&ecirc;tre ne sont pas deux mondes s&eacute;par&eacute;s, ils sont ins&eacute;parables. Quand vous prenez soin de vous, votre mani&egrave;re de vous habiller change naturellement. Vous osez plus. Vous choisissez mieux. Vous vous sentez &agrave; votre place dans chaque tenue." }} />
            </div>
          </div>

          {/* Quote 1 */}
          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; La vraie &eacute;l&eacute;gance ne commence pas dans la garde-robe. Elle commence dans la mani&egrave;re dont vous vous sentez quand vous ouvrez les yeux le matin. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&mdash; L'&eacute;quipe IPPOO FASHION" }} />
          </div>

          {/* Block 2 : full-image */}
          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.skincare} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des soins naturels, des produits adapt&eacute;s &agrave; votre type de peau, des routines simples qui font la diff&eacute;rence. Votre beaut&eacute; m&eacute;rite cette attention." }} />
            </div>
          </div>

          {/* Block 3 : text-image */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="lg:order-2">
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.hairSalon} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:order-1">
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Vos cheveux racontent aussi votre histoire. Que vous portiez des tresses, un afro naturel, des m&egrave;ches ou un tissage, chaque coiffure fait partie de votre expression. Nous vous orientons vers des soins capillaires adapt&eacute;s et des coiffures qui compl&egrave;tent votre look du jour. Parce que la coiffure, c'est le cadre du visage, et un bon cadre change tout au tableau." }} />
            </div>
          </div>

          {/* Block 4 : image-text */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.glassesDisplay} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Et puis il y a les lunettes. Si vous en portez, vous savez &agrave; quel point la bonne monture peut transformer un visage. Trop rondes, trop carr&eacute;es, trop lourdes, ou juste parfaites. Nous vous aidons &agrave; trouver la monture qui &eacute;pouse la forme de votre visage et qui s'accorde avec vos tenues. Parce que vos lunettes, c'est la premi&egrave;re chose qu'on voit quand on vous regarde." }} />
            </div>
          </div>

          {/* Block 5 : full-image fitness */}
          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.fitness} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Le mouvement lib&egrave;re le corps et l'esprit. Une marche, du yoga, de la danse ou un sport intense &mdash; chaque effort vous rapproche de votre meilleure version." }} />
            </div>
          </div>

          {/* Quote 2 */}
          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; Quand votre peau brille, quand vos cheveux sont soign&eacute;s, quand vos lunettes compl&egrave;tent votre regard, le v&ecirc;tement n'a presque plus rien &agrave; faire. Il vous accompagne, c'est tout. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&mdash; IPPOO FASHION" }} />
          </div>
        </div>
      </section>

      {/* ══ ARTICLES ══ */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Articles</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Lectures recommand&eacute;es" }} />
            </div>
            <Link to="/blog" className="hidden sm:flex items-center gap-2 uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>
              <span>Tous les articles</span>
              <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {articles.map((a, i) => (
              <Link key={i} to={a.link} className="block bg-white border border-black/6 overflow-hidden no-underline">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <ImageWithFallback src={a.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute top-3 left-3 px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                </div>
                <div className="p-5">
                  <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: a.time + " de lecture" }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS ══ */}
      <ProductsSection seed="sante" count={8} title="Shopping bien-&ecirc;tre" subtitle="Soins, accessoires &amp; beaut&eacute; pour vous" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.spa} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <HeartPulse size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Votre bien-&ecirc;tre est<br/>votre plus bel accessoire." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Explorez nos univers beaut&eacute;, soin, coiffure et optique. Parce que prendre soin de soi, c'est d&eacute;j&agrave; s'habiller de confiance." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/beaute" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  <span dangerouslySetInnerHTML={{ __html: "Beaut&eacute;" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/zen" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  <span dangerouslySetInnerHTML={{ __html: "Bien-&ecirc;tre" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/coiffure" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Coiffure <ArrowRight size={14} />
                </Link>
                <Link to="/lunettes" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Lunettes <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
