import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Heart, Star, MapPin, BadgeCheck, Bookmark, MessageCircle, CalendarHeart, X } from "lucide-react";
import { accent, gold, kenteStripe, mockProfiles, mockEvents } from "./rencontreData";

type Tab = "profils" | "conversations" | "evenements";

export function RencontreFavoris() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState<Tab>("profils");
  const [favoriteProfiles, setFavoriteProfiles] = React.useState(mockProfiles.slice(0, 6).map(p => p.id));

  const removeProfile = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteProfiles(prev => prev.filter(x => x !== id));
  };

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "profils", label: "Profils", count: favoriteProfiles.length },
    { key: "conversations", label: "Conversations", count: 3 },
    { key: "evenements", label: "&Eacute;v&eacute;nements", count: 2 },
  ];

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Favoris</h2>
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Vos s&eacute;lections personnelles" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Tabs */}
      <div className="px-4 py-3 flex gap-2">
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} className="flex-1 rounded-full py-2 text-center" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: activeTab === tab.key ? accent : "#FFF", color: activeTab === tab.key ? "#FFF" : "#6B6355", border: `1px solid ${activeTab === tab.key ? accent : "#E8E2D8"}` }}>
            <span dangerouslySetInnerHTML={{ __html: tab.label }} /> <span style={{ opacity: 0.7 }}>({tab.count})</span>
          </button>
        ))}
      </div>

      {/* Profiles tab */}
      {activeTab === "profils" && (
        <div className="px-4">
          <div className="grid grid-cols-2 gap-3">
            {mockProfiles.filter(p => favoriteProfiles.includes(p.id)).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                onClick={() => navigate(`/rencontre/profil/${p.id}`)} className="rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid #E8E2D8" }}>
                <div className="relative" style={{ height: "190px" }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <button onClick={(e) => removeProfile(p.id, e)} className="absolute top-2 right-2 rounded-full w-6 h-6 flex items-center justify-center z-10" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
                    <X size={12} color="#FFF" />
                  </button>
                  {p.online && <div className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white" }} />}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <div className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}><span dangerouslySetInnerHTML={{ __html: p.name }} />, {p.age}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={9} color={gold} />
                      <span className="text-white/70" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: p.city }} />
                    </div>
                  </div>
                </div>
                <div className="p-2 flex items-center justify-between" style={{ backgroundColor: "#FFF" }}>
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}12`, color: accent }}>{p.compat}%</span>
                  <Heart size={14} color={accent} fill={accent} />
                </div>
              </motion.div>
            ))}
          </div>
          {favoriteProfiles.length === 0 && (
            <div className="text-center py-16">
              <Heart size={40} color="#E8E2D8" className="mx-auto mb-3" />
              <p style={{ fontSize: "13px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Aucun profil en favori" }} />
              <button onClick={() => navigate("/rencontre/explorer")} className="rounded-full px-5 py-2 mt-3" style={{ fontSize: "11px", color: accent, fontWeight: 600, border: `1px solid ${accent}` }}>Explorer</button>
            </div>
          )}
        </div>
      )}

      {/* Conversations tab */}
      {activeTab === "conversations" && (
        <div className="px-4 space-y-3">
          {mockProfiles.slice(0, 3).map((p, i) => (
            <div key={p.id} onClick={() => navigate(`/rencontre/chat/${p.id}`)} className="rounded-xl p-3 flex items-center gap-3 cursor-pointer" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-full overflow-hidden flex-shrink-0" style={{ width: "44px", height: "44px" }}>
                <ImageWithFallback src={p.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: p.name }} />
                <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Conversation enregistr&eacute;e" }} />
              </div>
              <Bookmark size={16} color={gold} fill={gold} />
            </div>
          ))}
        </div>
      )}

      {/* Events tab */}
      {activeTab === "evenements" && (
        <div className="px-4 space-y-3">
          {mockEvents.slice(0, 2).map(ev => (
            <div key={ev.id} onClick={() => navigate("/rencontre/evenements")} className="rounded-2xl overflow-hidden cursor-pointer" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
              <div className="flex">
                <div className="relative flex-shrink-0" style={{ width: "100px", height: "85px" }}>
                  <ImageWithFallback src={ev.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="p-3 flex-1">
                  <span className="rounded-full px-2 py-0.5 inline-block mb-1" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#7C3AED15", color: "#7C3AED" }} dangerouslySetInnerHTML={{ __html: ev.type }} />
                  <h4 style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: ev.title }} />
                  <p style={{ fontSize: "10px", color: "#9B9285", marginTop: "2px" }} dangerouslySetInnerHTML={{ __html: `${ev.date} &bull; ${ev.city}` }} />
                </div>
                <Bookmark size={14} color={gold} fill={gold} className="m-3 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
