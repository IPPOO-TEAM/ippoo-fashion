import React from "react";
import { Link } from "react-router";
import { User, MapPin, Lock, Bell, Globe, Palette, CreditCard, Headphones, Info } from "lucide-react";

export function Parametres() {
  const settings = [
    { icon: User, label: "Mon profil", description: "Informations personnelles et photo", to: "/profile" },
    { icon: MapPin, label: "Adresses", description: "Gérer mes adresses de livraison", to: "/mes-adresses" },
    { icon: Lock, label: "Sécurité", description: "Mot de passe et authentification", to: "/securite" },
    { icon: Bell, label: "Notifications", description: "Préférences de notification", to: "/parametres/notifications" },
    { icon: Globe, label: "Langue & Région", description: "Français (Sénégal)", to: "/parametres/langue" },
    { icon: Palette, label: "Apparence", description: "Thème et affichage", to: "/parametres/apparence" },
    { icon: CreditCard, label: "Paiement", description: "Moyens de paiement enregistrés", to: "/parametres/paiement" },
    { icon: Headphones, label: "Aide & Support", description: "FAQ et contact", to: "/parametres/aide" },
    { icon: Info, label: "À propos", description: "Version et informations légales", to: "/parametres/a-propos" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Paramètres</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Gérez votre compte et vos préférences</p>
        </div>

        <div className="bg-white border border-black/10">
          {settings.map((setting, index) => {
            const Icon = setting.icon;
            return (
              <Link
                key={index}
                to={setting.to}
                className="flex items-center gap-4 p-5 border-b border-black/5 last:border-0 hover:bg-[#FAF8F5] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#D4523A]/10 flex items-center justify-center group-hover:bg-[#D4523A]/20 transition-colors">
                  <Icon size={20} className="text-[#D4523A]" />
                </div>
                <div className="flex-1">
                  <div className="text-[#1A1A1A] mb-0.5" style={{ fontSize: "14px", fontWeight: 700 }}>{setting.label}</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>{setting.description}</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355] group-hover:text-[#D4523A] transition-colors">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 bg-[#F5F0EB] border-l-4 border-[#D4523A] p-4">
          <p className="text-[#1A1A1A] m-0" style={{ fontSize: "12px" }}>
            <strong>Besoin d'aide ?</strong> Notre équipe support est disponible 7j/7 pour répondre à vos questions.
          </p>
        </div>
      </div>
    </div>
  );
}
