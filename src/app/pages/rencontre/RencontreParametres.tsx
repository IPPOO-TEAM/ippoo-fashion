import React from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, User, Bell, Shield, Eye, Globe, CreditCard, Palette, Trash2, LogOut, ChevronRight, Moon, Sun } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

interface SettingToggle { label: string; enabled: boolean }

const notifSettings: SettingToggle[] = [
  { label: "Nouveaux likes", enabled: true },
  { label: "Nouveaux matchs", enabled: true },
  { label: "Messages", enabled: true },
  { label: "Visites de profil", enabled: false },
  { label: "&Eacute;v&eacute;nements", enabled: true },
  { label: "Suggestions", enabled: true },
  { label: "Alertes de compatibilit&eacute;", enabled: true },
  { label: "Promotions", enabled: false },
];

const privacySettings: SettingToggle[] = [
  { label: "Profil visible par tous", enabled: true },
  { label: "Montrer quand je suis en ligne", enabled: true },
  { label: "Afficher la distance", enabled: false },
  { label: "Profil visible dans les suggestions", enabled: true },
  { label: "Autoriser les Super Likes", enabled: true },
];

const menuSections = [
  { title: "Compte", items: [
    { icon: User, label: "Informations personnelles", path: "/rencontre/mon-profil", color: accent },
    { icon: Shield, label: "S&eacute;curit&eacute; & mot de passe", path: "/rencontre/securite", color: "#22C55E" },
    { icon: CreditCard, label: "Abonnement & paiement", path: "/rencontre/premium", color: gold },
  ]},
  { title: "Application", items: [
    { icon: Globe, label: "Langue", value: "Fran&ccedil;ais", color: "#3B82F6" },
    { icon: Eye, label: "Pr&eacute;f&eacute;rences de recherche", path: "/rencontre/recherche", color: "#7C3AED" },
  ]},
];

export function RencontreParametres() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = React.useState(notifSettings.map(s => s.enabled));
  const [privacy, setPrivacy] = React.useState(privacySettings.map(s => s.enabled));
  const [section, setSection] = React.useState<"main" | "notifs" | "privacy">("main");

  const ToggleRow = ({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) => (
    <div className="flex items-center justify-between py-2.5" style={{ borderBottom: "1px solid #F0EBE4" }}>
      <span style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: label }} />
      <button onClick={onToggle} className="rounded-full relative transition-colors" style={{ width: "38px", height: "22px", backgroundColor: on ? accent : "#E8E2D8" }}>
        <div className="absolute top-[2px] rounded-full bg-white transition-all" style={{ width: "18px", height: "18px", left: on ? "18px" : "2px" }} />
      </button>
    </div>
  );

  // Notifications sub-page
  if (section === "notifs") return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => setSection("main")}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Notifications</h2>
      </div>
      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />
      <div className="px-4 py-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          {notifSettings.map((s, i) => (
            <ToggleRow key={i} label={s.label} on={notifs[i]} onToggle={() => setNotifs(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} />
          ))}
        </div>
      </div>
    </div>
  );

  // Privacy sub-page
  if (section === "privacy") return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => setSection("main")}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Confidentialit&eacute;" }} />
      </div>
      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />
      <div className="px-4 py-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          {privacySettings.map((s, i) => (
            <ToggleRow key={i} label={s.label} on={privacy[i]} onToggle={() => setPrivacy(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Param&egrave;tres" }} />
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Menu sections */}
      {menuSections.map((sec, si) => (
        <div key={si} className="px-4 pt-4">
          <h3 className="mb-2" style={{ fontSize: "12px", color: "#9B9285", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: sec.title }} />
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
            {sec.items.map((item, i) => (
              <button key={i} onClick={() => item.path ? navigate(item.path) : null} className="w-full flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#FAF8F5]" style={{ borderBottom: i < sec.items.length - 1 ? "1px solid #F0EBE4" : "none" }}>
                <div className="rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}10` }}>
                  <item.icon size={16} color={item.color} />
                </div>
                <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: item.label }} />
                {"value" in item && <span style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: (item as any).value }} />}
                <ChevronRight size={16} color="#C4BEB4" />
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Notifications & Privacy */}
      <div className="px-4 pt-4">
        <h3 className="mb-2" style={{ fontSize: "12px", color: "#9B9285", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;f&eacute;rences" }} />
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <button onClick={() => setSection("notifs")} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF8F5]" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#F59E0B10" }}><Bell size={16} color="#F59E0B" /></div>
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }}>Notifications</span>
            <ChevronRight size={16} color="#C4BEB4" />
          </button>
          <button onClick={() => setSection("privacy")} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF8F5]">
            <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#6366F110" }}><Eye size={16} color="#6366F1" /></div>
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Confidentialit&eacute;" }} />
            <ChevronRight size={16} color="#C4BEB4" />
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="px-4 pt-4">
        <h3 className="mb-2" style={{ fontSize: "12px", color: "#9B9285", fontWeight: 600 }}>Zone sensible</h3>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF8F5]" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#F59E0B10" }}><Moon size={16} color="#F59E0B" /></div>
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "D&eacute;sactiver le compte" }} />
            <ChevronRight size={16} color="#C4BEB4" />
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FEF2F2]">
            <div className="rounded-lg w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "#EF444410" }}><Trash2 size={16} color="#EF4444" /></div>
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#EF4444" }}>Supprimer le compte</span>
            <ChevronRight size={16} color="#C4BEB4" />
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mt-5">
        <button onClick={() => navigate("/rencontre")} className="w-full rounded-xl py-3 flex items-center justify-center gap-2" style={{ backgroundColor: "#FEF2F2", color: "#EF4444", fontSize: "13px", fontWeight: 600 }}>
          <LogOut size={16} />
          <span dangerouslySetInnerHTML={{ __html: "D&eacute;connexion" }} />
        </button>
      </div>

      {/* Version */}
      <p className="text-center mt-4" style={{ fontSize: "9px", color: "#C4BEB4" }}>IPPOO Rencontre v2.1.0</p>
    </div>
  );
}
