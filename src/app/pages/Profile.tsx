import React from "react";
import { useNavigate, Link } from "react-router";
import { User, Mail, Phone, Calendar, Shield, LogOut, Save, ShoppingBag, Heart, MapPin } from "lucide-react";
import { useAuth, RequireAuth } from "../contexts/AuthContext";
import { SEO } from "../components/SEO";
import { EditableSection } from "../components/cms/EditableSection";

function ProfileInner() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = React.useState(false);
  const [form, setForm] = React.useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [saved, setSaved] = React.useState(false);

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: form.name.trim(), phone: form.phone.trim() });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const memberSince = new Date(user.createdAt).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
  });

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      <EditableSection pageId="profile" slotId="hero" />
      <SEO title="Mon compte" noindex url="/profile" />

      <div className="max-w-5xl mx-auto px-5 py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
          <div
            className="w-20 h-20 rounded-full bg-[#B86B5A] text-white flex items-center justify-center shrink-0"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            {initials || <User className="w-8 h-8" />}
          </div>
          <div className="flex-1 min-w-0">
            <span
              className="text-[#B86B5A] uppercase tracking-[0.15em] block mb-1"
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              Mon compte
            </span>
            <h1
              className="m-0 text-[#1A1A1A] truncate"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(26px, 4vw, 36px)",
                fontWeight: 700,
              }}
            >
              {user.name}
            </h1>
            <p className="text-[#6B6355] mt-1" style={{ fontSize: "13px" }}>
              Membre depuis {memberSince}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[#6B6355] hover:text-[#EF4444] transition-colors uppercase tracking-[0.1em]"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <LogOut className="w-4 h-4" />
            D&eacute;connexion
          </button>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {[
            { icon: ShoppingBag, label: "Mes commandes", to: "/mes-commandes" },
            { icon: Heart, label: "Mes favoris", to: "/favoris" },
            { icon: MapPin, label: "Adresses", to: "/adresses" },
            { icon: Shield, label: "Sécurité", to: "/securite" },
          ].map(({ icon: Icon, label, to }) => (
            <Link
              key={to}
              to={to}
              className="bg-white border border-black/8 p-4 flex flex-col items-start gap-2 hover:border-[#B86B5A] transition-colors"
            >
              <Icon className="w-5 h-5 text-[#B86B5A]" />
              <span
                className="text-[#1A1A1A] uppercase tracking-[0.1em]"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                {label}
              </span>
            </Link>
          ))}
        </div>

        {/* Profile form */}
        <div className="bg-white border border-black/8">
          <div className="flex items-center justify-between px-6 py-4 border-b border-black/8">
            <h2
              className="m-0 text-[#1A1A1A]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              Informations personnelles
            </h2>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-[#B86B5A] hover:text-[#9A5548] uppercase tracking-[0.1em]"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Modifier
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-5">
            {/* Email (read-only) */}
            <Field icon={Mail} label="Email">
              <span className="text-[#1A1A1A]" style={{ fontSize: "14px" }}>
                {user.email}
              </span>
              <span
                className="ml-2 inline-block px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] uppercase tracking-[0.08em]"
                style={{ fontSize: "9px", fontWeight: 700 }}
              >
                V&eacute;rifi&eacute;
              </span>
            </Field>

            {/* Name */}
            <Field icon={User} label="Nom complet">
              {editing ? (
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-black/10 bg-white focus:border-[#B86B5A] focus:ring-1 focus:ring-[#B86B5A]/20 outline-none"
                  style={{ fontSize: "14px" }}
                  minLength={2}
                  required
                />
              ) : (
                <span className="text-[#1A1A1A]" style={{ fontSize: "14px" }}>
                  {user.name}
                </span>
              )}
            </Field>

            {/* Phone */}
            <Field icon={Phone} label="Téléphone">
              {editing ? (
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+221 77 000 00 00"
                  className="w-full px-3 py-2 border border-black/10 bg-white focus:border-[#B86B5A] focus:ring-1 focus:ring-[#B86B5A]/20 outline-none"
                  style={{ fontSize: "14px" }}
                />
              ) : (
                <span className="text-[#1A1A1A]" style={{ fontSize: "14px" }}>
                  {user.phone || <em className="text-[#6B6355]">Non renseign&eacute;</em>}
                </span>
              )}
            </Field>

            {/* Member since */}
            <Field icon={Calendar} label="Membre depuis">
              <span className="text-[#1A1A1A]" style={{ fontSize: "14px" }}>
                {memberSince}
              </span>
            </Field>

            {/* Role */}
            <Field icon={Shield} label="Rôle">
              <span
                className="inline-block px-2.5 py-1 bg-[#1A1A1A] text-white uppercase tracking-[0.1em]"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {user.role}
              </span>
            </Field>

            {editing && (
              <div className="flex items-center gap-3 pt-3 border-t border-black/8">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-2.5 uppercase tracking-[0.12em] hover:bg-black transition-colors"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  <Save className="w-4 h-4" />
                  Enregistrer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setForm({ name: user.name, phone: user.phone || "" });
                  }}
                  className="text-[#6B6355] hover:text-[#1A1A1A] uppercase tracking-[0.1em]"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  Annuler
                </button>
              </div>
            )}

            {saved && (
              <p
                className="text-[#10B981] flex items-center gap-1"
                role="status"
                style={{ fontSize: "12px" }}
              >
                Modifications enregistr&eacute;es
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-4 sm:items-center">
      <div className="flex items-center gap-2 text-[#6B6355]">
        <Icon className="w-4 h-4" />
        <span
          className="uppercase tracking-[0.1em]"
          style={{ fontSize: "11px", fontWeight: 700 }}
        >
          {label}
        </span>
      </div>
      <div>{children}</div>
    </div>
  );
}

export function Profile() {
  return (
    <RequireAuth>
      <ProfileInner />
    </RequireAuth>
  );
}
