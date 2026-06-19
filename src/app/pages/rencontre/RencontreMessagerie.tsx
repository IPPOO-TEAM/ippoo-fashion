import React from "react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Search, MessageCircle } from "lucide-react";
import { accent, gold, mockProfiles, mockConversations } from "./rencontreData";

export function RencontreMessagerie() {
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("");
  const [tab, setTab] = React.useState<"all" | "unread">("all");

  const conversations = mockConversations
    .map(c => ({ ...c, profile: mockProfiles.find(p => p.id === c.profileId)! }))
    .filter(c => c.profile);

  const filtered = conversations.filter(c => {
    if (search && !c.profile.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (tab === "unread" && c.unread === 0) return false;
    return true;
  });

  return (
    <div className="max-w-[600px] mx-auto">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Messages</h2>
      </div>

      {/* Search */}
      <div className="px-4 pb-3">
        <div className="relative">
          <Search size={16} color="#9B9285" className="absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher une conversation..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border outline-none transition-colors focus:border-[#D4523A]"
            style={{ fontSize: "12px", backgroundColor: "#FFF", borderColor: "#E8E2D8" }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 pb-3 flex gap-2">
        {([["all", "Toutes"], ["unread", "Non lues"]] as const).map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} className="rounded-full px-4 py-1.5" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: tab === key ? accent : "#FFF", color: tab === key ? "#FFF" : "#6B6355", border: `1px solid ${tab === key ? accent : "#E8E2D8"}` }}>
            {label}
            {key === "unread" && (
              <span className="ml-1 rounded-full px-1.5" style={{ fontSize: "9px", backgroundColor: tab === key ? "rgba(255,255,255,0.3)" : `${accent}15`, color: tab === key ? "#FFF" : accent }}>
                {conversations.filter(c => c.unread > 0).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Online contacts strip */}
      <div className="px-4 pb-4">
        <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {mockProfiles.filter(p => p.online).slice(0, 6).map(p => (
            <div key={p.id} className="flex-shrink-0 text-center cursor-pointer" onClick={() => navigate(`/rencontre/chat/${p.id}`)}>
              <div className="relative" style={{ width: "50px", height: "50px" }}>
                <div className="rounded-full overflow-hidden w-full h-full" style={{ border: `2px solid ${gold}` }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white" }} />
              </div>
              <span className="block mt-0.5" style={{ fontSize: "9px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: p.name }} />
            </div>
          ))}
        </div>
      </div>

      {/* Conversation list */}
      <div>
        {filtered.map(c => (
          <div key={c.id} onClick={() => navigate(`/rencontre/chat/${c.profile.id}`)}
            className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-white/50"
            style={{ borderBottom: "1px solid #F0EBE4" }}>
            <div className="relative flex-shrink-0" style={{ width: "50px", height: "50px" }}>
              <div className="rounded-full overflow-hidden w-full h-full">
                <ImageWithFallback src={c.profile.image} alt={c.profile.name} className="w-full h-full object-cover" />
              </div>
              {c.profile.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white" }} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: c.unread > 0 ? 700 : 400 }} dangerouslySetInnerHTML={{ __html: c.profile.name }} />
                <span style={{ fontSize: "10px", color: c.unread > 0 ? accent : "#9B9285" }}>{c.time}</span>
              </div>
              <p className="truncate" style={{ fontSize: "11px", color: c.unread > 0 ? "#1A1A1A" : "#9B9285", fontWeight: c.unread > 0 ? 600 : 400 }} dangerouslySetInnerHTML={{ __html: c.lastMessage }} />
            </div>
            {c.unread > 0 && (
              <div className="rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: accent }}>
                <span style={{ fontSize: "9px", color: "#FFF", fontWeight: 700 }}>{c.unread}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <MessageCircle size={40} color="#E8E2D8" className="mx-auto mb-3" />
          <p style={{ fontSize: "14px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Aucune conversation" }} />
          <p style={{ fontSize: "11px", color: "#C4BEB4", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: "Commencez par matcher avec quelqu'un !" }} />
        </div>
      )}
    </div>
  );
}
