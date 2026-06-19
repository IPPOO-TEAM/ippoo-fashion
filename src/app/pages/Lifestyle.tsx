import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Clock, Eye, Coffee, BookOpen, Utensils, Home, Music, Plane,
  ArrowRight, ChevronRight, Sparkles,
} from "lucide-react";
import figLaughing from "figma:asset/811ed3ab626b9eeceb9e240822dadb5c4ff86f82.png";
import { DualCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1678225892688-e4a3bd3d9214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhZnJpY2FuJTIwd29tYW4lMjByZWFkaW5nJTIwY29mZmVlJTIwbGlmZXN0eWxlfGVufDF8fHx8MTc3MzYxMTMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  interior: "https://images.unsplash.com/photo-1769717476866-ac3717d1b314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbGlmZXN0eWxlJTIwaW50ZXJpb3IlMjBkZXNpZ24lMjBob21lJTIwZGVjb3J8ZW58MXx8fHwxNzczNjExMzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegant: "https://images.unsplash.com/photo-1663044023988-6682a5e55a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBlY28lMjBvdXRmaXQlMjBvcmdhbmljfGVufDF8fHx8MTc3MzgxNTU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  spa: "https://images.unsplash.com/photo-1761864293840-cf73a186bff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMG5hdHVyYWwlMjBza2luY2FyZSUyMHNoZWElMjBidXR0ZXJ8ZW58MXx8fHwxNzczNTk5NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gold: "https://images.unsplash.com/photo-1764265149077-b9b0dde8970b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM1OTk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  summer: "https://images.unsplash.com/photo-1640367148731-5d9392124182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBjaGljJTIwc3RyZWV0JTIwTGFnb3MlMjBjb25maWRlbmNlfGVufDF8fHx8MTc3MzgxNDI4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const pillars = [
  { icon: Home, name: "Deco & Interieur", count: 12, color: "#F97316", desc: "Design d'interieur et inspirations deco africaines." },
  { icon: Utensils, name: "Gastronomie", count: 9, color: "#EF4444", desc: "Recettes, tables dressees et art de recevoir." },
  { icon: Plane, name: "Voyages", count: 8, color: "#0066FF", desc: "Destinations, hotels de charme et carnet de route." },
  { icon: BookOpen, name: "Culture", count: 11, color: "#E91E8C", desc: "Livres, expos, cinema et creation contemporaine." },
  { icon: Coffee, name: "Bien Vivre", count: 7, color: "#10B981", desc: "Rituels, meditations et equilibre au quotidien." },
  { icon: Music, name: "Musique", count: 6, color: "#D4B68A", desc: "Playlists, artistes et sons du continent." },
];

const articles = [
  { id: 1, cat: "Deco", title: "10 idees deco pour un interieur aux couleurs du continent", excerpt: "Du mobilier en bois sculpte aux textiles tisses main, creez un cocon chic et chaleureux.", image: img.interior, date: "15 Mars 2026", readTime: "8 min", views: 4320 },
  { id: 2, cat: "Voyage", title: "Week-end a Zanzibar : le guide fashion & lifestyle", excerpt: "Ou dormir, quoi porter et que decouvrir sur cette ile paradisiaque.", image: img.summer, date: "14 Mars 2026", readTime: "10 min", views: 5120 },
  { id: 3, cat: "Bien-etre", title: "Morning routine : 7 rituels pour demarrer la journee avec energie", excerpt: "Des habitudes simples et elegantes pour transformer votre quotidien.", image: img.spa, date: "13 Mars 2026", readTime: "6 min", views: 3670 },
  { id: 4, cat: "Culture", title: "Les 5 livres mode africaine a lire absolument en 2026", excerpt: "Notre selection editoriale des ouvrages qui celebrent le style du continent.", image: img.hero, date: "12 Mars 2026", readTime: "5 min", views: 2890 },
  { id: 5, cat: "Gastronomie", title: "L'art de la table africaine : dresser un couvert d'exception", excerpt: "Vaisselle artisanale, serviettes en wax et centre de table naturel.", image: img.gold, date: "11 Mars 2026", readTime: "7 min", views: 1980 },
  { id: 6, cat: "Playlist", title: "Afrobeats & lounge : la playlist IPPOO du dimanche", excerpt: "30 morceaux pour un dimanche chic et relaxant entre amis.", image: img.elegant, date: "10 Mars 2026", readTime: "3 min", views: 6340 },
];

export function Lifestyle() {
  return (
    <div>
      <EditableSection pageId="lifestyle" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Lifestyle</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Lifestyle" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
        </div>

        {/* Editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:block absolute right-16 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figLaughing} alt="" className="w-[260px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#10B981" }}>Lifestyle</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}><strong>53</strong> articles &bull; <strong>6</strong> rubriques</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              L'art de vivre a l'africaine
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Deco, gastronomie, voyages, culture et bien-etre. Un lifestyle moderne ancre dans les cultures du continent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white border-b border-black/8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pillars.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group p-4 border border-black/6 hover:border-black/15 hover:shadow-sm transition-all cursor-pointer text-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${p.color}15` }}>
                  <p.icon size={18} style={{ color: p.color }} />
                </div>
                <h3 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px" }}>{p.name}</h3>
                <span className="text-[#6B6355]" style={{ fontSize: "10px", fontWeight: 700 }}>{p.count} articles</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured articles - magazine layout */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>A la une</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A", letterSpacing: "0.03em" }}>Nos derniers articles lifestyle</h2>
          </div>

          {/* Main feature + side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}>{articles[0].cat}</span>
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
              {articles.slice(1, 4).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#10B981] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {articles.slice(4).map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-4 transition-all cursor-pointer hover:shadow-sm">
                <div className="w-28 h-28 shrink-0 overflow-hidden">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[#E91E8C] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2 hidden sm:block" style={{ fontSize: "12px", lineHeight: 1.5 }}>{a.excerpt}</p>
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

      <DualCTA
        leftTitle="D&eacute;couvrez notre s&eacute;lection d&eacute;co"
        leftDesc="Mobilier, objets et textiles inspir&eacute;s de l'artisanat africain pour sublimer votre int&eacute;rieur."
        leftButton="Voir la d&eacute;co"
        leftLink="/decoration"
        rightTitle="Voyagez avec style"
        rightDesc="Nos guides fashion &amp; lifestyle pour les destinations les plus chic du continent."
        rightButton="Lire les guides"
        rightLink="/blog"
      />
    </div>
  );
}