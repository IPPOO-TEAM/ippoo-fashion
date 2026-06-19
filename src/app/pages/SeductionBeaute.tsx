import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, Clock, Eye, Heart, Star, Droplets, Sun, Palette } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1614709445081-23465e205471?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwZ2xvdyUyMHJhZGlhbnQlMjBza2luJTIwY2xvc2V1cHxlbnwxfHx8fDE3NzM4Mjg0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  skincare: "https://images.unsplash.com/photo-1759693164491-01acd5831b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBza2luY2FyZSUyMHJvdXRpbmUlMjBtaXJyb3IlMjBiZWF1dHklMjBzZWxmJTIwY2FyZXxlbnwxfHx8fDE3NzM4Mjg0ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const pilliers = [
  { icon: Sun, titre: "Le teint velours", desc: "Un teint lumineux et uniforme est la base de tout look de s\u00e9duction. Primer, fond de teint adapt\u00e9, poudre l\u00e9g\u00e8re : ma\u00eetriser les \u00e9tapes pour un rendu naturel et \u00e9clatant.", color: "#D4568A", tips: ["Hydrater avant de maquiller", "Choisir le bon sous-ton", "Estomper avec un beauty blender humide"] },
  { icon: Eye, titre: "Le regard captivant", desc: "Yeux intenses sans surcharge. Mascara, trait de liner subtil ou smoky doux : intensifier le regard selon l'occasion et sa morphologie oculaire.", color: "#6B4A8A", tips: ["Recourber les cils avant le mascara", "Liner fin pour le jour, \u00e9pais pour le soir", "Highlighter au coin interne"] },
  { icon: Heart, titre: "La bouche dessin\u00e9e", desc: "Rouge \u00e0 l\u00e8vres, gloss ou nude : la bouche compl\u00e8te le look. Techniques pour un contour pr\u00e9cis, un rendu longue tenue et un effet volume naturel.", color: "#8B2252", tips: ["Exfolier les l\u00e8vres la veille", "Crayon contour l\u00e9g\u00e8rement plus fonc\u00e9", "Touche de gloss au centre"] },
  { icon: Sparkles, titre: "Le glow ma\u00eetris\u00e9", desc: "L'art de briller sans surcharger. Highlighter strat\u00e9gique, brume fix\u00e9e, s\u00e9rum illuminateur : chaque geste cr\u00e9e un \u00e9clat naturel et ma\u00eetris\u00e9.", color: "#C9A84C", tips: ["Pommettes, arc de Cupidon, tempes", "Choisir un highlighter dor\u00e9 pour peaux noires", "Moins c'est plus"] },
  { icon: Droplets, titre: "La peau pr\u00e9par\u00e9e", desc: "Le soin est la v\u00e9ritable base de la beaut\u00e9. Routine matin et soir, s\u00e9rums cibl\u00e9s, protection solaire : investir dans la peau avant le maquillage.", color: "#10B981", tips: ["Double nettoyage le soir", "S\u00e9rum vitamine C le matin", "SPF quotidien, m\u00eame sous le maquillage"] },
  { icon: Palette, titre: "Les couleurs du maquillage", desc: "Choisir ses teintes de fards, blush et l\u00e8vres en fonction de son sous-ton de peau. Un guide pour ne plus se tromper.", color: "#B86B5A", tips: ["Sous-ton chaud : dor\u00e9, bronze, corail", "Sous-ton froid : rose, prune, baie", "Neutre : tout vous va"] },
];

const routines = [
  { moment: "Matin Express (10 min)", etapes: ["Nettoyant doux", "S\u00e9rum vitamine C", "Hydratant SPF", "Correcteur cibl\u00e9", "Mascara + baume l\u00e8vres"], resultat: "Teint frais, regard \u00e9veill\u00e9" },
  { moment: "Rendez-vous (25 min)", etapes: ["Primer illuminateur", "Fond de teint + correcteur", "Contour l\u00e9ger", "Fards chauds + liner", "Rouge \u00e0 l\u00e8vres + fix spray"], resultat: "\u00c9clat sophistiqu\u00e9, pr\u00e9sence magn\u00e9tique" },
  { moment: "Soir\u00e9e Glamour (35 min)", etapes: ["Base hydratante riche", "Full coverage + sculpture", "Smoky eye + faux cils", "L\u00e8vres bold + contour", "Highlighter + fix longue tenue"], resultat: "Impact maximal, allure in\u00e9dite" },
];

