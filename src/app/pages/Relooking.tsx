import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import {
  ArrowRight, Sparkles, Star, Clock, Eye, ChevronRight, Palette, Shirt,
  Scissors, Users, CheckCircle, Heart, RefreshCw, BookOpen, Lightbulb, TrendingUp,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1512053524184-e9eb125cde9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1ha2VvdmVyJTIwdHJhbnNmb3JtYXRpb24lMjBzdHlsaW5nfGVufDF8fHx8MTc3Mzc4OTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  makeover: "https://images.unsplash.com/photo-1689193505822-b569f8298cc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1ha2VvdmVyJTIwYmVmb3JlJTIwYWZ0ZXIlMjBzdHlsaW5nJTIwbWlycm9yfGVufDF8fHx8MTc3Mzc5MTQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wardrobe: "https://images.unsplash.com/photo-1753161025631-e0f383c32146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHN0eWxpc3QlMjB3YXJkcm9iZSUyMGNvbnN1bHRhdGlvbnxlbnwxfHx8fDE3NzM3OTE0MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colorAnalysis: "https://images.unsplash.com/photo-1641305534843-b7447fbc1c21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvciUyMGFuYWx5c2lzJTIwZmFicmljJTIwZHJhcGluZyUyMHdvbWFufGVufDF8fHx8MTc3Mzc5MTQwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hair: "https://images.unsplash.com/photo-1702236240794-58dc4c6895e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBoYWlyJTIwdHJhbnNmb3JtYXRpb24lMjBzYWxvbnxlbnwxfHx8fDE3NzM3OTE0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const services = [
  { icon: Palette, title: "Analyse Colorimétrique", desc: "Découvrez votre palette de couleurs idéale pour sublimer votre teint naturellement.", color: "#B86B5A", prix: "35 000 FCFA" },
  { icon: Shirt, title: "Tri du Dressing", desc: "On garde, on donne, on transforme. Un dressing aligné avec qui vous êtes aujourd'hui.", color: "#0066FF", prix: "45 000 FCFA" },
  { icon: Scissors, title: "Personal Shopping", desc: "Accompagnement en boutique ou en ligne pour trouver les pièces qui manquent.", color: "#D4568A", prix: "55 000 FCFA" },
  { icon: Users, title: "Coaching Image", desc: "Travaillez votre posture, votre communication non-verbale et votre signature visuelle.", color: "#10B981", prix: "60 000 FCFA" },
  { icon: RefreshCw, title: "Relooking Complet", desc: "Transformation totale : style vestimentaire, coiffure, maquillage et accessoires.", color: "#F97316", prix: "120 000 FCFA" },
  { icon: Star, title: "Relooking Événement", desc: "Mariage, gala, entretien : un look sur mesure pour vos occasions spéciales.", color: "#C9A84C", prix: "75 000 FCFA" },
];

const temoignages = [
  { name: "Amina D.", city: "Dakar", text: "J'ai enfin compris pourquoi certaines couleurs me donnaient mauvaise mine. Une révélation !", rating: 5, image: img.colorAnalysis },
  { name: "Fatou K.", city: "Abidjan", text: "Mon dressing est passé de 120 pièces à 45 et je m'habille mieux qu'avant. Merci IPPOO !", rating: 5, image: img.wardrobe },
  { name: "Chioma N.", city: "Lagos", text: "Le coaching image m'a donné une confiance que je n'avais jamais eue en entretien.", rating: 5, image: img.makeover },
];

const etapes = [
  { step: 1, title: "Diagnostic Style", desc: "Analyse de votre morphologie, carnation, mode de vie et objectifs personnels." },
  { step: 2, title: "Palette & Recommandations", desc: "Définition de votre palette couleurs et de vos coupes idéales." },
  { step: 3, title: "Tri & Réorganisation", desc: "Audit de votre garde-robe existante et création de nouvelles combinaisons." },
  { step: 4, title: "Shopping Ciblé", desc: "Sélection des pièces manquantes pour compléter votre dressing." },
  { step: 5, title: "Mise en Pratique", desc: "Séance finale avec shooting photo et guide personnalisé à garder." },
];

const articles = [
  { id: 1, cat: "Conseils", title: "5 erreurs de style qui vieillissent de 10 ans (et comment les corriger)", excerpt: "Ces faux-pas courants qui sabotent votre allure sans que vous le sachiez. Notre styliste les décrypte.", image: img.makeover, date: "15 Mars 2026", readTime: "6 min", views: 4820 },
  { id: 2, cat: "Transformation", title: "Avant/Après : Mariam, 42 ans, redécouvre la couleur après 15 ans de noir", excerpt: "Le témoignage d'une transformation qui a changé bien plus que sa garde-robe.", image: img.colorAnalysis, date: "12 Mars 2026", readTime: "8 min", views: 6340 },
  { id: 3, cat: "Guide", title: "Comment choisir un personal shopper : les 7 critères essentiels", excerpt: "Investir dans un accompagnement style, oui, mais à condition de bien choisir. Notre guide complet.", image: img.wardrobe, date: "10 Mars 2026", readTime: "5 min", views: 3210 },
  { id: 4, cat: "Astuces", title: "Relooking express : transformer 3 tenues basiques en 12 looks différents", excerpt: "Pas besoin de tout racheter. Avec ces techniques de combinaison, votre dressing se multiplie.", image: img.hair, date: "8 Mars 2026", readTime: "7 min", views: 5670 },
];

