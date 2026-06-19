import React from "react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Heart, X, Star, MapPin, BadgeCheck, RefreshCw, Zap, ChevronDown, SlidersHorizontal, Eye, Briefcase, Ruler } from "lucide-react";
import { accent, gold, mockProfiles } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

export function RencontreMatching() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [action, setAction] = React.useState<"like" | "pass" | "super" | null>(null);
  const [matches, setMatches] = React.useState<number[]>([]);
  const [showMatch, setShowMatch] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [showFilters, setShowFilters] = React.useState(false);
  const [filters, setFilters] = React.useState({ minAge: 18, maxAge: 40, minCompat: 70 });
  const [photoIdx, setPhotoIdx] = React.useState(0);

  const filteredProfiles = mockProfiles.filter(p => p.age >= filters.minAge && p.age <= filters.maxAge && p.compat >= filters.minCompat);
  const profile = filteredProfiles[currentIndex % filteredProfiles.length];

  React.useEffect(() => { setPhotoIdx(0); }, [currentIndex]);

  const handleAction = (type: "like" | "pass" | "super") => {
    setAction(type);
    if (type === "like" || type === "super") {
      if (Math.random() > 0.6) {
        setMatches(prev => [...prev, profile.id]);
        setTimeout(() => setShowMatch(true), 400);
      }
    }
    setTimeout(() => {
      setAction(null);
      setExpanded(false);
      setCurrentIndex(prev => prev + 1);
    }, 350);
  };

  if (filteredProfiles.length === 0) {
    return (
      <div className="max-w-[600px] mx-auto px-4 py-16 text-center">
        <EditableSection pageId="rencontre-matching" slotId="hero" />
        <SlidersHorizontal size={40} color="#DDD" className="mx-auto mb-4" />
        <h3 style={{ fontSize: "16px", color: "#999" }} dangerouslySetInnerHTML={{ __html: "Aucun profil ne correspond &agrave; vos filtres" }} />
        <button onClick={() => setFilters({ minAge: 18, maxAge: 40, minCompat: 70 })} className="mt-4 rounded-full px-5 py-2.5" style={{ backgroundColor: accent, color: "#FFF", fontSize: "13px", fontWeight: 600 }}>
          <span dangerouslySetInnerHTML={{ __html: "R&eacute;initialiser les filtres" }} />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[600px] mx-auto px-4 py-4" style={{ backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
      {/* Header with filter toggle */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Matching</h2>
          <span style={{ fontSize: "11px", color: "#AAA" }}>Profil {(currentIndex % filteredProfiles.length) + 1}/{filteredProfiles.length}</span>
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="rounded-full w-10 h-10 flex items-center justify-center transition-transform hover:scale-110" style={{ backgroundColor: showFilters ? accent : "#FFF", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <SlidersHorizontal size={18} color={showFilters ? "#FFF" : "#666"} />
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="overflow-hidden mb-4">
          <div className="rounded-[20px] p-4 space-y-4" style={{ backgroundColor: "#FFF" }}>
            <div>
              <div className="flex justify-between mb-2">
                <span style={{ fontSize: "12px", color: "#666" }} dangerouslySetInnerHTML={{ __html: "&Acirc;ge" }} />
                <span style={{ fontSize: "12px", color: accent, fontWeight: 600 }}>{filters.minAge} - {filters.maxAge} ans</span>
              </div>
              <div className="flex gap-3">
                <input type="range" min={18} max={50} value={filters.minAge} onChange={e => setFilters(f => ({ ...f, minAge: +e.target.value }))} className="flex-1" style={{ accentColor: accent }} />
                <input type="range" min={18} max={50} value={filters.maxAge} onChange={e => setFilters(f => ({ ...f, maxAge: +e.target.value }))} className="flex-1" style={{ accentColor: accent }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span style={{ fontSize: "12px", color: "#666" }} dangerouslySetInnerHTML={{ __html: "Compatibilit&eacute; minimum" }} />
                <span style={{ fontSize: "12px", color: accent, fontWeight: 600 }}>{filters.minCompat}%</span>
              </div>
              <input type="range" min={50} max={100} value={filters.minCompat} onChange={e => setFilters(f => ({ ...f, minCompat: +e.target.value }))} className="w-full" style={{ accentColor: accent }} />
            </div>
          </div>
        </div>
      )}

      {/* Match modal */}
      {showMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)" }}>
          <div className="rounded-[28px] p-8 text-center w-full max-w-sm" style={{ backgroundColor: "#FFF" }}>
            <div className="flex justify-center mb-4">
              <div className="rounded-full w-16 h-16 flex items-center justify-center" style={{ backgroundColor: `${accent}10` }}>
                <Heart size={32} color={accent} fill={accent} />
              </div>
            </div>
            <h2 className="mb-2" style={{ fontSize: "24px", fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}>
              It's a <span style={{ color: accent }}>Match !</span>
            </h2>
            <p className="mb-6" style={{ fontSize: "13px", color: "#999" }}>
              <span dangerouslySetInnerHTML={{ __html: `Vous et <strong style="color: ${accent}">${profile.name}</strong> vous &ecirc;tes mutuellement aim&eacute;(e)s` }} />
            </p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="rounded-full overflow-hidden" style={{ width: "56px", height: "56px", border: `3px solid ${accent}` }}>
                <ImageWithFallback src={mockProfiles[0].image} alt="" className="w-full h-full object-cover" />
              </div>
              <Heart size={20} color={accent} fill={accent} />
              <div className="rounded-full overflow-hidden" style={{ width: "56px", height: "56px", border: `3px solid ${gold}` }}>
                <ImageWithFallback src={profile.image} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-5">
              <button onClick={() => { setShowMatch(false); navigate(`/rencontre/messagerie`); }} className="rounded-full py-3 text-white transition-transform hover:scale-105" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 700 }}>
                <span dangerouslySetInnerHTML={{ __html: "Envoyer un message" }} />
              </button>
              <button onClick={() => setShowMatch(false)} className="rounded-full py-3 transition-colors hover:bg-gray-50" style={{ fontSize: "13px", fontWeight: 600, color: "#999" }}>
                Continuer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Swipe card */}
      <div
        key={currentIndex}
        className="rounded-[24px] overflow-hidden relative" style={{ backgroundColor: "#FFF", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}
      >
        <div className="relative" style={{ height: expanded ? "auto" : "460px", minHeight: "460px" }}>
          {/* Photo with tap zones */}
          <div className="absolute inset-0" onClick={(e) => {
            const rect = (e.target as HTMLElement).closest('.relative')?.getBoundingClientRect();
            if (!rect) return;
            const x = e.clientX - rect.left;
            if (x < rect.width / 3) setPhotoIdx(i => Math.max(0, i - 1));
            else if (x > rect.width * 2 / 3) setPhotoIdx(i => Math.min(profile.photos.length - 1, i + 1));
          }}>
            <ImageWithFallback src={profile.photos[photoIdx] || profile.image} alt={profile.name} className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.15) 100%)" }} />

          {/* Photo progress bars */}
          {profile.photos.length > 1 && (
            <div className="absolute top-3 left-3 right-3 flex gap-1 z-10">
              {profile.photos.map((_, i) => (
                <div key={i} className="flex-1 rounded-full overflow-hidden" style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.3)" }}>
                  <div className="h-full rounded-full" style={{ width: photoIdx >= i ? "100%" : "0%", backgroundColor: "#FFF", transition: "width 0.3s" }} />
                </div>
              ))}
            </div>
          )}

          {/* Action overlays */}
          {action === "like" && (
            <div className="absolute top-12 left-6 rounded-2xl px-5 py-2" style={{ border: "4px solid #22C55E", transform: "rotate(-15deg)", backgroundColor: "rgba(34,197,94,0.15)" }}>
              <span style={{ fontSize: "32px", fontWeight: 900, color: "#22C55E" }}>LIKE</span>
            </div>
          )}
          {action === "pass" && (
            <div className="absolute top-12 right-6 rounded-2xl px-5 py-2" style={{ border: "4px solid #EF4444", transform: "rotate(15deg)", backgroundColor: "rgba(239,68,68,0.15)" }}>
              <span style={{ fontSize: "32px", fontWeight: 900, color: "#EF4444" }}>NOPE</span>
            </div>
          )}
          {action === "super" && (
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
              <Star size={70} color={gold} fill={gold} />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-8 right-3 flex flex-col gap-2 items-end z-10">
            <div className="rounded-full px-3 py-1.5 flex items-center gap-1" style={{ backgroundColor: "rgba(34,197,94,0.9)" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#FFF" }}>{profile.compat}%</span>
            </div>
            {profile.online && (
              <div className="rounded-full px-2.5 py-1 flex items-center gap-1" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)" }}>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22C55E" }} />
                <span style={{ fontSize: "10px", color: "#FFF", fontWeight: 500 }}>En ligne</span>
              </div>
            )}
          </div>

          {profile.verified && (
            <div className="absolute top-8 left-3 rounded-full w-8 h-8 flex items-center justify-center z-10" style={{ backgroundColor: accent }}>
              <BadgeCheck size={16} color="#FFF" />
            </div>
          )}

          {/* Bottom info */}
          <div className="absolute bottom-4 left-4 right-4 z-10">
            <h3 className="text-white mb-1" style={{ fontSize: "26px", fontFamily: "'Playfair Display', serif" }}>
              <span dangerouslySetInnerHTML={{ __html: profile.name }} />, {profile.age}
            </h3>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center gap-1">
                <MapPin size={13} color={gold} />
                <span className="text-white/80" style={{ fontSize: "12px" }} dangerouslySetInnerHTML={{ __html: `${profile.city}, ${profile.country}` }} />
              </div>
              <div className="flex items-center gap-1">
                <Briefcase size={12} color="rgba(255,255,255,0.6)" />
                <span className="text-white/60" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: profile.profession }} />
              </div>
            </div>
            {profile.height && (
              <div className="flex items-center gap-1 mb-2">
                <Ruler size={12} color="rgba(255,255,255,0.5)" />
                <span className="text-white/50" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: profile.height }} />
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 4).map((t, i) => (
                <span key={i} className="rounded-full px-3 py-1 text-white" style={{ fontSize: "10px", backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }} dangerouslySetInnerHTML={{ __html: t }} />
              ))}
            </div>
            <button onClick={() => setExpanded(!expanded)} className="mt-2 text-white/50 flex items-center gap-1 transition-colors hover:text-white/80">
              <ChevronDown size={14} style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
              <span style={{ fontSize: "11px" }}>{expanded ? "Moins" : "Voir plus"}</span>
            </button>
          </div>
        </div>

        {/* Expanded bio */}
        {expanded && (
          <div>
            <div className="p-5" style={{ backgroundColor: "#FFF", borderTop: "1px solid #F0F0F0" }}>
              <h4 className="mb-2 flex items-center gap-2" style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }}>
                <span dangerouslySetInnerHTML={{ __html: "&Agrave; propos" }} />
              </h4>
              <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: profile.bio }} />
              <div className="flex gap-2 mt-3">
                <span className="rounded-full px-3 py-1" style={{ fontSize: "10px", backgroundColor: `${accent}08`, color: accent, fontWeight: 600, border: `1px solid ${accent}15` }} dangerouslySetInnerHTML={{ __html: profile.lookingFor }} />
                {profile.zodiac && <span className="rounded-full px-3 py-1" style={{ fontSize: "10px", backgroundColor: "#F0E6FF", color: "#8B5CF6", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: profile.zodiac }} />}
              </div>
              <button onClick={() => navigate(`/rencontre/profil/${profile.id}`)} className="mt-3 flex items-center gap-1.5 rounded-full px-4 py-2 transition-transform hover:scale-105" style={{ fontSize: "11px", color: accent, fontWeight: 600, backgroundColor: `${accent}08`, border: `1px solid ${accent}15` }}>
                <Eye size={13} />
                <span dangerouslySetInnerHTML={{ __html: "Voir le profil complet" }} />
              </button>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="p-4 flex items-center justify-center gap-3" style={{ backgroundColor: "#FFF" }}>
          <button onClick={() => handleAction("pass")} className="rounded-full w-13 h-13 flex items-center justify-center transition-all hover:scale-110 active:scale-95" style={{ width: "52px", height: "52px", border: "2px solid #F0F0F0", backgroundColor: "#FFF" }}>
            <X size={24} color="#EF4444" />
          </button>
          <button onClick={() => { setCurrentIndex(0); setMatches([]); }} className="rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ width: "40px", height: "40px", border: "2px solid #F0F0F0" }}>
            <RefreshCw size={16} color="#BBB" />
          </button>
          <button onClick={() => handleAction("like")} className="rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95" style={{ width: "60px", height: "60px", backgroundColor: accent, boxShadow: `0 6px 20px ${accent}35` }}>
            <Heart size={28} color="#FFF" />
          </button>
          <button onClick={() => handleAction("super")} className="rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ width: "40px", height: "40px", border: `2px solid ${gold}30`, backgroundColor: `${gold}05` }}>
            <Star size={16} color={gold} />
          </button>
          <button onClick={() => navigate("/rencontre/premium")} className="rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ width: "52px", height: "52px", backgroundColor: "#3B82F6", boxShadow: "0 6px 20px rgba(59,130,246,0.3)" }}>
            <Zap size={22} color="#FFF" />
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-center gap-8 mt-5">
        {[
          { label: "Profils vus", value: currentIndex, color: "#666" },
          { label: "Likes", value: Math.max(0, currentIndex - matches.length), color: accent },
          { label: "Matchs", value: matches.length, color: gold },
        ].map((s, i) => (
          <div key={i} className="text-center">
            <span style={{ fontSize: "20px", color: s.color, fontFamily: "'Playfair Display', serif" }}>{s.value}</span>
            <span className="block" style={{ fontSize: "10px", color: "#BBB" }}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}