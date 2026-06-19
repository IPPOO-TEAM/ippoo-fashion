import React from "react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Camera, Edit3, MapPin, BadgeCheck, Settings, Crown, Heart, Eye, Star, LogOut, ChevronRight, Bell, Shield, Palette, BarChart3, Bookmark, HelpCircle, BadgeCheck as Verify, Brain } from "lucide-react";
import { accent, gold } from "./rencontreData";

const myProfile = {
  name: "Vous",
  age: 28,
  city: "Abidjan",
  country: "C&ocirc;te d'Ivoire",
  image: "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  profession: "Designer",
  bio: "Passionn&eacute;(e) de mode africaine et de design. Toujours en qu&ecirc;te de nouvelles inspirations.",
  interests: ["Mode", "Design", "Voyages", "Art", "Cuisine"],
  verified: true,
  premium: false,
};

const stats = [
  { icon: Heart, label: "Likes re&ccedil;us", value: "34", color: accent },
  { icon: Eye, label: "Visites profil", value: "128", color: gold },
  { icon: Star, label: "Super likes", value: "5", color: "#7C3AED" },
];

const menuItems = [
  { icon: Edit3, label: "&Eacute;diter le profil", color: accent },
  { icon: Verify, label: "V&eacute;rification du profil", color: "#22C55E", path: "/rencontre/verification" },
  { icon: Crown, label: "Passer Premium", color: gold, path: "/rencontre/premium" },
  { icon: BarChart3, label: "Tableau de bord", color: "#3B82F6", path: "/rencontre/dashboard" },
  { icon: Brain, label: "Tests & Affinit&eacute;s", color: "#EC4899", path: "/rencontre/questionnaires" },
  { icon: Bookmark, label: "Favoris", color: "#F59E0B", path: "/rencontre/favoris" },
  { icon: Bell, label: "Notifications", color: "#F59E0B", path: "/rencontre/notifications" },
  { icon: Shield, label: "S&eacute;curit&eacute; & confidentialit&eacute;", color: "#22C55E", path: "/rencontre/securite" },
  { icon: Settings, label: "Param&egrave;tres", color: "#6B6355", path: "/rencontre/parametres" },
  { icon: HelpCircle, label: "Aide & Support", color: "#3B82F6", path: "/rencontre/aide" },
];

export function RencontreMonProfil() {
  const navigate = useNavigate();
  const [editing, setEditing] = React.useState(false);
  const [bio, setBio] = React.useState(myProfile.bio);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Profile header */}
      <div className="relative" style={{ height: "200px", background: `linear-gradient(135deg, ${accent}, ${gold})` }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)" }} />
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="relative">
            <div className="rounded-full overflow-hidden" style={{ width: "96px", height: "96px", border: "4px solid #FFF", boxShadow: "0 4px 15px rgba(0,0,0,0.15)" }}>
              <ImageWithFallback src={myProfile.image} alt="" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: accent, border: "2px solid #FFF" }}>
              <Camera size={14} color="#FFF" />
            </button>
            {myProfile.verified && (
              <div className="absolute top-0 right-0 rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: gold, border: "2px solid #FFF" }}>
                <BadgeCheck size={14} color="#FFF" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Name & info */}
      <div className="text-center pt-16 pb-4 px-4">
        <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: `${myProfile.name}, ${myProfile.age}` }} />
        <div className="flex items-center justify-center gap-1 mt-1">
          <MapPin size={12} color={gold} />
          <span style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: `${myProfile.city}, ${myProfile.country}` }} />
        </div>
        <span className="inline-block rounded-full px-3 py-1 mt-2" style={{ fontSize: "10px", backgroundColor: `${accent}12`, color: accent, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: myProfile.profession }} />
      </div>

      {/* Stats */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <div key={i} className="rounded-xl p-3 text-center" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <s.icon size={18} color={s.color} className="mx-auto mb-1" />
              <span className="block" style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif", color: s.color }}>{s.value}</span>
              <span style={{ fontSize: "9px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: s.label }} />
            </div>
          ))}
        </div>
      </div>

      {/* Bio */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center justify-between mb-2">
            <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }}>Bio</h3>
            <button onClick={() => setEditing(!editing)} style={{ fontSize: "10px", color: accent, fontWeight: 600 }}>
              {editing ? "Sauvegarder" : "Modifier"}
            </button>
          </div>
          {editing ? (
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full rounded-lg p-2 border outline-none resize-none focus:border-[#D4523A]"
              style={{ fontSize: "12px", borderColor: "#E8E2D8", minHeight: "80px" }}
            />
          ) : (
            <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: bio }} />
          )}
        </div>
      </div>

      {/* Interests */}
      <div className="px-4 pb-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <h3 className="mb-3" style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Centres d'int&eacute;r&ecirc;t" }} />
          <div className="flex flex-wrap gap-2">
            {myProfile.interests.map((interest, i) => (
              <span key={i} className="rounded-full px-3 py-1.5" style={{ fontSize: "11px", backgroundColor: `${gold}12`, color: gold, fontWeight: 600, border: `1px solid ${gold}25` }}>{interest}</span>
            ))}
            <button className="rounded-full px-3 py-1.5" style={{ fontSize: "11px", backgroundColor: "#FAF8F5", color: "#9B9285", border: "1px dashed #E8E2D8" }}>+ Ajouter</button>
          </div>
        </div>
      </div>

      {/* Premium CTA */}
      {!myProfile.premium && (
        <div className="px-4 pb-4">
          <div className="rounded-2xl p-4 text-center" style={{ background: `linear-gradient(135deg, #1A1A1A, #2D2D2D)`, border: `1px solid ${gold}30` }}>
            <Crown size={24} color={gold} className="mx-auto mb-2" />
            <h3 className="text-white mb-1" style={{ fontSize: "15px" }}>Passez Premium</h3>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Likes illimit&eacute;s, visibilit&eacute; prioritaire, appels vid&eacute;o et plus." }} />
            <button onClick={() => navigate("/rencontre/premium")} className="rounded-full px-6 py-2 mt-3 text-white" style={{ backgroundColor: gold, fontSize: "12px", fontWeight: 700 }}>
              <span dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir les offres" }} />
            </button>
          </div>
        </div>
      )}

      {/* Menu items */}
      <div className="px-4">
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          {menuItems.map((item, i) => (
            <button key={i} onClick={() => item.path ? navigate(item.path) : null} className="w-full flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#FAF8F5]" style={{ borderBottom: i < menuItems.length - 1 ? "1px solid #F0EBE4" : "none" }}>
              <div className="rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}12` }}>
                <item.icon size={16} color={item.color} />
              </div>
              <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.label }} />
              <ChevronRight size={16} color="#C4BEB4" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mt-4">
        <button onClick={() => navigate("/rencontre")} className="w-full rounded-xl py-3 flex items-center justify-center gap-2" style={{ backgroundColor: "#FEF2F2", color: "#EF4444", fontSize: "13px", fontWeight: 600 }}>
          <LogOut size={16} />
          <span dangerouslySetInnerHTML={{ __html: "D&eacute;connexion" }} />
        </button>
      </div>
    </div>
  );
}