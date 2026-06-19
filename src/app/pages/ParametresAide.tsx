import React from "react";
import { Link } from "react-router";
import { ChevronLeft, HelpCircle, Mail, Phone, MessageCircle } from "lucide-react";

export function ParametresAide() {
  const faqs = [
    { question: "Comment passer une commande ?", answer: "Ajoutez des articles à votre panier, puis cliquez sur 'Passer commande' pour finaliser votre achat." },
    { question: "Quels sont les délais de livraison ?", answer: "Les délais varient selon votre région : 2-3 jours pour Dakar, 3-5 jours pour les autres régions du Sénégal." },
    { question: "Comment retourner un article ?", answer: "Vous avez 14 jours pour retourner un article non utilisé. Contactez notre service client pour initier un retour." },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Aide & Support</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Trouvez des réponses à vos questions</p>
        </div>

        {/* Contact */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <h2 className="text-[#1A1A1A] m-0 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Nous contacter</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="mailto:support@ippoo.fashion" className="flex flex-col items-center gap-3 p-6 border border-black/10 hover:bg-[#FAF8F5] transition-colors">
              <Mail size={24} className="text-[#D4523A]" />
              <div className="text-center">
                <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>Email</div>
                <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>support@ippoo.fashion</div>
              </div>
            </a>
            <a href="tel:+221771234567" className="flex flex-col items-center gap-3 p-6 border border-black/10 hover:bg-[#FAF8F5] transition-colors">
              <Phone size={24} className="text-[#D4523A]" />
              <div className="text-center">
                <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>Téléphone</div>
                <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>+221 77 123 45 67</div>
              </div>
            </a>
            <button className="flex flex-col items-center gap-3 p-6 border border-black/10 hover:bg-[#FAF8F5] transition-colors">
              <MessageCircle size={24} className="text-[#D4523A]" />
              <div className="text-center">
                <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>Chat en direct</div>
                <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Disponible 9h-18h</div>
              </div>
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white border border-black/10 p-6">
          <h2 className="text-[#1A1A1A] m-0 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Questions fréquentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group">
                <summary className="flex items-center justify-between p-4 border border-black/10 cursor-pointer hover:bg-[#FAF8F5] transition-colors">
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-[#D4523A]" />
                    <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 600 }}>{faq.question}</span>
                  </div>
                  <svg className="w-5 h-5 text-[#6B6355] transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="p-4 border border-t-0 border-black/10 bg-[#FAF8F5]">
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
