import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, BadgeCheck, Camera, FileText, Shield, CheckCircle2, Upload, AlertCircle, Star, ChevronRight } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const verificationSteps = [
  { id: 1, title: "Photo de v&eacute;rification", desc: "Prenez un selfie en imitant la pose demand&eacute;e pour prouver que vos photos sont authentiques.", icon: Camera, status: "completed" as const },
  { id: 2, title: "Document d'identit&eacute;", desc: "Soumettez un document officiel (carte d'identit&eacute;, passeport) pour valider votre identit&eacute;.", icon: FileText, status: "pending" as const },
  { id: 3, title: "V&eacute;rification email", desc: "Confirmez votre adresse email pour s&eacute;curiser votre compte.", icon: Shield, status: "completed" as const },
];

const badges = [
  { name: "Profil v&eacute;rifi&eacute;", desc: "Identit&eacute; confirm&eacute;e par document officiel", icon: BadgeCheck, color: "#22C55E", earned: true },
  { name: "Photos authentiques", desc: "Photos valid&eacute;es par selfie de v&eacute;rification", icon: Camera, color: "#3B82F6", earned: true },
  { name: "Profil complet", desc: "100% des informations du profil renseign&eacute;es", icon: Star, color: gold, earned: false },
  { name: "Membre actif", desc: "Actif r&eacute;guli&egrave;rement depuis plus de 30 jours", icon: Shield, color: "#7C3AED", earned: false },
];

const statusMap = {
  completed: { label: "Valid&eacute;", color: "#22C55E", bg: "#22C55E10" },
  pending: { label: "En attente", color: gold, bg: `${gold}10` },
  required: { label: "Requis", color: accent, bg: `${accent}10` },
};

export function RencontreVerification() {
  const navigate = useNavigate();

  const completedSteps = verificationSteps.filter(s => s.status === "completed").length;
  const progress = (completedSteps / verificationSteps.length) * 100;

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "V&eacute;rification du profil" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Renforcez la confiance de votre profil" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Progress */}
      <div className="px-4 py-5">
        <div className="rounded-2xl p-5 text-center" style={{ background: "#22C55E08", border: "1px solid #22C55E15" }}>
          <div className="relative mx-auto mb-3" style={{ width: "80px", height: "80px" }}>
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#F0EBE4" strokeWidth="7" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#22C55E" strokeWidth="7" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - progress / 100) }}
                transition={{ duration: 1 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span style={{ fontSize: "18px", fontWeight: 700, color: "#22C55E", fontFamily: "'Playfair Display', serif" }}>{Math.round(progress)}%</span>
            </div>
          </div>
          <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Niveau de v&eacute;rification" }} />
          <p style={{ fontSize: "10px", color: "#9B9285", marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: `${completedSteps} sur ${verificationSteps.length} &eacute;tapes compl&eacute;t&eacute;es` }} />
        </div>
      </div>

      {/* Steps */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "&Eacute;tapes de v&eacute;rification" }} />
        <div className="space-y-3">
          {verificationSteps.map((step, i) => {
            const st = statusMap[step.status];
            return (
              <motion.div key={step.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="rounded-2xl p-4 flex items-start gap-3 cursor-pointer" style={{ backgroundColor: "#FFF", border: `1px solid ${step.status === "completed" ? "#22C55E20" : "#E8E2D8"}` }}>
                <div className="rounded-xl w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: st.bg }}>
                  <step.icon size={20} color={st.color} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: step.title }} />
                    {step.status === "completed" && <CheckCircle2 size={14} color="#22C55E" />}
                  </div>
                  <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: step.desc }} />
                  <span className="inline-block rounded-full px-2 py-0.5 mt-2" style={{ fontSize: "9px", fontWeight: 600, backgroundColor: st.bg, color: st.color }} dangerouslySetInnerHTML={{ __html: st.label }} />
                </div>
                {step.status !== "completed" && (
                  <button className="rounded-full px-3 py-1.5 mt-1" style={{ fontSize: "10px", fontWeight: 600, backgroundColor: accent, color: "#FFF" }}>
                    <span dangerouslySetInnerHTML={{ __html: "Compl&eacute;ter" }} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Badges de confiance</h3>
        <div className="grid grid-cols-2 gap-3">
          {badges.map((b, i) => (
            <div key={i} className="rounded-2xl p-3.5 text-center" style={{ backgroundColor: "#FFF", border: `1px solid ${b.earned ? `${b.color}25` : "#E8E2D8"}`, opacity: b.earned ? 1 : 0.6 }}>
              <div className="rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${b.color}10` }}>
                <b.icon size={20} color={b.color} />
              </div>
              <h4 style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: b.name }} />
              <p style={{ fontSize: "9px", color: "#9B9285", lineHeight: 1.4, marginTop: "2px" }} dangerouslySetInnerHTML={{ __html: b.desc }} />
              {b.earned ? (
                <span className="inline-block rounded-full px-2 py-0.5 mt-2" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: `${b.color}10`, color: b.color }}>Obtenu</span>
              ) : (
                <span className="inline-block rounded-full px-2 py-0.5 mt-2" style={{ fontSize: "8px", fontWeight: 600, backgroundColor: "#FAF8F5", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "&Agrave; d&eacute;bloquer" }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="px-4">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
          <div className="flex items-start gap-2">
            <AlertCircle size={16} color={gold} className="flex-shrink-0 mt-0.5" />
            <div>
              <h4 style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600, marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: "Pourquoi se faire v&eacute;rifier ?" }} />
              <p style={{ fontSize: "10px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Les profils v&eacute;rifi&eacute;s obtiennent en moyenne <strong style='color:" + accent + "'>3x plus de visites</strong> et <strong style='color:" + accent + "'>2x plus de matchs</strong>. La v&eacute;rification renforce la confiance et am&eacute;liore votre visibilit&eacute; dans les suggestions." }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
