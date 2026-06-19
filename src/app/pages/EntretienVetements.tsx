import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Shirt, Droplets, Clock, BookOpen, Sparkles, Shield } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ── IMAGES (toutes uniques) ── */
const IMG = {
  hero: "https://images.unsplash.com/photo-1677312641701-0338f2be54a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcm9uaW5nJTIwY2xvdGhlcyUyMGxhdW5kcnklMjBjYXJlJTIwZ2FybWVudCUyMHN0ZWFtZXJ8ZW58MXx8fHwxNzc0MzA0OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hanging: "https://images.unsplash.com/photo-1766924379586-84822d373dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwY2xvdGhlcyUyMGhhbmdpbmclMjBkcnlpbmclMjBzdW5saWdodCUyMG91dGRvb3J8ZW58MXx8fHwxNzc0MzI5Nzg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  folding: "https://images.unsplash.com/photo-1767532857468-78145d499786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2xkaW5nJTIwY2xvdGhlcyUyMG5lYXQlMjBvcmdhbml6ZWQlMjB3YXJkcm9iZXxlbnwxfHx8fDE3NzQzMjk3ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  waxPrint: "https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBmYWJyaWMlMjBjb2xvcmZ1bCUyMGRldGFpbHxlbnwxfHx8fDE3NzQzMjk3ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dryCleaning: "https://images.unsplash.com/photo-1582479429421-321775166674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnklMjBjbGVhbmluZyUyMHByb2Zlc3Npb25hbCUyMGdhcm1lbnQlMjByYWNrJTIwYmFnc3xlbnwxfHx8fDE3NzQzMjk3ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sewing: "https://images.unsplash.com/photo-1625479144604-ae69462778b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwdGFpbG9yJTIwcmVwYWlyJTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzc0MzI5NzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  linen: "https://images.unsplash.com/photo-1666112512232-f763ceeb5ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBmYWJyaWMlMjB0ZXh0dXJlJTIwd2hpdGUlMjBsaW5lbiUyMGNsZWFufGVufDF8fHx8MTc3NDMyOTc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  washing: "https://images.unsplash.com/photo-1638368885990-e39137373c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNvcnRpbmclMjBsYXVuZHJ5JTIwd2FzaGluZyUyMG1hY2hpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzc0MzI5NzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  closet: "https://images.unsplash.com/photo-1735396250301-78709f756e3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWRhciUyMHdvb2QlMjBjbG9zZXQlMjBzdG9yYWdlJTIwaGFuZ2VyJTIwcXVhbGl0eXxlbnwxfHx8fDE3NzQzMjk3OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  handWash: "https://images.unsplash.com/photo-1772291320136-7bfb40006088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kJTIwd2FzaGluZyUyMGRlbGljYXRlJTIwc2lsayUyMGZhYnJpYyUyMGNhcmUlMjBsYXVuZHJ5fGVufDF8fHx8MTc3NDMwNjAwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sewingDesigner: "https://images.unsplash.com/photo-1700912679829-bd525d1724a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwZmFicmljJTIwQWZyaWNhbiUyMGZhc2hpb24lMjBkZXNpZ25lcnxlbnwxfHx8fDE3NzQzMDQ5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wardrobe: "https://images.unsplash.com/photo-1767605520993-3351a27aae40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJkcm9iZSUyMGNsb3NldCUyMG9yZ2FuaXplZCUyMGNsb3RoZXMlMjBwZXJzb25hbCUyMHN0eWxlfGVufDF8fHx8MTc3NDMwNDk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#0066FF";

const features = [
  { icon: Droplets, title: "Chaque tissu a ses r&egrave;gles", desc: "Le wax ne se lave pas comme le lin. La soie ne supporte pas ce que le coton accepte. Des guides clairs, par type de tissu, pour ne plus jamais ab&icirc;mer une pi&egrave;ce.", image: IMG.waxPrint },
  { icon: Clock, title: "Doublez la dur&eacute;e de vie", desc: "Un v&ecirc;tement bien entretenu dure deux fois plus longtemps. Techniques de rangement, astuces anti-mites, bons gestes de pliage et de suspension.", image: IMG.folding },
  { icon: Shirt, title: "Des packs tout-en-un", desc: "Pas le temps de tout g&eacute;rer ? Nos offres int&egrave;grent nettoyage professionnel, entretien r&eacute;gulier et accompagnement. Confiez-nous vos pi&egrave;ces.", image: IMG.dryCleaning },
  { icon: BookOpen, title: "Des guides que vous garderez", desc: "Fiches de r&eacute;f&eacute;rence, tutoriels vid&eacute;o, check-lists imprimables. Pratiques, visuels, sans jargon. Juste ce qu'il faut savoir.", image: IMG.linen },
  { icon: Shield, title: "Tissus d&eacute;licats, attention particuli&egrave;re", desc: "Le bogolan, l'indigo, la dentelle, le raphia, la soie africaine... Ces mati&egrave;res pr&eacute;cieuses exigent des soins sp&eacute;cifiques.", image: IMG.handWash },
  { icon: Sparkles, title: "Pens&eacute; pour votre budget", desc: "Prolonger la dur&eacute;e de vie de vos v&ecirc;tements, c'est acheter moins, d&eacute;penser plus intelligemment, investir dans la qualit&eacute;.", image: IMG.washing },
];

const articles = [
  {
    title: "Comment laver votre wax sans alt&eacute;rer ses couleurs vives",
    cat: "Guide pratique",
    image: IMG.waxPrint,
    time: "8 min",
    link: "/tissus",
  },
  {
    title: "Rangement intelligent : 10 astuces pour une garde-robe impeccable",
    cat: "Organisation",
    image: IMG.wardrobe,
    time: "6 min",
    link: "/entretien",
  },
  {
    title: "Nettoyage &agrave; sec ou lavage &agrave; la main ? Le bon choix pour chaque tissu",
    cat: "Soin textile",
    image: IMG.dryCleaning,
    time: "10 min",
    link: "/textile",
  },
  {
    title: "R&eacute;parer plut&ocirc;t que jeter : l'art de la retouche et du raccommodage",
    cat: "Mode durable",
    image: IMG.sewing,
    time: "9 min",
    link: "/mode-durable",
  },
];

export function EntretienVetements() {
  return (
    <div>
      <EditableSection pageId="entretien" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Entretien des v&ecirc;tements" }} />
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
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }}>Pratique</span>
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              <span dangerouslySetInnerHTML={{ __html: "Vos v&ecirc;tements sont un investissement. " }} />
              <span className="text-[#E8A830]" dangerouslySetInnerHTML={{ __html: "Prot&eacute;gez-les." }} />
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Vous avez d&eacute;pens&eacute; du temps, de l'argent et de l'amour pour constituer votre garde-robe. Un mauvais lavage, un repassage trop chaud, un stockage n&eacute;glig&eacute;, et une pi&egrave;ce magnifique peut perdre tout son &eacute;clat. Nous vous donnons les cl&eacute;s." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/mode-durable" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span>Mode Durable</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/tissus" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>Guide des tissus</span>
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
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "L'art du soin textile" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Chaque geste compte pour vos v&ecirc;tements" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Du lavage au rangement, de la retouche au s&eacute;chage : d&eacute;couvrez les gestes qui prolongent la vie de vos pi&egrave;ces pr&eacute;f&eacute;r&eacute;es." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.hanging, label: "S&eacute;chage naturel", aspect: "aspect-[3/4]" },
              { src: IMG.folding, label: "Pliage soign&eacute;", aspect: "aspect-square" },
              { src: IMG.waxPrint, label: "Wax pr&eacute;cieux", aspect: "aspect-[3/4]" },
              { src: IMG.dryCleaning, label: "Pressing professionnel", aspect: "aspect-square" },
              { src: IMG.linen, label: "Texture lin", aspect: "aspect-square" },
              { src: IMG.sewing, label: "Retouche experte", aspect: "aspect-[3/4]" },
              { src: IMG.closet, label: "Rangement noble", aspect: "aspect-square" },
              { src: IMG.washing, label: "Lavage adapt&eacute;", aspect: "aspect-[3/4]" },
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
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; Prendre soin de ses v&ecirc;tements,<br/>ce n'est pas une corv&eacute;e.<br/>C'est un acte d'amour envers soi-m&ecirc;me. &raquo;" }} />
          <p className="mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>IPPOO FASHION</p>
        </div>
      </section>

      {/* ══ FEATURE CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Nos engagements</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Six cl&eacute;s pour un entretien parfait" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Des conseils concrets, simples et imm&eacute;diatement applicables pour chaque type de tissu et chaque budget." }} />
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
        <ImageWithFallback src={IMG.hanging} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Un v&ecirc;tement bien entretenu<br/>est un v&ecirc;tement qui vous respecte." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Prolonger la vie de vos pi&egrave;ces, c'est honorer le travail des artisans qui les ont cr&eacute;&eacute;es et faire un geste pour la plan&egrave;te. DaraDaraFo vous accompagne." }} />
            <Link to="/friperie" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir la Friperie" }} />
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
              <span dangerouslySetInnerHTML={{ __html: "Vos v&ecirc;tements sont un investissement. " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "Prot&eacute;gez-les." }} />
            </h2>
          </div>

          {/* Block 1 : image-text */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.sewing} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Avez-vous d&eacute;j&agrave; ruin&eacute; un v&ecirc;tement que vous adoriez ? Un t-shirt qui r&eacute;tr&eacute;cit au lavage, un wax dont les couleurs d&eacute;teignent, une robe en soie t&acirc;ch&eacute;e par un fer trop chaud... On est tous pass&eacute;s par l&agrave;. Le probl&egrave;me, c'est qu'on n'apprend jamais vraiment &agrave; entretenir nos v&ecirc;tements. Chez IPPOO FASHION, nous rempla&ccedil;ons cette lacune avec des conseils concrets, simples et imm&eacute;diatement applicables." }} />
            </div>
          </div>

          {/* Quote 1 */}
          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; Prendre soin de ses v&ecirc;tements, ce n'est pas une corv&eacute;e. C'est un acte d'amour envers soi-m&ecirc;me, envers son image et envers les artisans qui les ont cr&eacute;&eacute;s. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&mdash; L'&eacute;quipe IPPOO FASHION" }} />
          </div>

          {/* Block 2 : full-image hand wash */}
          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.handWash} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Certains tissus demandent un lavage &agrave; la main, une eau ti&egrave;de et beaucoup de douceur. C'est un geste simple qui pr&eacute;serve des pi&egrave;ces irrempla&ccedil;ables." }} />
            </div>
          </div>

          {/* Block 3 : text-image */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="lg:order-2">
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.sewingDesigner} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:order-1">
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Les textiles africains sont souvent des &oelig;uvres d'art &agrave; part enti&egrave;re. Le wax, tiss&eacute; et teint selon des techniques pr&eacute;cises, le bogolan avec ses pigments naturels, l'indigo qui ne pardonne pas les erreurs de lavage... Ces mati&egrave;res m&eacute;ritent un traitement &agrave; la hauteur de leur valeur. Nous vous montrons comment laver votre wax sans alt&eacute;rer ses couleurs vives, comment s&eacute;cher votre bogolan &agrave; plat pour pr&eacute;server sa forme, et comment ranger vos pi&egrave;ces d&eacute;licates." }} />
            </div>
          </div>

          {/* Block 4 : full-image closet */}
          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.closet} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Un rangement noble, des cintres adapt&eacute;s, une ventilation ad&eacute;quate : votre garde-robe m&eacute;rite le m&ecirc;me soin que vos v&ecirc;tements." }} />
            </div>
          </div>

          {/* Block 5 : image-text */}
          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.wardrobe} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Et si vous &ecirc;tes &eacute;tudiant(e), seul(e) pour la premi&egrave;re fois dans votre appartement, ou que vous g&eacute;rez une famille avec un budget serr&eacute;, ces conseils sont d'autant plus pr&eacute;cieux. Prolonger la dur&eacute;e de vie de vos v&ecirc;tements, c'est acheter moins souvent, c'est d&eacute;penser plus intelligemment, c'est investir dans la qualit&eacute; plut&ocirc;t que dans la quantit&eacute;. Nous rendons ces connaissances accessibles &agrave; tous." }} />
            </div>
          </div>

          {/* Quote 2 */}
          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; Bien s'habiller, c'est aussi bien entretenir ce qu'on a. Un v&ecirc;tement soign&eacute; parle de vous avant m&ecirc;me que vous n'ouvriez la bouche. &raquo;" }} />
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
      <ProductsSection seed="entretien" count={8} title="Produits de soin textile" subtitle="Tout ce qu'il faut pour prot&eacute;ger vos pi&egrave;ces pr&eacute;f&eacute;r&eacute;es" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.linen} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <Shirt size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Vos v&ecirc;tements vous disent merci." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "D&eacute;couvrez aussi notre approche mode durable, notre friperie et le service DaraDaraFo pour un entretien professionnel &agrave; domicile." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/mode-durable" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  Mode Durable <ArrowRight size={14} />
                </Link>
                <Link to="/friperie" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Friperie <ArrowRight size={14} />
                </Link>
                <Link to="/tissus" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Tissus <ArrowRight size={14} />
                </Link>
                <Link to="/textile" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Textile <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
