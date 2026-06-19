import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, BookOpen, Clock, Heart, Star, ChevronRight, Bookmark, Share2, TrendingUp } from "lucide-react";
import { accent, gold, kenteStripe, mockProfiles } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

const heroArticle = {
  title: "L'amour &agrave; l'&egrave;re digitale : comment l'Afrique r&eacute;invente la rencontre en ligne",
  excerpt: "De Dakar &agrave; Accra, de Bamako &agrave; Abidjan, une nouvelle g&eacute;n&eacute;ration de c&eacute;libataires africains transforme les codes de la rencontre. Enqu&ecirc;te sur une r&eacute;volution silencieuse.",
  image: "https://images.unsplash.com/photo-1685575002758-9d01a2027f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwY29mZmVlJTIwY29udmVyc2F0aW9uJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTc3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  category: "Dossier",
  readTime: "12 min",
  date: "22 mars 2026",
};

const articles = [
  { title: "10 id&eacute;es de premier rendez-vous originales en Afrique de l'Ouest", category: "Lifestyle", readTime: "5 min", image: mockProfiles[2].image },
  { title: "Comprendre le r&ocirc;le de la famille dans les relations modernes", category: "Culture", readTime: "8 min", image: mockProfiles[6].image },
  { title: "Les signaux qui montrent que votre match est int&eacute;ress&eacute;(e)", category: "Conseils", readTime: "4 min", image: mockProfiles[0].image },
  { title: "Mode africaine et s&eacute;duction : comment votre style parle pour vous", category: "Mode & Style", readTime: "6 min", image: mockProfiles[4].image },
  { title: "Long distance : 5 cl&eacute;s pour maintenir la flamme", category: "Relation", readTime: "7 min", image: mockProfiles[1].image },
  { title: "T&eacute;moignage : Nous nous sommes rencontr&eacute;s sur IPPOO", category: "Portrait", readTime: "10 min", image: "https://images.unsplash.com/photo-1763546452594-55134fc8f7cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMHdhbGtpbmclMjBwcm9tZW5hZGUlMjByb21hbnRpYyUyMGNpdHl8ZW58MXx8fHwxNzc0MzE3NzM1fDA&ixlib=rb-4.1.0&q=80&w=1080" },
];

const categories = ["Tout", "Conseils", "Culture", "Lifestyle", "Mode & Style", "Relation", "Portrait", "Dossier"];

export function RencontreEditorial() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = React.useState("Tout");
  const [savedArticles, setSavedArticles] = React.useState<number[]>([]);

  const toggleSave = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedArticles(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const filtered = activeCategory === "Tout" ? articles : articles.filter(a => a.category === activeCategory);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <EditableSection pageId="editorial" slotId="hero" />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Contenus &eacute;ditoriaux" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Articles, conseils et inspirations" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Featured article */}
      <div className="px-4 py-4">
        <div className="rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid #E8E2D8" }}>
          <div className="relative" style={{ height: "200px" }}>
            <ImageWithFallback src={heroArticle.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="rounded-full px-2.5 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent, color: "#FFF" }} dangerouslySetInnerHTML={{ __html: heroArticle.category }} />
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="text-white mb-1" style={{ fontSize: "16px", fontFamily: "'Playfair Display', serif", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: heroArticle.title }} />
              <p className="text-white/60 mb-2" style={{ fontSize: "10px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: heroArticle.excerpt }} />
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Clock size={10} color="rgba(255,255,255,0.5)" />
                  <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.5)" }}>{heroArticle.readTime}</span>
                </div>
                <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.4)" }}>{heroArticle.date}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className="flex-shrink-0 rounded-full px-3 py-1.5" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: activeCategory === cat ? accent : "#FFF", color: activeCategory === cat ? "#FFF" : "#6B6355", border: `1px solid ${activeCategory === cat ? accent : "#E8E2D8"}` }} dangerouslySetInnerHTML={{ __html: cat }} />
          ))}
        </div>
      </div>

      {/* Articles list */}
      <div className="px-4 space-y-3">
        {filtered.map((art, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="rounded-2xl overflow-hidden cursor-pointer" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
            <div className="flex">
              <div className="relative flex-shrink-0" style={{ width: "100px", height: "90px" }}>
                <ImageWithFallback src={art.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="rounded-full px-2 py-0.5 inline-block mb-1" style={{ fontSize: "8px", fontWeight: 600, backgroundColor: `${accent}10`, color: accent }} dangerouslySetInnerHTML={{ __html: art.category }} />
                  <h4 style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: art.title }} />
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <div className="flex items-center gap-1">
                    <Clock size={9} color="#C4BEB4" />
                    <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{art.readTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={(e) => toggleSave(i, e)}>
                      <Bookmark size={14} color={savedArticles.includes(i) ? gold : "#D4D0CA"} fill={savedArticles.includes(i) ? gold : "none"} />
                    </button>
                    <Share2 size={12} color="#D4D0CA" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trending */}
      <div className="px-4 mt-5">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} color={accent} />
            <h3 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }}>Tendances</h3>
          </div>
          {["#RencontreAfricaine", "#CoupleGoals", "#AmourAuthentique", "#IPPOOStories", "#ValeursDuCouple"].map((tag, i) => (
            <span key={i} className="inline-block rounded-full px-3 py-1 mr-1.5 mb-1.5 cursor-pointer" style={{ fontSize: "10px", fontWeight: 600, backgroundColor: `${accent}08`, color: accent, border: `1px solid ${accent}15` }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
