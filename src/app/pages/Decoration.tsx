import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { ArrowRight, Home, Palette, Lamp, Sofa, Frame, Flower2, Sparkles, Clock, Eye, Lightbulb, ChevronRight } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1669440667096-55314f93c944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwaG9tZSUyMGRlY29yJTIwY29sb3JmdWwlMjBwaWxsb3dzfGVufDF8fHx8MTc3Mzc4OTg1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  living: "https://images.unsplash.com/photo-1635104159939-4b2545da6981?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwaW50ZXJpb3IlMjBkZXNpZ24lMjBsaXZpbmclMjByb29tJTIwZGVjb3J8ZW58MXx8fHwxNzczNzkxNDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  basket: "https://images.unsplash.com/photo-1749704648247-cc78c8909ed3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMGJhc2tldCUyMHdhbGwlMjBhcnQlMjBib2hlbWlhbiUyMGRlY29yfGVufDF8fHx8MTc3Mzc5MTQxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  pottery: "https://images.unsplash.com/photo-1652081489531-95f8b855bce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXJyYWNvdHRhJTIwcG90dGVyeSUyMGFmcmljYW4lMjBjZXJhbWljJTIwdmFzZXxlbnwxfHx8fDE3NzM3OTE0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { icon: Sofa, name: "Textile d'intérieur", desc: "Coussins, rideaux, plaids et nappes en wax, bogolan et tissages artisanaux.", color: "#B86B5A", count: 32 },
  { icon: Frame, name: "Art mural", desc: "Tableaux, impressions, tapisseries et macramés d'artistes africains.", color: "#0066FF", count: 24 },
  { icon: Lamp, name: "Luminaires", desc: "Lampes en raphia, suspensions en osier tressé et bougies artisanales.", color: "#C9A84C", count: 18 },
  { icon: Flower2, name: "Objets déco", desc: "Paniers, vases, sculptures, masques décoratifs et céramiques.", color: "#10B981", count: 28 },
  { icon: Palette, name: "Palettes couleurs", desc: "Guides de couleurs pour harmoniser votre intérieur aux tons africains.", color: "#D4568A", count: 12 },
  { icon: Home, name: "Inspirations pièces", desc: "Salon, chambre, cuisine, bureau : idées déco pièce par pièce.", color: "#F97316", count: 36 },
];

const tendances = [
  { title: "Le wax s'invite au salon", desc: "Coussins, poufs et rideaux en wax pour une touche vibrante et authentique.", image: img.hero },
  { title: "Minimalisme africain", desc: "Lignes épurées, matériaux naturels et touches de terre cuite et indigo.", image: img.living },
  { title: "Le raphia partout", desc: "Des luminaires aux sets de table, le raphia tressé est la fibre star de l'année.", image: img.basket },
  { title: "Murs galerie", desc: "Compositions murales mêlant art contemporain africain et photographies de voyage.", image: img.pottery },
  { title: "Terracotta & terre", desc: "Poteries, vases en terre cuite et couleurs chaudes pour une ambiance enveloppante.", image: img.pottery },
  { title: "Jardin d'intérieur", desc: "Plantes tropicales dans des cache-pots artisanaux : un coin de nature chez soi.", image: img.living },
];

const articles = [
  { id: 1, cat: "Inspiration", title: "10 intérieurs africains qui font rêver sur Instagram", excerpt: "Des salons de Dakar aux chambres de Marrakech : les comptes déco à suivre pour s'inspirer au quotidien.", image: img.living, date: "16 Mars 2026", readTime: "7 min", views: 6890 },
  { id: 2, cat: "DIY", title: "Créer un mur galerie avec de l'art africain : le guide étape par étape", excerpt: "Cadres, dispositions, éclairage : comment composer un mur galerie qui raconte une histoire.", image: img.basket, date: "14 Mars 2026", readTime: "6 min", views: 4320 },
  { id: 3, cat: "Tendance", title: "Terracotta : la couleur qui transforme n'importe quel intérieur", excerpt: "Du canapé aux murs, la terracotta apporte chaleur et caractère. Notre guide complet.", image: img.pottery, date: "11 Mars 2026", readTime: "5 min", views: 5210 },
  { id: 4, cat: "Shopping", title: "Les 15 objets déco africains à moins de 25 000 FCFA", excerpt: "Paniers, bougies, vases et coussins : notre sélection déco accessible et stylée.", image: img.hero, date: "9 Mars 2026", readTime: "4 min", views: 7340 },
];

