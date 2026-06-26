import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Heart, Clock, Eye, Sparkles, Droplets, Wind, Flower2 } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1638901549491-26b7dd3dba23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlcyUyMGdvbGQlMjBhbWJlciUyMGZyYWdyYW5jZSUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzczODI4NDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const familles = [
  { nom: "Orientales & Ambrées", desc: "Vanille, ambre, musc, bois de santal. Des parfums enveloppants et sensuels, id\u00e9aux pour le soir et les moments intimes.", teintes: ["#92400E", "#D4B68A", "#B86B5A"], icon: Sparkles, occasion: "Soir\u00e9e, rendez-vous, hiver", signature: "Myst\u00e8re, chaleur, profondeur" },
  { nom: "Florales Intenses", desc: "Rose, jasmin, tubéreuse, pivoine. Des fleurs puissantes qui marquent la présence sans être envahissantes.", teintes: ["#D4568A", "#8B2252", "#F5D0C5"], icon: Flower2, occasion: "Printemps, mariage, brunch", signature: "F\u00e9minit\u00e9, romance, \u00e9l\u00e9gance" },
  { nom: "Bois\u00e9es & \u00c9pic\u00e9es", desc: "C\u00e8dre, v\u00e9tiver, poivre, cardamome. Des notes qui affirment le caract\u00e8re et cr\u00e9ent une aura d'autorit\u00e9.", teintes: ["#1A1A1A", "#6B4A8A", "#2F4F4F"], icon: Sparkles, occasion: "Bureau, conf\u00e9rence, automne", signature: "Caract\u00e8re, assurance, force" },
  { nom: "Fra\u00eeches & Agrumes", desc: "Bergamote, citron, n\u00e9roli, mandarine. La l\u00e9g\u00e8ret\u00e9 lumineuse pour une s\u00e9duction solaire et d\u00e9contract\u00e9e.", teintes: ["#10B981", "#FDE68A", "#A7F3D0"], icon: Wind, occasion: "\u00c9t\u00e9, journ\u00e9e, sport chic", signature: "\u00c9nergie, fra\u00eecheur, vitalit\u00e9" },
];

const applicationGuide = [
  { zone: "Poignets", pourquoi: "Zone de pulsation qui diffuse le parfum en continu. Ne pas frotter apr\u00e8s application.", icon: "💫" },
  { zone: "Cou & Nuque", pourquoi: "La chaleur naturelle du cou projette les notes dans le sillage. Zone cl\u00e9 de la s\u00e9duction.", icon: "✨" },
  { zone: "Derri\u00e8re les oreilles", pourquoi: "Zone intime que l'on d\u00e9couvre en se rapprochant. Id\u00e9al pour les moments proches.", icon: "🌟" },
  { zone: "Int\u00e9rieur des coudes", pourquoi: "Zone chaude et mobile qui lib\u00e8re les notes au fil des gestes.", icon: "💎" },
  { zone: "Cheveux (brume)", pourquoi: "Les cheveux captent et diffusent le parfum en mouvement. Utiliser une brume d\u00e9di\u00e9e.", icon: "🌸" },
];

const regles = [
  { num: "01", titre: "Moins c'est plus", texte: "2 \u00e0 3 pulsations suffisent. Un parfum doit se d\u00e9couvrir, pas s'imposer." },
  { num: "02", titre: "Ne pas frotter", texte: "Frotter les poignets brise les mol\u00e9cules. Laisser s\u00e9cher naturellement." },
  { num: "03", titre: "Layering intelligent", texte: "Utiliser le gel douche et la cr\u00e8me de la m\u00eame gamme pour prolonger la tenue." },
  { num: "04", titre: "Hydrater avant", texte: "La peau hydrat\u00e9e retient mieux le parfum. Appliquer une cr\u00e8me non parfum\u00e9e avant." },
  { num: "05", titre: "Changer selon la saison", texte: "L\u00e9ger en \u00e9t\u00e9, intense en hiver. La chaleur amplifie les notes." },
];

