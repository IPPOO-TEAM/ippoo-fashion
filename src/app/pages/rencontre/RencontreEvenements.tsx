import React from "react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { CalendarHeart, MapPin, Users, Clock, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { accent, gold, mockEvents, kenteStripe } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

export function RencontreEvenements() {
  const navigate = useNavigate();
  const [filter, setFilter] = React.useState("all");

  const types = ["all", ...Array.from(new Set(mockEvents.map(e => e.type)))];
  const filtered = filter === "all" ? mockEvents : mockEvents.filter(e => e.type === filter);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <EditableSection pageId="rencontre-evenements" slotId="hero" />
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>
            <span dangerouslySetInnerHTML={{ __html: "&Eacute;v&eacute;nements" }} />
          </h2>
          <p style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Rencontrez-vous en vrai" }} />
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 pb-4 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} className="rounded-full px-4 py-1.5 flex-shrink-0" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: filter === t ? accent : "#FFF", color: filter === t ? "#FFF" : "#6B6355", border: `1px solid ${filter === t ? accent : "#E8E2D8"}` }}>
            <span dangerouslySetInnerHTML={{ __html: t === "all" ? "Tous" : t }} />
          </button>
        ))}
      </div>

      {/* Events list */}
      <div className="px-4 space-y-4">
        {filtered.map((ev) => (
          <div key={ev.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
            <div className="relative" style={{ height: "160px" }}>
              <ImageWithFallback src={ev.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="rounded-full px-3 py-1" style={{ fontSize: "10px", fontWeight: 700, backgroundColor: "rgba(255,255,255,0.9)", color: accent }} dangerouslySetInnerHTML={{ __html: ev.type }} />
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white" style={{ fontSize: "16px" }} dangerouslySetInnerHTML={{ __html: ev.title }} />
              </div>
            </div>
            <div className="p-4">
              <div className="flex flex-wrap gap-4 mb-3">
                <div className="flex items-center gap-1.5">
                  <CalendarHeart size={13} color={accent} />
                  <span style={{ fontSize: "11px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: ev.date }} />
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={13} color={gold} />
                  <span style={{ fontSize: "11px", color: "#6B6355" }}>{ev.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} color={accent} />
                  <span style={{ fontSize: "11px", color: "#6B6355" }}>{ev.city}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users size={13} color={gold} />
                  <span style={{ fontSize: "11px", color: "#6B6355" }}>{ev.attendees} inscrits</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: "16px", fontWeight: 700, color: accent }}>{ev.price}</span>
                <button className="rounded-full px-5 py-2 text-white" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 700 }}>
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
