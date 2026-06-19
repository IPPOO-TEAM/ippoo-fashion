import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sun, Clock, Eye, Palette, Sparkles, Heart, Star, Droplets } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1574442624044-945f29ccb2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBib2xkJTIwY29sb3IlMjBvdXRmaXQlMjByZWQlMjB5ZWxsb3clMjBmYXNoaW9uJTIwdmlicmFudHxlbnwxfHx8fDE3NzM4Mjg0NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  burgundy: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBidXJndW5keSUyMGRlZXAlMjBjb2xvciUyMGZhc2hpb24lMjBtb29keSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzgyODQ3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const palettes = [
  { nom: "Rouges & Bordeaux", hex: "#8B2252", desc: "Puissance, passion, pr\u00e9sence. Le rouge attire le regard imm\u00e9diatement. Le bordeaux ajoute la profondeur.", teintes: ["#DC2626", "#991B1B", "#8B2252", "#6B2222"], occasion: "Soir\u00e9e, rendez-vous, \u00e9v\u00e9nement" },
  { nom: "Prune & Aubergine", hex: "#6B21A8", desc: "Myst\u00e8re et sophistication. Ces teintes profondes cr\u00e9ent une aura de confidence et de charme discret.", teintes: ["#7C3AED", "#6B21A8", "#581C87", "#3B0764"], occasion: "Cocktail, d\u00eener, th\u00e9\u00e2tre" },
  { nom: "Noir Profond", hex: "#1A1A1A", desc: "L'universel. Le noir n'est jamais ennuyeux quand on joue avec les textures : cuir mat, satin brillant, velours.", teintes: ["#1A1A1A", "#27272A", "#3F3F46", "#52525B"], occasion: "Toutes occasions" },
  { nom: "Champagne & Or", hex: "#D4B68A", desc: "Lumi\u00e8re et chaleur. Les tons dor\u00e9s r\u00e9chauffent le teint et apportent un \u00e9clat naturel.", teintes: ["#D4B68A", "#C9A84C", "#E8A830", "#F5DEB3"], occasion: "C\u00e9r\u00e9monie, gala, mariage" },
  { nom: "Chocolat & Terracotta", hex: "#B86B5A", desc: "Enracinement et \u00e9l\u00e9gance. Des teintes qui subliment les peaux noires et apportent une chaleur naturelle.", teintes: ["#B86B5A", "#92400E", "#78350F", "#D4523A"], occasion: "Quotidien chic, brunch" },
  { nom: "Pastels Poudr\u00e9s", hex: "#F5D0C5", desc: "Douceur et f\u00e9minit\u00e9 affirm\u00e9e. Rose p\u00e2le, lilas, menthe : des teintes qui contrastent magnifiquement avec la peau sombre.", teintes: ["#F5D0C5", "#DDD6FE", "#A7F3D0", "#FDE68A"], occasion: "Printemps, \u00e9v\u00e9nement de jour" },
];

const reglesColor = [
  { num: "01", titre: "Le contraste, pas le camaieu", texte: "Sur peau noire, les contrastes forts fonctionnent mieux que les camaieux. Rouge vif sur peau \u00e9b\u00e8ne, blanc pur sur peau m\u00e9tisse." },
  { num: "02", titre: "La couleur au bon endroit", texte: "Placez la couleur l\u00e0 o\u00f9 vous voulez attirer le regard. Haut color\u00e9 pour le visage, jupe color\u00e9e pour les jambes." },
  { num: "03", titre: "Maximum 3 couleurs", texte: "Deux couleurs principales + un accent. Au-del\u00e0, le look perd en coh\u00e9rence et en impact." },
  { num: "04", titre: "La couleur comme humeur", texte: "Choisissez votre couleur selon l'\u00e9motion que vous voulez transmettre, pas selon la tendance du moment." },
];

