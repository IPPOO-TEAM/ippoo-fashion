import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import {
  ArrowLeft, Heart, Shield, Search, Users, MessageCircle, Star,
  Sparkles, BadgeCheck, Eye, Target, Award, Globe, Zap, CheckCircle2,
  CalendarHeart, Crown, BookOpen, Palette, Lock, ArrowRight
} from "lucide-react";
import { accent, gold, kenteStripe, waxPattern } from "./rencontreData";

const heroImg = "https://images.unsplash.com/photo-1685575002758-9d01a2027f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwY29mZmVlJTIwY29udmVyc2F0aW9uJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTc3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const coupleWalkImg = "https://images.unsplash.com/photo-1763546452594-55134fc8f7cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMHdhbGtpbmclMjBwcm9tZW5hZGUlMjByb21hbnRpYyUyMGNpdHl8ZW58MXx8fHwxNzc0MzE3NzM1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const womanImg = "https://images.unsplash.com/photo-1559154352-06e29e1e11aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBzbWlsaW5nJTIwd2FybSUyMHN1bmxpZ2h0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE3NzM0fDA&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  { icon: Heart, title: "Authenticit&eacute;", desc: "Chaque profil raconte une histoire vraie. Nous valorisons la profondeur, la sinc&eacute;rit&eacute; et la coh&eacute;rence.", color: accent },
  { icon: Shield, title: "S&eacute;curit&eacute;", desc: "Profils v&eacute;rifi&eacute;s, mod&eacute;ration 24/7, donn&eacute;es chiffr&eacute;es. Votre confort est notre priorit&eacute;.", color: "#22C55E" },
  { icon: Target, title: "Compatibilit&eacute;", desc: "Notre algorithme analyse valeurs, centres d'int&eacute;r&ecirc;t, style de vie et aspirations pour des matchs pertinents.", color: gold },
  { icon: Globe, title: "Diversit&eacute; culturelle", desc: "15 pays africains repr&eacute;sent&eacute;s. La richesse des cultures comme fondement des connexions.", color: "#7C3AED" },
  { icon: BookOpen, title: "Accompagnement", desc: "Conseils relationnels, questionnaires de personnalit&eacute;, guides interactifs pour mieux se conna&icirc;tre.", color: "#3B82F6" },
  { icon: Palette, title: "&Eacute;l&eacute;gance", desc: "L'univers IPPOO o&ugrave; style, image de soi et aspirations relationnelles se rejoignent naturellement.", color: "#EC4899" },
];

const pillars = [
  { num: "01", title: "Des profils riches et structur&eacute;s", desc: "Bien au-del&agrave; de quelques photos. Votre profil devient un v&eacute;ritable espace de pr&eacute;sentation personnelle : personnalit&eacute;, aspirations, valeurs, habitudes de vie, pr&eacute;f&eacute;rences culturelles, rapport &agrave; l'engagement et &eacute;nergie relationnelle." },
  { num: "02", title: "Un matching intelligent et humain", desc: "Au lieu de correspondances purement visuelles, la plateforme prend en compte les &eacute;l&eacute;ments qui influencent r&eacute;ellement la qualit&eacute; d'une relation : temp&eacute;rament, vision du couple, mani&egrave;re d'envisager la vie commune." },
  { num: "03", title: "Des &eacute;changes progressifs et s&eacute;curis&eacute;s", desc: "Entrez en contact &agrave; votre rythme. Messagerie s&eacute;curis&eacute;e, &eacute;changes guid&eacute;s, expressions vocales et supports de conversation pour faciliter les premi&egrave;res approches." },
  { num: "04", title: "Un accompagnement relationnel", desc: "Contenus d&eacute;di&eacute;s, rep&egrave;res et orientations autour de la communication, la compatibilit&eacute;, l'&eacute;coute mutuelle et la construction d'une relation saine." },
  { num: "05", title: "Des rencontres r&eacute;elles", desc: "&Eacute;v&eacute;nements de rencontre, espaces th&eacute;matiques, communaut&eacute;s d'int&eacute;r&ecirc;t. D&eacute;passez le virtuel pour des interactions plus naturelles et inspir&eacute;es." },
];

