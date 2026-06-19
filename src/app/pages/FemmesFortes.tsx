import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { ArrowRight, Heart, Star, Crown, Sparkles, TrendingUp, Award, ShoppingBag, Clock, Eye, Lightbulb, ChevronRight, CheckCircle } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1741174174065-a1312dfa9c0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJ2eSUyMHBsdXMlMjBzaXplJTIwd29tYW4lMjBfYXNoaW9uJTIwY29uZmlkZW50fGVufDF8fHx8MTc3Mzc4OTg0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1583932387999-dcc7fb40bc40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVzJTIwc2l6ZSUyMG1vZGVsJTIwcnVud2F5JTIwY2F0d2FsayUyMGZhc2hpb24lMjBzaG93fGVufDF8fHx8MTc3Mzc5MTQxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1770777352681-2fb5f5677d0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJ2eSUyMHdvbWFuJTIwY29uZmlkZW50JTIwcG93ZXIlMjBkcmVzcyUyMGVsZWdhbnQlMjBhZnJpY2FufGVufDF8fHx8MTc3Mzc5ODY0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colorful: "https://images.unsplash.com/photo-1663044023988-6682a5e55a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdHJvbmclMjBjb25maWRlbnQlMjBwb3dlciUyMHN1aXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM3OTgyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const rubriques = [
  { icon: Crown, title: "Sublimer ses courbes", desc: "Les coupes qui valorisent chaque silhouette : drapés, tailles empire, robes portefeuille et plus.", color: "#D4568A" },
  { icon: TrendingUp, title: "Tendances curvy", desc: "Les dernières collections des marques qui célèbrent toutes les tailles avec style.", color: "#F97316" },
  { icon: ShoppingBag, title: "Shopping guide", desc: "Sélection de marques africaines et internationales avec des gammes de tailles inclusives.", color: "#0066FF" },
  { icon: Sparkles, title: "Body confidence", desc: "Conseils style, posture et attitude pour rayonner avec assurance au quotidien.", color: "#10B981" },
];

const coupes = [
  { name: "Robe portefeuille", avantage: "Marque la taille, crée une silhouette en sablier, tombe avec fluidité.", taille: "Toutes tailles", image: img.colorful },
  { name: "Taille empire", avantage: "Valorise la poitrine, libère le ventre, allonge la silhouette.", taille: "44–60", image: img.hero },
  { name: "Pantalon palazzo", avantage: "Équilibre les hanches, effet élancé, confort absolu.", taille: "40–58", image: img.street },
  { name: "Boubou structuré", avantage: "Ampleur maîtrisée, élégance africaine, présence majestueuse.", taille: "Toutes tailles", image: img.runway },
  { name: "Jupe crayon midi", avantage: "Dessine les courbes avec raffinement, tenue formelle parfaite.", taille: "42–56", image: img.colorful },
  { name: "Combinaison fluide", avantage: "Silhouette longue et fluide, idéale pour les occasions.", taille: "40–54", image: img.hero },
];

const marques = [
  { name: "Maki Oh", origin: "Nigeria", range: "XS–4XL", specialite: "Wax contemporain inclusif" },
  { name: "Tongoro", origin: "Sénégal", range: "XS–3XL", specialite: "Mode africaine accessible" },
  { name: "Elexiay", origin: "Nigeria", range: "S–5XL", specialite: "Crochet et maille artisanale" },
  { name: "Christie Brown", origin: "Ghana", range: "XS–4XL", specialite: "Pr\u00eat \u00e0 porter de luxe inclusif" },
];

