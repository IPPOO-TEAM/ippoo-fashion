import React from "react";
import { Link } from "react-router";
import { ChevronLeft, Sun, Moon, Monitor, Check } from "lucide-react";

export function ParametresApparence() {
  const [theme, setTheme] = React.useState("light");

  const themes = [
    { id: "light", name: "Clair", description: "Thème lumineux pour le jour", icon: Sun },
    { id: "dark", name: "Sombre", description: "Thème sombre pour la nuit", icon: Moon },
    { id: "auto", name: "Automatique", description: "S'adapte à votre système", icon: Monitor },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Apparence</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Personnalisez l'affichage de votre interface</p>
        </div>

        <div className="bg-white border border-black/10 p-6">
          <h2 className="text-[#1A1A1A] m-0 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Thème</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themes.map(themeOption => {
              const Icon = themeOption.icon;
              return (
                <button
                  key={themeOption.id}
                  onClick={() => setTheme(themeOption.id)}
                  className={`p-6 border-2 transition-all text-center ${theme === themeOption.id ? "border-[#D4523A] bg-[#D4523A]/5" : "border-black/10 hover:border-black/20"}`}
                >
                  <Icon size={32} className={`mx-auto mb-3 ${theme === themeOption.id ? "text-[#D4523A]" : "text-[#6B6355]"}`} />
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{themeOption.name}</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>{themeOption.description}</div>
                  {theme === themeOption.id && (
                    <div className="mt-3">
                      <Check size={18} className="text-[#D4523A] mx-auto" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button className="bg-[#D4523A] text-white px-6 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
