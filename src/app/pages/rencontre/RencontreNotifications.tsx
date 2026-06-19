import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Heart, Eye, Star, MessageCircle, Users, Bell, BellOff, Check, CheckCheck, CalendarHeart, Crown, Trash2, Settings } from "lucide-react";
import { accent, gold, mockProfiles, kenteStripe } from "./rencontreData";

interface Notification {
  id: number;
  type: "like" | "superlike" | "match" | "message" | "visit" | "event" | "system";
  profileId?: number;
  text: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  { id: 1, type: "match", profileId: 3, text: "Nouveau match ! Vous et <strong>Aissatou</strong> vous &ecirc;tes mutuellement aim&eacute;(e)s.", time: "Il y a 5 min", read: false },
  { id: 2, type: "like", profileId: 7, text: "<strong>Fatoumata</strong> a aim&eacute; votre profil.", time: "Il y a 15 min", read: false },
  { id: 3, type: "message", profileId: 1, text: "<strong>Aminata</strong> vous a envoy&eacute; un nouveau message.", time: "Il y a 30 min", read: false },
  { id: 4, type: "superlike", profileId: 5, text: "<strong>Nadia</strong> vous a envoy&eacute; un Super Like !", time: "Il y a 1h", read: false },
  { id: 5, type: "visit", profileId: 4, text: "<strong>Ibrahim</strong> a visit&eacute; votre profil.", time: "Il y a 2h", read: true },
  { id: 6, type: "event", text: "Soir&eacute;e c&eacute;libataires Abidjan le 5 Avril - Inscrivez-vous maintenant !", time: "Il y a 3h", read: true },
  { id: 7, type: "like", profileId: 6, text: "<strong>Moussa</strong> a aim&eacute; votre profil.", time: "Il y a 4h", read: true },
  { id: 8, type: "visit", profileId: 2, text: "<strong>Kwame</strong> a visit&eacute; votre profil 3 fois cette semaine.", time: "Il y a 6h", read: true },
  { id: 9, type: "system", text: "Votre profil est compl&eacute;t&eacute; &agrave; 92%. Ajoutez une vid&eacute;o pour augmenter vos chances de match.", time: "Il y a 8h", read: true },
  { id: 10, type: "match", profileId: 9, text: "Nouveau match avec <strong>Mariam</strong> !", time: "Hier", read: true },
  { id: 11, type: "like", profileId: 8, text: "<strong>Oumar</strong> a aim&eacute; votre profil.", time: "Hier", read: true },
  { id: 12, type: "event", text: "Speed Dating Dakar le 12 Avril - Places limit&eacute;es !", time: "Hier", read: true },
];

const getIcon = (type: string) => {
  switch (type) {
    case "like": return { icon: Heart, color: accent };
    case "superlike": return { icon: Star, color: "#7C3AED" };
    case "match": return { icon: Users, color: "#22C55E" };
    case "message": return { icon: MessageCircle, color: "#3B82F6" };
    case "visit": return { icon: Eye, color: gold };
    case "event": return { icon: CalendarHeart, color: "#7C3AED" };
    case "system": return { icon: Crown, color: gold };
    default: return { icon: Bell, color: "#9B9285" };
  }
};

