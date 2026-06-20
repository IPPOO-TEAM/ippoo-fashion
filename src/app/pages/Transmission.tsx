import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, BookOpen, GraduationCap, History, Footprints, Library, Globe } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ── IMAGES (toutes uniques) ── */
const IMG = {
  hero: "https://images.unsplash.com/photo-1604871000636-074fa5117945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZWxkZXIlMjB0ZWFjaGluZyUyMHlvdXRoJTIwdHJhZGl0aW9ufGVufDF8fHx8MTc3NDExMzQ3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elderChild: "https://images.unsplash.com/photo-1678225894265-3c558f38724b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZWxkZXIlMjB0ZWFjaGluZyUyMGNoaWxkJTIwdHJhZGl0aW9uJTIwd2lzZG9tfGVufDF8fHx8MTc3NDMyNjcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  kente: "https://images.unsplash.com/photo-1770545289310-d5bf9bfb4045?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwa2VudGUlMjBjbG90aCUyMHdlYXZpbmclMjBsb29tJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc0MzI2NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  museum: "https://images.unsplash.com/photo-1770750738020-d094ad48a1f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbXVzZXVtJTIwY3VsdHVyYWwlMjBhcnRpZmFjdHMlMjBoZXJpdGFnZSUyMGRpc3BsYXl8ZW58MXx8fHwxNzc0MzI2NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  festival: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGNlcmVtb255JTIwZmVzdGl2YWwlMjBjbG90aGluZ3xlbnwxfHx8fDE3NzQzMjY3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vintage: "https://images.unsplash.com/photo-1608651115149-e9108264afd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwQWZyaWNhbiUyMGZhc2hpb24lMjBhcmNoaXZlJTIwcGhvdG9ncmFwaHN8ZW58MXx8fHwxNzc0MzI2NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  indigo: "https://images.unsplash.com/photo-1632726733402-4a059a476028?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwaW5kaWdvJTIwZHllJTIwZmFicmljJTIwYXJ0aXNhbiUyMGhhbmRjcmFmdHxlbnwxfHx8fDE3NzQzMjY3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  market: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFya2V0JTIwY29sb3JmdWwlMjB0ZXh0aWxlcyUyMHZlbmRvciUyMHN0YWxsfGVufDF8fHx8MTc3NDMyNjcyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  motherDaughter: "https://images.unsplash.com/photo-1681936300577-638eb0c28b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbW90aGVyJTIwZGF1Z2h0ZXIlMjBicmFpZGluZyUyMGhhaXIlMjBnZW5lcmF0aW9uc3xlbnwxfHx8fDE3NzQzMjY3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  weaving: "https://images.unsplash.com/photo-1688240817677-d28b8e232dd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VhdmluZyUyMGxvb20lMjBoYW5kY3JhZnQlMjBhcnRpc2FuJTIwd29tYW58ZW58MXx8fHwxNzc0MzAxMTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  grandma: "https://images.unsplash.com/photo-1545658902-ed0bb8aee40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZ3JhbmRtb3RoZXIlMjBncmFuZGNoaWxkJTIwc3Rvcnl0ZWxsaW5nJTIwd2lzZG9tfGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  thrift: "https://images.unsplash.com/photo-1770012117468-9b1ee7aba977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2xvdGhpbmclMjByYWNrJTIwdGhyaWZ0JTIwc3RvcmV8ZW58MXx8fHwxNzc0MzAwMjkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  museumArt: "https://images.unsplash.com/photo-1770750738012-3af3fe631a67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbXVzZXVtJTIwYXJ0JTIwc2N1bHB0dXJlJTIwY3VsdHVyYWwlMjBoZXJpdGFnZXxlbnwxfHx8fDE3NzQzMDExMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ceremony: "https://images.unsplash.com/photo-1701974833100-2c31f9b18d2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMGNvbG9yZnVsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzc0MzAwMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#0891B2";

const pillars = [
  { icon: History, title: "Raconter l'histoire", desc: "Sans mémoire, il n'y a pas de continuité possible. Chaque génération a la responsabilité de transmettre ce qu'elle a reçu, vécu, transformé.", image: IMG.elderChild },
  { icon: GraduationCap, title: "L'école de la mémoire", desc: "L'enseignement perpétue les traces du passé et aide chacun à comprendre d'où il vient. Le vêtement participe à cette pédagogie du sensible.", image: IMG.museumArt },
  { icon: BookOpen, title: "Vêtement écho", desc: "L'écho matériel de ce que furent les sociétés, les luttes, les hiérarchies, les rêves et les révoltes. Chaque pièce de tissu porte une voix.", image: IMG.indigo },
  { icon: Footprints, title: "Mode ou consommation", desc: "Sans conscience, la mode devient consommation pure. Avec elle, elle redevient culture, héritage, dialogue entre les époques.", image: IMG.market },
  { icon: Library, title: "Archives textiles", desc: "Les musées, les collections privées, les marchés de fripe : autant de lieux où le vêtement ancien continue de témoigner, de raconter.", image: IMG.thrift },
  { icon: Globe, title: "Oralité du pagne", desc: "Chaque pagne porte un nom, et chaque nom raconte une histoire, une dynamique sociale, un rapport de force. La parole tissée dans l'étoffe.", image: IMG.ceremony },
];

const articles = [
  {
    title: "La mémoire des tissus : ce que les pagnes anciens nous apprennent",
    cat: "Héritage",
    image: IMG.weaving,
    time: "12 min",
    link: "/transmission",
  },
  {
    title: "Quand grand-mère transmet le geste : l'art du noué et du drapé",
    cat: "Transmission",
    image: IMG.grandma,
    time: "9 min",
    link: "/transmission",
  },
  {
    title: "Le musée vivant de la friperie : des vêtements qui parlent",
    cat: "Friperie",
    image: IMG.thrift,
    time: "7 min",
    link: "/friperie",
  },
  {
    title: "Enseignement de la mode en Afrique : entre tradition et modernité",
    cat: "Éducation",
    image: IMG.museumArt,
    time: "11 min",
    link: "/formation-stylisme",
  },
];

export function Transmission() {
  return (
    <div>
      <EditableSection pageId="transmission" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Transmission, mémoire &amp; histoire" }} />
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
            
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              <span dangerouslySetInnerHTML={{ __html: "Transmission, mémoire et " }} />
              <span className="text-[#E8A830]">histoire</span>
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Un peuple qui oublie son passé ne peut construire son avenir. Raconter l'histoire des objets, des styles et des signes, c'est perpétuer la mémoire et nourrir l'identité." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/cultures" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span dangerouslySetInnerHTML={{ __html: "Explorer les cultures" }} />
                <ArrowRight size={14} />
              </Link>
              <Link to="/mode-therapie" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span dangerouslySetInnerHTML={{ __html: "Mode &amp; thérapie" }} />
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
            
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Les visages de la mémoire textile" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Du tissage ancestral au marché coloré, chaque image est un chapitre de notre histoire vestimentaire commune." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.kente, label: "Kente ancestral", aspect: "aspect-[3/4]" },
              { src: IMG.motherDaughter, label: "De mère en fille", aspect: "aspect-square" },
              { src: IMG.indigo, label: "Teinture indigo", aspect: "aspect-[3/4]" },
              { src: IMG.festival, label: "Fête traditionnelle", aspect: "aspect-square" },
              { src: IMG.market, label: "Marché aux tissus", aspect: "aspect-square" },
              { src: IMG.vintage, label: "Archives de mode", aspect: "aspect-[3/4]" },
              { src: IMG.museum, label: "Patrimoine culturel", aspect: "aspect-square" },
              { src: IMG.elderChild, label: "Sagesse partagée", aspect: "aspect-[3/4]" },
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
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; Un pagne sans histoire est un tissu mort.<br/>Un tissu avec mémoire est une âme vivante. &raquo;" }} />
          
        </div>
      </section>

      {/* ══ PILIER CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Les six piliers de la transmission" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Parce que chaque pièce de tissu porte en elle une parcelle du monde qui l'a vue naître." }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="bg-[#FAF8F5] border border-black/5 overflow-hidden">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <ImageWithFallback src={p.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: p.title }} />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HERO IMAGE MID ══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "360px" }}>
        <ImageWithFallback src={IMG.kente} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Chaque fil tissé est une parole<br/>transmise à la génération suivante." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Du bogolan malien au kente ghanéen, découvrez comment le textile africain porte en lui des siècles de sagesse, de luttes et de beauté." }} />
            <Link to="/tissus" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "Découvrir les tissus" }} />
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EDITORIAL ══ */}
      <EditorialSection
        accentColor={accent}
        tag="Éditorial - Mémoire et continuité"
        title="Sans mémoire, pas de"
        titleAccent="continuité possible"
        heroImage={IMG.motherDaughter}
        heroImageAlt="Transmission entre générations"
        subtitle="Raconter l'histoire des objets, des styles et des signes est fondamental : c'est le fil invisible qui relie les générations."
        topics={["Importance de l'histoire", "École", "Perpétuation des mémoires", "Vêtement écho du passé", "Mode vs consommation", "Archives textiles", "Oralité"]}
        blocks={[
          {
            type: "image-text",
            image: IMG.grandma,
            imageAlt: "Transmission orale",
            text: "Raconter l'histoire de ces objets, de ces styles et de ces signes est donc fondamental, car sans mémoire il n'y a pas de continuité possible. Si l'école enseigne l'histoire, c'est pour perpétuer les traces du passé et aider chacun à comprendre d'où il vient. Il en va de même pour le vêtement : chaque pièce porte en elle une parcelle du monde qui l'a vue naître, un fragment de civilisation, un souffle de vie collective.",
          },
          {
            type: "quote",
            quote: "Le vêtement participe à cette mission de mémoire. Il est l'écho matériel de ce que furent les sociétés, les luttes, les hiérarchies, les rêves et les révoltes. Une veste des années 60 ne raconte pas la même chose qu'un boubou de cérémonie bamileke - et pourtant, les deux portent en eux la dignité d'un peuple.",
            quoteAuthor: "IPPOO Éditorial",
          },
          {
            type: "full-image",
            image: IMG.weaving,
            imageAlt: "Tissage traditionnel",
            text: "Le tissage traditionnel, de la bande de kente ghanéenne au bogolan malien, incarne la patience et la précision de générations de tisserands.",
          },
          {
            type: "text-image",
            image: IMG.vintage,
            imageAlt: "Archives de mode africaine",
            text: "Sans cette conscience, la mode devient consommation pure ; avec elle, elle redevient culture. Elle permet de relier le passé à l'avenir, et de comprendre que ce que nous portons n'est jamais totalement neutre. Chaque choix vestimentaire est un vote, une déclaration, un positionnement dans le flux de l'histoire humaine. Les musées d'art africain, les collections ethnographiques, les archives textiles des grandes maisons de couture du continent - tous ces lieux témoignent de cette richesse que nous avons la responsabilité de protéger et de transmettre.",
          },
          {
            type: "image-text",
            image: IMG.ceremony,
            imageAlt: "Cérémonie traditionnelle",
            text: "En Afrique, la transmission passe aussi par l'oralité : les proverbes vestimentaires, les noms donnés aux pagnes, les récits associés aux motifs. Chaque pagne porte un nom - &laquo; Mon mari est capable &raquo;, &laquo; L'œil de ma rivale &raquo;, &laquo; Tu sors, je sors &raquo; - et chaque nom raconte une histoire, une dynamique sociale, un rapport de force entre hommes et femmes.",
          },
        ]}
      />

      {/* ══ ARTICLES ══ */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "Articles" }} />
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Lectures recommandées" }} />
            </div>
            <Link to="/blog" className="hidden sm:flex items-center gap-2 uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>
              <span>Tous les articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {articles.map((a, i) => (
              <Link key={i} to={a.link} className="block bg-white border border-black/6 overflow-hidden no-underline">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <ImageWithFallback src={a.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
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
      <ProductsSection seed="transmission" count={8} title="Shopping héritage" subtitle="Sélection transmission &amp; mémoire" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.festival} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <BookOpen size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Ce que nous portons<br/>n'est jamais neutre." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque vêtement est un vote, une déclaration, un positionnement dans le flux de l'histoire humaine. Explorez les autres dimensions de la mode comme mémoire vivante." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/representation" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  <span dangerouslySetInnerHTML={{ __html: "Représentation" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/mouvements" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Mouvements <ArrowRight size={14} />
                </Link>
                <Link to="/cultures" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Cultures <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
