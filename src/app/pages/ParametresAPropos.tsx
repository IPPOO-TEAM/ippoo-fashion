import React from "react";
import { Link } from "react-router";
import { ChevronLeft, Info, FileText, Shield } from "lucide-react";

export function ParametresAPropos() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>À propos</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Informations sur IPPOO FASHION</p>
        </div>

        <div className="bg-white border border-black/10 p-8 mb-6 text-center">
          <div className="w-20 h-20 bg-[#D4523A] mx-auto mb-4 flex items-center justify-center">
            <span className="text-white" style={{ fontSize: "32px", fontWeight: 700 }}>I</span>
          </div>
          <h2 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "24px", fontWeight: 700 }}>IPPOO FASHION</h2>
          <p className="text-[#6B6355] mb-4" style={{ fontSize: "14px" }}>Version 1.0.0</p>
          <p className="text-[#6B6355] max-w-2xl mx-auto" style={{ fontSize: "13px", lineHeight: 1.6 }}>
            IPPOO FASHION est votre destination premium pour la mode africaine contemporaine,
            offrant une sélection exclusive de vêtements, bijoux, et accessoires inspirés par
            les cultures du continent.
          </p>
        </div>

        <div className="space-y-3">
          <Link to="#" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <FileText size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Conditions d'utilisation</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Consultez nos conditions générales</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Link to="#" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <Shield size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Politique de confidentialité</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Comment nous protégeons vos données</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Link to="#" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <Info size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Licences open source</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Technologies utilisées</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[#6B6355] m-0" style={{ fontSize: "11px" }}>
            © 2026 IPPOO FASHION. Tous droits réservés.
          </p>
        </div>
      </div>
    </div>
  );
}
