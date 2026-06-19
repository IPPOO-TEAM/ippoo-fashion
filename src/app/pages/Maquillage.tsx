import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BannerCTA } from "../components/CTASection";
import {
  Clock, Star, Heart, ArrowRight, Sparkles, Eye, Bookmark,
  Palette, Droplets, Sun, ChevronRight,
} from "lucide-react";
import figHeadwrap from "figma:asset/ff5a361b0e2f19271dfb36ad6e6a0caada226bdf.png";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1770777355107-2e7f51ad320a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtldXAlMjBhcnRpc3RpYyUyMGJvbGQlMjBjb2xvcnN8ZW58MXx8fHwxNzczNjExMzMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  palette: "https://images.unsplash.com/photo-1600634999623-864991678406?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBwYWxldHRlJTIwYnJ1c2hlcyUyMGNvc21ldGljcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzM2MTEzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lipstick: "https://images.unsplash.com/photo-1585519356004-2bd6527d9cbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXBzdGljayUyMGNvbGxlY3Rpb24lMjBiZWF1dHklMjBjb3NtZXRpY3MlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzM2MTEzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glow: "https://images.unsplash.com/photo-1551512167-b8834db1d639?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnbG93aW5nJTIwc2tpbiUyMHBvcnRyYWl0JTIwYmVhdXRpZnVsfGVufDF8fHx8MTc3MzYxMDkzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gold: "https://images.unsplash.com/photo-1586361984196-9cb94b4fff55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYWtldXAlMjBicnVzaGVzJTIwcGFsZXR0ZSUyMGJlYXV0eSUyMHByb2R1Y3RzJTIwZmxhdGxheXxlbnwxfHx8fDE3NzM3OTg2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beauty: "https://images.unsplash.com/photo-1644672014230-cf7cf1abed27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBiZWF1dHklMjBtYWtldXAlMjBjbG9zZXVwfGVufDF8fHx8MTc3MzU5OTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const looks = [
  { name: "Natural Glow", level: "Quotidien", time: "10 min", color: "#10B981", steps: ["Base hydratante", "Fond de teint leger", "Mascara", "Baume teinte"] },
  { name: "Regard Intense", level: "Soiree", time: "15 min", color: "#E91E8C", steps: ["Primer paupiere", "Ombres terracotta", "Liner precis", "Faux-cils"] },
  { name: "Eclat Dore", level: "Ceremonie", time: "25 min", color: "#F97316", steps: ["Teint longue tenue", "Contouring", "Highlighter or", "Levres nude"] },
  { name: "Bold Lips", level: "Statement", time: "8 min", color: "#EF4444", steps: ["Teint matifie", "Rouge a levres vif", "Mascara volumisant", "Blush subtil"] },
];

const products = [
  { id: 1, name: "Palette Ombres Terre d'Afrique", brand: "Naya Beauty", price: 22500, rating: 4.9, reviews: 189, image: img.palette, badge: "Best-seller", color: "#F97316" },
  { id: 2, name: "Rouge a Levres Mat Longue Tenue", brand: "Ose Cosmetics", price: 8900, rating: 4.7, reviews: 234, image: img.lipstick, badge: "Tendance", color: "#E91E8C" },
  { id: 3, name: "Fond de Teint Eclat SPF 30", brand: "Melanin Pro", price: 18000, oldPrice: 24000, rating: 4.8, reviews: 312, image: img.glow, badge: "-25%", color: "#EF4444" },
  { id: 4, name: "Highlighter Poudre Or", brand: "Glow Africa", price: 14500, rating: 4.6, reviews: 167, image: img.gold, badge: "Nouveau", color: "#0066FF" },
];

const articles = [
  { id: 1, cat: "Tuto", title: "Contouring pour peaux foncees : le guide definitif", excerpt: "Techniques, produits et erreurs a eviter pour un contouring naturel et flatteur.", image: img.hero, date: "14 Mars 2026", readTime: "8 min", views: 3450 },
  { id: 2, cat: "Tendance", title: "Les couleurs maquillage du printemps 2026", excerpt: "Terracotta, fuchsia et dore : les shades qui vont dominer la saison.", image: img.palette, date: "13 Mars 2026", readTime: "6 min", views: 2890 },
  { id: 3, cat: "Guide", title: "Choisir son fond de teint selon sa sous-teinte", excerpt: "Chaud, froid ou neutre : la methode infaillible pour trouver sa teinte parfaite.", image: img.glow, date: "12 Mars 2026", readTime: "5 min", views: 4120 },
  { id: 4, cat: "Pro", title: "Les secrets des makeup artists de Fashion Week Dakar", excerpt: "Techniques backstage et produits favoris des professionnels du continent.", image: img.beauty, date: "11 Mars 2026", readTime: "7 min", views: 2560 },
];