const articles = [
  { id: 1, cat: "TEINT", title: "Routine glow : le teint velours en 5 \u00e9tapes", excerpt: "Un rendu lumineux et irr\u00e9sistible, de la pr\u00e9paration au maquillage final.", date: "16 Mars 2026", readTime: "6 min", views: 2870 },
  { id: 2, cat: "REGARD", title: "Le regard charbonneux soft : guide complet", excerpt: "Estomper un kh\u00f4l pour un regard intense et velout\u00e9, plus subtil qu'un smoky classique.", date: "14 Mars 2026", readTime: "5 min", views: 2340 },
  { id: 3, cat: "L\u00c8VRES", title: "La bouche parfaite : rouge, nude ou glossy ?", excerpt: "L'art de dessiner les l\u00e8vres selon l'occasion, le teint et l'effet recherch\u00e9.", date: "12 Mars 2026", readTime: "5 min", views: 2150 },
  { id: 4, cat: "SOIN", title: "Le layering pour une peau lumineuse", excerpt: "S\u00e9rum + hydratant + SPF le matin. En 2 semaines, votre teint gagne en luminosit\u00e9.", date: "10 Mars 2026", readTime: "7 min", views: 3800 },
];

export function SeductionBeaute() {
  return (
    <div>
      <EditableSection pageId="seduction-beaute" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{"Beaut\u00e9 & Charme Naturel"}</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Beaut\u00e9 & Charme" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Dimension 3</span>
              <Sparkles size={16} className="text-[#D4568A]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              {"Beaut\u00e9 & Charme Naturel"}
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"Teint velours, regard intensifi\u00e9, bouche dessin\u00e9e. L'art de sublimer sa beaut\u00e9 naturelle avec \u00e9l\u00e9gance et ma\u00eetrise."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILIERS */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Les piliers</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les 6 fondamentaux de la beaut\u00e9 s\u00e9ductrice"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pilliers.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-black/5 p-6 hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${p.color}15` }}>
                  <p.icon size={22} style={{ color: p.color }} />
                </div>
                <h3 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1A1A1A" }}>{p.titre}</h3>
                <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{p.desc}</p>
                <div className="space-y-1.5">
                  {p.tips.map((t, ti) => (
                    <div key={ti} className="flex items-start gap-2">
                      <Star size={10} className="mt-1 shrink-0" style={{ color: p.color }} />
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTINES */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Routines</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"3 routines selon l'occasion"}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {routines.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white border border-black/5 overflow-hidden">
                <div className="p-5 border-b border-black/5">
                  <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{r.moment}</h3>
                </div>
                <div className="p-5">
                  <div className="space-y-2.5 mb-4">
                    {r.etapes.map((e, ei) => (
                      <div key={ei} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#D4568A]/10 text-[#D4568A] flex items-center justify-center shrink-0" style={{ fontSize: "10px", fontWeight: 700 }}>{ei + 1}</span>
                        <span className="text-[#6B6355]" style={{ fontSize: "13px" }}>{e}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-black/5 flex items-center gap-2">
                    <Sparkles size={14} className="text-[#C9A84C]" />
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{r.resultat}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.skincare} alt="Skincare" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Philosophie</span>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {"La beaut\u00e9 commence par le soin"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Le maquillage ne cr\u00e9e pas la beaut\u00e9, il la r\u00e9v\u00e8le. Une peau soign\u00e9e, hydrat\u00e9e et prot\u00e9g\u00e9e est le meilleur canvas. Investissez dans vos soins avant d'investir dans votre trousse de maquillage."}
              </p>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                {"Chez IPPOO, nous croyons en une beaut\u00e9 qui respecte la peau, qui travaille avec elle et non contre elle. Nos recommandations privil\u00e9gient les formules adapt\u00e9es aux peaux noires et m\u00e9tiss\u00e9es."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20 bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>{"Articles Beaut\u00e9"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#D4568A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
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

      <ProductsSection seed="seduction-beaute" count={8} title={"Shopping Beaut\u00e9"} subtitle={"S\u00e9lection glow"} accentColor="#D4568A" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Sparkles size={24} className="text-[#D4568A] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>{"Explorer les autres dimensions"}</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/vetement" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"V\u00eatement"}</Link>
            <Link to="/seduction/couleur" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Couleur</Link>
            <Link to="/seduction/attitude" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Attitude</Link>
            <Link to="/seduction/parfum" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Parfum</Link>
            <Link to="/seduction/facettes" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Facettes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
