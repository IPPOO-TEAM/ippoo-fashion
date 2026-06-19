import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, MessageCircle, Heart, Sparkles, Shuffle, ChevronRight, Play, Lightbulb, Users, Coffee, Star, Flame } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const conversationStarters = [
  { cat: "D&eacute;couverte", icon: Sparkles, color: accent, prompts: [
    "Si tu pouvais d&icirc;ner avec n'importe qui, vivant ou non, qui choisirais-tu ?",
    "Quel est le souvenir d'enfance qui te rend le plus heureux(se) ?",
    "Quel est le voyage qui t'a le plus marqu&eacute;(e) ?",
    "Si tu devais d&eacute;crire ta personnalit&eacute; en 3 mots, lesquels ?",
  ]},
  { cat: "Valeurs & convictions", icon: Heart, color: "#7C3AED", prompts: [
    "Qu'est-ce qui te rend vraiment fi&egrave;re(r) dans ta vie ?",
    "Quelle valeur est la plus importante pour toi dans une relation ?",
    "Comment d&eacute;finirais-tu la loyaut&eacute; ?",
    "Quel est ton mod&egrave;le de couple id&eacute;al ?",
  ]},
  { cat: "Culture & passions", icon: Star, color: gold, prompts: [
    "Quelle tradition africaine te tient le plus &agrave; c&oelig;ur ?",
    "Quel est le dernier livre, film ou s&eacute;rie qui t'a touch&eacute;(e) ?",
    "Si tu devais apprendre un nouvel instrument, ce serait lequel ?",
    "Quel plat repr&eacute;sente le mieux ta culture ?",
  ]},
  { cat: "Vie quotidienne", icon: Coffee, color: "#22C55E", prompts: [
    "D&eacute;cris ton dimanche matin id&eacute;al.",
    "Cuisine maison ou restaurant pour un premier rendez-vous ?",
    "Tu es plut&ocirc;t lune ou soleil ?",
    "Quelle est ta mani&egrave;re pr&eacute;f&eacute;r&eacute;e de d&eacute;compresser ?",
  ]},
  { cat: "Projets & avenir", icon: Flame, color: "#EC4899", prompts: [
    "O&ugrave; te vois-tu dans 5 ans ?",
    "Quel est le projet qui te passionne le plus en ce moment ?",
    "Ville ou campagne pour fonder un foyer ?",
    "Quel r&ecirc;ve n'as-tu pas encore r&eacute;alis&eacute; ?",
  ]},
];

const guidedParcours = [
  { title: "Parcours de d&eacute;couverte mutuelle", desc: "10 questions progressives pour apprendre &agrave; conna&icirc;tre l'autre en profondeur.", steps: 10, duration: "15-20 min", color: accent },
  { title: "Jeu de compatibilit&eacute;", desc: "R&eacute;pondez aux m&ecirc;mes questions s&eacute;par&eacute;ment et d&eacute;couvrez vos points communs.", steps: 8, duration: "10 min", color: gold },
  { title: "S&eacute;quence de pr&eacute;sentation", desc: "Pr&eacute;sentez-vous mutuellement avec des questions guid&eacute;es et bienveillantes.", steps: 6, duration: "8 min", color: "#3B82F6" },
  { title: "Valeurs partag&eacute;es", desc: "Explorez vos valeurs, vos priorit&eacute;s et votre vision de la relation.", steps: 7, duration: "12 min", color: "#7C3AED" },
];

export function RencontreEchangesGuides() {
  const navigate = useNavigate();
  const [openCat, setOpenCat] = React.useState<number | null>(0);
  const [randomPrompt, setRandomPrompt] = React.useState("");

  const allPrompts = conversationStarters.flatMap(c => c.prompts);
  const generateRandom = () => {
    setRandomPrompt(allPrompts[Math.floor(Math.random() * allPrompts.length)]);
  };

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "&Eacute;changes guid&eacute;s" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Facilitez vos premi&egrave;res conversations" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Intro */}
      <div className="px-4 py-5">
        <div className="rounded-2xl p-5 text-center" style={{ background: `linear-gradient(135deg, ${accent}06, ${gold}06)`, border: `1px solid ${accent}12` }}>
          <MessageCircle size={28} color={accent} className="mx-auto mb-2" />
          <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: "Des conversations qui ont du sens" }} />
          <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Pour faciliter les premiers &eacute;changes, IPPOO propose des questions intelligentes, des th&egrave;mes de discussion et des parcours conversationnels con&ccedil;us pour favoriser des &eacute;changes plus riches et plus authentiques." }} />
        </div>
      </div>

      {/* Random prompt generator */}
      <div className="px-4 pb-5">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#1A1A1A" }}>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb size={16} color={gold} />
            <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "G&eacute;n&eacute;rateur de conversation" }} />
          </div>
          {randomPrompt ? (
            <p className="text-white/80 mb-3" style={{ fontSize: "13px", lineHeight: 1.6, fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: `&laquo; ${randomPrompt} &raquo;` }} />
          ) : (
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }} dangerouslySetInnerHTML={{ __html: "Cliquez pour g&eacute;n&eacute;rer une question al&eacute;atoire &agrave; poser &agrave; votre match." }} />
          )}
          <button onClick={generateRandom} className="rounded-full px-4 py-2 flex items-center gap-2" style={{ backgroundColor: `${gold}20`, border: `1px solid ${gold}30` }}>
            <Shuffle size={14} color={gold} />
            <span style={{ fontSize: "11px", color: gold, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: randomPrompt ? "Autre question" : "G&eacute;n&eacute;rer" }} />
          </button>
        </div>
      </div>

      {/* Conversation starters by category */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Amorces de conversation" }} />
        <div className="space-y-2.5">
          {conversationStarters.map((cat, i) => (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <button onClick={() => setOpenCat(openCat === i ? null : i)} className="w-full flex items-center gap-3 px-4 py-3.5">
                <div className="rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${cat.color}10` }}>
                  <cat.icon size={16} color={cat.color} />
                </div>
                <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: cat.cat }} />
                <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{cat.prompts.length} questions</span>
                <ChevronRight size={14} color="#C4BEB4" className="transition-transform" style={{ transform: openCat === i ? "rotate(90deg)" : "none" }} />
              </button>
              {openCat === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="overflow-hidden">
                  <div className="px-4 pb-3 space-y-2">
                    {cat.prompts.map((prompt, j) => (
                      <div key={j} className="flex items-start gap-2 rounded-xl px-3 py-2.5" style={{ backgroundColor: "#FAF8F5" }}>
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: `${cat.color}15` }}>
                          <span style={{ fontSize: "8px", color: cat.color, fontWeight: 700 }}>{j + 1}</span>
                        </div>
                        <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: prompt }} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Guided parcours */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Parcours guid&eacute;s" }} />
        <div className="space-y-3">
          {guidedParcours.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-2xl p-4 cursor-pointer transition-all hover:shadow-sm" style={{ backgroundColor: "#FFF", border: `1px solid ${p.color}20` }}>
              <div className="flex items-center justify-between mb-2">
                <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: p.title }} />
                <div className="rounded-full w-7 h-7 flex items-center justify-center" style={{ backgroundColor: p.color }}>
                  <Play size={12} color="#FFF" fill="#FFF" />
                </div>
              </div>
              <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5, marginBottom: "8px" }} dangerouslySetInnerHTML={{ __html: p.desc }} />
              <div className="flex items-center gap-3">
                <span className="rounded-full px-2 py-0.5" style={{ fontSize: "9px", backgroundColor: `${p.color}10`, color: p.color, fontWeight: 600 }}>{p.steps} &eacute;tapes</span>
                <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{p.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
