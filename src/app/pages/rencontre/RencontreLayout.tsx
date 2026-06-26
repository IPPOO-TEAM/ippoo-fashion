import React from "react";
import { Outlet, useLocation, useNavigate, ScrollRestoration } from "react-router";
import { Heart, Search, MessageCircle, CalendarHeart, User } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { RequireAuth } from "../../contexts/AuthContext";
import { accent, gold } from "./rencontreData";

const tabs = [
  { path: "/rencontre", icon: Heart, label: "Accueil" },
  { path: "/rencontre/explorer", icon: Search, label: "Explorer" },
  { path: "/rencontre/matching", icon: Heart, label: "Match" },
  { path: "/rencontre/messagerie", icon: MessageCircle, label: "Messages" },
  { path: "/rencontre/mon-profil", icon: User, label: "Profil" },
];

function RencontreLayoutInner() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/rencontre") return location.pathname === "/rencontre";
    return location.pathname.startsWith(path);
  };

  return (
    <div style={{ backgroundColor: "#FFFFFF", minHeight: "100vh", paddingBottom: "70px" }}>
      <ScrollRestoration />
      {/* Top bar */}
      <div className="sticky top-0 z-40" style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #F5F5F5", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
        <div className="max-w-[600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/rencontre")}>
            <div className="rounded-full w-7 h-7 flex items-center justify-center" style={{ backgroundColor: accent }}>
              <Heart size={14} color="#FFF" fill="#FFF" />
            </div>
            <span style={{ fontSize: "15px", fontFamily: "'Playfair Display', serif", color: "#333333" }}>
              IPPOO <span style={{ color: accent }}>Rencontre</span>
            </span>
          </div>
          
        </div>
      </div>

      {/* Page content */}
      <Outlet />

      {/* Bottom tab bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50" style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #F5F5F5", boxShadow: "0 -2px 8px rgba(0,0,0,0.08)" }}>
        <div className="max-w-[600px] mx-auto flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            const Icon = tab.icon;
            return (
              <button
                key={tab.path}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center gap-0.5 px-3 py-1 transition-all"
              >
                <Icon size={20} color={active ? accent : "#B3B3B3"} fill={tab.label === "Match" && active ? accent : "none"} />
                <span style={{ fontSize: "9px", color: active ? accent : "#B3B3B3", fontWeight: active ? 700 : 400 }}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Public routes that don't require authentication
const PUBLIC_RENCONTRE_ROUTES = [
  "/rencontre",
  "/rencontre/a-propos",
  "/rencontre/inscription",
  "/rencontre/connexion",
  "/rencontre/editorial",
  "/rencontre/echanges-guides",
];

export function RencontreLayout() {
  const location = useLocation();

  // Check if current route is public
  const isPublicRoute = PUBLIC_RENCONTRE_ROUTES.some(
    route => location.pathname === route || location.pathname.startsWith(route + "/")
  );

  // If public route, render without auth
  if (isPublicRoute) {
    return <RencontreLayoutInner />;
  }

  // Otherwise, require authentication
  return (
    <RequireAuth redirectTo="/rencontre/connexion">
      <RencontreLayoutInner />
    </RequireAuth>
  );
}