import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Monitor, Scissors, Crown, Megaphone, Tv } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwaGFpciUyMHBvd2VyZnVsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MTEzNDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const themes = [
  { icon: Monitor, title: "M&eacute;dias & image", desc: "L'industrie de l'image a longtemps impos&eacute; des canons de beaut&eacute; excluants. Les m&eacute;dias mainstream ont valoris&eacute; certains corps, certaines textures de cheveux, certaines silhouettes, rejetant tout ce qui ne correspondait pas au mod&egrave;le occidental." },
  { icon: Scissors, title: "Cheveux afro", desc: "Bien plus qu'une tendance esth&eacute;tique : une affirmation politique, une revendication de dignit&eacute; et de beaut&eacute; qui a travers&eacute; les d&eacute;cennies, du mouvement Black Power aux naturelles d'aujourd'hui." },
  { icon: Crown, title: "Figures embl&eacute;matiques", desc: "Angela Davis, Miriam Makeba, Nina Simone, Lupita Nyong'o : des ic&ocirc;nes o&ugrave; le corps, la coiffure et le style deviennent des manifestes d'identit&eacute; et de fiert&eacute;." },
  { icon: Megaphone, title: "R&eacute;appropriation", desc: "Contester les normes esth&eacute;tiques impos&eacute;es et r&eacute;habiliter la beaut&eacute; dans sa diversit&eacute;. Cr&eacute;er de nouvelles r&eacute;f&eacute;rences, inventer d'autres imaginaires." },
  { icon: Tv, title: "Repr&eacute;sentation m&eacute;diatique", desc: "Le cin&eacute;ma, la publicit&eacute;, les magazines de mode : des espaces de visibilit&eacute; o&ugrave; la pr&eacute;sence ou l'absence des corps noirs raconte une histoire politique." },
];

const articles = [
  {
    title: "Angela Davis, Miriam Makeba : quand la coiffure devient manifeste politique",
    cat: "Ic&ocirc;nes",
    image: "https://images.unsplash.com/photo-1713845784494-33f5d1f96d25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYWZybyUyMGhhaXIlMjBwb3dlcmZ1bHxlbnwxfHx8fDE3NzQzMDAyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "15 min",
  },
  {
    title: "La beaut&eacute; noire dans les m&eacute;dias : un si&egrave;cle d'invisibilisation et de reconqu&ecirc;te",
    cat: "M&eacute;dias",
    image: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBydW53YXklMjBtb2RlbCUyMHdhbGtpbmd8ZW58MXx8fHwxNzc0MzAxMTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "12 min",
  },
  {
    title: "D&eacute;frisage, locks, tresses : politique capillaire en Afrique et dans la diaspora",
    cat: "Cheveux",
    image: "https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyc3R5bGUlMjBiZWF1dHklMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "10 min",
  },
  {
    title: "Les podiums africains qui changent les r&egrave;gles du jeu",
    cat: "Mode",
    image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHdheCUyMHByaW50JTIwZHJlc3MlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMDExMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "9 min",
  },
];

