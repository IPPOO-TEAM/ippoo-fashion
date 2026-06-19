import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { DualCTA } from "../components/CTASection";
import {
  Clock, Eye, Leaf, Recycle, Globe, ShieldCheck, Heart,
  ArrowRight, ChevronRight, TreePine, Droplets,
} from "lucide-react";
import figBantuKnots from "figma:asset/02a8abb52805f17ffb4cccfde22b7012ab4fe08f.png";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1695755011384-ec05b858c615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28lMjBmYXNoaW9uJTIwZXRoaWNhbCUyMGNsb3RoaW5nJTIwYnJhbmQlMjBtb2RlbHxlbnwxfHx8fDE3NzM2MTEzMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  workshop: "https://images.unsplash.com/photo-1684259499086-93cb3e555803?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMHRleHRpbGUlMjByZWN5Y2xlZCUyMGZhYnJpYyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3MzYxMTMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cotton: "https://images.unsplash.com/photo-1601241773118-9e67091e199e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBsaW5lbiUyMG5hdHVyYWwlMjBmYWJyaWMlMjB0ZXh0dXJlJTIwd2VhdmV8ZW58MXx8fHwxNzczNjA1MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegant: "https://images.unsplash.com/photo-1611580045568-7201033c7a3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBib2R5JTIwcG9zaXRpdml0eSUyMGNvbmZpZGVudCUyMGJlYXV0aWZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3MzgxNTU4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  atelier: "https://images.unsplash.com/photo-1684259498917-b0cde0133e14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYXRlbGllciUyMHdvcmtzaG9wJTIwc2V3aW5nJTIwZGVzaWduZXIlMjBzdHVkaW98ZW58MXx8fHwxNzczNjA2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  market: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGV4dGlsZSUyMG1hcmtldCUyMGZhYnJpYyUyMHJvbGxzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzczNjA1MDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const principles = [
  { icon: Leaf, title: "Matieres naturelles", desc: "Coton bio, lin, chanvre et fibres vegetales issues de cultures responsables.", color: "#10B981", stat: "78%" },
  { icon: Recycle, title: "Upcycling & seconde main", desc: "Transformer les textiles existants en nouvelles creations de valeur.", color: "#0066FF", stat: "62%" },
  { icon: Globe, title: "Commerce equitable", desc: "Remuneration juste des artisans et transparence de la chaine de production.", color: "#F97316", stat: "45%" },
  { icon: ShieldCheck, title: "Labels certifies", desc: "Nos certifications qui garantissent l'engagement.", color: "#E91E8C", stat: "34%" },
];

const brands = [
  { name: "Sahel Ethique", origin: "Ouagadougou", specialty: "Coton bio tisse main", commitment: "Zero dechet, artisanat local", image: img.cotton },
  { name: "Reborn Collective", origin: "Lagos", specialty: "Upcycling wax & denim", commitment: "100% textiles recycles", image: img.workshop },
  { name: "Terre Mere", origin: "Dakar", specialty: "Teintures vegetales", commitment: "Circuits courts, zero chimique", image: img.market },
  { name: "Conscious Couture", origin: "Abidjan", specialty: "Pret-a-porter eco-luxe", commitment: "Certification GOTS, Fair Trade", image: img.atelier },
];

const articles = [
  { id: 1, cat: "Dossier", title: "Mode durable en Afrique : la revolution verte est en marche", excerpt: "Comment les createurs africains redefinissent la mode ethique avec des solutions innovantes.", image: img.hero, date: "15 Mars 2026", readTime: "10 min", views: 4890 },
  { id: 2, cat: "Guide", title: "Construire une garde-robe eco-responsable en 10 etapes", excerpt: "Les principes cles pour consommer moins mais mieux.", image: img.elegant, date: "14 Mars 2026", readTime: "8 min", views: 3560 },
  { id: 3, cat: "Artisanat", title: "Teintures vegetales : les couleurs naturelles du continent", excerpt: "Indigo, henné, curcuma : les techniques ancestrales au service de la mode durable.", image: img.market, date: "13 Mars 2026", readTime: "6 min", views: 2890 },
  { id: 4, cat: "Innovation", title: "Les textiles du futur : fibres de banane, ananas et baobab", excerpt: "Des matieres premieres africaines qui revolutionnent l'industrie textile mondiale.", image: img.cotton, date: "12 Mars 2026", readTime: "7 min", views: 3120 },
];

