import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { Crown, Heart, Eye, Star, Zap, MessageCircle, Video, Shield, Sparkles, CheckCircle, ArrowLeft } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

const plans = [
  {
    name: "Gratuit",
    price: "0 FCFA",
    period: "",
    color: "#6B6355",
    popular: false,
    features: [
      "5 likes par jour",
      "Recherche simple",
      "Messagerie de base",
      "1 Super Like par semaine",
      "Acc&egrave;s aux &eacute;v&eacute;nements publics",
    ],
    disabledFeatures: [
      "Likes illimit&eacute;s",
      "Voir qui vous a lik&eacute;",
      "Mode incognito",
      "Appels vid&eacute;o",
    ],
  },
  {
    name: "Premium",
    price: "4 990 FCFA",
    period: "/mois",
    color: accent,
    popular: true,
    features: [
      "Likes illimit&eacute;s",
      "Voir qui vous a lik&eacute;",
      "5 Super Likes par jour",
      "Recherche avanc&eacute;e",
      "Messagerie illimit&eacute;e",
      "1 Boost par mois",
      "Priorit&eacute; dans les r&eacute;sultats",
      "Appels vid&eacute;o",
    ],
    disabledFeatures: [
      "Mode incognito",
      "Coaching VIP",
    ],
  },
  {
    name: "VIP",
    price: "9 990 FCFA",
    period: "/mois",
    color: gold,
    popular: false,
    features: [
      "Tout Premium inclus",
      "Super Likes illimit&eacute;s",
      "Mode incognito",
      "5 Boosts par mois",
      "Coaching VIP personnalis&eacute;",
      "&Eacute;v&eacute;nements exclusifs VIP",
      "Badge VIP sur le profil",
      "Support prioritaire 24h/24",
      "Appels vid&eacute;o HD illimit&eacute;s",
      "Statistiques avanc&eacute;es",
    ],
    disabledFeatures: [],
  },
];

const perks = [
  { icon: Heart, title: "Likes illimit&eacute;s", desc: "Aimez autant de profils que vous voulez, sans limite quotidienne.", color: accent },
  { icon: Eye, title: "Voir vos admirateurs", desc: "D&eacute;couvrez qui vous a lik&eacute; avant m&ecirc;me de matcher.", color: gold },
  { icon: Zap, title: "Boost de visibilit&eacute;", desc: "Votre profil appara&icirc;t en priorit&eacute; pendant 30 minutes.", color: "#3B82F6" },
  { icon: Shield, title: "Mode incognito", desc: "Naviguez en toute discr&eacute;tion, seuls vos matchs vous voient.", color: "#22C55E" },
  { icon: Video, title: "Appels vid&eacute;o", desc: "Passez du chat &agrave; la vid&eacute;o pour des &eacute;changes plus intimes.", color: "#7C3AED" },
  { icon: Sparkles, title: "Coaching VIP", desc: "Un coach d&eacute;di&eacute; pour optimiser votre profil et vos approches.", color: gold },
];

export function RencontrePremium() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = React.useState(1);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <EditableSection pageId="rencontre-premium" slotId="hero" />
      {/* Header */}
      <div className="relative overflow-hidden py-10 px-4 text-center" style={{ background: `linear-gradient(135deg, #1A1A1A, #2D2D2D)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(232,168,48,0.2) 15px, rgba(232,168,48,0.2) 16px)" }} />
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="absolute left-0 top-0 rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
            <ArrowLeft size={16} color="#FFF" />
          </button>
          <Crown size={36} color={gold} className="mx-auto mb-3" />
          
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Acc&eacute;dez &agrave; toutes les fonctionnalit&eacute;s pour maximiser vos chances de rencontre." }} />
        </div>
      </div>
      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Plans */}
      <div className="px-4 py-6 space-y-4">
        {plans.map((plan, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedPlan(i)}
            className="rounded-2xl p-4 cursor-pointer transition-all"
            style={{
              backgroundColor: "#FFF",
              border: `2px solid ${selectedPlan === i ? plan.color : "#E8E2D8"}`,
              boxShadow: selectedPlan === i ? `0 4px 20px ${plan.color}20` : "none",
              position: "relative",
            }}
          >
            {plan.popular && (
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: plan.color, color: "#FFF" }}>
                POPULAIRE
              </span>
            )}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Crown size={18} color={plan.color} />
                <span style={{ fontSize: "16px", color: "#1A1A1A", fontWeight: 700 }}>{plan.name}</span>
              </div>
              <div className="text-right">
                <span style={{ fontSize: "20px", fontWeight: 700, color: plan.color }}>{plan.price}</span>
                {plan.period && <span style={{ fontSize: "11px", color: "#9B9285" }}>{plan.period}</span>}
              </div>
            </div>
            <div className="space-y-1.5">
              {plan.features.map((f, j) => (
                <div key={j} className="flex items-center gap-2">
                  <CheckCircle size={13} color={plan.color} />
                  <span style={{ fontSize: "11px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: f }} />
                </div>
              ))}
              {plan.disabledFeatures.map((f, j) => (
                <div key={`d-${j}`} className="flex items-center gap-2 opacity-40">
                  <CheckCircle size={13} color="#C4BEB4" />
                  <span style={{ fontSize: "11px", color: "#C4BEB4", textDecoration: "line-through" }} dangerouslySetInnerHTML={{ __html: f }} />
                </div>
              ))}
            </div>
            {selectedPlan === i && i > 0 && (
              <button className="w-full rounded-xl py-2.5 mt-4 text-white" style={{ backgroundColor: plan.color, fontSize: "12px", fontWeight: 700 }}>
                <span dangerouslySetInnerHTML={{ __html: `Choisir ${plan.name}` }} />
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Perks */}
      <div className="px-4 pb-6">
        <h3 className="mb-4 text-center" style={{ fontSize: "16px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Avantages <span style='color:#D4523A'>Premium</span>" }} />
        <div className="grid grid-cols-2 gap-3">
          {perks.map((perk, i) => (
            <div key={i} className="rounded-xl p-3" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <perk.icon size={18} color={perk.color} className="mb-2" />
              <h4 style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: 600, marginBottom: "2px" }} dangerouslySetInnerHTML={{ __html: perk.title }} />
              <p style={{ fontSize: "9.5px", color: "#9B9285", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: perk.desc }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
