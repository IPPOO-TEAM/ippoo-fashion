import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Clock, Eye, Sparkles, Ruler, Move } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1646554623898-db678ceff98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJvZHklMjBzaWxob3VldHRlJTIwZmFzaGlvbiUyMHBvc3R1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc3MzYxNDc0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  morpho: "https://images.unsplash.com/photo-1741736000791-e2ef71b2fe14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzaWxrJTIwYmxvdXNlJTIwcHJvZmVzc2lvbmFsJTIwb2ZmaWNlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM4MTQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  posture: "https://images.unsplash.com/photo-1753161028036-e0343f2e2cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGluZyUyMHRpcHMlMjBvdXRmaXQlMjBtaXJyb3J8ZW58MXx8fHwxNzczNjE0NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1768853990312-0e20e64cf87f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBmaXRuZXNzJTIwYWN0aXZld2VhciUyMHdvcmtvdXQlMjBneW0lMjBtb2Rlcm58ZW58MXx8fHwxNzczODE0Mjc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const morphoTypes = [
  { type: "Silhouette A", desc: "Epaules etroites, hanches larges. Valorisez le haut avec des details structurants et optez pour des bas fluides.", tips: ["Tops a epaules marquees", "Jupes evasees", "Decollete bateau"], color: "#E91E8C" },
  { type: "Silhouette H", desc: "Epaules et hanches alignees, taille peu marquee. Creez l'illusion de courbes avec des ceintures et des coupes cintrees.", tips: ["Robes ceinturees", "Peplums", "Pantalons taille haute"], color: "#0066FF" },
  { type: "Silhouette V", desc: "Epaules larges, hanches etroites. Equilibrez avec des volumes en bas et des hauts simples.", tips: ["Jupes volumineuses", "Tops sombres", "Pantalons wide-leg"], color: "#F97316" },
  { type: "Silhouette O", desc: "Rondeurs au niveau du ventre. Fluide et structure : mettez en valeur le decollete et les jambes.", tips: ["Robes empire", "Vestes longues", "Decollete en V"], color: "#10B981" },
  { type: "Silhouette X", desc: "Proportions equilibrees, taille marquee. Tout vous va ! Soulignez votre taille naturelle.", tips: ["Robes ajustees", "Ceintures fines", "Coupes pres du corps"], color: "#EF4444" },
  { type: "Silhouette 8", desc: "Similaire au X mais avec plus de rondeurs. Celebrez vos courbes avec des matieres souples.", tips: ["Jersey et maille", "Wrap dresses", "Taille soulignee"], color: "#B86B5A" },
];

const articles = [
  { id: 1, cat: "Morphologie", title: "Identifier sa morphologie en 3 etapes simples", excerpt: "Apprenez a reconnaitre votre type de silhouette pour choisir les coupes ideales.", image: img.morpho, date: "15 Mars 2026", readTime: "8 min", views: 7890 },
  { id: 2, cat: "Posture", title: "L'art de la posture : marcher avec grace et assurance", excerpt: "Techniques et exercices pour une allure elegante au quotidien.", image: img.posture, date: "13 Mars 2026", readTime: "6 min", views: 4320 },
  { id: 3, cat: "Conseil", title: "Les erreurs vestimentaires a eviter selon sa morphologie", excerpt: "Les faux-pas courants et comment les corriger pour une silhouette harmonieuse.", image: img.runway, date: "10 Mars 2026", readTime: "7 min", views: 5670 },
];

export function Forme() {
  return (
    <div>
      <EditableSection pageId="forme" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Forme</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Forme" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em] mb-5 inline-block" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#EF4444" }}>Morphologie & Silhouette</span>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Sublimez votre forme
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Identifiez votre morphologie, apprenez les coupes qui vous mettent en valeur et cultivez une elegance naturelle.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Guide</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Les 6 types de silhouettes</h2>
            <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.6 }}>Chaque corps est unique et magnifique. Decouvrez les conseils pour sublimer le votre.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {morphoTypes.map((m, i) => (
              <motion.div key={m.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="border border-black/6 p-5 hover:border-black/15 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: m.color + "15" }}>
                    <Ruler size={14} style={{ color: m.color }} />
                  </div>
                  <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{m.type}</h3>
                </div>
                <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>{m.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {m.tips.map((t, ti) => (
                    <span key={ti} className="bg-[#F5F0EB] text-[#6B6355] px-2 py-0.5" style={{ fontSize: "9px", fontWeight: 700 }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Articles</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Guides & conseils</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 overflow-hidden cursor-pointer hover:shadow-sm transition-all">
                <div className="overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-[#EF4444] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection seed="forme" count={8} title="Mode & silhouette" subtitle="Selection forme" accentColor="#EF4444" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Move size={24} className="text-[#EF4444] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>Sublimez votre silhouette</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Conseils morphologie et style personnalise dans votre boite mail.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#EF4444" }}>S'abonner</button>
          </div>
        </div>
      </section>
    </div>
  );
}