const articles = [
  { id: 1, cat: "SIGNATURE", title: "Choisir sa signature olfactive : guide complet", excerpt: "Notes de t\u00eate, de c\u0153ur, de fond. Comment trouver le parfum qui vous correspond.", date: "16 Mars 2026", readTime: "6 min", views: 2680 },
  { id: 2, cat: "APPLICATION", title: "O\u00f9 et comment appliquer son parfum", excerpt: "Les points de pulsation, la bonne quantit\u00e9 et les erreurs \u00e0 \u00e9viter.", date: "14 Mars 2026", readTime: "5 min", views: 3400 },
  { id: 3, cat: "S\u00c9LECTION", title: "Top 10 parfums pour peau noire", excerpt: "Les fragrances qui r\u00e9agissent le mieux avec la chimie de la peau fonc\u00e9e.", date: "12 Mars 2026", readTime: "7 min", views: 5200 },
  { id: 4, cat: "TENDANCE", title: "Le parfum de niche : investir dans l'unique", excerpt: "Pourquoi les parfums de niche offrent une exp\u00e9rience olfactive sup\u00e9rieure.", date: "10 Mars 2026", readTime: "8 min", views: 2100 },
];

export function SeductionParfum() {
  return (
    <div>
      <EditableSection pageId="seduction-parfum" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Parfum &amp; Signature</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Parfum & Signature" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#6B4A8A" }}>Dimension 5</span>
              <Heart size={16} className="text-[#6B4A8A]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Parfum &amp; Signature
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"L'invisible qui marque les esprits. Un parfum choisi comme une empreinte personnelle, appliqu\u00e9 avec art et port\u00e9 comme une signature."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAMILLES OLFACTIVES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#6B4A8A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Familles olfactives</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Trouver votre famille"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {familles.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="border border-black/5 overflow-hidden hover:shadow-md transition-all">
                <div className="h-2 flex">
                  {f.teintes.map((t, ti) => (<div key={ti} className="flex-1" style={{ backgroundColor: t }} />))}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <f.icon size={20} className="text-[#6B4A8A]" />
                    <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>{f.nom}</h3>
                  </div>
                  <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{f.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-1.5">
                      <Sparkles size={11} className="text-[#C9A84C]" />
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{f.occasion}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles size={11} className="text-[#D4568A]" />
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{f.signature}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDE D'APPLICATION */}
      <section className="py-14 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#6B4A8A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Application</span>
            <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les zones strat\u00e9giques"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {applicationGuide.map((z, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-white/10 p-5 text-center hover:border-[#6B4A8A]/40 transition-colors">
                <span className="text-3xl block mb-3">{z.icon}</span>
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>{z.zone}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>{z.pourquoi}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REGLES */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[800px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#6B4A8A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{"R\u00e8gles d'or"}</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>{"Porter son parfum avec art"}</h2>
          </div>
          <div className="space-y-5">
            {regles.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex gap-4 bg-white border border-black/5 p-5">
                <span className="text-[#6B4A8A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, opacity: 0.3 }}>{r.num}</span>
                <div>
                  <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{r.titre}</h4>
                  <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.texte}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#6B4A8A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Articles Parfum</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-[#FAFAF8] border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#6B4A8A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#6B4A8A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "11px", lineHeight: 1.6 }}>{a.excerpt}</p>
                <div className="flex items-center gap-3 text-[#6B6355]">
                  <span className="flex items-center gap-1" style={{ fontSize: "10px" }}><Clock size={10} /> {a.readTime}</span>
                  <span className="flex items-center gap-1" style={{ fontSize: "10px" }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection seed="seduction-parfum" count={8} title="Shopping Parfum" subtitle={"Fragrances s\u00e9lectionn\u00e9es"} accentColor="#6B4A8A" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Heart size={24} className="text-[#6B4A8A] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>{"Explorer les autres dimensions"}</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/vetement" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"V\u00eatement"}</Link>
            <Link to="/seduction/couleur" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Couleur</Link>
            <Link to="/seduction/beaute" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Beaut\u00e9"}</Link>
            <Link to="/seduction/attitude" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Attitude</Link>
            <Link to="/seduction/facettes" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Facettes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