export function RencontreNotifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = React.useState(mockNotifications);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const unreadCount = notifications.filter(n => !n.read).length;
  const filtered = filter === "unread" ? notifications.filter(n => !n.read) : notifications;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotif = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClick = (notif: Notification) => {
    markRead(notif.id);
    if (notif.type === "message" && notif.profileId) {
      navigate(`/rencontre/chat/${notif.profileId}`);
    } else if (notif.type === "event") {
      navigate("/rencontre/evenements");
    } else if (notif.profileId) {
      navigate(`/rencontre/profil/${notif.profileId}`);
    }
  };

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
          <div>
            <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Notifications</h2>
            <p style={{ fontSize: "11px", color: "#9B9285" }}>
              {unreadCount > 0 ? (
                <span><span style={{ color: accent, fontWeight: 700 }}>{unreadCount}</span> non lue{unreadCount > 1 ? "s" : ""}</span>
              ) : (
                <span dangerouslySetInnerHTML={{ __html: "Tout est &agrave; jour" }} />
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="rounded-full px-3 py-1.5 flex items-center gap-1" style={{ fontSize: "10px", color: accent, border: `1px solid ${accent}30`, fontWeight: 600 }}>
              <CheckCheck size={12} />
              Tout lire
            </button>
          )}
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Filters */}
      <div className="px-4 py-3 flex gap-2">
        {([["all", "Toutes"], ["unread", "Non lues"]] as const).map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} className="rounded-full px-4 py-1.5" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: filter === key ? accent : "#FFF", color: filter === key ? "#FFF" : "#6B6355", border: `1px solid ${filter === key ? accent : "#E8E2D8"}` }}>
            {label}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div>
        {filtered.map((notif, i) => {
          const { icon: Icon, color } = getIcon(notif.type);
          const profile = notif.profileId ? mockProfiles.find(p => p.id === notif.profileId) : null;

          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => handleClick(notif)}
              className="flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors hover:bg-white/60"
              style={{
                backgroundColor: notif.read ? "transparent" : `${accent}04`,
                borderBottom: "1px solid #F0EBE4",
                borderLeft: notif.read ? "none" : `3px solid ${color}`,
              }}
            >
              {/* Avatar or icon */}
              {profile ? (
                <div className="relative flex-shrink-0" style={{ width: "44px", height: "44px" }}>
                  <div className="rounded-full overflow-hidden w-full h-full">
                    <ImageWithFallback src={profile.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: color, border: "2px solid #FAF8F5" }}>
                    <Icon size={10} color="#FFF" />
                  </div>
                </div>
              ) : (
                <div className="rounded-full w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}12` }}>
                  <Icon size={20} color={color} />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: notif.text }} />
                <span className="block mt-0.5" style={{ fontSize: "10px", color: "#9B9285" }}>{notif.time}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                {!notif.read && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
                )}
                <button onClick={(e) => { e.stopPropagation(); deleteNotif(notif.id); }} className="rounded-full w-7 h-7 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" style={{ backgroundColor: "#FEF2F2" }}>
                  <Trash2 size={12} color="#EF4444" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <BellOff size={40} color="#E8E2D8" className="mx-auto mb-3" />
          <p style={{ fontSize: "14px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Aucune notification" }} />
          <p style={{ fontSize: "11px", color: "#C4BEB4", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: filter === "unread" ? "Toutes vos notifications ont &eacute;t&eacute; lues." : "Vous n'avez pas encore de notifications." }} />
        </div>
      )}

      {/* Settings */}
      <div className="px-4 mt-6">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center gap-2 mb-3">
            <Settings size={16} color="#6B6355" />
            <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;f&eacute;rences de notification" }} />
          </div>
          <div className="space-y-2">
            {[
              { label: "Nouveaux likes", enabled: true },
              { label: "Nouveaux matchs", enabled: true },
              { label: "Messages", enabled: true },
              { label: "Visites de profil", enabled: false },
              { label: "&Eacute;v&eacute;nements", enabled: true },
              { label: "Promotions", enabled: false },
            ].map((pref, i) => {
              const [on, setOn] = React.useState(pref.enabled);
              return (
                <div key={i} className="flex items-center justify-between py-1.5">
                  <span style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: pref.label }} />
                  <button
                    onClick={() => setOn(!on)}
                    className="rounded-full relative transition-colors"
                    style={{ width: "38px", height: "22px", backgroundColor: on ? accent : "#E8E2D8" }}
                  >
                    <div className="absolute top-[2px] rounded-full bg-white transition-all" style={{ width: "18px", height: "18px", left: on ? "18px" : "2px" }} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
