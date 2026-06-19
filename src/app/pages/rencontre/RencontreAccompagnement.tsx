import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Heart, BookOpen, MessageCircle, Users, Shield, Headphones, Video, ChevronRight, Star, Play, Clock, Lock } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const womanImg = "https://images.unsplash.com/photo-1758874384969-30bc74c7661d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwc2VyZW5lJTIwcGhvbmUlMjBjb25maWRlbnQlMjBpbmRvb3J8ZW58MXx8fHwxNzc0MzE3NzMzfDA&ixlib=rb-4.1.0&q=80&w=1080";
const manImg = "https://images.unsplash.com/photo-1682616443615-889792e1cff2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHJlYWRpbmclMjB0aG91Z2h0ZnVsJTIwcXVpZXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMTc3MzR8MA&ixlib=rb-4.1.0&q=80&w=1080";

const categories = [
  { icon: MessageCircle, title: "Communication", desc: "Apprenez &agrave; exprimer vos besoins, &eacute;couter activement et r&eacute;soudre les conflits avec bienveillance.", articles: 12, color: "#3B82F6" },
  { icon: Heart, title: "Compatibilit&eacute;", desc: "Comprenez les m&eacute;canismes de la compatibilit&eacute; et identifiez les signaux d'une relation &eacute;quilibr&eacute;e.", articles: 8, color: accent },
  { icon: Users, title: "Diff&eacute;rences & diversit&eacute;", desc: "Transformez les diff&eacute;rences culturelles, de temp&eacute;rament et de vision en forces pour votre couple.", articles: 10, color: gold },
  { icon: Shield, title: "&Eacute;quilibre affectif", desc: "Trouvez l'&eacute;quilibre entre ind&eacute;pendance et intimit&eacute;, entre donner et recevoir.", articles: 7, color: "#22C55E" },
  { icon: BookOpen, title: "Connaissance de soi", desc: "Explorez vos propres attentes, vos sch&eacute;mas relationnels et votre style d'attachement.", articles: 9, color: "#7C3AED" },
  { icon: Star, title: "Construction d'un lien", desc: "Les cl&eacute;s pour construire une relation saine, durable et &eacute;panouissante.", articles: 6, color: "#EC4899" },
];

const articles = [
  { title: "Les 5 langages de l'amour : lequel est le v&ocirc;tre ?", cat: "Communication", readTime: "6 min", premium: false },
  { title: "Comment reconna&icirc;tre une relation &eacute;quilibr&eacute;e ?", cat: "Compatibilit&eacute;", readTime: "8 min", premium: false },
  { title: "G&eacute;rer les diff&eacute;rences culturelles dans le couple", cat: "Diff&eacute;rences", readTime: "7 min", premium: false },
  { title: "L'art de la communication non-violente en couple", cat: "Communication", readTime: "10 min", premium: true },
  { title: "Comprendre son style d'attachement", cat: "Connaissance de soi", readTime: "12 min", premium: false },
  { title: "Quand la distance devient un atout pour le couple", cat: "&Eacute;quilibre", readTime: "5 min", premium: true },
];

const experts = [
  { name: "Dr. Amina Kone", title: "Psychologue clinicienne", speciality: "Couples & relations interculturelles", image: womanImg },
  { name: "Moussa Traor&eacute;", title: "Coach relationnel", speciality: "Communication & gestion des conflits", image: manImg },
];

export function RencontreAccompagnement() {
  const navigate = useNavigate();

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Accompagnement</h2>
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Conseils & soutien relationnel" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Intro */}
      <div className="px-4 py-5">
        <div className="rounded-2xl p-5" style={{ background: `linear-gradient(135deg, ${accent}06, ${gold}06)`, border: `1px solid ${accent}12` }}>
          <Headphones size={28} color={accent} className="mb-2" />
          <h3 style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif", marginBottom: "6px" }} dangerouslySetInnerHTML={{ __html: "Nous vous accompagnons" }} />
          <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "La plateforme int&egrave;gre des espaces d'accompagnement relationnel anim&eacute;s par des r&eacute;f&eacute;rents et sp&eacute;cialistes. Nous vous accompagnons non seulement dans la rencontre, mais aussi dans la mani&egrave;re de mieux vivre cette rencontre." }} />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Th&eacute;matiques" }} />
        <div className="grid grid-cols-2 gap-3">
          {categories.map((cat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl p-3.5 cursor-pointer" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-lg w-8 h-8 flex items-center justify-center mb-2" style={{ backgroundColor: `${cat.color}10` }}>
                <cat.icon size={16} color={cat.color} />
              </div>
              <h4 style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: 600, marginBottom: "3px" }} dangerouslySetInnerHTML={{ __html: cat.title }} />
              <p style={{ fontSize: "9px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: cat.desc }} />
              <span className="block mt-2" style={{ fontSize: "9px", color: cat.color, fontWeight: 600 }}>{cat.articles} articles</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent articles */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Articles r&eacute;cents" }} />
        <div className="space-y-2.5">
          {articles.map((art, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl px-3.5 py-3 cursor-pointer" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: "8px", backgroundColor: "#FAF8F5", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: art.cat }} />
                  {art.premium && <Lock size={10} color={gold} />}
                </div>
                <h4 style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: art.title }} />
                <div className="flex items-center gap-1 mt-1">
                  <Clock size={9} color="#C4BEB4" />
                  <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{art.readTime}</span>
                </div>
              </div>
              <ChevronRight size={14} color="#C4BEB4" />
            </div>
          ))}
        </div>
      </div>

      {/* Experts */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Nos sp&eacute;cialistes" }} />
        <div className="space-y-3">
          {experts.map((exp, i) => (
            <div key={i} className="rounded-2xl p-4 flex items-center gap-3" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-full overflow-hidden flex-shrink-0" style={{ width: "56px", height: "56px" }}>
                <ImageWithFallback src={exp.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: exp.name }} />
                <p style={{ fontSize: "10px", color: accent }} dangerouslySetInnerHTML={{ __html: exp.title }} />
                <p style={{ fontSize: "9px", color: "#9B9285", marginTop: "2px" }} dangerouslySetInnerHTML={{ __html: exp.speciality }} />
              </div>
              <button className="rounded-full w-9 h-9 flex items-center justify-center" style={{ backgroundColor: `${accent}10` }}>
                <Video size={16} color={accent} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA consultation */}
      <div className="px-4">
        <div className="rounded-2xl p-5 text-center" style={{ background: "linear-gradient(135deg, #1A1A1A, #2D2D2D)", border: `1px solid ${gold}25` }}>
          <Video size={24} color={gold} className="mx-auto mb-2" />
          <h3 className="text-white mb-1" style={{ fontSize: "14px" }} dangerouslySetInnerHTML={{ __html: "Consultation personnalis&eacute;e" }} />
          <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "R&eacute;servez une s&eacute;ance en vid&eacute;o avec l'un de nos sp&eacute;cialistes pour un accompagnement sur mesure." }} />
          <button className="rounded-full px-5 py-2 mt-3 text-white" style={{ backgroundColor: gold, fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "R&eacute;server une s&eacute;ance" }} />
          <p className="mt-2" style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)" }} dangerouslySetInnerHTML={{ __html: "&Agrave; partir de 5 000 FCFA / s&eacute;ance" }} />
        </div>
      </div>
    </div>
  );
}