const articles = [
  { id: 1, cat: "COULEUR", title: "Rouge, bordeaux, prune : les teintes de la s\u00e9duction", excerpt: "Comment choisir et placer les couleurs chaudes qui intensifient le regard.", date: "16 Mars 2026", readTime: "5 min", views: 2150 },
  { id: 2, cat: "TEINT", title: "Les couleurs qui subliment chaque teint", excerpt: "Guide chromatique selon votre sous-ton de peau : chaud, froid ou neutre.", date: "14 Mars 2026", readTime: "7 min", views: 3200 },
  { id: 3, cat: "TENDANCE", title: "Colour blocking africain : oser les associations audacieuses", excerpt: "L'art de marier les couleurs vives inspir\u00e9 des tenues traditionnelles.", date: "12 Mars 2026", readTime: "6 min", views: 2800 },
  { id: 4, cat: "PSYCHO", title: "La psychologie des couleurs dans la s\u00e9duction", excerpt: "Ce que chaque couleur communique inconsciemment et comment l'utiliser.", date: "10 Mars 2026", readTime: "8 min", views: 4500 },
];

export function SeductionCouleur() {
  return (
    <div>
      <EditableSection pageId="seduction-couleur" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Le Pouvoir de la Couleur</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Couleur & S\u00e9duction" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#8B2252" }}>Dimension 2</span>
              <Sun size={16} className="text-[#8B2252]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Le Pouvoir de la Couleur
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"Intensifier le regard, r\u00e9chauffer le teint, affirmer sa pr\u00e9sence. La couleur est le premier langage silencieux de la s\u00e9duction."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8 text-center">
          <Sun size={24} className="text-[#8B2252] mx-auto mb-4" />
          <h2 className="text-[#1A1A1A] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            {"Chaque couleur raconte une intention"}
          </h2>
          <p className="text-[#6B6355]" style={{ fontSize: "14px", lineHeight: 1.9 }}>
            {"La couleur que vous portez n'est jamais neutre. Elle envoie un signal, cr\u00e9e une \u00e9motion, attire ou apaise le regard. Comprendre le pouvoir des couleurs, c'est ma\u00eetriser un outil de s\u00e9duction invisible mais puissant."}
          </p>
        </div>
      </section>

      {/* PALETTES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#8B2252] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Palettes</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les 6 palettes de la s\u00e9duction"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {palettes.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-black/5 overflow-hidden hover:shadow-md transition-all">
                <div className="h-3 flex">
                  {p.teintes.map((t, ti) => (
                    <div key={ti} className="flex-1" style={{ backgroundColor: t }} />
                  ))}
                </div>
                <div className="p-5">
                  <h3 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: p.hex }}>{p.nom}</h3>
                  <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "13px", lineHeight: 1.7 }}>{p.desc}</p>
                  <div className="flex items-center gap-2">
                    <Star size={12} className="text-[#C9A84C]" />
                    <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>{p.occasion}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REGLES */}
      <section className="py-14 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.burgundy} alt="Couleur" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#8B2252] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>{"R\u00e8gles d'or"}</span>
              <h2 className="m-0 mb-6 text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>
                {"Ma\u00eetriser la couleur"}
              </h2>
              <div className="space-y-5">
                {reglesColor.map((r, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-[#8B2252] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, opacity: 0.4 }}>{r.num}</span>
                    <div>
                      <h4 className="m-0 mb-1 text-white" style={{ fontSize: "14px", fontWeight: 700 }}>{r.titre}</h4>
                      <p className="m-0 text-white/50" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.texte}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#8B2252] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Articles Couleur</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#8B2252] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#8B2252] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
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

      <ProductsSection seed="seduction-couleur" count={8} title="Shopping Couleur" subtitle={"Pi\u00e8ces color\u00e9es"} accentColor="#8B2252" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Sun size={24} className="text-[#8B2252] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>{"Explorer les autres dimensions"}</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/vetement" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"V\u00eatement"}</Link>
            <Link to="/seduction/beaute" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Beaut\u00e9"}</Link>
            <Link to="/seduction/attitude" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Attitude</Link>
            <Link to="/seduction/parfum" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Parfum</Link>
            <Link to="/seduction/facettes" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Facettes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
