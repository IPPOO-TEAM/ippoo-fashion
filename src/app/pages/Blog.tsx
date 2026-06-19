import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Clock, Heart, Bookmark, Share2, Search, ArrowRight } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const images = {
  a: "https://images.unsplash.com/photo-1640367148731-5d9392124182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBjaGljJTIwc3RyZWV0JTIwTGFnb3MlMjBjb25maWRlbmNlfGVufDF8fHx8MTc3MzgxNDI4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  b: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjb250ZW1wb3JhcnklMjBmYXNoaW9uJTIwbW9kZWxlJTIwZWRpdG9yaWFsJTIwY29sb3Jmb3V0JTIwZGVzcyxlbnwxfHx8fDE3NzM1OTk1MjYfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  c: "https://images.unsplash.com/photo-1644672014230-cf7cf1abed27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBiZWF1dHklMjBtYWtldXAlMjBjbG9zZXVwfGVufDF8fHx8MTc3MzU5OTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  d: "https://images.unsplash.com/photo-1764265149077-b9b0dde8970b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM1OTk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  e: "https://images.unsplash.com/photo-1723922967943-9d9fe2da5afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXx8fHwxNzczNTk5NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  f: "https://images.unsplash.com/photo-1633257245586-9addcf688fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBhZnJvJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNTk5NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  g: "https://images.unsplash.com/photo-1764265149053-6f6a22e119e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBncmVlbiUyMGRyZXNzJTIwbmF0dXJlJTIwZm9yZXN0JTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM4MTQyOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  h: "https://images.unsplash.com/photo-1613730317928-246094cb6a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnJhaWRzJTIwaGFpcnN0eWxlJTIwd29tYW4lMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfHx8fDE3NzM2MDQxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  i: "https://images.unsplash.com/photo-1662454419716-c4c504728811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBsaWZlc3R5bGUlMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBjb3p5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczODE0Mjg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = ["Tous", "Mode", "Beaute", "Couleurs", "Tendances", "Lifestyle", "Createurs"];

const articles = [
  { id: 1, cat: "Mode", title: "Street Style : les codes d'Abidjan et Lagos", excerpt: "Les capitales africaines imposent un style urbain unique melant tradition et modernite audacieuse.", image: images.a, date: "15 Mars 2026", readTime: "5 min" },
  { id: 2, cat: "Tendances", title: "Les micro-tendances a adopter ce printemps", excerpt: "Du col asymetrique aux finitions artisanales, les details qui font toute la difference.", image: images.b, date: "14 Mars 2026", readTime: "7 min" },
  { id: 3, cat: "Beaute", title: "Maquillage dore : le guide ultime pour un eclat ceremonies", excerpt: "Integrer les teintes dorees pour un eclat naturel et sophistique en toute occasion.", image: images.c, date: "13 Mars 2026", readTime: "6 min" },
  { id: 4, cat: "Couleurs", title: "Le terracotta : couleur identitaire du continent africain", excerpt: "Origine, symbolique et 10 facons de porter le terracotta avec elegance au quotidien.", image: images.d, date: "12 Mars 2026", readTime: "8 min" },
  { id: 5, cat: "Mode", title: "Construire une garde-robe capsule africaine en 15 pieces", excerpt: "Un dressing polyvalent, elegant et ancre dans la culture pour toutes les occasions.", image: images.e, date: "11 Mars 2026", readTime: "10 min" },
  { id: 6, cat: "Lifestyle", title: "Rituels beaute ancestraux : heritage et modernite reunis", excerpt: "Comment les traditions beaute africaines enrichissent les routines contemporaines.", image: images.f, date: "10 Mars 2026", readTime: "6 min" },
  { id: 7, cat: "Tendances", title: "Couleurs vives et imprime wax : les pieces stars du printemps", excerpt: "Les codes du wax contemporain pour un style affirme et moderne.", image: images.g, date: "9 Mars 2026", readTime: "5 min" },
  { id: 8, cat: "Beaute", title: "Braids artistiques : 20 inspirations coiffures protectrices", excerpt: "Les styles capillaires qui allient beaute, praticite et heritage culturel.", image: images.h, date: "8 Mars 2026", readTime: "7 min" },
  { id: 9, cat: "Createurs", title: "Les essentiels mode pour voyager leger et avec style", excerpt: "Comment composer une valise capsule elegante sans compromis.", image: images.i, date: "7 Mars 2026", readTime: "4 min" },
];

const popularArticles = [
  { title: "Les 8 produits naturels indispensables pour sublimer la peau", cat: "Soin" },
  { title: "Comment allonger visuellement la silhouette en 5 etapes", cat: "Style" },
  { title: "Indigo, safran, terracotta : les couleurs phares de la saison", cat: "Couleurs" },
  { title: "Les designers africains qui redefinissent le luxe", cat: "Createurs" },
  { title: "No-makeup makeup : le guide complet du teint au naturel", cat: "Beaute" },
];

export function Blog() {
  const [filter, setFilter] = React.useState("Tous");
  const filtered = filter === "Tous" ? articles : articles.filter(a => a.cat === filter);

  return (
    <div>
      <EditableSection pageId="blog" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Blog</span>
        </div>
      </div>

      {/* Page header */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <h1
          className="uppercase m-0"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}
        >
          Blog & Conseils
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Guides structures, selections editoriales, dossiers de fond et modes d'emploi detailles.
        </p>
      </div>

      {/* Filters */}
      <div className="border-b border-black/8 sticky top-[62px] lg:top-[108px] z-30 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 whitespace-nowrap transition-all uppercase tracking-wider ${
                  filter === cat
                    ? "bg-[#1A1A1A] text-white"
                    : "text-[#6B6355] hover:bg-[#F5F0EB]"
                }`}
                style={{ fontSize: "11px" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.map((article, i) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden mb-3">
                    <ImageWithFallback src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{article.cat}</span>
                    <span className="text-[#6B6355]/40">|</span>
                    <span className="text-[#6B6355]/60 flex items-center gap-1" style={{ fontSize: "10px" }}>
                      <Clock size={10} /> {article.readTime}
                    </span>
                  </div>
                  <h3
                    className="group-hover:text-[#B86B5A] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.35 }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-[#6B6355] mt-1.5 line-clamp-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>{article.excerpt}</p>
                  <span className="text-[#6B6355]/40 mt-2 block" style={{ fontSize: "11px" }}>{article.date}</span>
                </motion.article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-[#6B6355]" style={{ fontSize: "15px" }}>Aucun article dans cette categorie pour le moment.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Les plus populaires
              </h4>
              <div className="space-y-4">
                {popularArticles.map((a, i) => (
                  <div key={i} className="flex gap-3 items-start cursor-pointer group">
                    <span className="text-[#B86B5A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "9px" }}>{a.cat}</span>
                      <h5
                        className="mt-0.5 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                        style={{ fontFamily: "'Playfair Display', serif", fontSize: "13.5px", lineHeight: 1.4 }}
                      >
                        {a.title}
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>
                Newsletter
              </h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Recevez le meilleur d'IPPOO chaque semaine.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                Je m'inscris
              </button>
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="Ne manquez aucun article &mdash; abonnez-vous &agrave; la newsletter IPPOO"
        buttonText="S'abonner"
        buttonLink="/club-ippoo"
        variant="dark"
      />

      <ProductsSection seed="blog" accentColor="#B86B5A" title="Shopping selection" subtitle="Nos favoris" />

      <BannerCTA
        variant="terracotta"
        title="Envie de contribuer au magazine ?"
        subtitle="Vous &ecirc;tes blogueuse mode, styliste ou passionn&eacute;e de culture africaine ? Proposez votre article."
        buttonText="Devenir contributrice"
        buttonLink="/club-ippoo"
        secondaryText="Lire les conditions"
        secondaryLink="/partenaires"
      />
    </div>
  );
}
