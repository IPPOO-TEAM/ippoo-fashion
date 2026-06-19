import React from "react";
import { Link } from "react-router";
import { ChevronLeft, Globe, Check } from "lucide-react";

export function ParametresLangue() {
  const [selectedLanguage, setSelectedLanguage] = React.useState("fr-SN");
  const [selectedCurrency, setSelectedCurrency] = React.useState("FCFA");

  const languages = [
    { code: "fr-SN", name: "Français (Sénégal)", flag: "🇸🇳" },
    { code: "fr-FR", name: "Français (France)", flag: "🇫🇷" },
    { code: "en-US", name: "English (United States)", flag: "🇺🇸" },
    { code: "wo-SN", name: "Wolof", flag: "🇸🇳" },
  ];

  const currencies = [
    { code: "FCFA", name: "Franc CFA (FCFA)", symbol: "FCFA" },
    { code: "EUR", name: "Euro (€)", symbol: "€" },
    { code: "USD", name: "US Dollar ($)", symbol: "$" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Langue & Région</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Choisissez votre langue et devise préférées</p>
        </div>

        {/* Langue */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Globe size={20} className="text-[#D4523A] mt-1" />
            <div>
              <h2 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Langue</h2>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Sélectionnez la langue d'affichage</p>
            </div>
          </div>
          <div className="space-y-2">
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`w-full flex items-center justify-between p-4 border transition-colors ${selectedLanguage === lang.code ? "border-[#D4523A] bg-[#D4523A]/5" : "border-black/10 hover:bg-[#FAF8F5]"}`}
              >
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: "24px" }}>{lang.flag}</span>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 600 }}>{lang.name}</span>
                </div>
                {selectedLanguage === lang.code && <Check size={18} className="text-[#D4523A]" />}
              </button>
            ))}
          </div>
        </div>

        {/* Devise */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <span style={{ fontSize: "20px" }}>💰</span>
            <div>
              <h2 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Devise</h2>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Choisissez votre devise d'affichage</p>
            </div>
          </div>
          <div className="space-y-2">
            {currencies.map(currency => (
              <button
                key={currency.code}
                onClick={() => setSelectedCurrency(currency.code)}
                className={`w-full flex items-center justify-between p-4 border transition-colors ${selectedCurrency === currency.code ? "border-[#D4523A] bg-[#D4523A]/5" : "border-black/10 hover:bg-[#FAF8F5]"}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 600 }}>{currency.name}</span>
                </div>
                {selectedCurrency === currency.code && <Check size={18} className="text-[#D4523A]" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button className="bg-[#D4523A] text-white px-6 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
}
