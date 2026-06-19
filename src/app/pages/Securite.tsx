import React from "react";
import { Lock, Shield, Eye, EyeOff, Smartphone, Mail, Clock, AlertCircle } from "lucide-react";

export function Securite() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [twoFactor, setTwoFactor] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Sécurité & Confidentialité</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Protégez votre compte et vos données personnelles</p>
        </div>

        {/* Mot de passe */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-[#D4523A]/10 flex items-center justify-center">
              <Lock size={18} className="text-[#D4523A]" />
            </div>
            <div className="flex-1">
              <h2 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Mot de passe</h2>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Dernière modification il y a 3 mois</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Mot de passe actuel</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} className="w-full px-4 py-2.5 border border-black/10 pr-10" style={{ fontSize: "13px" }} />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6355]">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Nouveau mot de passe</label>
              <input type="password" className="w-full px-4 py-2.5 border border-black/10" style={{ fontSize: "13px" }} />
            </div>
            <div>
              <label className="block text-[#1A1A1A] mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>Confirmer le mot de passe</label>
              <input type="password" className="w-full px-4 py-2.5 border border-black/10" style={{ fontSize: "13px" }} />
            </div>
            <button className="bg-[#D4523A] text-white px-6 py-2.5 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Modifier le mot de passe
            </button>
          </div>
        </div>

        {/* Authentification à deux facteurs */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-[#10B981]/10 flex items-center justify-center">
              <Shield size={18} className="text-[#10B981]" />
            </div>
            <div className="flex-1">
              <h2 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Authentification à deux facteurs</h2>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Ajoutez une couche de sécurité supplémentaire</p>
            </div>
          </div>
          <div className="flex items-center justify-between py-3 border-t border-black/5">
            <div className="flex items-center gap-3">
              <Smartphone size={18} className="text-[#6B6355]" />
              <div>
                <div className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 600 }}>SMS</div>
                <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>+221 77 *** ** 67</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={twoFactor} onChange={e => setTwoFactor(e.target.checked)} className="sr-only peer" />
              <div className="w-11 h-6 bg-[#E8DCCB] peer-focus:outline-none peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
            </label>
          </div>
        </div>

        {/* Sessions actives */}
        <div className="bg-white border border-black/10 p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-[#0066FF]/10 flex items-center justify-center">
              <Clock size={18} className="text-[#0066FF]" />
            </div>
            <div className="flex-1">
              <h2 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Sessions actives</h2>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Gérez vos appareils connectés</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { device: "Chrome sur Windows", location: "Dakar, Sénégal", date: "Aujourd'hui à 14:32", current: true },
              { device: "Safari sur iPhone", location: "Dakar, Sénégal", date: "Hier à 18:45", current: false },
            ].map((session, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-t border-black/5">
                <div>
                  <div className="text-[#1A1A1A] flex items-center gap-2" style={{ fontSize: "13px", fontWeight: 600 }}>
                    {session.device}
                    {session.current && <span className="bg-[#10B981]/10 text-[#10B981] px-2 py-0.5 uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>Actuelle</span>}
                  </div>
                  <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>{session.location} &bull; {session.date}</div>
                </div>
                {!session.current && (
                  <button className="text-[#EF4444] hover:text-[#DC2626] uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Déconnecter
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notifications de sécurité */}
        <div className="bg-[#FFF7ED] border-l-4 border-[#F97316] p-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={18} className="text-[#F97316] mt-0.5" />
            <div>
              <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>Recommandations de sécurité</div>
              <ul className="text-[#6B6355] m-0 pl-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                <li>Utilisez un mot de passe unique et complexe</li>
                <li>Activez l'authentification à deux facteurs</li>
                <li>Ne partagez jamais votre mot de passe</li>
                <li>Vérifiez régulièrement vos sessions actives</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
