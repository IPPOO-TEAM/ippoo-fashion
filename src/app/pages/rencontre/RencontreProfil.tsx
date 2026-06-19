import React from "react";
import { useNavigate, useParams } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Heart, MessageCircle, MapPin, BadgeCheck, Star, Briefcase, Target, Share2, Flag, Ban, Ruler, GraduationCap, Languages, Sparkles, ChevronLeft, ChevronRight, Camera, Circle } from "lucide-react";
import { accent, gold, mockProfiles } from "./rencontreData";

export function RencontreProfil() {
  const { id } = useParams();
  const navigate = useNavigate();
  const profile = mockProfiles.find(p => p.id === parseInt(id || "1")) || mockProfiles[0];
  const [liked, setLiked] = React.useState(false);
  const [photoIndex, setPhotoIndex] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState<"about" | "photos" | "compat">("about");

  const nextPhoto = () => setPhotoIndex(i => (i + 1) % profile.photos.length);
  const prevPhoto = () => setPhotoIndex(i => (i - 1 + profile.photos.length) % profile.photos.length);

  return (
    <div className="max-w-[600px] mx-auto pb-24" style={{ backgroundColor: "#F5F5F5" }}>
      {/* Photo gallery */}
      <div className="relative" style={{ height: "480px" }}>
        <motion.div key={photoIndex} initial={{ opacity: 0.7 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="absolute inset-0">
          <ImageWithFallback
            src={profile.photos[photoIndex] || profile.image}
            alt={profile.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.25) 100%)" }} />

        {/* Nav arrows */}
        {profile.photos.length > 1 && (
          <>
            <button onClick={prevPhoto} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
              <ChevronLeft size={18} color="#FFF" />
            </button>
            <button onClick={nextPhoto} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
              <ChevronRight size={18} color="#FFF" />
            </button>
          </>
        )}

        {/* Top nav */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="rounded-full w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
            <ArrowLeft size={20} color="#FFF" />
          </button>
          <div className="flex gap-2">
            <button className="rounded-full w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
              <Share2 size={18} color="#FFF" />
            </button>
          </div>
        </div>

        {/* Photo counter */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 flex items-center gap-1.5" style={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(6px)" }}>
          <Camera size={12} color="#FFF" />
          <span style={{ fontSize: "11px", color: "#FFF", fontWeight: 600 }}>{photoIndex + 1}/{profile.photos.length}</span>
        </div>

        {/* Photo dots */}
        {profile.photos.length > 1 && (
          <div className="absolute top-16 left-0 right-0 flex justify-center gap-2">
            {profile.photos.map((_, i) => (
              <button key={i} onClick={() => setPhotoIndex(i)} className="rounded-full transition-all" style={{ width: photoIndex === i ? "24px" : "8px", height: "8px", backgroundColor: photoIndex === i ? accent : "rgba(255,255,255,0.5)" }} />
            ))}
          </div>
        )}

        {/* Online badge */}
        {profile.online && (
          <div className="absolute top-5 right-16 rounded-full px-2.5 py-1 flex items-center gap-1.5" style={{ backgroundColor: "rgba(34,197,94,0.9)" }}>
            <Circle size={6} fill="#FFF" color="#FFF" />
            <span style={{ fontSize: "10px", color: "#FFF", fontWeight: 600 }}>En ligne</span>
          </div>
        )}

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <h1 className="text-white" style={{ fontSize: "28px", fontFamily: "'Playfair Display', serif" }}>
                  <span dangerouslySetInnerHTML={{ __html: profile.name }} />, {profile.age}
                </h1>
                {profile.verified && (
                  <div className="rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: accent }}>
                    <BadgeCheck size={14} color="#FFF" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin size={14} color={gold} />
                <span className="text-white/90" style={{ fontSize: "14px" }} dangerouslySetInnerHTML={{ __html: `${profile.city}, ${profile.country}` }} />
              </div>
              <span className="text-white/70" style={{ fontSize: "12px" }} dangerouslySetInnerHTML={{ __html: profile.profession }} />
            </div>
            
          </div>
        </div>
      </div>

      {/* Action buttons bar */}
      <div className="px-4 -mt-6 relative z-10">
        <div className="rounded-[24px] p-3 flex items-center justify-center gap-3" style={{ backgroundColor: "#FFF", boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}>
          <button className="rounded-full w-11 h-11 flex items-center justify-center transition-transform hover:scale-110" style={{ border: "2px solid #EEE" }}>
            <Ban size={18} color="#CCC" />
          </button>
          <button onClick={() => setLiked(!liked)} className="rounded-full w-14 h-14 flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: liked ? accent : "#FFF", border: liked ? "none" : `2px solid ${accent}30`, boxShadow: liked ? `0 6px 20px ${accent}40` : "none" }}>
            <Heart size={24} color={liked ? "#FFF" : accent} fill={liked ? "#FFF" : "none"} />
          </button>
          <button className="rounded-full w-11 h-11 flex items-center justify-center transition-transform hover:scale-110" style={{ backgroundColor: `${gold}10`, border: `2px solid ${gold}25` }}>
            <Star size={18} color={gold} />
          </button>
          <button onClick={() => navigate(`/rencontre/chat/${profile.id}`)} className="rounded-full w-14 h-14 flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: accent, boxShadow: `0 6px 20px ${accent}40` }}>
            <MessageCircle size={24} color="#FFF" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mt-5">
        <div className="flex rounded-[20px] p-1" style={{ backgroundColor: "#FFF" }}>
          {([
            { key: "about" as const, label: "&Agrave; propos" },
            { key: "photos" as const, label: "Photos" },
            { key: "compat" as const, label: "Compatibilit&eacute;" },
          ]).map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className="flex-1 rounded-[16px] py-2.5 text-center transition-all" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: activeTab === tab.key ? accent : "transparent", color: activeTab === tab.key ? "#FFF" : "#999" }}>
              <span dangerouslySetInnerHTML={{ __html: tab.label }} />
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-4 mt-4 space-y-3">
        {activeTab === "about" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {/* Bio */}
            <div className="rounded-[20px] p-5 mb-3" style={{ backgroundColor: "#FFF" }}>
              <h3 className="mb-3 flex items-center gap-2" style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 600 }}>
                <Sparkles size={16} color={accent} />
                <span dangerouslySetInnerHTML={{ __html: "&Agrave; propos de moi" }} />
              </h3>
              <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: profile.bio }} />
            </div>

            {/* Quick info cards */}
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              {[
                { icon: Briefcase, label: "Profession", value: profile.profession, color: accent },
                { icon: MapPin, label: "Localisation", value: `${profile.city}, ${profile.country}`, color: "#3B82F6" },
                { icon: Target, label: "Recherche", value: profile.lookingFor, color: gold },
                { icon: Ruler, label: "Taille", value: profile.height || "Non renseign&eacute;", color: "#22C55E" },
                { icon: GraduationCap, label: "&Eacute;ducation", value: profile.education || "Non renseign&eacute;", color: "#8B5CF6" },
                { icon: Languages, label: "Langues", value: (profile.languages || ["Fran&ccedil;ais"]).join(", "), color: "#EC4899" },
              ].map((info, i) => (
                <div key={i} className="rounded-[16px] p-3.5" style={{ backgroundColor: "#FFF" }}>
                  <div className="rounded-xl w-8 h-8 flex items-center justify-center mb-2" style={{ backgroundColor: `${info.color}10` }}>
                    <info.icon size={15} color={info.color} />
                  </div>
                  <span className="block mb-0.5" style={{ fontSize: "10px", color: "#AAA" }} dangerouslySetInnerHTML={{ __html: info.label }} />
                  <span style={{ fontSize: "12px", color: "#333", fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: info.value }} />
                </div>
              ))}
            </div>

            {/* Interests */}
            <div className="rounded-[20px] p-5 mb-3" style={{ backgroundColor: "#FFF" }}>
              <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Centres d'int&eacute;r&ecirc;t" }} />
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, i) => (
                  <span key={i} className="rounded-full px-4 py-2 transition-transform hover:scale-105" style={{ fontSize: "12px", backgroundColor: i % 2 === 0 ? `${accent}08` : `${gold}10`, color: i % 2 === 0 ? accent : gold, fontWeight: 600, border: `1px solid ${i % 2 === 0 ? accent : gold}20` }} dangerouslySetInnerHTML={{ __html: interest }} />
                ))}
              </div>
            </div>

            {/* Zodiac */}
            {profile.zodiac && (
              <div className="rounded-[20px] p-5" style={{ backgroundColor: "#FFF" }}>
                <h3 className="mb-2" style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 600 }}>Signe astrologique</h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-full px-4 py-2" style={{ fontSize: "12px", backgroundColor: "#F0E6FF", color: "#8B5CF6", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: profile.zodiac }} />
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "photos" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid grid-cols-2 gap-2.5">
              {profile.photos.map((photo, i) => (
                <button key={i} onClick={() => setPhotoIndex(i)} className="rounded-[16px] overflow-hidden relative transition-transform hover:scale-[1.02]" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={photo} alt={`Photo ${i + 1}`} className="absolute inset-0 w-full h-full object-cover" />
                  {photoIndex === i && (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ border: `3px solid ${accent}`, borderRadius: "16px" }}>
                      <div className="rounded-full px-3 py-1" style={{ backgroundColor: accent }}>
                        <span style={{ fontSize: "10px", color: "#FFF", fontWeight: 600 }}>Active</span>
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "compat" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {/* Overall */}
            <div className="rounded-[20px] p-5 mb-3" style={{ backgroundColor: "#FFF" }}>
              <h3 className="mb-4" style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Score de compatibilit&eacute;" }} />
              <div className="flex items-center gap-4 mb-4">
                <div className="relative" style={{ width: "80px", height: "80px" }}>
                  <svg viewBox="0 0 36 36" className="w-full h-full" style={{ transform: "rotate(-90deg)" }}>
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F0F0F0" strokeWidth="3" />
                    <motion.path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={accent} strokeWidth="3" strokeDasharray={`${profile.compat}, 100`} initial={{ strokeDasharray: "0, 100" }} animate={{ strokeDasharray: `${profile.compat}, 100` }} transition={{ duration: 1.2, delay: 0.2 }} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span style={{ fontSize: "18px", fontWeight: 700, color: accent }}>{profile.compat}%</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: `Vous et <strong>${profile.name}</strong> avez une excellente compatibilit&eacute; bas&eacute;e sur vos centres d'int&eacute;r&ecirc;t et valeurs.` }} />
                </div>
              </div>
            </div>

            {/* Detailed scores */}
            <div className="rounded-[20px] p-5" style={{ backgroundColor: "#FFF" }}>
              <h3 className="mb-4" style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "D&eacute;tails" }} />
              <div className="space-y-4">
                {[
                  { label: "Valeurs & croyances", value: Math.min(100, profile.compat + 3), color: accent },
                  { label: "Centres d'int&eacute;r&ecirc;t", value: Math.max(60, profile.compat - 5), color: gold },
                  { label: "Style de vie", value: Math.max(65, profile.compat - 2), color: "#22C55E" },
                  { label: "Localisation", value: Math.min(100, profile.compat + 7), color: "#3B82F6" },
                  { label: "Projets de vie", value: Math.max(70, profile.compat + 1), color: "#8B5CF6" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span style={{ fontSize: "12px", color: "#666" }} dangerouslySetInnerHTML={{ __html: item.label }} />
                      <span style={{ fontSize: "13px", fontWeight: 700, color: item.color }}>{item.value}%</span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height: "6px", backgroundColor: "#F0F0F0" }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${item.value}%` }} transition={{ duration: 0.8, delay: 0.1 * i }} className="h-full rounded-full" style={{ backgroundColor: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Report section */}
      <div className="flex items-center justify-center gap-6 pt-6 pb-4">
        <button className="flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors hover:bg-gray-100" style={{ fontSize: "11px", color: "#BBB" }}>
          <Flag size={13} />
          Signaler
        </button>
        <button className="flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors hover:bg-gray-100" style={{ fontSize: "11px", color: "#BBB" }}>
          <Ban size={13} />
          Bloquer
        </button>
      </div>
    </div>
  );
}