function formatFCFA(n: number) { return n.toLocaleString("fr-FR") + " FCFA"; }

const maquillageIdMap: Record<number, number> = { 1: 6, 2: 10, 3: 15, 4: 16 };

export function Maquillage() {
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [saved, setSaved] = React.useState<Set<number>>(new Set());

  return (
    <div>
      <EditableSection pageId="maquillage" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Maquillage</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Maquillage" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
        </div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(233,30,140,0.1) 0%, transparent 70%)" }} />

        {/* Editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.22, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figHeadwrap} alt="" className="w-[250px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#E91E8C" }}>Maquillage</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}><strong>42</strong> articles &bull; <strong>18</strong> tutoriels</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'art du maquillage
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Tutoriels, tendances couleurs, selections produits et looks inspires. L'expertise maquillage adaptee a toutes les carnations.
            </p>
            <div className="flex items-center gap-8 lg:gap-12">
              {[{ value: "42", label: "Articles" }, { value: "18", label: "Tutoriels" }, { value: "4.8", label: "Note moy." }].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-white/30 uppercase tracking-[0.15em] mt-1" style={{ fontSize: "9px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Looks */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#E91E8C]" />
            <div>
              <span className="text-[#E91E8C] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Guides pratiques</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>
                4 looks a maitriser
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {looks.map((look, i) => (
              <motion.div key={look.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group border border-black/6 hover:border-black/15 p-5 transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] cursor-pointer">
                <div className="w-8 h-[3px] mb-4" style={{ backgroundColor: look.color }} />
                <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.3 }}>{look.name}</h3>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center gap-1 text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {look.time}</span>
                  <span className="px-2 py-0.5 bg-[#F5F0EB] text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>{look.level}</span>
                </div>
                <div className="space-y-2">
                  {look.steps.map((step, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: look.color, fontSize: "9px", fontWeight: 700 }}>{si + 1}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Produits */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Selection IPPOO</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Produits coups de coeur</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                <Link to={`/produit/${maquillageIdMap[p.id] || p.id}`} className="block">
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: p.color }}>{p.badge}</span>
                  <button onClick={() => setLiked(prev => { const n = new Set(prev); n.has(p.id) ? n.delete(p.id) : n.add(p.id); return n; })}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm">
                    <Heart size={14} className={liked.has(p.id) ? "text-[#EF4444] fill-[#EF4444]" : "text-[#6B6355]"} />
                  </button>
                </div>
                <div className="p-4">
                  <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "9px" }}>{p.brand}</span>
                  <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#E91E8C] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{p.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (<Star key={i} size={10} className={i < Math.floor(p.rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />))}
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{p.rating} ({p.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{formatFCFA(p.price)}</span>
                    {p.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "11px" }}>{formatFCFA(p.oldPrice)}</span>}
                  </div>
                </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#0066FF] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Articles & tutoriels</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#E91E8C" }}>{articles[0].cat}</span>
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }}>{articles[0].title}</h3>
                  <p className="text-white/50 mb-3 hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>{articles[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={11} /> {articles[0].readTime}</span>
                    <span style={{ fontSize: "10px", fontWeight: 700 }}>{articles[0].date}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#E91E8C] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                      <span style={{ fontSize: "10px", fontWeight: 700 }}>{a.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Palette size={24} className="text-[#E91E8C] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", letterSpacing: "0.04em" }}>
            Recevez nos tutoriels exclusifs
          </h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Chaque semaine, un nouveau look detaille et les produits pour le reproduire chez vous.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#E91E8C" }}>S'abonner</button>
          </div>
        </div>
      </section>

      <BannerCTA
        variant="terracotta"
        title="Achetez vos produits maquillage pr&eacute;f&eacute;r&eacute;s"
        subtitle="Fonds de teint, rouges &agrave; l&egrave;vres, palettes et pinceaux &mdash; livr&eacute;s chez vous en 48h."
        buttonText="Voir la boutique beaut&eacute;"
        buttonLink="/marketplace"
        secondaryText="Conseils personnalis&eacute;s"
        secondaryLink="/conseil-personnalise"
      />
    </div>
  );
}