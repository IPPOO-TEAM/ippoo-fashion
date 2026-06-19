import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ArrowRight, Clock, Scissors, Layers, Droplets, Sun, Leaf, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1743404025748-31f5d74a8702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGV4dGlsZSUyMHdlYXZpbmclMjBhcnRpc2FuJTIwbG9vbXxlbnwxfHx8fDE3NzM3ODY4MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  kente: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwZ2hhbmElMjB3ZWF2aW5nJTIwY29sb3JmdWwlMjBzdHJpcHN8ZW58MXx8fHwxNzczNzk4MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wax: "https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwd2F4JTIwcHJpbnQlMjBjb2xvcmZ1bCUyMGZhYnJpY3xlbnwxfHx8fDE3NzM3ODY4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const textiles = [
  { icon: Layers, name: "Wax & Ankara", desc: "Imprimés hollandais revisités, motifs géométriques et floraux. Le tissu emblématique de la mode africaine contemporaine.", color: "#B86B5A" },
  { icon: Scissors, name: "Bogolan", desc: "Tissu teint à la boue du Mali. Techniques ancestrales transmises de génération en génération pour des motifs uniques.", color: "#8B6B4A" },
  { icon: Droplets, name: "Kente", desc: "Tissu royal du Ghana, tissé à la main en bandes étroites. Chaque motif porte un nom et raconte une histoire.", color: "#C9A84C" },
  { icon: Sun, name: "Bazin", desc: "Coton damassé brillant, pilier des tenues ouest-africaines. Disponible en textures riches et couleurs vibrantes.", color: "#D4568A" },
  { icon: Leaf, name: "Adire", desc: "Technique yoruba de teinture à l'indigo sur coton. Motifs tie-dye artisanaux d'une beauté organique.", color: "#2D5A8F" },
  { icon: Sparkles, name: "Soie & Organza", desc: "Matières nobles pour les occasions spéciales. Légèreté, transparence et fluidité pour des silhouettes aériennes.", color: "#6B4A8A" },
];

const articles = [
  { id: 1, cat: "GUIDE", title: "Reconnaître un vrai wax hollandais : 5 critères infaillibles", excerpt: "Qualité du coton, netteté des motifs, odeur caractéristique… Tout pour éviter les contrefaçons.", readTime: "7 min", date: "16 Mars 2026", image: img.wax },
  { id: 2, cat: "TRADITION", title: "Le bogolan malien : de l'artisanat au prêt-à-porter", excerpt: "Comment ce tissu millénaire conquiert les podiums internationaux et les dressings urbains.", readTime: "8 min", date: "15 Mars 2026", image: img.hero },
  { id: 3, cat: "TENDANCE", title: "Mixer les imprimés : oser le clash des motifs africains", excerpt: "Règles et libertés pour associer plusieurs tissus dans un look cohérent et audacieux.", readTime: "6 min", date: "14 Mars 2026", image: img.kente },
  { id: 4, cat: "ENTRETIEN", title: "Laver et conserver ses tissus africains sans les abîmer", excerpt: "Températures, détergents, séchage : les gestes qui préservent l'éclat et la tenue de vos pièces.", readTime: "5 min", date: "13 Mars 2026", image: img.hero },
];

const tips = [
  "Toujours laver un wax à l'eau froide la première fois pour fixer les couleurs",
  "Le bogolan se porte toute l'année grâce à son coton naturellement respirant",
  "3 mètres de tissu suffisent pour une robe simple ou une jupe portefeuille",
  "Mélanger un imprimé wax avec un basique uni crée un équilibre parfait",
  "Le kente authentique se reconnaît au toucher : rigide mais souple à la fois",
  "Conserver vos tissus à l'abri de la lumière directe pour préserver les pigments",
];

export function Textile() {
  const [activeTextile, setActiveTextile] = React.useState(0);

  return (
    <div>
      <EditableSection pageId="textile" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span><span className="text-[#1A1A1A]">Textile</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Textile africain" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16" style={{ minHeight: "60vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Rubrique Textile</span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1 }}>
              L'âme du <span className="text-[#C9A84C]">tissu africain</span>
            </h1>
            <p className="text-white/70 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              Du wax au bogolan, du kente au bazin : chaque tissu raconte une histoire, un territoire, un savoir-faire. Découvrez les matières qui font la richesse de la mode africaine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Textiles grid */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Les matières</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>Les grands textiles africains</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {textiles.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className={`bg-white p-6 border transition-all cursor-pointer ${activeTextile === i ? "border-[#B86B5A] shadow-lg" : "border-black/5 hover:border-[#B86B5A]/30"}`}
                  onClick={() => setActiveTextile(i)}
                >
                  <Icon size={24} style={{ color: t.color }} className="mb-4" />
                  <h3 className="text-[#1A1A1A] mb-2" style={{ fontSize: "18px", fontWeight: 700 }}>{t.name}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{t.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>À lire</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>Articles textile</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-white border border-black/5 hover:shadow-lg transition-shadow">
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#B86B5A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                </div>
                <div className="p-5">
                  <h4 className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors mb-2" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] mb-3 m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}><Clock size={11} /> {a.readTime} <span>•</span> {a.date}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8">
          <h2 className="text-white text-center mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Conseils d'expert textile</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tips.map((tip, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex gap-3 items-start">
                <span className="w-6 h-6 flex-shrink-0 bg-[#C9A84C] text-white flex items-center justify-center mt-0.5" style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                <p className="text-white/70 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Catalog Section */}
      <ShopCatalogSection shopSlug="textile" />
    </div>
  );
}