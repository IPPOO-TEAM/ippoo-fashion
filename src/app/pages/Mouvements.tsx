import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Flag, Megaphone, Users, ShieldCheck, Shirt, Palette } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1591115765373-5207764f72e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvdGVzdCUyMG1hcmNoJTIwY29sb3JmdWwlMjB1bml0eXxlbnwxfHx8fDE3NzQxMTM0Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const themes = [
  { icon: Flag, title: "&Eacute;lections & campagnes", desc: "Les couleurs partisanes, les t-shirts &agrave; l'effigie des candidats, les pagnes imprim&eacute;s &agrave; message : le v&ecirc;tement orchestre la visibilit&eacute; politique dans l'espace public africain." },
  { icon: Megaphone, title: "Mouvements militants", desc: "Du poing lev&eacute; au tissu imprim&eacute;, les combats sociaux ont toujours trouv&eacute; dans le textile un alli&eacute; puissant pour f&eacute;d&eacute;rer, mobiliser et rendre visible l'invisible." },
  { icon: Users, title: "Rassemblements communautaires", desc: "Les tenues c&eacute;r&eacute;monielles, les uniformes d'associations, les coordinations vestimentaires lors des fun&eacute;railles ou des f&ecirc;tes incarnent la coh&eacute;sion du groupe." },
  { icon: ShieldCheck, title: "Uniformes scolaires", desc: "Bien plus qu'une contrainte, l'uniforme scolaire cr&eacute;e un sentiment d'appartenance, att&eacute;nue les in&eacute;galit&eacute;s visibles et fa&ccedil;onne la discipline collective." },
  { icon: Shirt, title: "Mode contestataire", desc: "Punk, streetwear engag&eacute;, mode activiste : quand le style refuse les conventions et transforme l'apparence en tribune politique." },
  { icon: Palette, title: "Communication visuelle", desc: "Logos, couleurs, motifs, accessoires : l'industrie de la communication emprunte au v&ecirc;tement ses codes pour toucher les masses et ancrer les messages." },
];

const articles = [
  {
    title: "Comment les pagnes de campagne racontent l'Afrique politique",
    cat: "D&eacute;cryptage",
    image: "https://images.unsplash.com/photo-1760681556225-35f9e030b6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFya2V0cGxhY2UlMjBmYWJyaWMlMjB0ZXh0aWxlJTIwc3RhbGx8ZW58MXx8fHwxNzc0MzAxMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "8 min",
  },
  {
    title: "Le t-shirt militant : de Che Guevara aux mouvements panafricains",
    cat: "Histoire",
    image: "https://images.unsplash.com/photo-1594415156062-d29a03876c09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGFjdGl2aXN0JTIwZmlzdCUyMHJhaXNlZCUyMHJhbGx5JTIwcG93ZXJ8ZW58MXx8fHwxNzc0MzAxMTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "12 min",
  },
  {
    title: "L'uniforme scolaire en Afrique : discipline, identit&eacute; et appartenance",
    cat: "Soci&eacute;t&eacute;",
    image: "https://images.unsplash.com/photo-1772562179599-f4137b8f18ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjB1bmlmb3JtJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc3NDMwMTExOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "6 min",
  },
  {
    title: "Streetwear et activisme : quand la rue devient manifeste",
    cat: "Tendances",
    image: "https://images.unsplash.com/photo-1767036840849-4e8f68fa58ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBzdHJlZXR3ZWFyJTIwdXJiYW4lMjBmYXNoaW9uJTIwYmxhY2t8ZW58MXx8fHwxNzc0MzAwMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    time: "10 min",
  },
];

