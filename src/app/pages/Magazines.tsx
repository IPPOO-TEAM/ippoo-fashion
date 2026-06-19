import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ArrowRight, BookOpen, Clock, Eye, Star, Download, ChevronRight,
  Bookmark, Users, Camera, Mic, ShoppingBag, Mail, Sparkles, Heart,
  TrendingUp, Palette, Scissors, Crown, Gem,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

/* ═══════════════════════════════════════════════════════════════
   IMAGES &mdash; toutes uniques, contextualis&eacute;es Afrique
   ═══════════════════════════════════════════════════════════════ */
const img = {
  hero: "https://images.unsplash.com/photo-1659827478619-60e9921dacab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMG1hZ2F6aW5lJTIwY292ZXIlMjBzdHVkaW8lMjBtb2RlbHxlbnwxfHx8fDE3NzM4MTA0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  summer: "https://images.unsplash.com/photo-1663044022968-baba8bb04e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdW1tZXIlMjBiZWFjaCUyMGNvbG9yZnVsJTIwZHJlc3MlMjByZXNvcnR8ZW58MXx8fHwxNzczODEwNDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  music: "https://images.unsplash.com/photo-1714738045959-3bd0634bdce2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbXVzaWNpYW4lMjBwZXJmb3JtZXIlMjBmYXNoaW9uJTIwc3RhZ2UlMjBzdHlsZSUyMGNvbmNlcnR8ZW58MXx8fHwxNzczODEwNDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wedding: "https://images.unsplash.com/photo-1630135485071-ecbd06865017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGJyaWRlJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMGVsZWdhbnR8ZW58MXx8fHwxNzczODEwNDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beauty: "https://images.unsplash.com/photo-1744040866609-2b8952159e1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwY29zbWV0aWNzJTIwc2tpbmNhcmUlMjBnbG93fGVufDF8fHx8MTc3MzgxMDQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1765146488707-28ca911a2953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3RyZWV0JTIwc3R5bGUlMjBMYWdvcyUyMHlvdXRoJTIwZmFzaGlvbiUyMHRyZW5keSUyMHVyYmFufGVufDF8fHx8MTc3MzgxMDQ2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  artisan: "https://images.unsplash.com/photo-1637997840847-5e385c00a1a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYXJ0aXNhbiUyMGx1eHVyeSUyMGhhbmRjcmFmdCUyMHRleHRpbGUlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzM4MTA0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glamour: "https://images.unsplash.com/photo-1770777351893-4a71409517a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW9kZWwlMjBoYXV0ZSUyMGNvdXR1cmUlMjBnbGFtb3VyJTIwcG9ydHJhaXQlMjBzdHVkaW98ZW58MXx8fHwxNzczODEwNDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  reading: "https://images.unsplash.com/photo-1707222636984-e31164031ffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjByZWFkaW5nJTIwbWFnYXppbmUlMjBjb2ZmZWUlMjB0YWJsZSUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NzM4MTA0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwamV3ZWxyeSUyMGdvbGQlMjBjcmFmdHNtYW5zaGlwJTIwb3JuYW1lbnQlMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzM4MTA0NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ankara: "https://images.unsplash.com/photo-1594737997205-89877cb12185?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwYW5rYXJhJTIwd2F4JTIwcHJpbnQlMjBvdXRmaXQlMjBwaG90b3Nob290JTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzM4MTA0NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

/* ═══════════════════════════════════════════════════════════════
   DATA : Num&eacute;ros du magazine
   ═══════════════════════════════════════════════════════════════ */
const numeros = [
  {
    id: 1, title: "IPPOO N&deg;12 &middot; Sp&eacute;cial &Eacute;t&eacute;", subtitle: "Couleurs &eacute;clatantes &amp; looks de plage entre Dakar et Zanzibar",
    date: "Mars 2026", pages: 84, articles: 22, featured: true, color: "#F97316", image: img.summer,
    sommaire: ["Portfolio : shooting exclusif sur les plages de Zanzibar", "D&eacute;cryptage : les 6 couleurs de l'&eacute;t&eacute; 2026", "Guide : maillots de bain qui subliment toutes les morphologies", "Interview : Amaka Osakwe, fondatrice de Maki Oh"],
    desc: "Ce num&eacute;ro sp&eacute;cial &eacute;t&eacute; vous emm&egrave;ne &agrave; la d&eacute;couverte des tendances les plus chaudes de la saison : couleurs vibrantes, silhouettes fluides, accessoires de plage luxueux et shootings exclusifs r&eacute;alis&eacute;s entre Dakar et Zanzibar.",
  },
  {
    id: 2, title: "IPPOO N&deg;11 &middot; Mode &amp; Musique", subtitle: "Quand les artistes africains dictent le style",
    date: "F&eacute;vrier 2026", pages: 72, articles: 18, color: "#0066FF", image: img.music,
    sommaire: ["Cover story : Tems, l'ic&ocirc;ne mode de l'Afrobeats", "Les looks les plus m&eacute;morables des concerts africains", "Streetwear &amp; sons : la mode n&eacute;e dans les studios", "Shopping : pi&egrave;ces inspir&eacute;es des clips du moment"],
    desc: "La musique africaine ne se contente plus de faire danser le monde : elle habille une g&eacute;n&eacute;ration. D&eacute;couvrez comment les artistes transforment la sc&egrave;ne en podium.",
  },
  {
    id: 3, title: "IPPOO N&deg;10 &middot; Mariages", subtitle: "Guide complet de la saison des mariages africains",
    date: "Janvier 2026", pages: 96, articles: 28, color: "#D4568A", image: img.wedding,
    sommaire: ["Dossier : les traditions nuptiales de 12 pays africains", "Les robes de mari&eacute;e qui marquent 2026", "Invit&eacute;es : 30 looks pour briller sans voler la vedette", "Beaut&eacute; : maquillage et coiffure de c&eacute;r&eacute;monie"],
    desc: "Le num&eacute;ro le plus complet jamais consacr&eacute; aux mariages africains. Traditions, tenues de c&eacute;r&eacute;monie, beaut&eacute; nuptiale et s&eacute;lections shopping pour toutes les invit&eacute;es.",
  },
  {
    id: 4, title: "IPPOO N&deg;9 &middot; Beaut&eacute; Naturelle", subtitle: "Cosm&eacute;tiques africains nouvelle g&eacute;n&eacute;ration",
    date: "D&eacute;cembre 2025", pages: 68, articles: 16, color: "#10B981", image: img.beauty,
    sommaire: ["Enqu&ecirc;te : la r&eacute;volution des soins au karit&eacute; et baobab", "Routine beaut&eacute; pour peaux noires et m&eacute;tiss&eacute;es", "Portrait : 8 marques cosm&eacute;tiques africaines &agrave; conna&icirc;tre", "Cheveux naturels : les coiffures protectrices tendance"],
    desc: "Les ingr&eacute;dients ancestraux rencontrent la formulation moderne. Un num&eacute;ro d&eacute;di&eacute; &agrave; la beaut&eacute; qui respecte et c&eacute;l&egrave;bre la peau noire.",
  },
  {
    id: 5, title: "IPPOO N&deg;8 &middot; Street Style", subtitle: "Les looks capt&eacute;s &agrave; Dakar, Lagos et Nairobi",
    date: "Novembre 2025", pages: 76, articles: 20, color: "#B86B5A", image: img.street,
    sommaire: ["Reportage photo : 100 looks de rue &agrave; travers l'Afrique", "Les quartiers les plus fashion du continent", "Gen Z : comment la jeunesse africaine r&eacute;invente le style", "Vintage &amp; friperie : les trouver, les porter, les assumer"],
    desc: "La rue comme podium. Des rues anim&eacute;es de Lagos aux march&eacute;s de Dakar, les looks les plus inspir&eacute;s du continent captur&eacute;s par nos photographes.",
  },
  {
    id: 6, title: "IPPOO N&deg;7 &middot; Luxe Artisanal", subtitle: "Le savoir-faire africain dans le pr&ecirc;t &agrave; porter de luxe",
    date: "Octobre 2025", pages: 88, articles: 24, color: "#C9A84C", image: img.artisan,
    sommaire: ["Dossier : l'artisanat africain &agrave; la conqu&ecirc;te du luxe mondial", "Visite d'ateliers : tisserands, teinturiers, orf&egrave;vres", "Les pi&egrave;ces artisanales qui valent l'investissement", "Interview : Pathé'O, le tailleur des pr&eacute;sidents"],
    desc: "Un num&eacute;ro qui c&eacute;l&egrave;bre les mains derri&egrave;re la mode. Tisserands, teinturiers, brodeurs et orf&egrave;vres dont le savoir-faire ancestral nourrit le luxe de demain.",
  },
  {
    id: 7, title: "IPPOO N&deg;6 &middot; Accessoires", subtitle: "Bijoux, sacs et chaussures qui signent une pr&eacute;sence",
    date: "Septembre 2025", pages: 64, articles: 14, color: "#9333EA", image: img.jewelry,
    sommaire: ["Les bijoux africains qui font le tour du monde", "Guide : choisir son sac en cuir artisanal", "Portfolio : l'orf&egrave;vrerie en or du continent", "Tendance : les sandales orf&eacute;vr&eacute;es de la saison"],
    desc: "L'accessoire fait le look. D&eacute;couvrez les cr&eacute;ateurs qui transforment l'or, le cuir et les perles en pi&egrave;ces de caract&egrave;re.",
  },
  {
    id: 8, title: "IPPOO N&deg;5 &middot; Ankara Forever", subtitle: "L'imprim&eacute; wax dans tous ses &eacute;tats",
    date: "Ao&ucirc;t 2025", pages: 80, articles: 21, color: "#EF4444", image: img.ankara,
    sommaire: ["Histoire : du Holland&nbsp;Wax au cr&eacute;ateur contemporain", "50 fa&ccedil;ons de porter l'ankara en 2025", "Customisation : transformer un coupon en pi&egrave;ce unique", "Les designers qui r&eacute;inventent le wax"],
    desc: "Le tissu le plus embl&eacute;matique de la mode africaine sous toutes ses coutures. Histoire, tendances, looks et cr&eacute;ateurs qui le r&eacute;inventent chaque saison.",
  },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Rubriques r&eacute;currentes
   ═══════════════════════════════════════════════════════════════ */
const rubriques = [
  { name: "&Eacute;dito du mois", icon: BookOpen, desc: "Le point de vue de la r&eacute;daction sur les tendances actuelles et les mouvements qui fa&ccedil;onnent la mode africaine." },
  { name: "Portfolio Mode", icon: Camera, desc: "Shooting &eacute;ditorial exclusif avec les talents du continent. Direction artistique sign&eacute;e IPPOO." },
  { name: "D&eacute;cryptage", icon: TrendingUp, desc: "Analyses approfondies des tendances, des march&eacute;s et des cultures qui influencent la mode en Afrique." },
  { name: "Interviews", icon: Mic, desc: "Rencontres intimes avec les cr&eacute;ateurs, stylistes, mannequins et entrepreneures qui font la mode africaine." },
  { name: "Shopping Pages", icon: ShoppingBag, desc: "S&eacute;lections produits curat&eacute;es par la r&eacute;daction. Pi&egrave;ces coup de coeur class&eacute;es par budget et style." },
  { name: "Courrier des lectrices", icon: Mail, desc: "Vos questions style, beaut&eacute; et garde-robe, nos r&eacute;ponses personnalis&eacute;es et illustr&eacute;es." },
  { name: "Beauté &amp; Soins", icon: Sparkles, desc: "Routines, produits et techniques pour une peau &eacute;clatante et des cheveux sublim&eacute;s, adapt&eacute;s aux peaux noires." },
  { name: "Coulisses Cr&eacute;ation", icon: Scissors, desc: "Dans l'atelier des cr&eacute;ateurs. Du croquis au d&eacute;fil&eacute;, les secrets de fabrication de la mode africaine." },
];

/* ═══════════════════════════════════════════════════════════════
   DATA : Articles phares (extraits)
   ═══════════════════════════════════════════════════════════════ */
const articlesFeatured = [
  { id: 1, cat: "Portfolio", title: "Zanzibar Soleil : le shooting exclusif de l'&eacute;t&eacute;", image: img.summer, readTime: "12 min", views: 12400 },
  { id: 2, cat: "Interview", title: "Tems : quand la musique rencontre la couture", image: img.music, readTime: "8 min", views: 9870 },
  { id: 3, cat: "D&eacute;cryptage", title: "Les bijoux africains &agrave; la conqu&ecirc;te du luxe mondial", image: img.jewelry, readTime: "10 min", views: 7650 },
  { id: 4, cat: "Beauté", title: "Routine glow : les secrets des peaux lumineuses", image: img.beauty, readTime: "6 min", views: 11200 },
  { id: 5, cat: "Reportage", title: "Dans l'atelier des tisserands du Ghana", image: img.artisan, readTime: "9 min", views: 6340 },
  { id: 6, cat: "Street Style", title: "100 looks de rue capt&eacute;s &agrave; Lagos", image: img.street, readTime: "7 min", views: 8900 },
];

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export function Magazines() {
  const [selectedNum, setSelectedNum] = React.useState<number | null>(null);

  return (
    <div>
      <EditableSection pageId="magazines" slotId="hero" />
      {/* ─── Breadcrumb ───────────────────────────────────────── */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Magazines</span>
        </div>
      </div>

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="IPPOO Magazine" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(184,107,90,0.1) 0%, transparent 70%)" }} />

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-36 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Magazine</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>8 num&eacute;ros &middot; 163 articles</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              IPPOO Magazine
            </h1>
            <p className="text-white/50 mb-8 max-w-xl" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Le magazine digital qui c&eacute;l&egrave;bre la mode, la beaut&eacute; et la culture africaine. Chaque num&eacute;ro, un regard &eacute;ditorial unique sur les cr&eacute;ateurs et tendances du continent.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 bg-[#B86B5A] text-white px-6 py-3 hover:bg-[#9A5548] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <Download size={14} /> Dernier num&eacute;ro
              </button>
              <button className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                S'abonner <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          DERNIER NUM&Eacute;RO &mdash; Featured
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="relative overflow-hidden" style={{ minHeight: 420 }}>
              <ImageWithFallback src={numeros[0].image} alt="Dernier num&eacute;ro" className="w-full h-full object-cover absolute inset-0" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: numeros[0].color }}>Nouveau</span>
                <span className="px-3 py-1.5 text-white uppercase tracking-[0.1em] bg-[#1A1A1A]/60 backdrop-blur-sm" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: numeros[0].date }} />
              </div>
            </motion.div>

            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Dernier num&eacute;ro</span>
              <h2 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: numeros[0].title }} />
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "16px", fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: numeros[0].subtitle }} />

              <div className="flex items-center gap-4 mb-5 text-[#6B6355]" style={{ fontSize: "12px" }}>
                <span dangerouslySetInnerHTML={{ __html: numeros[0].date }} />
                <span>{numeros[0].pages} pages</span>
                <span>{numeros[0].articles} articles</span>
              </div>

              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "14px", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: numeros[0].desc }} />

              {/* Sommaire */}
              <div className="bg-[#FAFAF8] border border-black/5 p-5 mb-6">
                <span className="text-[#B86B5A] uppercase tracking-[0.15em] flex items-center gap-1.5 mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>
                  <Bookmark size={13} /> Au sommaire
                </span>
                <ul className="m-0 pl-4 space-y-2">
                  {numeros[0].sommaire.map((s, i) => (
                    <li key={i} className="text-[#4A4A4A]" style={{ fontSize: "13px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: s }} />
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <button className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  <Download size={14} /> Lire le num&eacute;ro
                </button>
                <button className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                  S'abonner <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          TOUS LES NUM&Eacute;ROS
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#B86B5A]" />
              <div>
                <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Archives</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Tous les num&eacute;ros</h2>
              </div>
            </div>
            <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>8 &eacute;ditions</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {numeros.slice(1).map((n, i) => (
              <motion.div key={n.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white border border-black/5 overflow-hidden group cursor-pointer hover:shadow-md transition-all"
                onClick={() => setSelectedNum(selectedNum === n.id ? null : n.id)}>
                <div className="h-[220px] overflow-hidden relative">
                  <ImageWithFallback src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="px-2 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: n.color }} dangerouslySetInnerHTML={{ __html: n.date }} />
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="m-0 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: n.title }} />
                  <p className="text-[#6B6355] m-0 mb-3 line-clamp-2" style={{ fontSize: "11px", fontStyle: "italic", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: n.subtitle }} />
                  <div className="flex items-center justify-between text-[#6B6355]" style={{ fontSize: "11px" }}>
                    <span>{n.pages} pages &middot; {n.articles} articles</span>
                    <span className="text-[#B86B5A] flex items-center gap-1" style={{ fontWeight: 700 }}>Lire <ArrowRight size={12} /></span>
                  </div>

                  {/* Sommaire d&eacute;pliable */}
                  {selectedNum === n.id && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 pt-4 border-t border-black/8">
                      <span className="text-[#B86B5A] uppercase tracking-[0.12em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>Au sommaire</span>
                      <ul className="m-0 pl-3 space-y-1">
                        {n.sommaire.map((s, si) => (
                          <li key={si} className="text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: s }} />
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          ARTICLES PHARES
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4568A]" />
              <div>
                <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Best of</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Articles les plus lus</h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Grand article */}
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articlesFeatured[0].image} alt={articlesFeatured[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#D4568A" }} dangerouslySetInnerHTML={{ __html: articlesFeatured[0].cat }} />
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 26px)", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: articlesFeatured[0].title }} />
                  <div className="flex items-center gap-4 text-white/60" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <span className="flex items-center gap-1"><Clock size={11} /> {articlesFeatured[0].readTime}</span>
                    <span className="flex items-center gap-1"><Eye size={11} /> {articlesFeatured[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Liste lat&eacute;rale */}
            <div className="lg:col-span-5 space-y-4">
              {articlesFeatured.slice(1, 4).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group flex gap-4 bg-[#FAFAF8] border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Ligne bottom articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
            {articlesFeatured.slice(4).map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group flex gap-4 bg-[#FAFAF8] border border-black/6 hover:border-black/15 p-4 cursor-pointer transition-all hover:shadow-sm">
                <div className="w-28 h-[90px] shrink-0 overflow-hidden">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: a.cat }} />
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          DANS CHAQUE NUM&Eacute;RO
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Contenu</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>Dans chaque num&eacute;ro</h2>
            <p className="text-white/40 max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              8 rubriques r&eacute;currentes qui structurent chaque &eacute;dition pour une exp&eacute;rience de lecture compl&egrave;te.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {rubriques.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white/5 border border-white/10 p-5 hover:border-[#D4B68A]/30 hover:bg-white/8 transition-all group">
                <div className="w-10 h-10 flex items-center justify-center bg-[#D4B68A]/10 mb-4">
                  <r.icon size={18} className="text-[#D4B68A]" />
                </div>
                <h4 className="text-white m-0 mb-2 group-hover:text-[#D4B68A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }} dangerouslySetInnerHTML={{ __html: r.name }} />
                <p className="text-white/40 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: r.desc }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          &Eacute;DITORIALE IMAGE &mdash; Abonnement
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-0 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[450px]">
            <div className="relative overflow-hidden" style={{ minHeight: 350 }}>
              <ImageWithFallback src={img.reading} alt="Lire IPPOO Magazine" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-14 bg-[#FAFAF8]">
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Abonnement</span>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                Ne manquez aucun num&eacute;ro
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Recevez chaque mois IPPOO Magazine directement dans votre bo&icirc;te mail. &Eacute;ditoriaux exclusifs, portfolios in&eacute;dits, interviews de cr&eacute;ateurs et s&eacute;lections shopping &mdash; le meilleur de la mode africaine dans un format digital premium.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white border border-black/8 p-5 text-center">
                  <span className="text-[#6B6355] uppercase tracking-[0.15em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>Mensuel</span>
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700 }}>5 000</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>FCFA/mois</span>
                  </div>
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Sans engagement</span>
                </div>
                <div className="bg-[#1A1A1A] p-5 text-center relative overflow-hidden">
                  <span className="absolute top-0 right-0 px-2 py-0.5 text-white uppercase tracking-[0.1em]" style={{ fontSize: "7px", fontWeight: 700, backgroundColor: "#EF4444" }}>-17%</span>
                  <span className="text-[#D4B68A] uppercase tracking-[0.15em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>Annuel</span>
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700 }}>48 000</span>
                    <span className="text-white/50" style={{ fontSize: "12px" }}>FCFA/an</span>
                  </div>
                  <span className="text-[#D4B68A]" style={{ fontSize: "11px", fontWeight: 700 }}>2 mois offerts</span>
                </div>
              </div>

              <button className="w-full inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white px-6 py-3.5 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                S'abonner maintenant <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          GALERIE &Eacute;DITORIALE
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Galerie</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>L'univers &eacute;ditorial IPPOO</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[img.glamour, img.summer, img.jewelry, img.ankara, img.artisan, img.street, img.wedding, img.beauty].map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="relative overflow-hidden group cursor-pointer" style={{ aspectRatio: i < 2 || i > 5 ? "3/4" : "1/1" }}>
                <ImageWithFallback src={src} alt={`&Eacute;ditorial ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <Eye size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CTA FINAL
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <BookOpen size={32} className="text-[#B86B5A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            La mode africaine m&eacute;rite un magazine &agrave; la hauteur
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-8 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            IPPOO Magazine c&eacute;l&egrave;bre les cr&eacute;ateurs, les artisans et les talents qui font rayonner la mode africaine dans le monde.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/blog" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Blog <ArrowRight size={14} />
            </Link>
            <Link to="/podcast" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Podcast <ChevronRight size={14} />
            </Link>
            <Link to="/tendances" className="inline-flex items-center gap-2 border border-[#C9A84C] text-[#C9A84C] px-6 py-3 hover:bg-[#C9A84C] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Tendances <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