const astuces = [
  { icon: Lightbulb, title: "La règle des 3 couleurs", text: "Ne portez jamais plus de 3 couleurs à la fois. Un basique, une couleur et un accent, c'est la formule infaillible pour une tenue harmonieuse." },
  { icon: Lightbulb, title: "Le test du cintre", text: "Si un vêtement est dans votre dressing depuis plus d'un an sans avoir été porté, il ne correspond plus à votre style actuel. Libérez-le." },
  { icon: Lightbulb, title: "La troisième pièce", text: "Ajoutez toujours une troisième couche à votre tenue (blazer, kimono, gilet) : elle structure instantanément n'importe quel look." },
  { icon: Lightbulb, title: "Investir dans les basiques", text: "Un bon jean brut, un t-shirt blanc de qualité, un blazer bien coupé : ces 3 pièces forment la colonne vertébrale de 80% de vos tenues." },
  { icon: Lightbulb, title: "Les accessoires font la différence", text: "Une tenue simple devient remarquable avec les bons accessoires. Investissez dans un sac de qualité et des bijoux signature." },
  { icon: Lightbulb, title: "Connaître sa morphologie", text: "Avant d'acheter, connaissez vos proportions. Un vêtement adapté à votre silhouette vaut mieux qu'un vêtement tendance mal ajusté." },
];

const stats = [
  { value: "500+", label: "Clientes accompagnées" },
  { value: "97%", label: "Taux de satisfaction" },
  { value: "4.9/5", label: "Note moyenne" },
  { value: "3h", label: "Durée moyenne séance" },
];

export function Relooking() {
  return (
    <div>
      <EditableSection pageId="relooking" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Relooking</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Relooking" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Relooking</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Coaching style</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Révélez votre meilleure version
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Accompagnement personnalisé pour transformer votre image. Colorimétrie, morphologie, tri du dressing et personal shopping. Une approche globale et bienveillante.
            </p>
            <div className="flex items-center gap-8 flex-wrap">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#B86B5A]" />
            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Nos prestations</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Services de relooking</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group border border-black/6 p-6 hover:border-black/15 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${s.color}12` }}>
                  <s.icon size={22} style={{ color: s.color }} />
                </div>
                <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{s.title}</h3>
                <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7 }}>{s.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700 }}>{s.prix}</span>
                  <span className="text-[#B86B5A] flex items-center gap-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    En savoir plus <ArrowRight size={12} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LES 5 ÉTAPES — avec images */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Méthodologie</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              Un relooking en 5 étapes
            </h2>
            <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Une méthodologie éprouvée pour une transformation durable et alignée avec votre personnalité.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              {etapes.map((e, i) => (
                <motion.div key={e.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex gap-4 bg-white border border-black/5 p-5 hover:shadow-sm transition-all">
                  <span className="w-10 h-10 rounded-full bg-[#B86B5A] text-white flex items-center justify-center shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700 }}>
                    {e.step}
                  </span>
                  <div>
                    <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{e.title}</h4>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{e.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative h-[400px] lg:h-[520px]">
              <ImageWithFallback src={img.wardrobe} alt="Consultation style" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4">
                <p className="text-[#1A1A1A] m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontStyle: "italic" }}>
                  "Chaque femme a un style unique qui ne demande qu'à être révélé."
                </p>
                <span className="text-[#6B6355] mt-1 block" style={{ fontSize: "11px" }}>— L'équipe IPPOO Relooking</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ASTUCES STYLE */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Astuces</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Les secrets de nos stylistes
            </h2>
            <p className="text-white/40 max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              6 conseils de pros à appliquer immédiatement pour transformer votre allure au quotidien.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {astuces.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 p-6 hover:border-white/20 transition-colors">
                <Lightbulb size={20} className="text-[#D4B68A] mb-3" />
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }}>{a.title}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{a.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES BLOG */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#B86B5A]" />
              <div>
                <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Derniers articles relooking</h2>
              </div>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-1.5 text-[#B86B5A] uppercase tracking-[0.1em] hover:text-[#9A5548]" style={{ fontSize: "10px", fontWeight: 700 }}>
              Tous les articles <ArrowRight size={12} />
            </Link>
          </div>

          {/* Featured article */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="group cursor-pointer">
              <div className="relative h-[280px] lg:h-[340px] overflow-hidden mb-4">
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-[#B86B5A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{articles[0].cat}</span>
              </div>
              <div className="flex items-center gap-3 mb-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
                <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                <span className="flex items-center gap-1"><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                <span>{articles[0].date}</span>
              </div>
              <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1.3 }}>
                {articles[0].title}
              </h3>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{articles[0].excerpt}</p>
            </motion.div>

            <div className="space-y-4">
              {articles.slice(1).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group flex gap-4 cursor-pointer border border-black/5 hover:border-black/15 p-3 transition-all">
                  <div className="w-[120px] h-[90px] shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#B86B5A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="m-0 mt-1 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>
                      {a.title}
                    </h4>
                    <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px" }}>
                      <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Témoignages</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Elles ont franchi le pas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {temoignages.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white border border-black/5 overflow-hidden">
                <div className="h-[180px] overflow-hidden">
                  <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-[#C9A84C] fill-[#C9A84C]" />
                    ))}
                  </div>
                  <p className="text-[#4A4A4A] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.7, fontStyle: "italic" }}>"{t.text}"</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{t.name}</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>— {t.city}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <Sparkles size={32} className="text-[#B86B5A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Prête pour votre transformation ?
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Réservez votre diagnostic style gratuit de 15 minutes et découvrez comment un relooking peut changer votre quotidien.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/formation-stylisme" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Découvrir nos formations <ArrowRight size={14} />
            </Link>
            <Link to="/club-ippoo" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Rejoindre le Club IPPOO <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ShopCatalogSection shopSlug="relooking" title="700 prestations &amp; produits relooking" subtitle="7 cat&eacute;gories, 100 articles chacune." />
    </div>
  );
}