const astuces = [
  { title: "La règle des 60-30-10", text: "60% couleur dominante (murs), 30% couleur secondaire (meubles) et 10% accent (accessoires). La formule infaillible pour un intérieur harmonieux." },
  { title: "Mixer les textures", text: "Bois, raphia, céramique, tissu : variez les matières pour un intérieur riche et chaleureux. Minimum 3 textures par pièce." },
  { title: "L'éclairage fait tout", text: "Multipliez les sources de lumière : applique, lampe de table, bougie. Un seul plafonnier tue l'ambiance." },
  { title: "Les plantes vertes", text: "Une plante verte par pièce minimum. Elles purifient l'air, adoucissent les lignes et apportent de la vie à n'importe quel espace." },
  { title: "Le pouvoir des textiles", text: "Changer les coussins, le plaid et les rideaux est le moyen le plus rapide et économique de transformer une pièce." },
  { title: "Moins mais mieux", text: "Préférez quelques pièces artisanales fortes à une accumulation d'objets. Chaque objet décoratif doit raconter une histoire." },
];

export function Decoration() {
  return (
    <div>
      <EditableSection pageId="decoration" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Décoration</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Décoration" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Décoration</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>150+ inspirations</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'art de vivre africain
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Inspirations déco, tendances intérieures et artisanat africain pour transformer votre maison en un espace qui vous ressemble.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group border border-black/5 p-5 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${c.color}12` }}>
                  <c.icon size={20} style={{ color: c.color }} />
                </div>
                <h4 className="m-0 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700 }}>{c.name}</h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>{c.desc}</p>
                <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} articles</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TENDANCES */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#B86B5A]" />
            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Tendances 2026</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Les tendances déco de la saison</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tendances.map((t, i) => (
              <motion.div key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white border border-black/5 overflow-hidden group cursor-pointer hover:shadow-md transition-all">
                <div className="h-[180px] overflow-hidden">
                  <ImageWithFallback src={t.image} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{t.title}</h4>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.desc}</p>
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
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Conseils d'architecte d'intérieur</h2>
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

      {/* IMAGE ÉDITORIALE */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="h-[300px] lg:h-[400px] overflow-hidden">
              <ImageWithFallback src={img.basket} alt="Artisanat africain" className="w-full h-full object-cover" />
            </motion.div>
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Artisanat</span>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                L'artisanat africain au cœur de votre intérieur
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Chaque objet artisanal raconte une histoire. Des paniers tressés du Rwanda aux céramiques du Maroc, en passant par les bronzes du Bénin, invitez le savoir-faire africain chez vous.
              </p>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                Acheter artisanal, c'est soutenir les communautés locales et posséder des pièces uniques qui ne se retrouveront nulle part ailleurs.
              </p>
              <Link to="/boutiques" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                Découvrir nos boutiques <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#B86B5A]" />
              <div>
                <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Articles Décoration</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-white border border-black/5 overflow-hidden hover:shadow-md transition-all">
                <div className="h-[160px] overflow-hidden relative">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#B86B5A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                </div>
                <div className="p-4">
                  <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.5 }}>{a.excerpt}</p>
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
          <Home size={32} className="text-[#B86B5A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Votre intérieur, votre identité
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Explorez nos boutiques d'artisanat et trouvez les pièces qui donneront du caractère à votre chez-vous.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/boutiques" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Nos boutiques <ArrowRight size={14} />
            </Link>
            <Link to="/catalogue" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Catalogue <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ShopCatalogSection shopSlug="decoration" />
    </div>
  );
}