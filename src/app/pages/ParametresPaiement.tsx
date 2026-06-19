import React from "react";
import { Link } from "react-router";
import { ChevronLeft, CreditCard, Plus, Trash2 } from "lucide-react";

export function ParametresPaiement() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Moyens de paiement</h1>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Gérez vos cartes et méthodes de paiement</p>
            </div>
            <button className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              <Plus size={16} /> Ajouter
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-black/10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1A1A1A] to-[#4A4A4A] flex items-center justify-center">
                  <CreditCard size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Visa •••• 4242</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Expire 12/2027</div>
                </div>
                <span className="ml-4 bg-[#10B981]/10 text-[#10B981] px-2 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>Par défaut</span>
              </div>
              <button className="p-2 text-[#EF4444] hover:bg-[#FEF2F2] transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <div className="bg-white border border-black/10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0066FF] to-[#0044CC] flex items-center justify-center">
                  <CreditCard size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Mastercard •••• 8888</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Expire 06/2026</div>
                </div>
              </div>
              <button className="p-2 text-[#EF4444] hover:bg-[#FEF2F2] transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-[#F5F0EB] border-l-4 border-[#D4523A] p-4">
          <p className="text-[#1A1A1A] m-0" style={{ fontSize: "12px" }}>
            <strong>Sécurité :</strong> Vos informations de paiement sont cryptées et sécurisées.
          </p>
        </div>
      </div>
    </div>
  );
}
