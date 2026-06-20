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
  { icon: Heart, title: "Authenticité", desc: "Chaque profil raconte une histoire vraie. Nous valorisons la profondeur, la sincérité et la cohérence.", color: accent },
  { icon: Shield, title: "Sécurité", desc: "Profils vérifiés, modération 24/7, données chiffrées. Votre confort est notre priorité.", color: "#22C55E" },
  { icon: Target, title: "Compatibilité", desc: "Notre algorithme analyse valeurs, centres d'intérêt, style de vie et aspirations pour des matchs pertinents.", color: gold },
  { icon: Globe, title: "Diversité culturelle", desc: "15 pays africains représentés. La richesse des cultures comme fondement des connexions.", color: "#7C3AED" },
  { icon: BookOpen, title: "Accompagnement", desc: "Conseils relationnels, questionnaires de personnalité, guides interactifs pour mieux se connaître.", color: "#3B82F6" },
  { icon: Palette, title: "Élégance", desc: "L'univers IPPOO où style, image de soi et aspirations relationnelles se rejoignent naturellement.", color: "#EC4899" },
];

const pillars = [
  { num: "01", title: "Des profils riches et structurés", desc: "Bien au-delà de quelques photos. Votre profil devient un véritable espace de présentation personnelle : personnalité, aspirations, valeurs, habitudes de vie, préférences culturelles, rapport à l'engagement et énergie relationnelle." },
  { num: "02", title: "Un matching intelligent et humain", desc: "Au lieu de correspondances purement visuelles, la plateforme prend en compte les éléments qui influencent réellement la qualité d'une relation : tempérament, vision du couple, manière d'envisager la vie commune." },
  { num: "03", title: "Des échanges progressifs et sécurisés", desc: "Entrez en contact à votre rythme. Messagerie sécurisée, échanges guidés, expressions vocales et supports de conversation pour faciliter les premières approches." },
  { num: "04", title: "Un accompagnement relationnel", desc: "Contenus dédiés, repères et orientations autour de la communication, la compatibilité, l'écoute mutuelle et la construction d'une relation saine." },
  { num: "05", title: "Des rencontres réelles", desc: "Événements de rencontre, espaces thématiques, communautés d'intérêt. Dépassez le virtuel pour des interactions plus naturelles et inspirées." },
];

const features = [
  "Inscription et création de profil enrichi",
  "Validation d'identité et badges de confiance",
  "Recherche avancée multicritères",
  "Matching intelligent par compatibilité",
  "Questionnaires de personnalité et tests d'affinités",
  "Messagerie sécurisée et échanges vocaux",
  "Échanges guidés et parcours conversationnels",
  "Recommandations personnalisées",
  "Favoris, alertes et notifications ciblées",
  "Accompagnement relationnel par des spécialistes",
  "Événements de rencontre et espaces communautaires",
  "Contenus éditoriaux culturels et lifestyle",
  "Galeries visuelles, capsules audio et vidéo",
  "Gestion complète de confidentialité",
  "Modération, signalement et protection",
  "Guides interactifs et assistants de parcours",
];

const stats = [
  { value: "12 450+", label: "Membres actifs" },
  { value: "850+", label: "Couples formés" },
  { value: "15", label: "Pays africains" },
  { value: "92%", label: "Profils vérifiés" },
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
            <h1 className="text-white mb-2" style={{ fontSize: "26px", fontFamily: "'Playfair Display', serif", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "La rencontre à l'africaine, <span style='color:#E8A830'>réinventée</span>" }} />
            <p className="text-white/70" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "Un espace où la relation prend forme à partir de critères plus riches, plus intelligents et plus respectueux de vos attentes." }} />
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
          <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Sur IPPOO, nous repensons l'univers de la rencontre avec une approche plus raffinée, plus humaine et plus structurée. La rencontre repose sur bien plus que l'apparence ou l'impulsion du moment. Nous créons un espace dans lequel chaque personne se présente avec plus de profondeur, plus de vérité et plus de cohérence." }} />
        </div>

        {/* Image banner */}
        <div className="rounded-2xl overflow-hidden mb-6" style={{ height: "180px" }}>
          <ImageWithFallback src={coupleWalkImg} alt="" className="w-full h-full object-cover" />
        </div>

        <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7, marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Notre plateforme vous accueille dans un environnement pensé pour valoriser la qualité des connexions, la sécurité des échanges, l'authenticité des profils et la pertinence des mises en relation. En rejoignant cet espace, vous accédez à une expérience construite autour de la confiance, de la compatibilité et de l'accompagnement." }} />
        <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "L'univers de la rencontre sur IPPOO s'inscrit dans une dynamique plus large, où le style, l'image de soi, la culture, les affinités personnelles et les aspirations relationnelles se rejoignent naturellement. L'élégance extérieure rencontre la profondeur intérieure." }} />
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
            <h2 className="text-white" style={{ fontSize: "20px", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "5 piliers pour une rencontre de qualité" }} />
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
            <h3 className="text-white mb-1" style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Votre profil, votre identité relationnelle" }} />
            <p className="text-white/60" style={{ fontSize: "11px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Bien au-delà de quelques informations basiques, un véritable espace de présentation personnelle." }} />
          </div>
        </div>
      </div>

      {/* All features */}
      <section className="px-4 py-6" style={{ backgroundImage: waxPattern }}>
        <div className="text-center mb-5">
          <span className="inline-block rounded-full px-3 py-1 mb-2" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: `${accent}10`, color: accent, border: `1px solid ${accent}20` }} dangerouslySetInnerHTML={{ __html: "FONCTIONNALITÉS" }} />
          <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Tout pour une expérience de qualité" }} />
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
          <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "À travers cette plateforme, nous vous proposons bien plus qu'un simple site de rencontre. Nous vous ouvrons un espace pensé pour valoriser la rencontre dans ce qu'elle a de plus sérieux, de plus inspirant et de plus humain. Ici, la rencontre devient une expérience de qualité, portée par le style, la confiance, la compatibilité et la profondeur des liens." }} />
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-8 text-center">
        <button onClick={() => navigate("/rencontre/inscription")} className="rounded-full px-8 py-3 text-white mb-3" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, fontSize: "13px", fontWeight: 700 }}>
          <span dangerouslySetInnerHTML={{ __html: "Rejoindre IPPOO Rencontre" }} />
        </button>
        <p style={{ fontSize: "10px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "Gratuit • Profils vérifiés • 12 450+ membres actifs" }} />
      </section>
    </div>
  );
}
