import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ArrowRight, Clock, Eye, Palette, Sparkles, Scissors, Layers } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1753161028036-e0343f2e2cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGluZyUyMHRpcHMlMjBvdXRmaXQlMjBtaXJyb3J8ZW58MXx8fHwxNzczNjE0NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  morpho: "https://images.unsplash.com/photo-1646554623898-db678ceff98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJvZHklMjBzaWxob3VldHRlJTIwZmFzaGlvbiUyMHBvc3R1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc3MzYxNDc0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colors: "https://images.unsplash.com/photo-1687089119655-93feea2f02c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGZhYnJpYyUyMHN3YXRjaGVzJTIwdGV4dGlsZSUyMGRlc2lnbiUyMHRlcnJhY290dGF8ZW58MXx8fHwxNzczNjA5OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  minimal: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHRyZW5kJTIwY29sb3JmdWwlMjBjbG90aGluZyUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzM2MDk5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  inspo: "https://images.unsplash.com/photo-1770777352681-2fb5f5677d0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdHlsZSUyMGluc3BpcmF0aW9uJTIwbG9va2Jvb2slMjBmYXNoaW9uJTIwcG9zZXxlbnwxfHx8fDE3NzM4MTU1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1726495524246-00d680bbf389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOYWlyb2JpJTIwc3RyZWV0JTIwc3R5bGUlMjBhZnJpY2FuJTIweW91dGglMjB0cmVuZHklMjBvdXRmaXQlMjBjaXR5fGVufDF8fHx8MTc3MzgxNTU4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const pillars = [
  { icon: Scissors, name: "Morphologie", count: 13, color: "#EF4444", desc: "S'habiller selon sa silhouette pour se sublimer chaque jour." },
  { icon: Palette, name: "Couleurs", count: 9, color: "#F97316", desc: "Associer les teintes pour un look impactant et harmonieux." },
  { icon: Sparkles, name: "Inspirations", count: 17, color: "#E91E8C", desc: "Moodboards, lookbooks et idees de looks editoriaux." },
  { icon: Layers, name: "Minimalisme", count: 11, color: "#0066FF", desc: "L'art de la garde-robe capsule et du less is more." },
];

const articles = [
  { id: 1, cat: "Morphologie", title: "Guide complet : s'habiller selon sa silhouette A, H, V ou O", excerpt: "Identifiez votre type de corps et decouvrez les coupes qui vous subliment naturellement.", image: img.morpho, date: "15 Mars 2026", readTime: "10 min", views: 6780 },
  { id: 2, cat: "Couleurs", title: "Colorimetrie : trouvez les teintes qui illuminent votre carnation", excerpt: "Du warm autumn au cool winter, votre palette personnelle pour ne plus jamais se tromper.", image: img.colors, date: "14 Mars 2026", readTime: "8 min", views: 5430 },
  { id: 3, cat: "Inspiration", title: "20 looks editoriaux a reproduire ce printemps 2026", excerpt: "Notre moodboard de la saison : silhouettes fluides, couleurs terre et accessoires dores.", image: img.inspo, date: "13 Mars 2026", readTime: "6 min", views: 4120 },
  { id: 4, cat: "Minimalisme", title: "Garde-robe capsule : 30 pieces pour 100 tenues", excerpt: "Construisez un dressing intelligent avec des basiques modulables.", image: img.minimal, date: "12 Mars 2026", readTime: "7 min", views: 3560 },
  { id: 5, cat: "Street Style", title: "Les regles d'or du layering a l'africaine", excerpt: "Superposer les textures, les motifs et les couleurs avec audace et equilibre.", image: img.street, date: "11 Mars 2026", readTime: "5 min", views: 2890 },
];

export function Style() {
  return (
    <div>
      <EditableSection pageId="style" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Style</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Style" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)" }} />
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#EF4444" }}>Style</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Printemps-Ete 2026</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'art du style
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Morphologie, harmonisation des couleurs, inspirations mode : tous les conseils pour affirmer votre style personnel.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Univers</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Les piliers du style</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-[#F5F0EB] hover:bg-white border border-transparent hover:border-black/10 p-5 text-center transition-all hover:shadow-sm cursor-pointer">
                <p.icon size={24} style={{ color: p.color }} className="mx-auto mb-3" />
                <h3 className="m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{p.name}</h3>
                <span className="text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>{p.count} articles</span>
                <p className="text-[#6B6355] m-0 mt-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#EF4444] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Articles style</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#EF4444" }}>{articles[0].cat}</span>
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }}>{articles[0].title}</h3>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={11} /> {articles[0].readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 5).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#EF4444] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StripCTA
        text="Trouvez les pi&egrave;ces cl&eacute;s pour affirmer votre style personnel"
        buttonText="Voir le catalogue"
        buttonLink="/catalogue"
        variant="dark"
      />

      <ProductsSection seed="style" count={8} title="Shopping style" subtitle="Selection mode" accentColor="#EF4444" />

      <BannerCTA
        variant="gradient"
        title="Votre style, magnifi&eacute;"
        subtitle="Un styliste IPPOO analyse votre morphologie, vos couleurs et votre personnalit&eacute; pour cr&eacute;er votre signature mode."
        buttonText="R&eacute;server un conseil"
        buttonLink="/conseil-personnalise"
        secondaryText="En savoir plus"
        secondaryLink="/relooking"
      />
    </div>
  );
}