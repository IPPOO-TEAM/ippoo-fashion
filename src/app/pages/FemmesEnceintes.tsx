import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { ArrowRight, Heart, Star, Baby, Sparkles, Shield, Shirt, Clock, Eye, Lightbulb, ChevronRight, Camera, CheckCircle } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1771646790447-35bbdff9215b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM3ODk4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  maternity: "https://images.unsplash.com/photo-1764265151075-2119203418bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwYWZyaWNhbiUyMG1hdGVybml0eSUyMGVsZWdhbnQlMjBmYXNoaW9ufGVufDF8fHx8MTc3Mzc5ODIyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shooting: "https://images.unsplash.com/photo-1667821350151-cb3acb6b9101?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRlcm5pdHklMjBmYXNoaW9uJTIwc2hvb3QlMjBiZWxseSUyMGJ1bXB8ZW58MXx8fHwxNzczNzkxNDE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const rubriques = [
  { icon: Shirt, title: "Garde-robe grossesse", desc: "Les essentiels pour 9 mois de style : robes empire, leggings, tops évolutifs.", color: "#D4568A", count: 28 },
  { icon: Sparkles, title: "Beauté & bien-être", desc: "Soins anti-vergetures, routines skincare et astuces confort adaptées.", color: "#10B981", count: 15 },
  { icon: Camera, title: "Shooting maternité", desc: "Inspirations et conseils pour des photos de grossesse sublimes.", color: "#C9A84C", count: 12 },
  { icon: Baby, title: "Préparer l'arrivée", desc: "Valise maternité, trousseau bébé et organisation du post-partum.", color: "#0066FF", count: 20 },
];

const essentiels = [
  { name: "Robe longue empire", desc: "La pièce reine de la grossesse : confort, élégance et adaptabilité totale.", trimestre: "Tous" },
  { name: "Jean de grossesse", desc: "Bandeau élastique intégré, coupe confortable qui évolue avec le ventre.", trimestre: "2e & 3e" },
  { name: "Blazer oversize", desc: "Structure un look casual, se porte ouvert au dernier trimestre.", trimestre: "Tous" },
  { name: "Robe en wax extensible", desc: "Mode africaine adaptée : imprimés vibrants, matière stretch confortable.", trimestre: "Tous" },
  { name: "Legging de maintien", desc: "Soutien du ventre, jambes allégées et silhouette gainée sans compression.", trimestre: "2e & 3e" },
  { name: "Boubou adapté", desc: "L'ampleur naturelle du boubou en fait la pièce la plus confortable de la grossesse.", trimestre: "3e" },
];

const conseils = [
  { title: "Investir malin", text: "N'achetez pas trop tôt. Attendez le 4e mois pour évaluer vos vrais besoins. Privilégiez les pièces qui serviront aussi en post-partum." },
  { title: "Les matières amies", text: "Coton stretch, jersey, viscose et bambou : des matières douces qui s'adaptent à l'évolution du corps." },
  { title: "Accessoires malins", text: "Un bandeau de grossesse, une ceinture sous le ventre et des chaussures plates élégantes changent tout." },
  { title: "Le style africain", text: "Les coupes amples traditionnelles africaines sont naturellement adaptées à la grossesse. Redécouvrez le kaftan et le dashiki." },
  { title: "Les chaussures", text: "Pieds qui gonflent ? Optez pour des mocassins, des mules et des sandales à brides réglables. Beauté ET confort." },
  { title: "La lingerie adaptée", text: "Investissez dans un bon soutien-gorge d'allaitement dès le 7e mois. Il servira aussi les premiers mois après l'accouchement." },
];

const articles = [
  { id: 1, cat: "Guide", title: "La garde-robe de grossesse idéale : 10 pièces pour 9 mois de style", excerpt: "Pas besoin de 50 tenues. Avec ces 10 pièces bien choisies, vous serez élégante chaque jour.", image: img.hero, date: "16 Mars 2026", readTime: "8 min", views: 7890 },
  { id: 2, cat: "Shooting", title: "10 idées de shooting maternité inspirées de la culture africaine", excerpt: "Wax, bijoux dorés, natures lumineuses : des idées de photos de grossesse sublimes et originales.", image: img.shooting, date: "14 Mars 2026", readTime: "5 min", views: 6340 },
  { id: 3, cat: "Beauté", title: "Skincare grossesse : les actifs sûrs et ceux à éviter absolument", excerpt: "Rétinol, acide salicylique, vitamine C : notre guide complet des ingrédients pendant la grossesse.", image: "https://images.unsplash.com/photo-1556228852-80f751b01f9c?w=800&q=80", date: "11 Mars 2026", readTime: "6 min", views: 5120 },
  { id: 4, cat: "Shopping", title: "Mode maternité africaine : les marques qui habillent les futures mamans", excerpt: "Des créateurs africains qui proposent des pièces de grossesse stylées et confortables.", image: "https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=800&q=80", date: "9 Mars 2026", readTime: "4 min", views: 4560 },
];

export function FemmesEnceintes() {
  return (
    <div>
      <EditableSection pageId="femmes-enceintes" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Femmes Enceintes</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Femmes Enceintes" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Femmes Enceintes</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              9 mois de style & de bien-être
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Mode maternité, beauté grossesse, shooting inspiration et préparation de l'arrivée de bébé : tout pour vivre ces mois uniques avec élégance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* RUBRIQUES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {rubriques.map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="text-center p-5 border border-black/5 hover:shadow-sm cursor-pointer transition-all">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${r.color}12` }}>
                  <r.icon size={22} style={{ color: r.color }} />
                </div>
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{r.title}</h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{r.desc}</p>
                <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{r.count} articles</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LES ESSENTIELS */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[2px] bg-[#D4568A]" />
                <div>
                  <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Essentiels</span>
                  <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>La garde-robe de grossesse</h2>
                </div>
              </div>
              <div className="space-y-3">
                {essentiels.map((e, i) => (
                  <motion.div key={e.name} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="bg-white border border-black/5 p-4 flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#D4568A] mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="m-0 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{e.name}</h4>
                        <span className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355] shrink-0" style={{ fontSize: "9px", fontWeight: 700 }}>{e.trimestre}</span>
                      </div>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>{e.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="h-[350px] lg:h-[480px] overflow-hidden">
              <ImageWithFallback src={img.shooting} alt="Mode maternité" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONSEILS */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Astuces</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Conseils mode futures mamans</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {conseils.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 p-5 hover:border-white/20 transition-colors">
                <Lightbulb size={18} className="text-[#D4B68A] mb-3" />
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>{c.title}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4568A]" />
              <div>
                <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Articles Femmes Enceintes</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-white border border-black/5 overflow-hidden hover:shadow-md transition-all">
                <div className="h-[160px] overflow-hidden relative">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#D4568A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                </div>
                <div className="p-4">
                  <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                  <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px" }}>
                    <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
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
          <Heart size={32} className="text-[#D4568A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Préparez aussi l'arrivée de bébé
          </h3>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/nouveau-ne" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Nouveau-Né <ArrowRight size={14} />
            </Link>
            <Link to="/femmes-mamans" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Femmes & Mamans <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CATALOGUE */}
      <ShopCatalogSection shopSlug="femmes-enceintes" />
    </div>
  );
}