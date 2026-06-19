import React from "react";
import { Link } from "react-router";
import { ChevronLeft, Mail, Bell, ShoppingBag, Heart, MessageSquare } from "lucide-react";

export function ParametresNotifications() {
  const [emailNotifs, setEmailNotifs] = React.useState(true);
  const [pushNotifs, setPushNotifs] = React.useState(true);
  const [orderNotifs, setOrderNotifs] = React.useState(true);
  const [promoNotifs, setPromoNotifs] = React.useState(false);
  const [newsletterNotifs, setNewsletterNotifs] = React.useState(true);

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Notifications</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Gérez vos préférences de notification</p>
        </div>

        <div className="bg-white border border-black/10 divide-y divide-black/5">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <Mail size={20} className="text-[#D4523A] mt-1" />
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Notifications par email</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Recevoir les notifications importantes par email</div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={emailNotifs} onChange={e => setEmailNotifs(e.target.checked)} className="sr-only peer" />
                <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
              </label>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <Bell size={20} className="text-[#D4523A] mt-1" />
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Notifications push</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Recevoir les notifications sur votre appareil</div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={pushNotifs} onChange={e => setPushNotifs(e.target.checked)} className="sr-only peer" />
                <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
              </label>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <ShoppingBag size={20} className="text-[#D4523A] mt-1" />
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Commandes</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Confirmations, expédition et livraison</div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={orderNotifs} onChange={e => setOrderNotifs(e.target.checked)} className="sr-only peer" />
                <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
              </label>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <Heart size={20} className="text-[#D4523A] mt-1" />
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Promotions & Offres</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Nouveautés, ventes privées et offres exclusives</div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={promoNotifs} onChange={e => setPromoNotifs(e.target.checked)} className="sr-only peer" />
                <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
              </label>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <MessageSquare size={20} className="text-[#D4523A] mt-1" />
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Newsletter</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>Conseils mode, tendances et inspirations</div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={newsletterNotifs} onChange={e => setNewsletterNotifs(e.target.checked)} className="sr-only peer" />
                <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button className="bg-[#D4523A] text-white px-6 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
}
