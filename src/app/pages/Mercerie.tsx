import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { ArrowRight, Scissors, Ruler, Pin, Spline, Sparkles, ShoppingBag, Package, Clock, Eye, Lightbulb, ChevronRight } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1613555612473-90cf723dfb60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBzdXBwbGllcyUyMGJ1dHRvbnMlMjB0aHJlYWQlMjBuZWVkbGVzJTIwaGFiZXJkYXNoZXJ5fGVufDF8fHx8MTc3Mzc4OTYxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  thread: "https://images.unsplash.com/photo-1569909115134-a0426936c879?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwdGhyZWFkJTIwc3Bvb2xzJTIwY29sb3JmdWwlMjBmYWJyaWMlMjBjcmFmdHxlbnwxfHx8fDE3NzM3OTg2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sketch: "https://images.unsplash.com/photo-1584448033590-3e5e5124f87a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2tldGNoJTIwZGVzaWduJTIwaWxsdXN0cmF0aW9uJTIwYm9hcmQ8ZW58MXx8fHwxNzczNzkxNDIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { icon: Spline, name: "Fils & Ficelles", desc: "Fils à coudre, fils à broder, fils de surjet et cordelettes.", count: 85, color: "#D4568A" },
  { icon: Pin, name: "Aiguilles & Épingles", desc: "Aiguilles à coudre, à broder, crochets et épingles de sûreté.", count: 62, color: "#0066FF" },
  { icon: Scissors, name: "Ciseaux & Outils", desc: "Ciseaux de couture, cranteurs, découseurs et enfile-aiguilles.", count: 38, color: "#F97316" },
  { icon: Package, name: "Boutons & Fermetures", desc: "Boutons pression, fermetures éclair, agrafes et velcro.", count: 120, color: "#10B981" },
  { icon: Ruler, name: "Mesure & Marquage", desc: "Mètres rubans, règles de patron, craies et feutres textiles.", count: 28, color: "#C9A84C" },
  { icon: ShoppingBag, name: "Kits & Coffrets", desc: "Kits de couture complets, coffrets débutant et mallettes pro.", count: 15, color: "#B86B5A" },
];

const produits = [
  { name: "Fil polyester 200m", prix: 800, marque: "Coats Africa", bestseller: true },
  { name: "Lot 50 boutons nacre", prix: 2500, marque: "Mercerie Dakar" },
  { name: "Fermeture éclair 20cm", prix: 500, marque: "YKK Africa" },
  { name: "Kit aiguilles assorties", prix: 1200, marque: "Singer" },
  { name: "Ciseaux couture 25cm", prix: 4500, marque: "Fiskars", bestseller: true },
  { name: "Mètre ruban 150cm", prix: 600, marque: "Prym" },
  { name: "Craie tailleur x6", prix: 900, marque: "Clover" },
  { name: "Kit couture débutant", prix: 8500, marque: "IPPOO Selection", bestseller: true },
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const articles = [
  { id: 1, cat: "Guide", title: "Kit couture débutant : les 12 outils indispensables pour commencer", excerpt: "Aiguilles, fils, ciseaux, dé à coudre... la liste complète pour monter votre premier kit de couture.", image: img.hero, date: "16 Mars 2026", readTime: "6 min", views: 5890 },
  { id: 2, cat: "Technique", title: "Comprendre les fils : polyester, coton, soie, lequel choisir ?", excerpt: "Chaque fil a ses propriétés. Notre guide pour choisir le bon fil selon votre projet et votre tissu.", image: img.thread, date: "14 Mars 2026", readTime: "5 min", views: 4320 },
  { id: 3, cat: "DIY", title: "Poser une fermeture éclair invisible : le tuto pas à pas", excerpt: "La fermeture invisible n'est plus un mystère. Notre tutoriel détaillé avec photos étape par étape.", image: img.sketch, date: "11 Mars 2026", readTime: "8 min", views: 7120 },
  { id: 4, cat: "Shopping", title: "Les meilleures merceries en ligne d'Afrique de l'Ouest", excerpt: "Notre s\u00e9lection de boutiques en ligne fiables pour acheter vos fournitures de couture.", image: img.thread, date: "9 Mars 2026", readTime: "4 min", views: 3460 },
];

const astuces = [
  { title: "Le bon fil", text: "Fil polyester pour la machine, fil coton pour la broderie, fil de soie pour les tissus délicats. Ne mélangez jamais." },
  { title: "Aiguilles : la taille compte", text: "Fine pour la soie (9), moyenne pour le coton (11), épaisse pour le jean (16). Une aiguille adaptée = des points parfaits." },
  { title: "Rangement intelligent", text: "Rangez vos bobines par couleur dans un tiroir transparent. Vos boutons dans des boîtes à compartiments. Le temps gagné est considérable." },
  { title: "Entretenir ses ciseaux", text: "Ne coupez JAMAIS de papier avec vos ciseaux de couture. Faites-les affûter une fois par an chez un professionnel." },
  { title: "Acheter en gros", text: "Fils, épingles et fermetures éclair : achetez par lots. Le prix au mètre ou à l'unité baisse considérablement." },
  { title: "La craie vs. le feutre", text: "Craie tailleur pour les tissus foncés, feutre effaçable pour les tissus clairs. Testez toujours sur une chute avant." },
];

export function Mercerie() {
  return (
    <div>
      <EditableSection pageId="mercerie" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Mercerie</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Mercerie" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Mercerie</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>348+ produits</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Les outils du style
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Fournitures de couture, accessoires de confection et outils créatifs pour réaliser, transformer et personnaliser vos pièces de mode.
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
                <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} produits</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#B86B5A]" />
            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Bestsellers</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Nos produits populaires</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {produits.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white border border-black/5 p-4 hover:shadow-sm transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#6B6355] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{p.marque}</span>
                  {p.bestseller && <Sparkles size={14} className="text-[#C9A84C] fill-[#C9A84C]" />}
                </div>
                <h4 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{p.name}</h4>
                <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700 }}>{formatFCFA(p.prix)}</span>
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
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Conseils de couturière</h2>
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

      {/* ARTICLES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#B86B5A]" />
              <div>
                <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Tutos & guides mercerie</h2>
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

      {/* Shop Catalog */}
      <ShopCatalogSection shopSlug="mercerie" />

      {/* CTA */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <Scissors size={32} className="text-[#B86B5A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Créez, transformez, personnalisez
          </h3>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/formation-stylisme" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Formations <ArrowRight size={14} />
            </Link>
            <Link to="/tissus" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Tissus <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}