const articles = [
  { id: 1, cat: "Guide", title: "20 looks qui prouvent que le style n'a pas de taille", excerpt: "Inspiration mode pour toutes les morphologies : des tenues qui célèbrent chaque courbe.", image: img.runway, date: "16 Mars 2026", readTime: "8 min", views: 9450 },
  { id: 2, cat: "Shopping", title: "Les 10 marques africaines plus size à connaître absolument", excerpt: "De Dakar à Lagos, ces créateurs proposent des pièces stylées en XL et au-delà.", image: img.hero, date: "14 Mars 2026", readTime: "6 min", views: 7230 },
  { id: 3, cat: "Conseils", title: "Les 5 coupes qui flattent toutes les silhouettes courbes", excerpt: "Robe portefeuille, taille empire, palazzo : le guide des coupes infaillibles.", image: img.colorful, date: "11 Mars 2026", readTime: "5 min", views: 5670 },
  { id: 4, cat: "Body confidence", title: "Témoignages : comment j'ai appris à aimer mon corps à travers la mode", excerpt: "3 femmes partagent leur parcours vers la confiance en soi et le style qui leur ressemble.", image: img.street, date: "9 Mars 2026", readTime: "10 min", views: 8120 },
];

const astuces = [
  { title: "Investir dans les sous-vêtements", text: "Un bon soutien-gorge et une culotte gainante changent la tombée de tous vos vêtements. C'est la base invisible." },
  { title: "Les matières fluides sont vos alliées", text: "Jersey, crêpe et viscose épousent les formes sans serrer. Évitez les matières rigides qui créent des plis." },
  { title: "La ceinture, votre meilleure amie", text: "Placée à la taille naturelle, elle structure la silhouette et crée un effet sablier immédiat." },
  { title: "Oser la couleur", text: "Non, le noir n'amincit pas magiquement. Les couleurs vives illuminent le teint et attirent le regard là où vous le souhaitez." },
  { title: "Les imprimés à bonne échelle", text: "Choisissez des motifs proportionnés à votre silhouette. Les petits imprimés sur de grandes surfaces écrasent, les motifs moyens à grands flattent." },
  { title: "Le confort n'est pas l'ennemi du style", text: "Si c'est inconfortable, vous ne le porterez pas. Cherchez l'intersection entre ce qui est beau ET agréable à porter." },
];

export function FemmesFortes() {
  return (
    <div>
      <EditableSection pageId="femmes-fortes" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Femmes Fortes</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Femmes Fortes" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Femmes Fortes</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>Mode inclusive</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              La mode célèbre toutes les silhouettes
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Des looks qui subliment chaque courbe avec élégance. Conseils morphologie, marques inclusives, shopping guide et body confidence pour rayonner avec style.
            </p>
          </motion.div>
        </div>
      </section>

      {/* RUBRIQUES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {rubriques.map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="text-center p-5 border border-black/5 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${r.color}12` }}>
                  <r.icon size={22} style={{ color: r.color }} />
                </div>
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{r.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COUPES QUI FLATTENT */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#D4568A]" />
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Guide coupes</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Les coupes qui subliment</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coupes.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white border border-black/5 overflow-hidden group cursor-pointer hover:shadow-md transition-all">
                <div className="h-[160px] overflow-hidden">
                  <ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{c.name}</h4>
                    <span className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>{c.taille}</span>
                  </div>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{c.avantage}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ASTUCES */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Astuces</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>
              Conseils de styliste pour les courbes
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {astuces.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 p-5 hover:border-white/20 transition-colors">
                <Lightbulb size={18} className="text-[#D4B68A] mb-3" />
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>{a.title}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{a.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[2px] bg-[#0066FF]" />
            <div>
              <span className="text-[#0066FF] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Marques</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Marques africaines inclusives</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {marques.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-black/6 p-5 text-center hover:shadow-sm transition-all cursor-pointer">
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{m.name}</h4>
                <span className="text-[#B86B5A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{m.origin}</span>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px" }}>{m.specialite}</p>
                <span className="inline-block px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>Tailles : {m.range}</span>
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
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Articles Femmes Fortes</h2>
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
          <Crown size={32} className="text-[#D4568A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Chaque corps mérite d'être célébré
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Découvrez nos formations style et relooking adaptées à toutes les morphologies.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/formation-stylisme" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Formations <ArrowRight size={14} />
            </Link>
            <Link to="/relooking" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Relooking <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ShopCatalogSection shopSlug="femmes-fortes" />
    </div>
  );
}