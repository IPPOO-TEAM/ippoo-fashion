import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Crown, BookOpen, Gem, Camera, ShoppingBag, Sparkles } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const IMG = {
  hero: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBkb3dyeSUyMGNlcmVtb255JTIwY29sb3JmdWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc0MzA0OTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  headwrap: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwR2hhbmElMjBwYXR0ZXJuJTIwdHJhZGl0aW9uYWwlMjB3ZWF2ZXxlbnwxfHx8fDE3NzQzMzA4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fabricMarket: "https://images.unsplash.com/photo-1660733101161-a3bc6e134f48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMEFmcmljYW4lMjBmYWJyaWMlMjBtYXJrZXQlMjB3YXglMjBwcmludCUyMHJvbGxzfGVufDF8fHx8MTc3NDMwNjAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  weaving: "https://images.unsplash.com/photo-1688240817677-d28b8e232dd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGV4dGlsZSUyMHdlYXZpbmclMjBsb29tJTIwYXJ0aXNhbiUyMGhhbmRjcmFmdHxlbnwxfHx8fDE3NzQzMzA4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1770283554256-51153d2c6f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBib2xkJTIwamV3ZWxyeSUyMGdvbGQlMjBuZWNrbGFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMwNjAwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  loomArtisan: "https://images.unsplash.com/photo-1743404025748-31f5d74a8702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGV4dGlsZSUyMHdlYXZpbmclMjBsb29tJTIwYXJ0aXNhbiUyMHRyYWRpdGlvbnxlbnwxfHx8fDE3NzQzMDYwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dowry: "https://images.unsplash.com/photo-1633099796240-fdf8d8de6b17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZG93cnklMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsJTIwZ2lmdHMlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzc0MzMwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  queen: "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGhlYWR3cmFwJTIwcmVnYWwlMjBxdWVlbnxlbnwxfHx8fDE3NzQzMzA4Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beads: "https://images.unsplash.com/photo-1768102365643-2afa10b70f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYmVhZHMlMjBqZXdlbHJ5JTIwY293cmllJTIwc2hlbGxzJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzc0MzMwODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fabricRolls: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMEFmcmljYW4lMjBmYWJyaWMlMjByb2xscyUyMG1hcmtldCUyMGRpc3BsYXl8ZW58MXx8fHwxNzc0MzMwODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  weddingGroup: "https://images.unsplash.com/photo-1703883635743-79cc07b2208d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMGNlbGVicmF0aW9uJTIwZ3JvdXAlMjB0cmFkaXRpb25hbCUyMGF0dGlyZXxlbnwxfHx8fDE3NzQzMzA4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#E8A830";

const features = [
  { icon: Crown, title: "Chaque culture, chaque tenue", desc: "B&eacute;t&eacute;, Bamilek&eacute;, Wolof, Yoruba, Luba, Swahili... Un catalogue class&eacute; par r&eacute;gion, ethnie, type de c&eacute;r&eacute;monie et usage.", image: IMG.headwrap },
  { icon: Gem, title: "La dot, c'est sacr&eacute;", desc: "Espace d&eacute;di&eacute; avec accessoires symboliques, explications culturelles et guides pratiques pour que tout soit parfait.", image: IMG.dowry },
  { icon: BookOpen, title: "Comprendre pour mieux porter", desc: "Pourquoi cette couleur ? Pourquoi ce tissu ? Nos articles et vid&eacute;os vous aident &agrave; comprendre l'h&eacute;ritage que vous portez.", image: IMG.loomArtisan },
  { icon: ShoppingBag, title: "Commandez pour toute la famille", desc: "Les c&eacute;r&eacute;monies, c'est rarement individuel. Commande de groupe avec tailles personnalis&eacute;es pour chaque membre.", image: IMG.weddingGroup },
  { icon: Camera, title: "Les d&eacute;tails qui comptent", desc: "Perles, cauris, bracelets de cheville, coiffes... Chaque accessoire a son r&ocirc;le. Notre catalogue montre quoi associer et pourquoi.", image: IMG.beads },
  { icon: Sparkles, title: "Visualisez avant la c&eacute;r&eacute;monie", desc: "Pr&eacute;visualisation sur photo ou avatar pour valider votre choix sereinement avant de commander.", image: IMG.queen },
];

export function TraditionsDot() {
  return (
    <div>
      <EditableSection pageId="traditions-dot" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Traditions, dot &amp; tenues culturelles" }} />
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
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }}>Traditions</span>
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              <span dangerouslySetInnerHTML={{ __html: "Vos racines m&eacute;ritent " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "d'&ecirc;tre port&eacute;es avec fiert&eacute;." }} />
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Le jour de votre dot, de votre mariage coutumier, d'un bapt&ecirc;me ou d'une c&eacute;r&eacute;monie de famille, vous ne portez pas juste un v&ecirc;tement. Vous portez une histoire, un h&eacute;ritage, un message." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/evenementiel" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span dangerouslySetInnerHTML={{ __html: "&Eacute;v&eacute;nementiel" }} />
                <ArrowRight size={14} />
              </Link>
              <Link to="/mariages" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>Mariages</span>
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
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "H&eacute;ritage vivant" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Porter sa culture, avancer la t&ecirc;te haute" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque tenue traditionnelle porte en elle des si&egrave;cles de savoir-faire, de symbolique et de beaut&eacute;." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.headwrap, label: "Kente ghan&eacute;en", aspect: "aspect-[3/4]" },
              { src: IMG.dowry, label: "C&eacute;r&eacute;monie de dot", aspect: "aspect-square" },
              { src: IMG.queen, label: "Reine d'un jour", aspect: "aspect-[3/4]" },
              { src: IMG.beads, label: "Perles &amp; cauris", aspect: "aspect-square" },
              { src: IMG.weaving, label: "Tissage artisanal", aspect: "aspect-square" },
              { src: IMG.fabricRolls, label: "Tissus d'exception", aspect: "aspect-[3/4]" },
              { src: IMG.jewelry, label: "Bijoux symboliques", aspect: "aspect-square" },
              { src: IMG.weddingGroup, label: "Famille coordonn&eacute;e", aspect: "aspect-[3/4]" },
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
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; Porter sa culture, ce n'est pas regarder en arri&egrave;re.<br/>C'est montrer d'o&ugrave; l'on vient<br/>en avan&ccedil;ant la t&ecirc;te haute. &raquo;" }} />
          <p className="mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>IPPOO FASHION</p>
        </div>
      </section>

      {/* ══ FEATURE CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Notre approche</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Six piliers pour honorer vos traditions" }} />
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
        <ImageWithFallback src={IMG.fabricMarket} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Chaque rouleau de tissu<br/>porte des si&egrave;cles de savoir-faire." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Wax, bazin, kente, bogolan, indigo... Chaque textile africain est une &oelig;uvre d'art &agrave; part enti&egrave;re, tiss&eacute;e et teinte selon des techniques ancestrales." }} />
            <Link to="/tissus" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir nos Tissus" }} />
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
              <span dangerouslySetInnerHTML={{ __html: "Vos racines m&eacute;ritent " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "d'&ecirc;tre port&eacute;es avec fiert&eacute;." }} />
            </h2>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.queen} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Quand vous enfilez votre tenue traditionnelle, quelque chose change en vous. Vous vous tenez plus droit(e), votre regard porte plus loin, votre pr&eacute;sence s'impose. Ce n'est pas juste un tissu, c'est une armure de fiert&eacute;. Chez IPPOO FASHION, nous avons cr&eacute;&eacute; cet espace pour que chaque culture, chaque tradition, chaque c&eacute;r&eacute;monie trouve la tenue qu'elle m&eacute;rite." }} />
            </div>
          </div>

          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; Porter sa culture, ce n'est pas regarder en arri&egrave;re. C'est montrer d'o&ugrave; l'on vient en avan&ccedil;ant la t&ecirc;te haute. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&mdash; L'&eacute;quipe IPPOO FASHION" }} />
          </div>

          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.weaving} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Derri&egrave;re chaque tenue traditionnelle, il y a des mains : celles de tisserands, de teinturiers, de couturi&egrave;res qui transmettent un savoir ancestral." }} />
            </div>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="lg:order-2">
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.loomArtisan} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:order-1">
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "En choisissant vos tenues c&eacute;r&eacute;monielles sur IPPOO FASHION, vous soutenez aussi cet &eacute;cosyst&egrave;me de cr&eacute;ateurs et d'artisans qui font vivre nos cultures. Nous mettons en lumi&egrave;re leur travail, leurs histoires et leur art, parce que c'est en les soutenant qu'on garde nos traditions vivantes." }} />
            </div>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.jewelry} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Les bijoux, les coiffes, les perles et les accessoires symboliques ne sont pas de simples ornements. Ils portent des significations profondes : le statut, l'appartenance, la b&eacute;n&eacute;diction ou la protection. Notre catalogue d'accessoires traditionnels vous explique le r&ocirc;le de chaque pi&egrave;ce et vous aide &agrave; composer un ensemble compl&egrave;tement authentique." }} />
            </div>
          </div>

          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; Votre prochaine c&eacute;r&eacute;monie sera inoubliable. Et votre tenue sera &agrave; la hauteur de ce moment. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "&mdash; IPPOO FASHION" }} />
          </div>
        </div>
      </section>

      {/* ══ MODULES ══ */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Ressources</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>
              Les modules de cette section
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Tenues Traditionnelles", items: ["Catalogue par r&eacute;gion, ethnie et c&eacute;r&eacute;monie", "Fiches d&eacute;taill&eacute;es avec histoire et symbolique", "Galeries photos et vid&eacute;os immersives"] },
              { title: "Dot &amp; C&eacute;r&eacute;monies", items: ["Espace d&eacute;di&eacute; aux tenues de dot", "Accessoires symboliques expliqu&eacute;s", "Guides pratiques par culture", "Commandes de groupe int&eacute;gr&eacute;es"] },
              { title: "Contenus pour Comprendre", items: ["Articles sur les h&eacute;ritages vestimentaires", "Tutoriels vid&eacute;o par culture", "Moodboards par r&eacute;gion et c&eacute;r&eacute;monie"] },
            ].map((m, i) => (
              <div key={i} className="bg-[#FAF8F5] border border-black/5 p-5">
                <h4 className="text-[#1A1A1A] m-0 mb-3" style={{ fontSize: "14px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: m.title }} />
                <ul className="m-0 p-0 list-none space-y-1.5">
                  {m.items.map((it, j) => (
                    <li key={j} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      <span style={{ color: accent, marginTop: "2px" }}>&bull;</span>
                      <span dangerouslySetInnerHTML={{ __html: it }} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS ══ */}
      <ProductsSection seed="traditions" count={8} title="Pi&egrave;ces traditionnelles" subtitle="Pour honorer vos racines" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.dowry} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <Crown size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Vos traditions m&eacute;ritent<br/>les plus belles tenues." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;parez votre c&eacute;r&eacute;monie avec nos outils d&eacute;di&eacute;s. D&eacute;couvrez aussi nos espaces &eacute;v&eacute;nementiel et mariages." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/evenementiel" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  <span dangerouslySetInnerHTML={{ __html: "&Eacute;v&eacute;nementiel" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/mariages" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Mariages <ArrowRight size={14} />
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