export function Representation() {
  return (
    <div>
      <EditableSection pageId="representation" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Repr&eacute;sentation</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={heroImg} alt="Repr&eacute;sentation" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              Repr&eacute;sentation, m&eacute;dias et <span className="text-[#E8A830]">r&eacute;appropriation</span>
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }}>
              Quand la mode entre dans le champ de la conscience, de la contestation et de la r&eacute;habilitation. L'apparence comme territoire politique, le corps comme espace de revendication.
            </p>
          </motion.div>
        </div>
      </section>

      {/* THEME CARDS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Les enjeux de la repr&eacute;sentation
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {themes.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-[#FAF8F5] border border-black/5 p-6 hover:border-[#7C3AED]/20 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mb-4 group-hover:bg-[#7C3AED]/20 transition-colors">
                    <Icon size={20} className="text-[#7C3AED]" />
                  </div>
                  <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: t.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: t.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDITORIAL */}
      <EditorialSection
        accentColor="#7C3AED"
        tag="&Eacute;ditorial &mdash; Conscience et r&eacute;appropriation"
        title="La mode d&eacute;passe la surface : conscience,"
        titleAccent="contestation et r&eacute;habilitation"
        heroImage="https://images.unsplash.com/photo-1713845784494-33f5d1f96d25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYWZybyUyMGhhaXIlMjBwb3dlcmZ1bHxlbnwxfHx8fDE3NzQzMDAyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Puissance et beaut&eacute; afro"
        subtitle="Quand le corps, la coiffure et le style deviennent des manifestes d'identit&eacute; et de fiert&eacute;."
        topics={["M&eacute;dias", "T&eacute;l&eacute;vision", "S&eacute;gr&eacute;gation esth&eacute;tique", "Cheveux afro", "Angela Davis", "R&eacute;appropriation identitaire", "Mode comme affirmation politique", "Beaut&eacute; noire"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBydW53YXklMjBtb2RlbCUyMHdhbGtpbmd8ZW58MXx8fHwxNzc0MzAxMTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "D&eacute;fil&eacute; de mode africain",
            text: "Depuis pr&egrave;s d'un si&egrave;cle, les m&eacute;dias, la t&eacute;l&eacute;vision, l'industrie de l'image et les grandes machines culturelles ont renforc&eacute; le pouvoir du v&ecirc;tement comme marqueur social. Ils ont parfois cr&eacute;&eacute; de nouvelles formes de s&eacute;gr&eacute;gation esth&eacute;tique, en valorisant certains corps, certaines coiffures, certaines textures de cheveux, certaines silhouettes, et en rejetant d'autres. Cette hi&eacute;rarchie visuelle a eu des cons&eacute;quences profondes sur l'estime de soi de millions de femmes et d'hommes noirs &agrave; travers le monde.",
          },
          {
            type: "quote",
            quote: "Les cheveux afro n'ont pas &eacute;t&eacute; seulement une tendance esth&eacute;tique ; ils ont constitu&eacute; une affirmation politique, une mani&egrave;re de revendiquer une identit&eacute; noire dans sa dignit&eacute;, sa beaut&eacute; et sa puissance. Porter un afro, c'&eacute;tait dire au monde : je refuse votre norme, je cr&eacute;e la mienne.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHdheCUyMHByaW50JTIwZHJlc3MlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMDExMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Femme en wax",
            text: "Aujourd'hui, de Lagos &agrave; Dakar, de Johannesburg &agrave; Abidjan, une nouvelle g&eacute;n&eacute;ration de cr&eacute;ateurs impose ses r&egrave;gles et r&eacute;invente la beaut&eacute; africaine.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1604325359319-a4acb8e74c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcHJvdGVzdCUyMG1hcmNoJTIwdW5pdHklMjBzb2xpZGFyaXR5fGVufDF8fHx8MTc3NDMwMDI5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "R&eacute;sistance et fiert&eacute;",
            text: "Des figures comme Angela Davis ont incarn&eacute; cette dimension symbolique o&ugrave; le corps, la coiffure et le style deviennent des manifestes. L&agrave; encore, la mode d&eacute;passe la surface : elle entre dans le champ de la conscience, de la contestation et de la r&eacute;habilitation. Le combat pour la repr&eacute;sentation n'est pas termin&eacute;, mais les victoires s'accumulent : mannequins noirs en couverture des plus grands magazines, designers africains dans les calendriers de la Fashion Week, coiffures naturelles c&eacute;l&eacute;br&eacute;es plut&ocirc;t que stigmatis&eacute;es.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1080&q=80",
            imageAlt: "Tresses et beaut&eacute;",
            text: "La r&eacute;appropriation capillaire est l'un des combats les plus visibles et les plus &eacute;mouvants de cette histoire. Dans les salons de coiffure de Harlem comme de Douala, dans les tutoriels YouTube comme dans les ateliers communautaires, des millions de femmes noires r&eacute;apprennent &agrave; aimer leurs cheveux tels qu'ils sont. Ce geste, en apparence anodin, est en r&eacute;alit&eacute; un acte r&eacute;volutionnaire : il d&eacute;fie des si&egrave;cles de d&eacute;ni, de honte impos&eacute;e et de normes coloniales.",
          },
        ]}
      />

      {/* ARTICLES */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="uppercase tracking-[0.2em] text-[#7C3AED] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Articles</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
                Lectures recommand&eacute;es
              </h2>
            </div>
            <Link to="/cultures" className="hidden sm:flex items-center gap-2 text-[#7C3AED] hover:gap-3 transition-all" style={{ fontSize: "10px", fontWeight: 700 }}>
              <span className="uppercase tracking-[0.12em]">Tous les articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {articles.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 hover:shadow-md transition-all overflow-hidden cursor-pointer">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <ImageWithFallback src={a.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#7C3AED] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                </div>
                <div className="p-5">
                  <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#7C3AED] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: a.time + " de lecture" }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductsSection seed="representation" count={8} title="Shopping fiert&eacute;" subtitle="S&eacute;lection identit&eacute;" accentColor="#7C3AED" />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Crown size={24} className="text-[#7C3AED] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>
            La beaut&eacute; n'a pas de norme. Elle a des histoires.
          </h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Continuez l'exploration avec nos rubriques sur la mode et la th&eacute;rapie, ou les cultures du continent.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/mode-therapie" className="inline-flex items-center gap-2 bg-[#7C3AED] text-white px-6 py-3 hover:opacity-90 transition-opacity uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Mode &amp; Th&eacute;rapie <ArrowRight size={14} />
            </Link>
            <Link to="/cultures" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Cultures <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
