import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Flame, Clock, Eye, Heart, Star, Sparkles, Shield, Zap, Target, Users } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1751513265175-1ce3a32160a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjb25maWRlbnQlMjBwb3N0dXJlJTIwcG93ZXIlMjBzdGFuY2UlMjBlbGVnYW50JTIwd2Fsa3xlbnwxfHx8fDE3NzM4Mjg0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  yoga: "https://images.unsplash.com/photo-1758885428976-dd612a7f3046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB5b2dhJTIwbWVkaXRhdGlvbiUyMGNhbG0lMjB3ZWxsbmVzcyUyMG1vcm5pbmd8ZW58MXx8fHwxNzczODI4NDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const piliers = [
  { icon: Target, titre: "La posture souveraine", desc: "Dos droit, \u00e9paules basses et ouvertes, menton parall\u00e8le au sol. Cette posture communique imm\u00e9diatement la confiance et le charisme.", color: "#C9A84C", exercice: "Imaginez un fil invisible au sommet de votre t\u00eate qui vous tire vers le haut. Pratiquez 5 minutes par jour devant un miroir." },
  { icon: Eye, titre: "Le regard magn\u00e9tique", desc: "Regarder les gens dans les yeux 3 secondes, sourire l\u00e9g\u00e8rement, puis d\u00e9tourner le regard. Ce micro-geste cr\u00e9e une connexion imm\u00e9diate.", color: "#D4568A", exercice: "En conversation, maintenez le contact visuel quand l'autre parle. D\u00e9tournez quand vous r\u00e9fl\u00e9chissez." },
  { icon: Zap, titre: "L'\u00e9nergie du mouvement", desc: "La mani\u00e8re de marcher, de s'asseoir, de tourner la t\u00eate. Chaque geste raconte quelque chose. Des mouvements fluides et d\u00e9lib\u00e9r\u00e9s cr\u00e9ent une pr\u00e9sence captivante.", color: "#10B981", exercice: "Marchez lentement, posez chaque pied avec intention. Ralentir les gestes augmente l'impact." },
  { icon: Shield, titre: "L'ancrage \u00e9motionnel", desc: "La s\u00e9duction n'est pas dans la perfection mais dans la pr\u00e9sence. \u00catre pleinement l\u00e0, sans se comparer, sans s'excuser d'exister.", color: "#0066FF", exercice: "Avant d'entrer dans une pi\u00e8ce, 3 respirations profondes. Sentir ses pieds au sol. Entrer avec calme." },
  { icon: Users, titre: "L'art de la conversation", desc: "Poser les bonnes questions, \u00e9couter vraiment, r\u00e9pondre avec sinc\u00e9rit\u00e9. La s\u00e9duction intellectuelle est la plus durable.", color: "#F97316", exercice: "R\u00e8gle des 70/30 : \u00e9coutez 70% du temps, parlez 30%. Posez des questions ouvertes." },
  { icon: Star, titre: "La signature personnelle", desc: "Un geste, un rire, une fa\u00e7on de dire bonjour. Cultiver ce qui vous rend unique plut\u00f4t que de copier un mod\u00e8le.", color: "#B86B5A", exercice: "Identifiez 3 choses que les gens retiennent de vous. Cultivez-les d\u00e9lib\u00e9r\u00e9ment." },
];

const rituels = [
  { titre: "Le rituel du matin", desc: "5 minutes de m\u00e9ditation + affirmations devant le miroir + posture souveraine pendant 2 minutes. Ce rituel pose les bases d'une journ\u00e9e magn\u00e9tique.", duree: "10 min" },
  { titre: "Avant une rencontre", desc: "3 respirations profondes + visualisation positive + v\u00e9rification posture. Entrer dans la pi\u00e8ce avec intention et calme.", duree: "5 min" },
  { titre: "Le rituel du soir", desc: "Relecture de la journ\u00e9e : qu'est-ce qui a fonctionn\u00e9 ? Qu'est-ce que j'ai aim\u00e9 chez moi ? Gratitude pour son corps et sa pr\u00e9sence.", duree: "10 min" },
];

const articles = [
  { id: 1, cat: "POSTURE", title: "La posture de la reine : guide pratique", excerpt: "Comment transformer sa posture en 21 jours pour une pr\u00e9sence naturellement imposante.", date: "16 Mars 2026", readTime: "8 min", views: 5100 },
  { id: 2, cat: "REGARD", title: "Le contact visuel qui cr\u00e9e la connexion", excerpt: "Techniques de regard pour cr\u00e9er une impression m\u00e9morable en conversation.", date: "14 Mars 2026", readTime: "6 min", views: 3200 },
  { id: 3, cat: "CONFIANCE", title: "Se reconnecter \u00e0 sa f\u00e9minit\u00e9 en 7 \u00e9tapes", excerpt: "Un parcours pour retrouver son \u00e9clat, sa confiance et l'envie de se sentir magn\u00e9tique.", date: "12 Mars 2026", readTime: "10 min", views: 7800 },
  { id: 4, cat: "MOUVEMENT", title: "L'art de marcher avec \u00e9l\u00e9gance", excerpt: "La d\u00e9marche, le rythme, la fluidit\u00e9 : transformer sa fa\u00e7on de se d\u00e9placer.", date: "10 Mars 2026", readTime: "5 min", views: 2600 },
];

export function SeductionAttitude() {
  return (
    <div>
      <EditableSection pageId="seduction-attitude" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{"L'Attitude Magn\u00e9tique"}</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Attitude Magn\u00e9tique" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#C9A84C" }}>Dimension 4</span>
              <Flame size={16} className="text-[#C9A84C]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              {"L'Attitude Magn\u00e9tique"}
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"Posture, mouvement, regard, pr\u00e9sence. La s\u00e9duction se construit dans la fa\u00e7on d'occuper l'espace et de se connecter aux autres."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILIERS */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Les piliers</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les 6 cl\u00e9s de l'attitude magn\u00e9tique"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {piliers.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-black/5 p-6 hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${p.color}15` }}>
                  <p.icon size={22} style={{ color: p.color }} />
                </div>
                <h3 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1A1A1A" }}>{p.titre}</h3>
                <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{p.desc}</p>
                <div className="bg-[#FAF8F5] p-3 border-l-2" style={{ borderColor: p.color }}>
                  <span className="block mb-1" style={{ fontSize: "10px", fontWeight: 700, color: p.color }}>EXERCICE</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.5 }}>{p.exercice}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RITUELS */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.yoga} alt="Rituel confiance" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Rituels</span>
              <h2 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {"Rituels de confiance quotidiens"}
              </h2>
              <div className="space-y-5">
                {rituels.map((r, i) => (
                  <div key={i} className="bg-white border border-black/5 p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{r.titre}</h4>
                      <span className="px-2 py-1 bg-[#C9A84C]/10 text-[#C9A84C]" style={{ fontSize: "10px", fontWeight: 700 }}>{r.duree}</span>
                    </div>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Articles Attitude</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-[#FAFAF8] border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#C9A84C] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#C9A84C] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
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

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Flame size={24} className="text-[#C9A84C] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>{"Explorer les autres dimensions"}</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/vetement" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"V\u00eatement"}</Link>
            <Link to="/seduction/couleur" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Couleur</Link>
            <Link to="/seduction/beaute" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Beaut\u00e9"}</Link>
            <Link to="/seduction/parfum" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Parfum</Link>
            <Link to="/seduction/facettes" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Facettes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
