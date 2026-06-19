import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, Shield, Lock, Eye, AlertTriangle, BadgeCheck, UserX, Flag, CheckCircle2, FileText, Key, Smartphone } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const engagements = [
  { icon: BadgeCheck, title: "V&eacute;rification des profils", desc: "Chaque membre peut soumettre une v&eacute;rification d'identit&eacute; pour obtenir un badge de confiance. Les photos sont mod&eacute;r&eacute;es manuellement.", color: "#22C55E" },
  { icon: Lock, title: "Donn&eacute;es chiffr&eacute;es", desc: "Toutes vos donn&eacute;es personnelles et vos conversations sont chiffr&eacute;es de bout en bout. Aucun acc&egrave;s non autoris&eacute;.", color: "#3B82F6" },
  { icon: Eye, title: "Mod&eacute;ration 24/7", desc: "Notre &eacute;quipe surveille la plateforme en permanence pour d&eacute;tecter et supprimer les comportements inappropri&eacute;s.", color: "#7C3AED" },
  { icon: UserX, title: "Blocage & signalement", desc: "Bloquez instantan&eacute;ment tout profil ind&eacute;sirable. Signalez un comportement et notre &eacute;quipe intervient sous 24h.", color: accent },
  { icon: Key, title: "Double authentification", desc: "Activez la double authentification pour prot&eacute;ger votre compte contre les acc&egrave;s non autoris&eacute;s.", color: gold },
  { icon: Smartphone, title: "Alertes de connexion", desc: "Recevez une notification imm&eacute;diate en cas de connexion inhabituelle ou suspecte &agrave; votre compte.", color: "#EC4899" },
];

const guidelines = [
  "Ne partagez jamais vos mots de passe ou informations bancaires",
  "Signalez tout comportement suspect ou irrespecteux",
  "Prenez votre temps avant de partager des informations personnelles",
  "Pour un premier rendez-vous, choisissez un lieu public",
  "Pr&eacute;venez un proche de vos d&eacute;placements",
  "Faites confiance &agrave; votre instinct",
];

export function RencontreSecurite() {
  const navigate = useNavigate();
  const [twoFA, setTwoFA] = React.useState(false);
  const [loginAlerts, setLoginAlerts] = React.useState(true);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "S&eacute;curit&eacute; & Confidentialit&eacute;" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Votre protection, notre priorit&eacute;" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Trust banner */}
      <div className="px-4 py-5">
        <div className="rounded-2xl p-5 text-center" style={{ backgroundColor: "#22C55E08", border: "1px solid #22C55E15" }}>
          <Shield size={32} color="#22C55E" className="mx-auto mb-2" />
          <h3 style={{ fontSize: "16px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif", marginBottom: "6px" }} dangerouslySetInnerHTML={{ __html: "Un espace s&ucirc;r et respectueux" }} />
          <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "IPPOO accorde une grande importance &agrave; la s&eacute;curit&eacute; et &agrave; la mod&eacute;ration. Vous disposez d'outils de signalement, de protection du profil, de gestion de confidentialit&eacute; et de contr&ocirc;le de vos interactions." }} />
        </div>
      </div>

      {/* Engagements */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Nos engagements</h3>
        <div className="space-y-3">
          {engagements.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl p-4 flex items-start gap-3" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-lg w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${e.color}10` }}>
                <e.icon size={18} color={e.color} />
              </div>
              <div>
                <h4 style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600, marginBottom: "3px" }} dangerouslySetInnerHTML={{ __html: e.title }} />
                <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: e.desc }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Security settings */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "R&eacute;glages de s&eacute;curit&eacute;" }} />
        <div className="rounded-2xl p-4 space-y-1" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <div className="flex items-center justify-between py-2.5" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <div>
              <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }}>Double authentification</span>
              <p style={{ fontSize: "9px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Prot&eacute;gez votre compte avec un code SMS" }} />
            </div>
            <button onClick={() => setTwoFA(!twoFA)} className="rounded-full relative" style={{ width: "38px", height: "22px", backgroundColor: twoFA ? "#22C55E" : "#E8E2D8" }}>
              <div className="absolute top-[2px] rounded-full bg-white transition-all" style={{ width: "18px", height: "18px", left: twoFA ? "18px" : "2px" }} />
            </button>
          </div>
          <div className="flex items-center justify-between py-2.5" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <div>
              <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }}>Alertes de connexion</span>
              <p style={{ fontSize: "9px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Notification en cas de connexion suspecte" }} />
            </div>
            <button onClick={() => setLoginAlerts(!loginAlerts)} className="rounded-full relative" style={{ width: "38px", height: "22px", backgroundColor: loginAlerts ? "#22C55E" : "#E8E2D8" }}>
              <div className="absolute top-[2px] rounded-full bg-white transition-all" style={{ width: "18px", height: "18px", left: loginAlerts ? "18px" : "2px" }} />
            </button>
          </div>
          <button className="w-full py-2.5 text-left" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }}>Changer le mot de passe</span>
          </button>
          <button className="w-full py-2.5 text-left">
            <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "G&eacute;rer les sessions actives" }} />
          </button>
        </div>
      </div>

      {/* Guidelines */}
      <div className="px-4 pb-5">
        <div className="rounded-2xl p-4" style={{ backgroundColor: `${gold}06`, border: `1px solid ${gold}15` }}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={16} color={gold} />
            <h3 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Conseils de s&eacute;curit&eacute;" }} />
          </div>
          <div className="space-y-2">
            {guidelines.map((g, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 size={12} color={gold} className="flex-shrink-0 mt-0.5" />
                <span style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: g }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report / Help links */}
      <div className="px-4">
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
          <button onClick={() => navigate("/rencontre/aide")} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF8F5]" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <FileText size={16} color="#3B82F6" />
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Politique de confidentialit&eacute;" }} />
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF8F5]" style={{ borderBottom: "1px solid #F0EBE4" }}>
            <FileText size={16} color="#3B82F6" />
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A" }}>Conditions d'utilisation</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#FEF2F2]">
            <Flag size={16} color="#EF4444" />
            <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#EF4444" }}>Signaler un comportement</span>
          </button>
        </div>
      </div>
    </div>
  );
}
