import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { Heart, Mail, Lock, Eye, EyeOff, Shield, ArrowRight } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

export function RencontreConnexion() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);
  const [remember, setRemember] = React.useState(true);

  return (
    <div className="max-w-[600px] mx-auto min-h-screen flex flex-col">
      {/* Top accent */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})` }}>
              <Heart size={28} color="#FFF" fill="#FFF" />
            </div>
            <h1 style={{ fontSize: "24px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>IPPOO Rencontre</h1>
            <p style={{ fontSize: "12px", color: "#9B9285", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: "Retrouvez votre espace personnel" }} />
          </div>

          {/* Form */}
          <div className="space-y-4 mb-6">
            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Email</label>
              <div className="flex items-center gap-2 rounded-xl px-4 py-3" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <Mail size={16} color="#C4BEB4" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.com" className="flex-1 outline-none bg-transparent" style={{ fontSize: "13px" }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Mot de passe</label>
              <div className="flex items-center gap-2 rounded-xl px-4 py-3" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <Lock size={16} color="#C4BEB4" />
                <input type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Votre mot de passe" className="flex-1 outline-none bg-transparent" style={{ fontSize: "13px" }} />
                <button onClick={() => setShowPwd(!showPwd)}>{showPwd ? <EyeOff size={16} color="#C4BEB4" /> : <Eye size={16} color="#C4BEB4" />}</button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <button onClick={() => setRemember(!remember)} className="rounded w-4 h-4 flex items-center justify-center" style={{ backgroundColor: remember ? accent : "#FFF", border: `1.5px solid ${remember ? accent : "#E8E2D8"}` }}>
                  {remember && <span className="text-white" style={{ fontSize: "10px" }}>&#x2713;</span>}
                </button>
                <span style={{ fontSize: "11px", color: "#6B6355" }}>Se souvenir de moi</span>
              </label>
              <button style={{ fontSize: "11px", color: accent, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Mot de passe oubli&eacute; ?" }} />
            </div>
          </div>

          <button onClick={() => navigate("/rencontre")} className="w-full rounded-full py-3.5 text-white flex items-center justify-center gap-2 mb-4" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, fontSize: "14px", fontWeight: 700 }}>
            Se connecter <ArrowRight size={16} />
          </button>

          {/* Security note */}
          <div className="flex items-center justify-center gap-1.5 mb-6">
            <Shield size={12} color="#22C55E" />
            <span style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Connexion s&eacute;curis&eacute;e et chiffr&eacute;e" }} />
          </div>

          {/* Separator */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1" style={{ height: "1px", backgroundColor: "#E8E2D8" }} />
            <span style={{ fontSize: "10px", color: "#C4BEB4" }}>OU</span>
            <div className="flex-1" style={{ height: "1px", backgroundColor: "#E8E2D8" }} />
          </div>

          {/* Register CTA */}
          <div className="text-center">
            <p style={{ fontSize: "12px", color: "#6B6355", marginBottom: "12px" }} dangerouslySetInnerHTML={{ __html: "Pas encore membre ?" }} />
            <button onClick={() => navigate("/rencontre/inscription")} className="w-full rounded-full py-3 flex items-center justify-center gap-2" style={{ fontSize: "13px", fontWeight: 700, color: accent, border: `2px solid ${accent}`, backgroundColor: `${accent}05` }}>
              <Heart size={16} />
              <span dangerouslySetInnerHTML={{ __html: "Cr&eacute;er mon compte" }} />
            </button>
            <p className="mt-3" style={{ fontSize: "10px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "Gratuit &bull; Profils v&eacute;rifi&eacute;s &bull; 12 450+ membres actifs" }} />
          </div>
        </motion.div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />
    </div>
  );
}