const features = [
  "Inscription et cr&eacute;ation de profil enrichi",
  "Validation d'identit&eacute; et badges de confiance",
  "Recherche avanc&eacute;e multicrit&egrave;res",
  "Matching intelligent par compatibilit&eacute;",
  "Questionnaires de personnalit&eacute; et tests d'affinit&eacute;s",
  "Messagerie s&eacute;curis&eacute;e et &eacute;changes vocaux",
  "&Eacute;changes guid&eacute;s et parcours conversationnels",
  "Recommandations personnalis&eacute;es",
  "Favoris, alertes et notifications cibl&eacute;es",
  "Accompagnement relationnel par des sp&eacute;cialistes",
  "&Eacute;v&eacute;nements de rencontre et espaces communautaires",
  "Contenus &eacute;ditoriaux culturels et lifestyle",
  "Galeries visuelles, capsules audio et vid&eacute;o",
  "Gestion compl&egrave;te de confidentialit&eacute;",
  "Mod&eacute;ration, signalement et protection",
  "Guides interactifs et assistants de parcours",
];

const stats = [
  { value: "12 450+", label: "Membres actifs" },
  { value: "850+", label: "Couples form&eacute;s" },
  { value: "15", label: "Pays africains" },
  { value: "92%", label: "Profils v&eacute;rifi&eacute;s" },
];

