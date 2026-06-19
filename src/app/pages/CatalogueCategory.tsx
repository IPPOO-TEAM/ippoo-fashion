import React from "react";
import { useParams, Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ArrowLeft, ArrowRight, Clock, Bookmark, BookOpen, TrendingUp, Share2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { getCategoryBySlug, categories } from "../data/catalogueData";
import { ProductsSection } from "../components/ProductsSection";

// Generate mock articles for subcategories
function generateArticles(subName: string, count: number) {
  const titles = [
    `Les essentiels ${subName} de la saison`,
    `Guide complet : tout savoir sur ${subName}`,
    `Tendances ${subName} 2026 : ce qu'il faut retenir`,
    `${subName} : nos coups de coeur de la redaction`,
    `Comment integrer ${subName} dans votre quotidien`,
    `${subName} : les erreurs a eviter absolument`,
    `Interview exclusive : une experte parle de ${subName}`,
    `Top 10 des incontournables ${subName}`,
  ];
  const dates = [
    "15 Mars 2026", "13 Mars 2026", "10 Mars 2026", "8 Mars 2026",
    "5 Mars 2026", "2 Mars 2026", "28 Fev 2026", "25 Fev 2026",
  ];
  const readTimes = ["5 min", "7 min", "4 min", "8 min", "6 min", "3 min", "9 min", "5 min"];
  const result = [];
  for (let i = 0; i < Math.min(count, 8); i++) {
    result.push({
      id: `${subName}-${i}`,
      title: titles[i % titles.length],
      date: dates[i % dates.length],
      readTime: readTimes[i % readTimes.length],
    });
  }
  return result;
}

// Map catalogue slugs to standalone pages when available
const standaloneRoutes: Record<string, string> = {
  mode: "/mode",
  cosmetique: "/cosmetique",
  beaute: "/beaute",
  style: "/style",
  vetements: "/vetements",
  marques: "/marques",
  maquillage: "/maquillage",
  couleurs: "/couleurs",
  forme: "/forme",
  cultures: "/cultures",
  nouveautes: "/nouveautes",
  zen: "/zen",
  femmes: "/femmes-mamans",
  mamans: "/femmes-mamans",
  mariages: "/mariages",
  evenements: "/evenements",
  luxe: "/luxe",
};

function getCategoryLink(slug: string) {
  return standaloneRoutes[slug] || `/catalogue/${slug}`;
}

export function CatalogueCategory() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug || "");
  const [activeSubId, setActiveSubId] = React.useState<string | null>(null);
  const [bookmarked, setBookmarked] = React.useState<Set<string>>(new Set());

  if (!category) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2
            className="text-[#1A1A1A] m-0 mb-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "24px",
            }}
          >
            Categorie introuvable
          </h2>
          <p className="text-[#6B6355] mb-6" style={{ fontSize: "14px" }}>
            Cette categorie n'existe pas dans notre catalogue.
          </p>
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-5 py-2.5 uppercase tracking-[0.12em] hover:bg-black transition-colors"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <ArrowLeft size={14} /> Retour au catalogue
          </Link>
        </div>
      </div>
    );
  }

  const totalArticles = category.subcategories.reduce(
    (s, sub) => s + sub.articleCount,
    0
  );

  // Find sibling categories
  const catIndex = categories.findIndex((c) => c.slug === slug);
  const prevCat = catIndex > 0 ? categories[catIndex - 1] : null;
  const nextCat =
    catIndex < categories.length - 1 ? categories[catIndex + 1] : null;

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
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
          <Link
            to="/catalogue"
            className="hover:text-[#B86B5A] transition-colors"
          >
            Catalogue
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>
            {category.name}
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "320px" }}>
        <ImageWithFallback
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-white px-3 py-1 uppercase tracking-[0.12em]"
                style={{
                  fontSize: "9px",
                  fontWeight: 700,
                  backgroundColor: category.color,
                }}
              >
                Categorie {String(category.id).padStart(2, "0")}
              </span>
              <span
                className="text-white uppercase tracking-[0.1em]"
                style={{ fontSize: "9px", fontWeight: 700 }}
              >
                {category.subcategories.length} sous-categories
              </span>
            </div>

            <h1
              className="text-white uppercase m-0 mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(30px, 5vw, 48px)",
                letterSpacing: "0.08em",
                lineHeight: 1.1,
              }}
            >
              {category.name}
            </h1>

            <p
              className="text-white/50 mb-6 max-w-md"
              style={{ fontSize: "14px", lineHeight: 1.7 }}
            >
              {category.description}
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/35">
                <BookOpen size={14} />
                <span style={{ fontSize: "12px" }}>
                  <strong className="text-white" style={{ fontWeight: 700 }}>
                    {totalArticles}
                  </strong>{" "}
                  articles
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/35">
                <TrendingUp size={14} />
                <span style={{ fontSize: "12px" }}>
                  <strong className="text-white" style={{ fontWeight: 700 }}>
                    {category.subcategories.length}
                  </strong>{" "}
                  rubriques
                </span>
              </div>
              <button className="flex items-center gap-1.5 text-white/35 hover:text-white/60 transition-colors">
                <Share2 size={14} />
                <span style={{ fontSize: "12px" }}>Partager</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subcategories navigation pills */}
      <div className="border-b border-black/8 bg-white sticky top-[60px] lg:top-[110px] z-30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveSubId(null)}
              className={`shrink-0 px-4 py-2 uppercase tracking-[0.08em] transition-colors ${
                !activeSubId
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-[#F5F0EB] text-[#6B6355] hover:bg-[#E8DCCB]"
              }`}
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Tout voir
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() =>
                  setActiveSubId(activeSubId === sub.id ? null : sub.id)
                }
                className={`shrink-0 px-4 py-2 uppercase tracking-[0.06em] transition-colors ${
                  activeSubId === sub.id
                    ? "text-white"
                    : "bg-[#F5F0EB] text-[#6B6355] hover:bg-[#E8DCCB]"
                }`}
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  backgroundColor:
                    activeSubId === sub.id ? category.color : undefined,
                }}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subcategories content */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
        <div className="space-y-14">
          {category.subcategories
            .filter((sub) => !activeSubId || sub.id === activeSubId)
            .map((sub, si) => {
              const articles = generateArticles(sub.name, sub.articleCount);
              return (
                <motion.div
                  key={sub.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: si * 0.05 }}
                >
                  {/* Subcategory header */}
                  <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-[#1A1A1A]">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-white px-2.5 py-1 uppercase tracking-[0.1em]"
                        style={{
                          fontSize: "8px",
                          fontWeight: 700,
                          backgroundColor: category.color,
                        }}
                      >
                        {sub.articleCount} articles
                      </span>
                      <h2
                        className="m-0 uppercase"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "clamp(16px, 2vw, 22px)",
                          letterSpacing: "0.04em",
                          color: "#1A1A1A",
                        }}
                      >
                        {sub.name}
                      </h2>
                    </div>
                  </div>

                  {/* Subcategory description */}
                  <p
                    className="text-[#6B6355] mb-6 max-w-2xl"
                    style={{ fontSize: "13px", lineHeight: 1.7 }}
                  >
                    {sub.description}
                  </p>

                  {/* Articles layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Featured article */}
                    <div className="lg:col-span-5">
                      <div className="group relative overflow-hidden bg-[#1A1A1A]" style={{ aspectRatio: "4/5" }}>
                        <ImageWithFallback
                          src={sub.image}
                          alt={sub.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Bookmark */}
                        <button
                          onClick={() => toggleBookmark(`${sub.id}-featured`)}
                          className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 transition-colors"
                        >
                          <Bookmark
                            size={16}
                            className={
                              bookmarked.has(`${sub.id}-featured`)
                                ? "text-[#D4B68A] fill-[#D4B68A]"
                                : "text-white/60"
                            }
                          />
                        </button>

                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <span
                            className="text-[#D4B68A] uppercase tracking-[0.15em] block mb-2"
                            style={{ fontSize: "9px", fontWeight: 700 }}
                          >
                            A la une
                          </span>
                          <h3
                            className="text-white m-0 mb-3"
                            style={{
                              fontFamily: "'Playfair Display', serif",
                              fontSize: "18px",
                              lineHeight: 1.3,
                            }}
                          >
                            {articles[0]?.title || sub.name}
                          </h3>
                          <div className="flex items-center gap-3 text-white">
                            <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}>
                              <Clock size={11} /> {articles[0]?.readTime}
                            </span>
                            <span style={{ fontSize: "10px", fontWeight: 700 }}>
                              {articles[0]?.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Article list */}
                    <div className="lg:col-span-7">
                      <div className="space-y-0 divide-y divide-black/6">
                        {articles.slice(1).map((article, ai) => (
                          <motion.div
                            key={article.id}
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: ai * 0.05 }}
                            className="group flex items-start gap-4 py-4 cursor-pointer hover:bg-[#FAFAF8] px-3 -mx-3 transition-colors"
                          >
                            {/* Number */}
                            <span
                              className="text-[#1A1A1A] shrink-0 mt-1"
                              style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: "28px",
                                lineHeight: 1,
                                fontWeight: 700,
                              }}
                            >
                              {String(ai + 2).padStart(2, "0")}
                            </span>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h4
                                className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#B86B5A] transition-colors line-clamp-2"
                                style={{
                                  fontFamily: "'Playfair Display', serif",
                                  fontSize: "15px",
                                  lineHeight: 1.4,
                                }}
                              >
                                {article.title}
                              </h4>
                              <div className="flex items-center gap-3 text-[#6B6355]">
                                <span
                                  className="flex items-center gap-1"
                                  style={{ fontSize: "10px", fontWeight: 700 }}
                                >
                                  <Clock size={10} /> {article.readTime}
                                </span>
                                <span style={{ fontSize: "10px", fontWeight: 700 }}>
                                  {article.date}
                                </span>
                              </div>
                            </div>

                            {/* Bookmark */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmark(`${sub.id}-${article.id}`);
                              }}
                              className="shrink-0 p-1 text-[#6B6355]/20 hover:text-[#B86B5A] transition-colors"
                            >
                              <Bookmark
                                size={14}
                                className={
                                  bookmarked.has(`${sub.id}-${article.id}`)
                                    ? "text-[#D4B68A] fill-[#D4B68A]"
                                    : ""
                                }
                              />
                            </button>
                          </motion.div>
                        ))}
                      </div>

                      {/* View all for subcategory */}
                      {sub.articleCount > 6 && (
                        <div className="mt-4 pt-4 border-t border-black/5">
                          <button className="flex items-center gap-2 text-[#B86B5A] hover:gap-3 transition-all">
                            <span
                              className="uppercase tracking-[0.1em]"
                              style={{ fontSize: "11px", fontWeight: 700 }}
                            >
                              Voir les {sub.articleCount} articles
                            </span>
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </section>

      <ProductsSection seed={slug || "cat"} accentColor={category.color} title="Produits recommandes" subtitle="Notre selection" />

      {/* Navigation between categories */}
      <section className="border-t border-black/8 bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-black/8">
            {/* Previous */}
            <div className="py-6 sm:pr-8">
              {prevCat ? (
                <Link
                  to={getCategoryLink(prevCat.slug)}
                  className="group flex items-center gap-4"
                >
                  <ArrowLeft
                    size={18}
                    className="text-[#6B6355]/30 group-hover:text-[#B86B5A] transition-colors shrink-0"
                  />
                  <div>
                    <span
                      className="text-[#6B6355]/40 uppercase tracking-[0.1em] block mb-0.5"
                      style={{ fontSize: "9px" }}
                    >
                      Categorie precedente
                    </span>
                    <span
                      className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      {prevCat.name}
                    </span>
                  </div>
                </Link>
              ) : (
                <Link
                  to="/catalogue"
                  className="group flex items-center gap-4"
                >
                  <ArrowLeft
                    size={18}
                    className="text-[#6B6355]/30 group-hover:text-[#B86B5A] transition-colors shrink-0"
                  />
                  <div>
                    <span
                      className="text-[#6B6355]/40 uppercase tracking-[0.1em] block mb-0.5"
                      style={{ fontSize: "9px" }}
                    >
                      Retour
                    </span>
                    <span
                      className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      Catalogue
                    </span>
                  </div>
                </Link>
              )}
            </div>

            {/* Next */}
            <div className="py-6 sm:pl-8">
              {nextCat ? (
                <Link
                  to={getCategoryLink(nextCat.slug)}
                  className="group flex items-center justify-end gap-4"
                >
                  <div className="text-right">
                    <span
                      className="text-[#6B6355]/40 uppercase tracking-[0.1em] block mb-0.5"
                      style={{ fontSize: "9px" }}
                    >
                      Categorie suivante
                    </span>
                    <span
                      className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      {nextCat.name}
                    </span>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[#6B6355]/30 group-hover:text-[#B86B5A] transition-colors shrink-0"
                  />
                </Link>
              ) : (
                <Link
                  to="/catalogue"
                  className="group flex items-center justify-end gap-4"
                >
                  <div className="text-right">
                    <span
                      className="text-[#6B6355]/40 uppercase tracking-[0.1em] block mb-0.5"
                      style={{ fontSize: "9px" }}
                    >
                      Retour
                    </span>
                    <span
                      className="text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      Catalogue
                    </span>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[#6B6355]/30 group-hover:text-[#B86B5A] transition-colors shrink-0"
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related categories */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="text-center mb-8">
            <span
              className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Continuer l'exploration
            </span>
            <h2
              className="text-white m-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                letterSpacing: "0.04em",
              }}
            >
              Autres categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categories
              .filter((c) => c.slug !== slug)
              .slice(0, 4)
              .map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Link
                    to={getCategoryLink(cat.slug)}
                    className="group block relative overflow-hidden"
                    style={{ aspectRatio: "3/4" }}
                  >
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span
                        className="text-white/40 uppercase tracking-[0.1em] block mb-1"
                        style={{ fontSize: "8px" }}
                      >
                        {cat.subcategories.length} sous-cat.
                      </span>
                      <h4
                        className="text-white m-0 group-hover:text-[#D4B68A] transition-colors"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "15px",
                        }}
                      >
                        {cat.name}
                      </h4>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}