const impact = [
  { label: "Eau economisee par an", value: "2.7M", unit: "litres", color: "#0066FF" },
  { label: "Artisans soutenus", value: "1 200", unit: "+", color: "#F97316" },
  { label: "CO2 evite", value: "340", unit: "tonnes", color: "#10B981" },
  { label: "Textiles recycles", value: "85", unit: "tonnes", color: "#E91E8C" },
];

export function ModeDurable() {
  return (
    <div>
      <EditableSection pageId="mode-durable" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Mode Durable</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Mode Durable" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)" }} />

        {/* Editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figBantuKnots} alt="" className="w-[240px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#10B981" }}>Mode Durable</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}><strong>36</strong> articles &bull; <strong>12</strong> marques</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Fashion for good
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Mode ethique, eco-responsable et equitable. Les initiatives africaines qui prouvent que style et durabilite vont de pair.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact chiffres */}
      <section className="bg-white border-b border-black/8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {impact.map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-center">
                <div style={{ color: item.color, fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
                  {item.value}<span style={{ fontSize: "60%" }}>{item.unit}</span>
                </div>
                <div className="text-[#6B6355] mt-1" style={{ fontSize: "11px" }}>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principes */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#10B981]" />
            <div>
              <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Engagements</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Les 4 piliers de la mode durable</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-black/6 p-5 hover:border-black/15 hover:shadow-sm transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${p.color}12` }}>
                    <p.icon size={18} style={{ color: p.color }} />
                  </div>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: p.color }}>{p.stat}</span>
                </div>
                <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{p.title}</h3>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marques engagees */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Labels responsables</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>Marques engagees</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {brands.map((brand, i) => (
              <motion.div key={brand.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white/5 border border-white/8 hover:border-white/20 overflow-hidden transition-all hover:bg-white/8 cursor-pointer">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={brand.image} alt={brand.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80" />
                </div>
                <div className="p-4">
                  <h3 className="text-white m-0 mb-1 group-hover:text-[#10B981] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{brand.name}</h3>
                  <span className="text-[#D4B68A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{brand.origin}</span>
                  <p className="text-white/40 m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{brand.specialty}</p>
                  <div className="flex items-center gap-2">
                    <Leaf size={11} className="text-[#10B981]" />
                    <span className="text-[#10B981]" style={{ fontSize: "10px", fontWeight: 700 }}>{brand.commitment}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Dossiers & enquetes</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all cursor-pointer hover:shadow-sm">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 px-2 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#10B981" }}>{a.cat}</span>
                </div>
                <div className="p-4">
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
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

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <TreePine size={24} className="text-[#10B981] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", letterSpacing: "0.04em" }}>Rejoignez le mouvement</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Recevez nos guides eco-responsables, decouvertes de marques ethiques et bons plans durables.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#10B981" }}>S'abonner</button>
          </div>
        </div>
      </section>

      <DualCTA
        leftTitle="D&eacute;couvrez la friperie IPPOO"
        leftDesc="Des pi&egrave;ces de seconde main s&eacute;lectionn&eacute;es, v&eacute;rifi&eacute;es et livr&eacute;es chez vous. Mode circulaire &agrave; prix doux."
        leftButton="Explorer la friperie"
        leftLink="/friperie"
        rightTitle="Marques &eacute;thiques &amp; durables"
        rightDesc="D&eacute;couvrez les cr&eacute;ateurs africains engag&eacute;s dans une mode responsable et transparente."
        rightButton="Voir les marques"
        rightLink="/marques"
      />
    </div>
  );
}