export function RencontreAbout() {
  const navigate = useNavigate();

  return (
    <div className="max-w-[600px] mx-auto">
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ height: "320px" }}>
        <ImageWithFallback src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 z-10 rounded-full w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}>
          <ArrowLeft size={18} color="#FFF" />
        </button>
        <div className="absolute bottom-6 left-4 right-4 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block rounded-full px-3 py-1 mb-3" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${gold}20`, color: gold, border: `1px solid ${gold}40` }} dangerouslySetInnerHTML={{ __html: "NOTRE VISION" }} />
            <h1 className="text-white mb-2" style={{ fontSize: "26px", fontFamily: "'Playfair Display', serif", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "La rencontre &agrave; l'africaine, <span style='color:#E8A830'>r&eacute;invent&eacute;e</span>" }} />
            <p className="text-white/70" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Un espace o&ugrave; la relation prend forme &agrave; partir de crit&egrave;res plus riches, plus intelligents et plus respectueux de vos attentes." }} />
          </motion.div>
        </div>
      </div>

      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* Stats bar */}
      <div className="px-4 py-5" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="grid grid-cols-4 gap-2">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="text-center">
              <span className="block text-white" style={{ fontSize: "16px", fontFamily: "'Playfair Display', serif" }}>{s.value}</span>
              <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }} dangerouslySetInnerHTML={{ __html: s.label }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <section className="px-4 py-6">
        <div className="text-center mb-5">
          <Sparkles size={24} color={accent} className="mx-auto mb-2" />
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif", marginBottom: "8px" }} dangerouslySetInnerHTML={{ __html: "Bien plus qu'un site de rencontre" }} />
          <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Sur IPPOO, nous repensons l'univers de la rencontre avec une approche plus raffin&eacute;e, plus humaine et plus structur&eacute;e. La rencontre repose sur bien plus que l'apparence ou l'impulsion du moment. Nous cr&eacute;ons un espace dans lequel chaque personne se pr&eacute;sente avec plus de profondeur, plus de v&eacute;rit&eacute; et plus de coh&eacute;rence." }} />
        </div>

        {/* Image banner */}
        <div className="rounded-2xl overflow-hidden mb-6" style={{ height: "180px" }}>
          <ImageWithFallback src={coupleWalkImg} alt="" className="w-full h-full object-cover" />
        </div>

        <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7, marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Notre plateforme vous accueille dans un environnement pens&eacute; pour valoriser la qualit&eacute; des connexions, la s&eacute;curit&eacute; des &eacute;changes, l'authenticit&eacute; des profils et la pertinence des mises en relation. En rejoignant cet espace, vous acc&eacute;dez &agrave; une exp&eacute;rience construite autour de la confiance, de la compatibilit&eacute; et de l'accompagnement." }} />
        <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "L'univers de la rencontre sur IPPOO s'inscrit dans une dynamique plus large, o&ugrave; le style, l'image de soi, la culture, les affinit&eacute;s personnelles et les aspirations relationnelles se rejoignent naturellement. L'&eacute;l&eacute;gance ext&eacute;rieure rencontre la profondeur int&eacute;rieure." }} />
      </section>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Values */}
      <section className="px-4 py-6">
        <div className="text-center mb-5">
          <span className="inline-block rounded-full px-3 py-1 mb-2" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}10`, color: accent, border: `1px solid ${accent}20` }}>NOS VALEURS</span>
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Ce qui nous distingue" }} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {values.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <div className="rounded-lg w-9 h-9 flex items-center justify-center mb-2.5" style={{ backgroundColor: `${v.color}10` }}>
                <v.icon size={18} color={v.color} />
              </div>
              <h4 className="mb-1" style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: v.title }} />
              <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: v.desc }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5 Pillars */}
      <section className="py-6" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="px-4">
          <div className="text-center mb-5">
            <span className="inline-block rounded-full px-3 py-1 mb-2" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${gold}15`, color: gold, border: `1px solid ${gold}30` }}>NOTRE APPROCHE</span>
            <h2 className="text-white" style={{ fontSize: "20px", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "5 piliers pour une rencontre de qualit&eacute;" }} />
          </div>
          <div className="space-y-4">
            {pillars.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="flex gap-3 items-start">
                <div className="flex-shrink-0 rounded-xl w-11 h-11 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})` }}>
                  <span className="text-white" style={{ fontSize: "13px", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{p.num}</span>
                </div>
                <div className="flex-1 pb-3" style={{ borderBottom: i < pillars.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                  <h4 className="text-white mb-1" style={{ fontSize: "13px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: p.title }} />
                  <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: p.desc }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image */}
      <div className="relative" style={{ height: "200px" }}>
        <ImageWithFallback src={womanImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute inset-0 flex items-center px-6">
          <div>
            <h3 className="text-white mb-1" style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Votre profil, votre identit&eacute; relationnelle" }} />
            <p className="text-white/60" style={{ fontSize: "11px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Bien au-del&agrave; de quelques informations basiques, un v&eacute;ritable espace de pr&eacute;sentation personnelle." }} />
          </div>
        </div>
      </div>

      {/* All features */}
      <section className="px-4 py-6" style={{ backgroundImage: waxPattern }}>
        <div className="text-center mb-5">
          <span className="inline-block rounded-full px-3 py-1 mb-2" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}10`, color: accent, border: `1px solid ${accent}20` }} dangerouslySetInnerHTML={{ __html: "FONCTIONNALIT&Eacute;S" }} />
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Tout pour une exp&eacute;rience de qualit&eacute;" }} />
        </div>
        <div className="space-y-2">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
              className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <CheckCircle2 size={14} color={accent} className="flex-shrink-0" />
              <span style={{ fontSize: "11px", color: "#1A1A1A", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: f }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="px-4 py-6">
        <div className="rounded-2xl p-5 text-center" style={{ background: `linear-gradient(135deg, ${accent}08, ${gold}08)`, border: `1px solid ${accent}15` }}>
          <Award size={28} color={gold} className="mx-auto mb-2" />
          <h3 className="mb-2" style={{ fontSize: "16px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Notre promesse" }} />
          <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "&Agrave; travers cette plateforme, nous vous proposons bien plus qu'un simple site de rencontre. Nous vous ouvrons un espace pens&eacute; pour valoriser la rencontre dans ce qu'elle a de plus s&eacute;rieux, de plus inspirant et de plus humain. Ici, la rencontre devient une exp&eacute;rience de qualit&eacute;, port&eacute;e par le style, la confiance, la compatibilit&eacute; et la profondeur des liens." }} />
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-8 text-center">
        <button onClick={() => navigate("/rencontre/inscription")} className="rounded-full px-8 py-3 text-white mb-3" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, fontSize: "13px", fontWeight: 700 }}>
          <span dangerouslySetInnerHTML={{ __html: "Rejoindre IPPOO Rencontre" }} />
        </button>
        <p style={{ fontSize: "10px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "Gratuit &bull; Profils v&eacute;rifi&eacute;s &bull; 12 450+ membres actifs" }} />
      </section>
    </div>
  );
}
