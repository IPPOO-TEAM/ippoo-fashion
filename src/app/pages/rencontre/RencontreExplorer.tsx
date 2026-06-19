import React from "react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Search, MapPin, BadgeCheck, Heart, SlidersHorizontal, X } from "lucide-react";
import { accent, gold, mockProfiles } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

export function RencontreExplorer() {
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("");
  const [showFilters, setShowFilters] = React.useState(false);
  const [filterCity, setFilterCity] = React.useState("all");
  const [filterAge, setFilterAge] = React.useState("all");
  const [liked, setLiked] = React.useState<number[]>([]);

  const cities = ["all", ...Array.from(new Set(mockProfiles.map(p => p.city)))];

  const filtered = mockProfiles.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCity !== "all" && p.city !== filterCity) return false;
    if (filterAge === "20-25" && (p.age < 20 || p.age > 25)) return false;
    if (filterAge === "26-30" && (p.age < 26 || p.age > 30)) return false;
    if (filterAge === "31+" && p.age < 31) return false;
    return true;
  });

  const toggleLike = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="max-w-[600px] mx-auto px-4 py-4">
      <EditableSection pageId="rencontre-explorer" slotId="hero" />
      {/* Search bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <Search size={16} color="#9B9285" className="absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un profil..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border outline-none transition-colors focus:border-[#D4523A]"
            style={{ fontSize: "12px", backgroundColor: "#FFF", borderColor: "#E8E2D8" }}
          />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="rounded-xl px-3 flex items-center gap-1" style={{ backgroundColor: showFilters ? accent : "#FFF", color: showFilters ? "#FFF" : "#6B6355", border: `1px solid ${showFilters ? accent : "#E8E2D8"}`, fontSize: "11px" }}>
          <SlidersHorizontal size={14} />
          Filtres
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }}>Filtres</span>
            <button onClick={() => { setFilterCity("all"); setFilterAge("all"); }} style={{ fontSize: "10px", color: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "R&eacute;initialiser" }} />
            </button>
          </div>
          <div className="mb-3">
            <label style={{ fontSize: "10px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Ville</label>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {cities.map(c => (
                <button key={c} onClick={() => setFilterCity(c)} className="rounded-full px-3 py-1" style={{ fontSize: "10px", backgroundColor: filterCity === c ? accent : "#FAF8F5", color: filterCity === c ? "#FFF" : "#6B6355", border: `1px solid ${filterCity === c ? accent : "#E8E2D8"}` }}>
                  {c === "all" ? "Toutes" : c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: "10px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "&Acirc;ge" }} />
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {[{ v: "all", l: "Tous" }, { v: "20-25", l: "20-25" }, { v: "26-30", l: "26-30" }, { v: "31+", l: "31+" }].map(a => (
                <button key={a.v} onClick={() => setFilterAge(a.v)} className="rounded-full px-3 py-1" style={{ fontSize: "10px", backgroundColor: filterAge === a.v ? gold : "#FAF8F5", color: filterAge === a.v ? "#FFF" : "#6B6355", border: `1px solid ${filterAge === a.v ? gold : "#E8E2D8"}` }}>
                  {a.l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <p className="mb-3" style={{ fontSize: "11px", color: "#9B9285" }}>
        <span style={{ fontWeight: 700, color: accent }}>{filtered.length}</span> profil{filtered.length > 1 ? "s" : ""} trouv&eacute;{filtered.length > 1 ? "s" : ""}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map((p) => (
          <div key={p.id} onClick={() => navigate(`/rencontre/profil/${p.id}`)} className="rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
            <div className="relative" style={{ height: "200px" }}>
              <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              {p.online && <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white" }} />}
              {p.verified && <div className="absolute top-2.5 right-2.5 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: "rgba(232,168,48,0.9)" }}><BadgeCheck size={12} color="#FFF" /></div>}
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="text-white" style={{ fontSize: "14px" }}><span dangerouslySetInnerHTML={{ __html: p.name }} />, {p.age}</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin size={9} color={gold} />
                  <span className="text-white/70" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.city }} />
                </div>
                <span className="text-white/50 block mt-0.5" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.style }} />
              </div>
            </div>
            <div className="p-2.5 flex items-center justify-between">
              <span className="rounded-full px-2 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}12`, color: accent }}>{p.compat}%</span>
              <button onClick={(e) => toggleLike(e, p.id)} className="transition-transform hover:scale-110">
                <Heart size={16} color={liked.includes(p.id) ? accent : "#E8E2D8"} fill={liked.includes(p.id) ? accent : "none"} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Search size={40} color="#E8E2D8" className="mx-auto mb-3" />
          <p style={{ fontSize: "14px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Aucun profil trouv&eacute; avec ces crit&egrave;res" }} />
        </div>
      )}
    </div>
  );
}
