import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Clock, Eye, Shirt, Sparkles } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1762834923135-f125e65b88eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHJhY2slMjBib3V0aXF1ZSUyMGNvbG9yZnVsJTIwZHJlc3Nlc3xlbnwxfHx8fDE3NzM2MTQ3NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  tops: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwYWZyaWNhbiUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwY29uZmlkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNjA5OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  robes: "https://images.unsplash.com/photo-1765229285144-9adddf61410e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWxhJTIwZXZlbmluZyUyMGRyZXNzJTIwZWxlZ2FudCUyMHBhcnR5JTIwd29tYW58ZW58MXx8fHwxNzczNjE0NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vestes: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHRyZW5kJTIwY29sb3JmdWwlMjBjbG90aGluZyUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzM2MDk5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  casual: "https://images.unsplash.com/photo-1747172892951-646307b0e9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBqZWFucyUyMHRzaGlydCUyMHJlbGF4ZWQlMjBvdXRmaXQlMjBkYWlseXxlbnwxfHx8fDE3NzM4MTU3MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lounge: "https://images.unsplash.com/photo-1758876201548-ade1eff8b169?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjB3ZWxsbmVzcyUyMHNwYSUyMHJlbGF4YXRpb24lMjBtZWRpdGF0aW9uJTIwY2FuZGxlc3xlbnwxfHx8fDE3NzM2MDk5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { name: "Tops & Chemises", count: 14, image: img.tops, color: "#10B981" },
  { name: "Robes & Combinaisons", count: 16, image: img.robes, color: "#E91E8C" },
  { name: "Vestes & Manteaux", count: 8, image: img.vestes, color: "#F97316" },
  { name: "Pantalons & Jupes", count: 12, image: img.casual, color: "#0066FF" },
  { name: "Loungewear", count: 6, image: img.lounge, color: "#B86B5A" },
  { name: "Activewear", count: 7, image: img.lounge, color: "#EF4444" },
];

const articles = [
  { id: 1, cat: "Robes", title: "Les 10 robes africaines incontournables du printemps 2026", excerpt: "Du wax structure a l'ankara fluide, les robes qui font sensation cette saison.", image: img.robes, date: "15 Mars 2026", readTime: "8 min", views: 5430 },
  { id: 2, cat: "Tops", title: "Blouses et crop tops : les hauts tendance a porter avec tout", excerpt: "Coupes flatteuses et imprime audacieux pour des hauts polyvalents.", image: img.tops, date: "14 Mars 2026", readTime: "6 min", views: 3980 },
  { id: 3, cat: "Vestes", title: "Le blazer wax : la piece statement de votre dressing", excerpt: "Comment integrer le blazer en tissu africain dans un look professionnel.", image: img.vestes, date: "13 Mars 2026", readTime: "7 min", views: 4120 },
  { id: 4, cat: "Casual", title: "Street style : les looks casual-chic de Dakar a Lagos", excerpt: "Inspirations streetwear avec une touche africaine sophistiquee.", image: img.casual, date: "12 Mars 2026", readTime: "5 min", views: 3210 },
];

export function Vetements() {
  return (
    <div>
      <EditableSection pageId="vetements" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Vetements</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Vetements" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#10B981" }}>Vetements</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Le dressing africain
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Tops, robes, pantalons, vestes : toutes les pieces essentielles pour un dressing contemporain enracine dans l'elegance africaine.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Categories</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Explorer par type</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <div className="group relative overflow-hidden cursor-pointer" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{cat.name}</h3>
                    <span className="text-white/60" style={{ fontSize: "11px", fontWeight: 700 }}>{cat.count} articles</span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Articles vetements</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 overflow-hidden cursor-pointer hover:shadow-sm transition-all">
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-[#10B981] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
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

      <StripCTA
        text="Plus de 700 pi&egrave;ces &agrave; d&eacute;couvrir dans notre catalogue v&ecirc;tements"
        buttonText="Explorer le catalogue"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ProductsSection seed="vetements" count={8} title="Shopping vetements" subtitle="Notre selection" accentColor="#10B981" />

      <ShopCatalogSection shopSlug="vetements" title="700 pi&egrave;ces &agrave; d&eacute;couvrir" subtitle="7 cat&eacute;gories, 100 pi&egrave;ces chacune. Cliquez pour explorer." />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Shirt size={24} className="text-[#10B981] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>Votre garde-robe ideale</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Nouveautes et conseils dressing dans votre boite mail.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#10B981" }}>S'abonner</button>
          </div>
        </div>
      </section>
    </div>
  );
}