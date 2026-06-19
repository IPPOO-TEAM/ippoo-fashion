import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { Search, ArrowRight, ChevronRight, Grid3X3, LayoutList, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { SEO } from "../components/SEO";
import {
  categories,
  getTotalArticles,
  getTotalSubcategories,
} from "../data/catalogueData";
import figGeometric from "figma:asset/4d2d9782d05c2d5c1f820f7a785317f0290728d8.png";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import { EditableSection } from "../components/cms/EditableSection";

const standaloneRoutes: Record<string, string> = {
  mode: "/mode",
  cosmetique: "/cosmetique",
  beaute: "/beaute",
  style: "/style",
  vetements: "/vetements",
  accessoires: "/accessoires",
  maquillage: "/maquillage",
  tendances: "/tendances",
  lifestyle: "/lifestyle",
  "mode-durable": "/mode-durable",
  evenements: "/evenements",
  luxe: "/luxe",
};

function getCategoryLink(slug: string) {
  return standaloneRoutes[slug] || `/catalogue/${slug}`;
}

type ViewMode = "grid" | "list";

export function Catalogue() {
  const [search, setSearch] = React.useState("");
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.subcategories.some((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      )
  );

  const totalArticles = getTotalArticles();
  const totalSub = getTotalSubcategories();

  return (
    <div>
      <EditableSection pageId="catalogue" slotId="hero" />
      <SEO
        title="Catalogue"
        description="Explorez l'intégralité du catalogue IPPOO Fashion : vêtements, accessoires, beauté, lifestyle et créateurs africains."
        url="/catalogue"
      />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div
          className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]"
          style={{ fontSize: "11px" }}
        >
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>
            Catalogue
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-[#1A1A1A] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            className="absolute top-0 left-0 w-full h-full opacity-[0.04]"
            viewBox="0 0 800 400"
          >
            <defs>
              <pattern
                id="cat-pattern"
                x="0"
                y="0"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M25 0L50 25L25 50L0 25Z"
                  fill="none"
                  stroke="#D4B68A"
                  strokeWidth="0.4"
                />
              </pattern>
            </defs>
            <rect width="800" height="400" fill="url(#cat-pattern)" />
          </svg>
          <div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(184,107,90,0.15) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-10 -left-20 w-72 h-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(212,182,138,0.1) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Floating editorial portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 0.18, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block absolute right-12 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figGeometric} alt="" className="w-[260px] h-auto" />
        </motion.div>

        {/* Floating editorial – Two women */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden xl:block absolute left-8 bottom-0 pointer-events-none z-[5]"
        >
          <img src={figTwoWomen} alt="" className="w-[200px] h-auto" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span
              className="text-[#D4B68A] uppercase tracking-[0.3em] block mb-4"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Catalogue IPPOO Fashion
            </span>
            <h1
              className="text-white uppercase m-0 mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 5vw, 48px)",
                letterSpacing: "0.1em",
                lineHeight: 1.1,
              }}
            >
              Explorez notre univers
            </h1>
            <p
              className="text-white/40 max-w-xl mx-auto mb-8"
              style={{ fontSize: "14px", lineHeight: 1.7 }}
            >
              Decouvrez{" "}
              <strong className="text-[#D4B68A]">{categories.length} categories</strong>,{" "}
              <strong className="text-[#D4B68A]">{totalSub} sous-categories</strong> et plus
              de{" "}
              <strong className="text-[#D4B68A]">{totalArticles} articles</strong> dedies a la
              mode, la beaute et la culture africaine.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 lg:gap-14 mb-10">
              {[
                { value: categories.length, label: "Categories" },
                { value: totalSub, label: "Sous-categories" },
                { value: `${totalArticles}+`, label: "Articles" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-[#D4B68A]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(24px, 3vw, 36px)",
                      fontWeight: 700,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-white/30 uppercase tracking-[0.15em] mt-1"
                    style={{ fontSize: "9px" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Search */}
            <div className="max-w-md mx-auto">
              <div className="flex items-center gap-3 bg-white/8 border border-white/10 px-4 py-3 rounded-sm">
                <Search size={18} className="text-white/30" />
                <input
                  type="text"
                  placeholder="Rechercher une categorie, un theme..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-white placeholder-white/25"
                  style={{ fontSize: "13px" }}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="text-white/30 hover:text-white/60 transition-colors"
                    style={{ fontSize: "11px" }}
                  >
                    Effacer
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Controls bar */}
      <div className="border-b border-black/8 bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
          <p className="text-[#6B6355]" style={{ fontSize: "12px" }}>
            <strong style={{ fontWeight: 700 }}>{filtered.length}</strong>{" "}
            {filtered.length > 1 ? "categories trouvees" : "categorie trouvee"}
            {search && (
              <span className="text-[#B86B5A] ml-1">
                pour &laquo; {search} &raquo;
              </span>
            )}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded transition-colors ${
                viewMode === "grid"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#6B6355] hover:bg-black/5"
              }`}
              aria-label="Vue grille"
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded transition-colors ${
                viewMode === "list"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#6B6355] hover:bg-black/5"
              }`}
              aria-label="Vue liste"
            >
              <LayoutList size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
        {viewMode === "grid" ? (
          /* ===== GRID VIEW ===== */
          <div className="space-y-16">
            {/* Featured top 3 - large cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.slice(0, 3).map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Link
                    to={getCategoryLink(cat.slug)}
                    className="group block relative overflow-hidden bg-[#1A1A1A]"
                    style={{ aspectRatio: i === 0 ? "3/4" : "4/5" }}
                  >
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="px-3 py-1.5 text-white uppercase tracking-[0.12em]"
                        style={{
                          fontSize: "9px",
                          fontWeight: 700,
                          backgroundColor: cat.color,
                        }}
                      >
                        {cat.subcategories.length} sous-categories
                      </span>
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                      <span
                        className="text-white/40 uppercase tracking-[0.15em] block mb-1"
                        style={{ fontSize: "9px" }}
                      >
                        Categorie <strong style={{ fontWeight: 700 }}>{String(cat.id).padStart(2, "0")}</strong>
                      </span>
                      <h2
                        className="text-white m-0 mb-2"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "clamp(20px, 2.5vw, 28px)",
                          letterSpacing: "0.03em",
                        }}
                      >
                        {cat.name}
                      </h2>
                      <p
                        className="text-white/50 mb-3"
                        style={{ fontSize: "12px", lineHeight: 1.6 }}
                      >
                        {cat.description}
                      </p>
                      <div className="flex items-center gap-2 text-[#D4B68A] group-hover:gap-3 transition-all">
                        <span
                          className="uppercase tracking-[0.12em]"
                          style={{ fontSize: "10px", fontWeight: 700 }}
                        >
                          Explorer
                        </span>
                        <ArrowRight size={13} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Remaining categories - smaller grid */}
            {filtered.length > 3 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-[2px] bg-[#B86B5A]" />
                  <h2
                    className="text-[#1A1A1A] uppercase m-0"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "18px",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Toutes les categories
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filtered.slice(3).map((cat, i) => (
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
                    >
                      <Link
                        to={getCategoryLink(cat.slug)}
                        className="group block bg-white border border-black/6 hover:border-black/15 transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                      >
                        {/* Image */}
                        <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                          <ImageWithFallback
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                          <span
                            className="absolute top-3 left-3 px-2 py-1 text-white uppercase tracking-[0.1em]"
                            style={{
                              fontSize: "8px",
                              fontWeight: 700,
                              backgroundColor: cat.color,
                            }}
                          >
                            {String(cat.id).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                          <h3
                            className="text-[#1A1A1A] m-0 mb-1"
                            style={{
                              fontFamily: "'Playfair Display', serif",
                              fontSize: "16px",
                            }}
                          >
                            {cat.name}
                          </h3>
                          <p
                            className="text-[#6B6355] mb-3 line-clamp-2"
                            style={{ fontSize: "12px", lineHeight: 1.5 }}
                          >
                            {cat.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span
                              className="text-[#6B6355]"
                              style={{ fontSize: "10px" }}
                            >
                              <strong style={{ fontWeight: 700 }}>
                                {cat.subcategories.length}
                              </strong>{" "}
                              sous-cat. &bull;{" "}
                              <strong style={{ fontWeight: 700 }}>
                                {cat.subcategories.reduce(
                                  (s, sub) => s + sub.articleCount,
                                  0
                                )}
                              </strong>{" "}
                              articles
                            </span>
                            <ChevronRight
                              size={14}
                              className="text-[#B86B5A] opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ===== LIST VIEW ===== */
          <div className="space-y-3">
            {filtered.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <Link
                  to={getCategoryLink(cat.slug)}
                  className="group flex items-stretch border border-black/6 hover:border-black/15 bg-white transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                >
                  {/* Image */}
                  <div className="w-24 sm:w-36 lg:w-48 shrink-0 relative overflow-hidden">
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${cat.color}40 0%, transparent 100%)`,
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4 lg:p-5 flex flex-col justify-center min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-white px-2 py-0.5 uppercase tracking-[0.1em]"
                        style={{
                          fontSize: "8px",
                          fontWeight: 700,
                          backgroundColor: cat.color,
                        }}
                      >
                        {String(cat.id).padStart(2, "0")}
                      </span>
                      <span
                        className="text-[#6B6355] uppercase tracking-[0.1em]"
                        style={{ fontSize: "9px", fontWeight: 700 }}
                      >
                        <strong>{cat.subcategories.length}</strong> sous-categories
                      </span>
                    </div>
                    <h3
                      className="text-[#1A1A1A] m-0 mb-1"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "17px",
                      }}
                    >
                      {cat.name}
                    </h3>
                    <p
                      className="text-[#6B6355] mb-2 hidden sm:block"
                      style={{ fontSize: "12px", lineHeight: 1.5 }}
                    >
                      {cat.description}
                    </p>
                    {/* Subcategory pills - desktop */}
                    <div className="hidden lg:flex flex-wrap gap-1.5">
                      {cat.subcategories.slice(0, 4).map((sub) => (
                        <span
                          key={sub.id}
                          className="bg-[#F5F0EB] text-[#6B6355] px-2.5 py-1"
                          style={{ fontSize: "10px" }}
                        >
                          {sub.name}
                        </span>
                      ))}
                      {cat.subcategories.length > 4 && (
                        <span
                          className="bg-[#F5F0EB] text-[#B86B5A] px-2.5 py-1"
                          style={{ fontSize: "10px", fontWeight: 700 }}
                        >
                          +{cat.subcategories.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center px-4 lg:px-6">
                    <ArrowRight
                      size={18}
                      className="text-[#6B6355]/20 group-hover:text-[#B86B5A] transition-colors"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <ProductsSection seed="catalogue" accentColor="#D4B68A" title="Nos best-sellers" subtitle="Top produits" />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Sparkles size={24} className="text-[#D4B68A] mx-auto mb-4" />
          <h2
            className="text-white m-0 mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(20px, 3vw, 30px)",
              letterSpacing: "0.04em",
            }}
          >
            Ne manquez aucune tendance
          </h2>
          <p
            className="text-white/35 max-w-md mx-auto mb-8"
            style={{ fontSize: "13px", lineHeight: 1.7 }}
          >
            Inscrivez-vous a la newsletter IPPOO pour recevoir nos selections
            editoriales et decouvrir les dernieres nouveautes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]"
            />
            <button
              className="bg-[#B86B5A] text-white px-6 py-3 uppercase tracking-[0.12em] hover:bg-[#a35d4d] transition-colors"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              S'abonner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
