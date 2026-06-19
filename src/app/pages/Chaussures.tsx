import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { Clock, Footprints, Star, Heart, Sparkles, Crown, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1768212565253-112c8a70b272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaG9lcyUyMGhlZWxzJTIwYWZyaWNhbiUyMGZhc2hpb258ZW58MXx8fHwxNzczNzg2ODE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sneakers: "https://images.unsplash.com/photo-1752694909919-77e24bb29e4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHNuZWFrZXJzJTIwc2hvZXMlMjBkaXNwbGF5JTIwbW9kZXJuJTIwc3RyZWV0fGVufDF8fHx8MTc3Mzc5ODIxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  boots: "https://images.unsplash.com/photo-1699371831257-c52da716a213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYm9vdHMlMjBhcnRpc2FuJTIwaGFuZG1hZGUlMjBicm93biUyMGNyYWZ0fGVufDF8fHx8MTc3Mzc5ODIxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sandals: "https://images.unsplash.com/photo-1625318880107-49baad6765fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kYWxzJTIwZmxhdCUyMGxlYXRoZXIlMjBzdW1tZXIlMjB3b21lbiUyMGVsZWdhbnR8ZW58MXx8fHwxNzczNzk4MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bridal: "https://images.unsplash.com/photo-1770150138451-c2b898d02c25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYnJpZGFsJTIwc2hvZXMlMjBzYXRpbiUyMGNyeXN0YWxzJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM3OTgyMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  heels: "https://images.unsplash.com/photo-1637003833874-971d4da7eea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHN0aWxldHRvJTIwaGVlbHMlMjBmYXNoaW9uJTIwc2hvZXN8ZW58MXx8fHwxNzczNzg2ODI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { icon: Crown, name: "Escarpins & Talons", desc: "Le pouvoir du talon : escarpins classiques, mules sculptées, sandales à talons. Élégance et stature.", count: 35, color: "#B86B5A" },
  { icon: Footprints, name: "Sandales & Mules", desc: "Sandales plates, tongs en cuir, mules confort. La liberté du pied en toute saison.", count: 42, color: "#C9A84C" },
  { icon: Sparkles, name: "Sneakers & Sport", desc: "Baskets tendance, sneakers de créateurs, chaussures de ville sport-chic. Le casual élégant.", count: 28, color: "#D4568A" },
  { icon: Star, name: "Boots & Bottines", desc: "Bottines western, chelsea boots, cuissardes. La chaussure statement de la saison fraîche.", count: 22, color: "#1A1A1A" },
  { icon: Zap, name: "Chaussures Artisanales", desc: "Babouches marocaines, sandales massaï, mocassins en cuir tressé. L'artisanat chaussant africain.", count: 18, color: "#8B6B4A" },
  { icon: Heart, name: "Chaussures de Cérémonie", desc: "Modèles de mariage, soirée, gala. Strass, satin, dorures pour les grandes occasions.", count: 15, color: "#6B4A8A" },
];

const articles = [
  { id: 1, cat: "GUIDE", title: "Choisir la bonne hauteur de talon selon l'occasion", excerpt: "Du kitten heel au stiletto : comment adapter la hauteur à votre tenue et votre confort.", readTime: "6 min", date: "16 Mars 2026" },
  { id: 2, cat: "TENDANCE", title: "Les sandales africaines qui conquièrent le monde", excerpt: "Des créateurs du continent aux pieds des stars : le savoir-faire artisanal qui séduit.", readTime: "7 min", date: "14 Mars 2026" },
  { id: 3, cat: "STYLE", title: "5 paires de chaussures pour un dressing complet", excerpt: "Les essentielles qui couvrent 95% de vos besoins, du quotidien au soir.", readTime: "5 min", date: "12 Mars 2026" },
];

const tips = [
  "Investir dans une bonne paire de chaussures vaut mieux que 5 paires médiocres",
  "Les semelles en cuir se patinent avec le temps et deviennent plus confortables",
  "Alterner ses chaussures : ne jamais porter la même paire deux jours de suite",
  "Un escarpin nude allonge visuellement la jambe de 5 à 10 centimètres",
  "Pour les sandales plates, choisir un modèle avec un minimum de maintien à la cheville",
  "Entretenir le cuir avec un cirage adapté prolonge la durée de vie de 3 à 5 ans",
];

export function Chaussures() {
  return (
    <div>
      <EditableSection pageId="chaussures" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span><span className="text-[#1A1A1A]">Chaussures</span>
        </div>
      </div>

      <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Chaussures mode" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16" style={{ minHeight: "60vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Rubrique Chaussures</span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1 }}>
              Le pas qui fait<br />la <span className="text-[#C9A84C]">différence</span>
            </h1>
            <p className="text-white/70 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              La chaussure définit l'allure. Escarpins, sandales artisanales, sneakers ou boots : chaque paire raconte une intention et transforme une silhouette.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <h2 className="text-[#1A1A1A] text-center mb-12" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>Catégories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white p-6 border border-black/5 hover:border-[#B86B5A]/40 transition-all cursor-pointer group">
                  <div className="flex items-start justify-between mb-3">
                    <Icon size={24} style={{ color: c.color }} />
                    <span className="text-[#6B6355] bg-[#FAF8F5] px-2 py-0.5" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} modèles</span>
                  </div>
                  <h3 className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{c.name}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{c.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured + Articles */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative overflow-hidden" style={{ height: "400px" }}>
              <ImageWithFallback src={img.heels} alt="Chaussures" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>Sélection du moment</h3>
                <p className="text-white/70" style={{ fontSize: "14px" }}>Les modèles qui font tourner les têtes cette saison</p>
              </div>
            </motion.div>
            <div className="space-y-5">
              {articles.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="p-5 border border-black/5 hover:border-[#B86B5A]/30 transition-all cursor-pointer group">
                  <span className="text-[#B86B5A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                  <h4 className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors mb-2 mt-1" style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}><Clock size={11} /> {a.readTime} <span>•</span> {a.date}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8">
          <h2 className="text-white text-center mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Conseils chaussures</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tips.map((tip, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex gap-3 items-start">
                <span className="w-6 h-6 flex-shrink-0 bg-[#C9A84C] text-white flex items-center justify-center mt-0.5" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                <p className="text-white/70 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StripCTA
        text="700 mod&egrave;les de chaussures africaines &mdash; artisanales et contemporaines"
        buttonText="Explorer"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ShopCatalogSection shopSlug="chaussures" title="700 mod&egrave;les de chaussures" subtitle="7 cat&eacute;gories, 100 mod&egrave;les chacune. Cliquez pour explorer." />

      <BannerCTA
        variant="gradient"
        title="Chaussures sur mesure artisanales"
        subtitle="Nos artisans cr&eacute;ent des chaussures uniques en cuir tann&eacute; main, adapt&eacute;es &agrave; votre pied et votre style."
        buttonText="Commander sur mesure"
        buttonLink="/conseil-personnalise"
        secondaryText="Voir les boutiques"
        secondaryLink="/boutiques"
      />
    </div>
  );
}