import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Search, MapPin, BadgeCheck, Heart, SlidersHorizontal, X, ChevronDown, Users, Star } from "lucide-react";
import { accent, gold, kenteStripe, mockProfiles } from "./rencontreData";

const filterCategories = [
  { key: "age", label: "&Acirc;ge", options: ["18-24", "25-30", "31-35", "36-40", "40+"] },
  { key: "city", label: "Ville", options: ["Abidjan", "Dakar", "Bamako", "Accra", "Conakry", "Ouagadougou", "Lom&eacute;"] },
  { key: "country", label: "Pays", options: ["C&ocirc;te d'Ivoire", "S&eacute;n&eacute;gal", "Mali", "Ghana", "Guin&eacute;e", "Burkina Faso", "Togo"] },
  { key: "interest", label: "Int&eacute;r&ecirc;ts", options: ["Mode", "Cuisine", "Voyages", "Musique", "Art", "Sport", "Lecture", "Cin&eacute;ma", "Tech", "Yoga"] },
  { key: "goal", label: "Objectif", options: ["Relation s&eacute;rieuse", "D&eacute;couvrir", "Amiti&eacute;", "Coup de c&oelig;ur"] },
  { key: "values", label: "Valeurs", options: ["Famille", "Foi", "Ambition", "Libert&eacute;", "Respect", "Loyaut&eacute;", "Culture"] },
  { key: "lifestyle", label: "Mode de vie", options: ["Sportif", "Casanier", "Aventurier", "Social", "Cr&eacute;atif", "Studieux"] },
  { key: "verified", label: "Profil", options: ["V&eacute;rifi&eacute; uniquement", "Avec photos", "En ligne", "Premium"] },
];

export function RencontreRecherche() {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("");
  const [showFilters, setShowFilters] = React.useState(false);
  const [activeFilters, setActiveFilters] = React.useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = React.useState("compat");

  const toggleFilter = (cat: string, val: string) => {
    setActiveFilters(prev => {
      const current = prev[cat] || [];
      return { ...prev, [cat]: current.includes(val) ? current.filter(v => v !== val) : [...current, val] };
    });
  };

  const activeCount = Object.values(activeFilters).reduce((a, b) => a + b.length, 0);

  const results = mockProfiles.filter(p => {
    if (query) {
      const q = query.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.profession.toLowerCase().includes(q);
    }
    return true;
  }).sort((a, b) => sortBy === "compat" ? b.compat - a.compat : sortBy === "age" ? a.age - b.age : 0);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div className="flex-1">
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Recherche avanc&eacute;e" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }}>{results.length} profils disponibles</p>
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Search bar */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
          <Search size={16} color="#C4BEB4" />
          <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher par nom, ville, profession..." className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
          {query && <button onClick={() => setQuery("")}><X size={14} color="#C4BEB4" /></button>}
        </div>
      </div>

      {/* Filter toggle + sort */}
      <div className="px-4 pb-3 flex items-center justify-between">
        <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: showFilters || activeCount > 0 ? `${accent}10` : "#FFF", color: showFilters || activeCount > 0 ? accent : "#6B6355", border: `1px solid ${showFilters || activeCount > 0 ? accent : "#E8E2D8"}` }}>
          <SlidersHorizontal size={12} />
          <span>Filtres</span>
          {activeCount > 0 && <span className="rounded-full w-4 h-4 flex items-center justify-center text-white" style={{ backgroundColor: accent, fontSize: "8px" }}>{activeCount}</span>}
        </button>
        <div className="flex items-center gap-1">
          <span style={{ fontSize: "10px", color: "#9B9285" }}>Trier par :</span>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="outline-none bg-transparent" style={{ fontSize: "10px", color: accent, fontWeight: 600 }}>
            <option value="compat">Compatibilit&eacute;</option>
            <option value="age">&Acirc;ge</option>
            <option value="recent">R&eacute;cent</option>
          </select>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-4 pb-4 overflow-hidden">
          <div className="rounded-2xl p-4 space-y-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
            {filterCategories.map(cat => (
              <div key={cat.key}>
                <label className="block mb-2" style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: cat.label }} />
                <div className="flex flex-wrap gap-1.5">
                  {cat.options.map(opt => {
                    const active = (activeFilters[cat.key] || []).includes(opt);
                    return (
                      <button key={opt} onClick={() => toggleFilter(cat.key, opt)} className="rounded-full px-2.5 py-1 transition-all" style={{ fontSize: "10px", fontWeight: active ? 600 : 400, backgroundColor: active ? `${accent}12` : "#FAF8F5", color: active ? accent : "#6B6355", border: `1px solid ${active ? accent : "#E8E2D8"}` }} dangerouslySetInnerHTML={{ __html: opt }} />
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <button onClick={() => setActiveFilters({})} className="flex-1 rounded-full py-2" style={{ fontSize: "11px", color: "#9B9285", border: "1px solid #E8E2D8" }}>Tout effacer</button>
              <button onClick={() => setShowFilters(false)} className="flex-1 rounded-full py-2 text-white" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: accent }}>Appliquer</button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Results grid */}
      <div className="px-4">
        <div className="grid grid-cols-2 gap-3">
          {results.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              onClick={() => navigate(`/rencontre/profil/${p.id}`)} className="rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid #E8E2D8" }}>
              <div className="relative" style={{ height: "200px" }}>
                <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                {p.online && <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white", boxShadow: "0 0 6px rgba(34,197,94,0.5)" }} />}
                {p.verified && <div className="absolute top-2.5 right-2.5 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}><BadgeCheck size={12} color="#FFF" /></div>}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <div className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}><span dangerouslySetInnerHTML={{ __html: p.name }} />, {p.age}</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={9} color={gold} />
                    <span className="text-white/70" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.city }} />
                  </div>
                  <span className="text-white/50 block mt-0.5" style={{ fontSize: "8px" }} dangerouslySetInnerHTML={{ __html: p.profession }} />
                </div>
              </div>
              <div className="p-2.5 flex items-center justify-between" style={{ backgroundColor: "#FFF" }}>
                <span className="rounded-full px-2.5 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}12`, color: accent }}>{p.compat}%</span>
                <div className="flex items-center gap-1">
                  {p.interests.slice(0, 1).map(int => (
                    <span key={int} className="rounded-full px-1.5 py-0.5" style={{ fontSize: "7px", backgroundColor: `${gold}10`, color: gold }}>{int}</span>
                  ))}
                  <Heart size={12} color="#E8E2D8" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
