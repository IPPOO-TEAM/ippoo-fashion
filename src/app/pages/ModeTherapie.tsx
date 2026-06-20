import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Heart, Shield, Sparkles, Eye, Flower2, BookOpen, Feather } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ── IMAGES (toutes uniques) ── */
const IMG = {
  hero: "https://images.unsplash.com/photo-1616091216791-a5360b5fc78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtaXJyb3IlMjByZWZsZWN0aW9uJTIwc2VsZiUyMGNhcmV8ZW58MXx8fHwxNzc0MTEzNDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  headwrap: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMGhlYWR3cmFwJTIwY29uZmlkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzI2MjkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  naturalHair: "https://images.unsplash.com/photo-1569016505300-cef63752bebc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwaGFpciUyMHNlbGYlMjBjYXJlJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzc0MzI2MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  textile: "https://images.unsplash.com/photo-1652355008626-22da23215341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGV4dGlsZSUyMHRyYWRpdGlvbmFsJTIwd2VhdmluZyUyMGZhYnJpY3xlbnwxfHx8fDE3NzQzMjYyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  journal: "https://images.unsplash.com/photo-1602335504052-9074521c4b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGpvdXJuYWwlMjB3cml0aW5nJTIwcmVmbGVjdGlvbiUyMHF1aWV0JTIwbW9tZW50fGVufDF8fHx8MTc3NDMyNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  meditation: "https://images.unsplash.com/photo-1623722583569-1dc4829d48c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBtZWRpdGF0aW9uJTIwcGVhY2VmdWwlMjBzdW5saWdodHxlbnwxfHx8fDE3NzQzMjYyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegant: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBjb25maWRlbnQlMjB3YWxraW5nfGVufDF8fHx8MTc3NDMyNjI5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wardrobe: "https://images.unsplash.com/photo-1759772238511-61d666754843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNob29zaW5nJTIwY2xvdGhlcyUyMHdhcmRyb2JlJTIwbW9ybmluZyUyMHJpdHVhbHxlbnwxfHx8fDE3NzQzMjYyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  afroHair: "https://images.unsplash.com/photo-1713845784494-33f5d1f96d25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYWZybyUyMGhhaXIlMjBwb3dlcmZ1bHxlbnwxfHx8fDE3NzQzMDAyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bodyArt: "https://images.unsplash.com/photo-1749400676697-128c88cbea09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJpYmFsJTIwc2NhcmlmaWNhdGlvbiUyMGJvZHklMjBhcnR8ZW58MXx8fHwxNzc0MzAwMjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  braids: "https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyc3R5bGUlMjBiZWF1dHklMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  selfCare: "https://images.unsplash.com/photo-1614930372822-e21fe5daeecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBtaXJyb3IlMjBzZWxmJTIwY2FyZSUyMHJlZmxlY3Rpb24lMjBiZWF1dHl8ZW58MXx8fHwxNzc0MzAwMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  yogaPeace: "https://images.unsplash.com/photo-1640797881028-707994ea430b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIweW9nYSUyMEFmcmljYW4lMjB3b21hbiUyMHBlYWNlZnVsJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzc0MzAxMTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#9333EA";

const aspects = [
  { icon: Shield, title: "Le style comme armure", desc: "Se vêtir pour se protéger du regard de l'autre, construire une façade derrière laquelle on ose exister, reprendre le contrôle de son image.", image: IMG.headwrap },
  { icon: Heart, title: "Mode et guérison", desc: "L'apparence comme outil de réparation : choisir une tenue après un deuil, un traumatisme ou une maladie, c'est parfois le premier geste de reconstruction.", image: IMG.elegant },
  { icon: Eye, title: "Traduire l'intérieur", desc: "Quand l'apparence devient le reflet d'un vécu intime longtemps tu. Le noir porté en période de deuil, les couleurs vives comme acte de résilience.", image: IMG.textile },
  { icon: Sparkles, title: "Vulnérabilité en présence", desc: "Transformer sa fragilité en force visible. L'ornementation du corps - tatouages, piercings, coiffures audacieuses - comme déclaration d'existence.", image: IMG.bodyArt },
  { icon: Flower2, title: "Rituel de soin", desc: "Se préparer, choisir un tissu, nouer un foulard : ces gestes répétés chaque matin deviennent des rituels d'ancrage, de présence à soi-même.", image: IMG.wardrobe },
  { icon: Feather, title: "Liberté d'être", desc: "Le vêtement comme espace de liberté. Oser porter ce qui nous ressemble plutôt que ce qui rassure les autres. La mode comme territoire de vérité.", image: IMG.naturalHair },
];

const articles = [
  {
    title: "Se vêtir après un deuil : le textile comme premier geste de reconstruction",
    cat: "Intimité",
    image: IMG.journal,
    time: "10 min",
    link: "/mode-therapie",
  },
  {
    title: "Scarifications et tatouages : quand la peau raconte ce que la bouche tait",
    cat: "Mémoire du corps",
    image: IMG.bodyArt,
    time: "14 min",
    link: "/mode-therapie",
  },
  {
    title: "Coiffures naturelles et estime de soi : le retour aux racines",
    cat: "Bien-être",
    image: IMG.braids,
    time: "8 min",
    link: "/mode-therapie",
  },
  {
    title: "Le rituel du matin : quand choisir sa tenue devient un acte de présence",
    cat: "Rituel",
    image: IMG.wardrobe,
    time: "7 min",
    link: "/mode-therapie",
  },
];

export function ModeTherapie() {
  return (
    <div>
      <EditableSection pageId="mode-therapie" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Mode, intimité &amp; thérapie</span>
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
              <span dangerouslySetInnerHTML={{ __html: "Mode, intimité et " }} />
              <span style={{ color: "#E8A830" }} dangerouslySetInnerHTML={{ __html: "thérapie" }} />
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Quand se vêtir devient un acte de réparation, de protection et de reconquête de soi. La mode comme médiation entre la douleur intérieure et la présence au monde." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/beaute" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span dangerouslySetInnerHTML={{ __html: "Explorer la beauté intérieure" }} />
                <ArrowRight size={14} />
              </Link>
              <Link to="/zen" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span dangerouslySetInnerHTML={{ __html: "Espace Zen" }} />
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
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "Voyage visuel" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Chaque image raconte une émotion" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "La mode thérapeutique se vit à travers les gestes, les textures, les couleurs. Laissez-vous porter." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.headwrap, label: "Force et couleur", aspect: "aspect-[3/4]" },
              { src: IMG.meditation, label: "Paix intérieure", aspect: "aspect-square" },
              { src: IMG.textile, label: "Tissu ancestral", aspect: "aspect-[3/4]" },
              { src: IMG.wardrobe, label: "Rituel du matin", aspect: "aspect-square" },
              { src: IMG.naturalHair, label: "Beauté naturelle", aspect: "aspect-square" },
              { src: IMG.journal, label: "Réflexion intime", aspect: "aspect-[3/4]" },
              { src: IMG.elegant, label: "Élégance affirmée", aspect: "aspect-square" },
              { src: IMG.braids, label: "Héritage capillaire", aspect: "aspect-[3/4]" },
            ].map((item, i) => (
              <div key={i} className={`relative overflow-hidden ${item.aspect}`}>
                <ImageWithFallback src={item.src} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SLOGAN INTERLUDE ══ */}
      <section style={{ backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; Le vêtement ne masque pas la blessure.<br/>Il la porte avec dignité. &raquo;" }} />
          
        </div>
      </section>

      {/* ══ ASPECT CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Six facettes du vêtement intime" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Parce que la mode touche à l'intime, au sacré, au silence et à la résilience." }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {aspects.map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className="bg-[#FAF8F5] border border-black/5 overflow-hidden">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <ImageWithFallback src={a.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: a.desc }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HERO IMAGE MID ══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "360px" }}>
        <ImageWithFallback src={IMG.selfCare} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Votre style est votre voix.<br/>Faites-le résonner." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Chaque choix vestimentaire est une déclaration. Explorez nos rubriques pour trouver les mots que vos vêtements portent déjà." }} />
            <Link to="/mode" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "Découvrir la rubrique Mode" }} />
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EDITORIAL ══ */}
      <EditorialSection
        accentColor={accent}
        tag="Éditorial - L'intime et le visible"
        title="Quand la mode devient"
        titleAccent="médiation entre souffrance et expression"
        heroImage={IMG.afroHair}
        heroImageAlt="Puissance et beauté naturelle"
        subtitle="Le style comme armure, comme cri silencieux, comme scène portative, un moyen de transformer la vulnérabilité en présence."
        topics={["Mode comme protection", "Mode comme thérapie", "Mal-être", "Apparence et vécu intérieur", "Style comme armure", "Tatouages", "Scarifications", "Coiffures"]}
        blocks={[
          {
            type: "image-text",
            image: IMG.meditation,
            imageAlt: "Méditation et paix",
            text: "Il faut comprendre que la mode peut avoir une fonction profondément intime, voire thérapeutique. Pour certaines personnes, se vêtir d'une certaine manière, se tatouer, se scarifier, porter certains accessoires, adopter une coupe de cheveux ou un style particulier, ce n'est pas seulement suivre une tendance : c'est se protéger, se raconter, se réparer, s'assumer ou rendre visible un mal-être longtemps tu. Le choix d'une robe colorée un jour de pluie intérieure, d'un turban majestueux quand le monde s'effondre, d'un bijou hérité quand on cherche un ancrage - ces gestes ne sont jamais anodins.",
          },
          {
            type: "quote",
            quote: "Le style devient alors une armure, un cri silencieux, une scène portative, un moyen de trouver la force d'exister devant les autres. Il ne masque pas la blessure : il la porte avec dignité.",
            quoteAuthor: "IPPOO Éditorial",
          },
          {
            type: "full-image",
            image: IMG.yogaPeace,
            imageAlt: "Paix intérieure",
            text: "Se préparer chaque matin, choisir un tissu, nouer un foulard : ces gestes répétés deviennent des rituels d'ancrage, de présence à soi-même.",
          },
          {
            type: "text-image",
            image: IMG.bodyArt,
            imageAlt: "Art corporel et mémoire",
            text: "Le tatouage, les scarifications, les coiffures et les ornements corporels appartiennent à cette même logique de mémoire et d'identification. Depuis des siècles, ils servent à distinguer les peuples, les lignages, les classes, les initiations, les appartenances spirituelles ou géographiques. Ils racontent une origine, un rang, une fonction, une blessure ou une fidélité. Chaque marque est un mot gravé dans la chair, une phrase que le temps ne peut effacer.",
          },
          {
            type: "image-text",
            image: IMG.braids,
            imageAlt: "Tresses africaines",
            text: "Les coiffures naturelles, en particulier, constituent un territoire de reconquête de soi. Après des décennies de défrisage imposé par des normes eurocentriques de beauté, le retour aux tresses, aux locks, aux afros et aux coiffures traditionnelles représente bien plus qu'un choix esthétique : c'est un acte de libération, une façon de dire &laquo; je suis entière, telle que je suis &raquo;.",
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
            <Link to="/blog" className="inline-flex items-center gap-1 uppercase tracking-[0.12em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>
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
      <ProductsSection seed="therapie" count={8} title="Shopping bien-être" subtitle="Sélection soin &amp; intimité" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.headwrap} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <Heart size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Se vêtir, c'est aussi<br/>prendre soin de soi." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "La mode touche à l'intime, au sacré, au silence. Découvrez nos rubriques connexes et laissez votre style exprimer qui vous êtes vraiment." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/transmission" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  Transmission <ArrowRight size={14} />
                </Link>
                <Link to="/beaute" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  <span dangerouslySetInnerHTML={{ __html: "Beauté" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/zen" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Zen <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