export function Mouvements() {
  return (
    <div>
      <EditableSection pageId="mouvements" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Mouvements</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={heroImg} alt="Mouvements" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="px-3 py-1.5 bg-[#D4523A] text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Mouvements</span>
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              Le v&ecirc;tement comme <span className="text-[#E8A830]">support de message</span>
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }}>
              De la publicit&eacute; aux mouvements sociaux, le v&ecirc;tement est un vecteur d'identit&eacute;, d'engagement et de communication collective. Chaque tissu porte une parole, chaque couleur incarne une cause.
            </p>
          </motion.div>
        </div>
      </section>

      {/* THEME CARDS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em] text-[#D4523A]" style={{ fontSize: "10px", fontWeight: 700 }}>Th&eacute;matiques</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Six dimensions du v&ecirc;tement engag&eacute;
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {themes.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-[#FAF8F5] border border-black/5 p-6 hover:border-[#D4523A]/20 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-full bg-[#D4523A]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4523A]/20 transition-colors">
                    <Icon size={20} className="text-[#D4523A]" />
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
        accentColor="#D4523A"
        tag="&Eacute;ditorial &mdash; Mode et engagement"
        title="Quand le v&ecirc;tement devient"
        titleAccent="tribune, manifeste et cri collectif"
        heroImage="https://images.unsplash.com/photo-1604325359319-a4acb8e74c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcHJvdGVzdCUyMG1hcmNoJTIwdW5pdHklMjBzb2xpZGFyaXR5fGVufDF8fHx8MTc3NDMwMDI5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Solidarit&eacute; et unit&eacute;"
        subtitle="De la place publique aux d&eacute;fil&eacute;s de rue, le tissu a toujours &eacute;t&eacute; le premier support des revendications populaires."
        topics={["Publicit&eacute;", "Mouvements militants", "Campagnes publiques", "&Eacute;lections", "Uniformes scolaires", "Mode identitaire", "Communication visuelle", "Pagne politique"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1760681556225-35f9e030b6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFya2V0cGxhY2UlMjBmYWJyaWMlMjB0ZXh0aWxlJTIwc3RhbGx8ZW58MXx8fHwxNzc0MzAxMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "March&eacute; de tissus africains",
            text: "Le v&ecirc;tement joue un r&ocirc;le majeur dans la publicit&eacute;, la diffusion des id&eacute;es, la vulgarisation des messages et l'identification collective. Aucun grand moment social, politique ou culturel ne se d&eacute;roule v&eacute;ritablement sans musique ni sans signe vestimentaire. En Afrique, les pagnes imprim&eacute;s &agrave; l'effigie des candidats lors des &eacute;lections t&eacute;moignent de cette r&eacute;alit&eacute; avec une force particuli&egrave;re : le textile devient tract, le corps devient panneau d'affichage, et la rue tout enti&egrave;re se transforme en sc&egrave;ne de communication politique.",
          },
          {
            type: "quote",
            quote: "Un t-shirt, une couleur, un uniforme, un imprim&eacute;, un accessoire, une coiffure ou un symbole graphique permettent d'identifier un groupe, une cause, une &eacute;cole, un candidat, une appartenance ou une revendication. Le v&ecirc;tement ne parle pas : il proclame.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1772562179599-f4137b8f18ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjB1bmlmb3JtJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc3NDMwMTExOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "&Eacute;l&egrave;ves en uniforme",
            text: "La mode, en ce sens, ne se limite pas au pr&ecirc;t &agrave; porter de luxe ni &agrave; l'apparence individuelle : elle inclut tout ce qui met en sc&egrave;ne l'identit&eacute; dans l'espace public. Les uniformes scolaires, par exemple, traduisent une logique d'appartenance, de discipline et de reconnaissance collective. Ils att&eacute;nuent les diff&eacute;rences socio-&eacute;conomiques visibles et cr&eacute;ent, le temps de l'&eacute;cole, un sentiment d'&eacute;galit&eacute; symbolique.",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1594415156062-d29a03876c09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGFjdGl2aXN0JTIwZmlzdCUyMHJhaXNlZCUyMHJhbGx5JTIwcG93ZXJ8ZW58MXx8fHwxNzc0MzAxMTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Poing lev&eacute;, r&eacute;sistance",
            text: "Du poing lev&eacute; au brassard de couleur, chaque geste vestimentaire militant porte en lui la m&eacute;moire des luttes pass&eacute;es et l'espoir des combats &agrave; venir.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1588538861226-e39cd50040ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZGFuY2VyJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMG1vdmVtZW50fGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Danse traditionnelle",
            text: "Dans les rassemblements communautaires &mdash; fun&eacute;railles royales, f&ecirc;tes de g&eacute;n&eacute;ration, c&eacute;r&eacute;monies initiatiques &mdash; la coordination vestimentaire n'est jamais accidentelle. Elle signale l'unit&eacute; du groupe, la solennit&eacute; de l'instant, et la continuit&eacute; d'une tradition que chaque g&eacute;n&eacute;ration a la responsabilit&eacute; de transmettre. Le corps par&eacute; devient alors le porte-parole d'une communaut&eacute; tout enti&egrave;re.",
          },
        ]}
      />

      {/* ARTICLES */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="uppercase tracking-[0.2em] text-[#D4523A] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Articles</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
                Lectures recommand&eacute;es
              </h2>
            </div>
            <Link to="/mode" className="hidden sm:flex items-center gap-2 text-[#D4523A] hover:gap-3 transition-all" style={{ fontSize: "10px", fontWeight: 700 }}>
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
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#D4523A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                </div>
                <div className="p-5">
                  <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#D4523A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: a.time + " de lecture" }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductsSection seed="mouvements" count={8} title="Shopping engag&eacute;" subtitle="S&eacute;lection Mouvements" accentColor="#D4523A" />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Flag size={24} className="text-[#D4523A] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>
            La mode est un langage. Apprenez &agrave; le d&eacute;chiffrer.
          </h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Explorez nos autres rubriques &eacute;ditoriales et d&eacute;couvrez comment le v&ecirc;tement raconte l'Histoire.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/cultures" className="inline-flex items-center gap-2 bg-[#D4523A] text-white px-6 py-3 hover:opacity-90 transition-opacity uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Cultures <ArrowRight size={14} />
            </Link>
            <Link to="/representation" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Repr&eacute;sentation <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
