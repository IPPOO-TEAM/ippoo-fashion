import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ArrowRight, Clock, Gem, Crown, CircleDot, Star, Heart, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1613274507364-1ec1bf76ae50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwamV3ZWxyeSUyMGdvbGQlMjBiZWFkcyUyMGhhbmRtYWRlfGVufDF8fHx8MTc3Mzc4NjgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  earrings: "https://images.unsplash.com/photo-1773594029595-a80da0f39392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwZWFycmluZ3MlMjBwb3J0cmFpdCUyMGNsb3NlfGVufDF8fHx8MTc3Mzc4NjgyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bracelet: "https://images.unsplash.com/photo-1758995116383-f51775896add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZ29sZCUyMGJyYWNlbGV0JTIwY3VmZiUyMGpld2VscnklMjBoYW5kbWFkZXxlbnwxfHx8fDE3NzM3OTgyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beads: "https://images.unsplash.com/photo-1760726743536-019e9e2b06b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhZGVkJTIwbmVja2xhY2UlMjBjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3Mzc5ODIxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { icon: Crown, name: "Boucles d'oreilles", desc: "Créoles massives, pendantes en or, clous discrets. La pièce maîtresse qui encadre le visage et capte la lumière.", count: 48, color: "#C9A84C" },
  { icon: CircleDot, name: "Colliers & Chaînes", desc: "Ras-de-cou en perles, sautoirs dorés, colliers de perles traditionnels. Chaque longueur crée un effet différent.", count: 36, color: "#B86B5A" },
  { icon: Gem, name: "Bracelets & Manchettes", desc: "Joncs empilés, manchettes gravées, bracelets de cheville. L'accumulation maîtrisée comme signature.", count: 32, color: "#D4568A" },
  { icon: Star, name: "Bagues & Chevalières", desc: "Bagues statement, chevalières ancestrales, alliance de matières brutes et travaillées.", count: 24, color: "#6B4A8A" },
  { icon: Heart, name: "Bijoux de Corps", desc: "Chaînes de taille, bijoux de tête, parures de mariage. L'art de sublimer chaque partie du corps.", count: 18, color: "#1A1A1A" },
  { icon: Sparkles, name: "Bijoux Artisanaux", desc: "Pièces uniques en bronze, laiton, perles de verre. L'artisanat africain au sommet de son expression.", count: 42, color: "#8B6B4A" },
];

const articles = [
  { id: 1, cat: "GUIDE", title: "Or, vermeil, plaqué : comprendre les différents dorages", excerpt: "Investir dans la bonne qualité selon votre budget et votre usage quotidien.", readTime: "6 min", date: "16 Mars 2026" },
  { id: 2, cat: "TENDANCE", title: "Le retour des perles africaines traditionnelles", excerpt: "Des perles vénitiennes de traite aux créations contemporaines : une histoire riche.", readTime: "8 min", date: "14 Mars 2026" },
  { id: 3, cat: "STYLE", title: "L'art de l'accumulation : empiler sans surcharger", excerpt: "Les règles pour superposer colliers, bracelets et bagues avec élégance.", readTime: "5 min", date: "12 Mars 2026" },
  { id: 4, cat: "ENTRETIEN", title: "Nettoyer et protéger ses bijoux en or et laiton", excerpt: "Les gestes simples qui préservent l'éclat et prolongent la durée de vie.", readTime: "4 min", date: "10 Mars 2026" },
];

export function Bijoux() {
  return (
    <div>
      <EditableSection pageId="bijoux" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span><span className="text-[#1A1A1A]">Bijoux</span>
        </div>
      </div>

      <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Bijoux africains" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16" style={{ minHeight: "60vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Rubrique Bijoux</span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1 }}>
              L'or, les perles,<br />l'<span className="text-[#C9A84C]">éclat de soi</span>
            </h1>
            <p className="text-white/70 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              Les bijoux africains sont bien plus que des ornements. Ils racontent l'identité, le statut, l'histoire, et subliment chaque silhouette avec caractère.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Catégories</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>Explorer par type</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white p-6 border border-black/5 hover:border-[#C9A84C]/40 transition-all cursor-pointer group">
                  <div className="flex items-start justify-between mb-3">
                    <Icon size={24} style={{ color: c.color }} />
                    <span className="text-[#6B6355] bg-[#FAF8F5] px-2 py-0.5" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} pièces</span>
                  </div>
                  <h3 className="text-[#1A1A1A] group-hover:text-[#C9A84C] transition-colors mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{c.name}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{c.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured with image */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative overflow-hidden" style={{ height: "450px" }}>
                <ImageWithFallback src={img.earrings} alt="Bijoux portrait" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>L'art du bijou</span>
              <h2 className="text-[#1A1A1A] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 34px)" }}>Chaque pièce raconte une histoire</h2>
              <p className="text-[#6B6355] mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Des perles de verre de Krobo au Ghana aux bijoux touaregs en argent du Niger, chaque tradition bijoutière africaine porte un langage propre. Les formes, les matières et les techniques de fabrication sont autant de codes culturels qui s'intègrent aujourd'hui dans une esthétique contemporaine et universelle.
              </p>
              <div className="space-y-3">
                {articles.map((a) => (
                  <div key={a.id} className="flex items-start gap-3 p-3 bg-[#FAF8F5] cursor-pointer hover:bg-[#F5F0EB] transition-colors">
                    <span className="w-6 h-6 bg-[#C9A84C] text-white flex items-center justify-center flex-shrink-0 mt-0.5" style={{ fontSize: "10px", fontWeight: 700 }}>{a.id}</span>
                    <div>
                      <span className="text-[#C9A84C] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                      <h4 className="text-[#1A1A1A] m-0" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                      <p className="text-[#6B6355] m-0 mt-1" style={{ fontSize: "11px" }}>{a.excerpt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <StripCTA
        text="Bijoux artisanaux africains &mdash; pi&egrave;ces uniques en or, laiton et perles"
        buttonText="Voir la collection"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ShopCatalogSection shopSlug="bijoux" />

      <BannerCTA
        variant="dark"
        title="Bijoux sur mesure &amp; personnalisation"
        subtitle="Nos artisans cr&eacute;ent des pi&egrave;ces uniques adapt&eacute;es &agrave; vos envies. Gravure, choix des mat&eacute;riaux et design exclusif."
        buttonText="Demander un devis"
        buttonLink="/conseil-personnalise"
        secondaryText="Voir les boutiques"
        secondaryLink="/boutiques"
      />
    </div>
  );
}