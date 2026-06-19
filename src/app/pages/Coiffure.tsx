import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import {
  Clock, Scissors, Heart, Sparkles, Star, Crown, Flower2, Zap, Droplets,
  Shield, Moon, Leaf, ChevronRight, Eye, Play, ArrowRight, Check, Sun
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const ACCENT = "#B86B5A";
const ACCENT2 = "#D4568A";
const GOLD = "#D4B68A";

const img = {
  hero: "https://images.unsplash.com/photo-1728231808086-3b67659b1feb?w=400&q=80",
  updo: "https://images.unsplash.com/photo-1723541104653-5e478f84e687?w=400&q=80",
  cornrows: "https://images.unsplash.com/photo-1701796068999-c27721e036a2?w=400&q=80",
  afro: "https://images.unsplash.com/photo-1672300541447-3f221082e56f?w=400&q=80",
  locs: "https://images.unsplash.com/photo-1580867532901-7e3707f178ce?w=400&q=80",
  salon: "https://images.unsplash.com/photo-1763048208932-cbe149724374?w=400&q=80",
  ponytail: "https://images.unsplash.com/photo-1663582815337-52558dc2f9fd?w=400&q=80",
  shortcut: "https://images.unsplash.com/photo-1761373564177-8505a38c91f2?w=400&q=80",
  haircare: "https://images.unsplash.com/photo-1744040866609-2b8952159e1e?w=400&q=80",
  bantu: "https://images.unsplash.com/photo-1572955304332-bf714bd49add?w=400&q=80",
  turban: "https://images.unsplash.com/photo-1770777353033-e32b07f31a6e?w=400&q=80",
  oilRoutine: "https://images.unsplash.com/photo-1631214565164-dd0b7fba0295?w=400&q=80",
  accessories: "https://images.unsplash.com/photo-1643956740911-62c19a5405f0?w=400&q=80",
  bohoLocs: "https://images.unsplash.com/photo-1640600184159-7d469fa46286?w=400&q=80",
  texture: "https://images.unsplash.com/photo-1588527962980-72746d95973e?w=400&q=80",
  confident: "https://images.unsplash.com/photo-1772987133863-62068d726d48?w=400&q=80",
};

/* ── SECTION 1 : Coiffures du quotidien ── */
const dailyStyles = [
  { name: "Brushing souple", desc: "Volume naturel et mouvement l\u00e9ger, id\u00e9al pour un look d\u00e9contract\u00e9 mais soign\u00e9. S\u00e8che-cheveux et brosse ronde suffisent.", time: "15 min", image: img.updo },
  { name: "Wavy naturel", desc: "Ondulations d\u00e9finies sans chaleur gr\u00e2ce aux tresses ou aux flexi-rods pos\u00e9es la veille.", time: "10 min", image: img.texture },
  { name: "Queue de cheval basse polie", desc: "Un classique sophistiqu\u00e9 : gel pour le baby hair, \u00e9lastique satin, finition brillante.", time: "8 min", image: img.ponytail },
  { name: "Chignon flou ma\u00eetris\u00e9", desc: "Quelques m\u00e8ches lib\u00e9r\u00e9es autour du visage pour un effet effortless et \u00e9l\u00e9gant.", time: "10 min", image: img.confident },
  { name: "Bun plaqu\u00e9", desc: "Liss\u00e9 et net, parfait pour le bureau ou les journ\u00e9es charg\u00e9es. Tenue impeccable toute la journ\u00e9e.", time: "7 min", image: img.shortcut },
  { name: "Demi-attache \u00e9l\u00e9gante", desc: "Moiti\u00e9 attach\u00e9e, moiti\u00e9 libre : un \u00e9quilibre parfait entre pratique et f\u00e9minin.", time: "5 min", image: img.accessories },
  { name: "Tresses simples", desc: "Deux ou trois tresses coll\u00e9es, rapides et protectrices, qui tiennent plusieurs jours.", time: "20 min", image: img.cornrows },
  { name: "Bantu knots", desc: "Coiffure protectrice iconique : noeuds sculpt\u00e9s qui donnent de belles boucles une fois d\u00e9faits.", time: "25 min", image: img.bantu },
];

/* ── SECTION 2 : Coupes et formes ── */
const cuts = [
  { name: "Carr\u00e9 structur\u00e9", desc: "Net et graphique, il encadre le visage et donne du caract\u00e8re. Id\u00e9al pour les m\u00e2choires anguleuses.", image: img.shortcut, tag: "Tendance" },
  { name: "Carr\u00e9 long", desc: "Plus de mouvement, moins d'entretien. Il allonge le cou et apporte de la douceur au visage.", image: img.confident, tag: "Classique" },
  { name: "Longueurs d\u00e9grad\u00e9es", desc: "Du volume aux racines, de la l\u00e9g\u00e8ret\u00e9 aux pointes. Une coupe qui s'adapte \u00e0 toutes les textures.", image: img.updo, tag: "Polyvalent" },
  { name: "Frange et m\u00e8che rideau", desc: "Encadrent le front, adoucissent les traits et cr\u00e9ent un effet jeune et moderne.", image: img.ponytail, tag: "Moderne" },
  { name: "Coupe courte audacieuse", desc: "TWA, pixie cut ou buzz cut : un statement de confiance qui met en valeur les traits.", image: img.shortcut, tag: "Bold" },
  { name: "Coupe floue texturis\u00e9e", desc: "Effet effortless avec du volume et du mouvement. Naturellement chic au quotidien.", image: img.texture, tag: "Naturel" },
];

/* ── SECTION 3 : Couleur et éclat ── */
const colorTips = [
  { title: "Nuances chaudes", desc: "Caramel, miel, cuivr\u00e9 : des reflets qui illuminent les peaux fonc\u00e9es et r\u00e9chauffent le teint.", icon: Sun, color: "#F59E0B" },
  { title: "Reflets dor\u00e9s", desc: "Balayage subtil sur cheveux noirs pour une brillance saisissante au soleil.", icon: Sparkles, color: GOLD },
  { title: "Rouge profond", desc: "Bordeaux, acajou, auburn : des teintes riches qui ajoutent de la dimension.", icon: Heart, color: "#DC2626" },
  { title: "Entretien couleur", desc: "Masques pigment\u00e9s, eau de rin\u00e7age fra\u00eeche et protection UV pour garder l'\u00e9clat.", icon: Shield, color: "#10B981" },
];

/* ── SECTION 4 : Coiffures d'événements ── */
const eventStyles = [
  { name: "Chignon bas sculpt\u00e9", desc: "Parfait pour les mariages et c\u00e9r\u00e9monies, il d\u00e9gage la nuque et met en valeur les boucles d'oreilles.", image: img.updo, occasion: "Mariage" },
  { name: "Waves glamour", desc: "Ondulations Hollywood revisit\u00e9es, pos\u00e9es au fer large pour un tomb\u00e9 impeccable et photog\u00e9nique.", image: img.confident, occasion: "Soir\u00e9e" },
  { name: "Tresses orn\u00e9es", desc: "Box braids ou cornrows agr\u00e9ment\u00e9s de perles, fils dor\u00e9s ou bijoux capillaires.", image: img.cornrows, occasion: "C\u00e9r\u00e9monie" },
  { name: "Faux locs boh\u00e8mes", desc: "Longueur et volume spectaculaires, avec des m\u00e8ches ondul\u00e9es pour un look libre et sophistiqu\u00e9.", image: img.bohoLocs, occasion: "Festival" },
  { name: "Afro sculpt\u00e9", desc: "Volume ma\u00eetris\u00e9 et d\u00e9fini, accessoiris\u00e9 d'un peigne dor\u00e9 ou d'un headband pr\u00e9cieux.", image: img.afro, occasion: "Gala" },
  { name: "Cheveux l\u00e2ch\u00e9s sophistiqu\u00e9s", desc: "Finition glossy, volume aux racines, pointes parfaites. L'\u00e9l\u00e9gance du naturel magnifi\u00e9.", image: img.texture, occasion: "Rendez-vous" },
];

/* ── SECTION 5 : Soin et santé du cheveu ── */
const careRoutines = [
  { step: "01", title: "Lavage", desc: "Shampoing doux sans sulfate, massage du cuir chevelu en mouvements circulaires. Espacer les lavages selon la texture.", icon: Droplets },
  { step: "02", title: "Hydratation", desc: "M\u00e9thode LOC (Liquid, Oil, Cream) pour sceller l'hydratation. Utiliser de l'eau, une huile l\u00e9g\u00e8re puis une cr\u00e8me.", icon: Flower2 },
  { step: "03", title: "Nutrition", desc: "Masques \u00e0 l'avocat, au karit\u00e9 ou au baobab. Laisser poser 30 min sous chaleur douce pour une p\u00e9n\u00e9tration profonde.", icon: Leaf },
  { step: "04", title: "Protection", desc: "S\u00e9rum thermique avant tout outil chauffant. Bonnet en satin la nuit. Tresses pas trop serr\u00e9es sur la ligne frontale.", icon: Shield },
  { step: "05", title: "D\u00e9m\u00ealage", desc: "Toujours sur cheveux humides et avec un apr\u00e8s-shampoing. Commencer par les pointes, remonter vers les racines.", icon: Scissors },
  { step: "06", title: "Coupe r\u00e9guli\u00e8re", desc: "Toutes les 8 \u00e0 12 semaines, couper les pointes pour \u00e9liminer les fourches et favoriser une pousse saine.", icon: Star },
];

const productGuides = [
  { name: "Shampoings", desc: "Sans sulfate, enrichis en prot\u00e9ines de soie ou en huile de coco pour nettoyer sans agresser.", image: img.haircare },
  { name: "Huiles capillaires", desc: "Ricin, jojoba, argan, baobab : choisir selon la porosit\u00e9 du cheveu et le r\u00e9sultat souhait\u00e9.", image: img.oilRoutine },
  { name: "Leave-in & cr\u00e8mes", desc: "Formules l\u00e9g\u00e8res pour d\u00e9finir les boucles et contr\u00f4ler les frisottis sans alourdir.", image: img.bantu },
  { name: "Outils & accessoires", desc: "Peigne \u00e0 dents larges, brosse en poils de sanglier, diffuseur, pinces et bonnets satin.", image: img.salon },
];

/* ── Astuces express ── */
const quickTips = [
  "Rafra\u00eechir une coiffure entre deux lavages avec un spray eau + leave-in",
  "G\u00e9rer les frisottis avec un s\u00e9rum anti-humidit\u00e9 appliqu\u00e9 sur cheveux secs",
  "Donner du volume aux racines en s\u00e9chant t\u00eate en bas quelques minutes",
  "Garder des longueurs nettes en dormant avec un foulard en soie",
  "Cr\u00e9er de la texture la veille avec des tresses ou des vanilles pour le lendemain",
  "Utiliser du miel comme humectant naturel dans les masques maison",
  "L'huile de ricin noire jama\u00efcaine stimule la pousse et renforce la fibre",
  "Ne jamais tresser trop serr\u00e9 : la ligne capillaire est fragile et irremplacable",
];

/* ── Articles ── */
const articles = [
  { id: 1, cat: "TENDANCE", title: "Les 10 coiffures qui vont marquer 2026", excerpt: "De la knotless braid au butterfly loc, les styles qui dominent les r\u00e9seaux sociaux et les salons.", readTime: "7 min", date: "16 Mars 2026", image: img.cornrows },
  { id: 2, cat: "SOIN", title: "Routine capillaire compl\u00e8te pour cheveux cr\u00e9pus", excerpt: "Du lavage au coiffage : chaque \u00e9tape d\u00e9taill\u00e9e pour des cheveux hydrat\u00e9s, forts et brillants.", readTime: "9 min", date: "14 Mars 2026", image: img.oilRoutine },
  { id: 3, cat: "TUTORIEL", title: "R\u00e9ussir ses twist-out : le guide ultime", excerpt: "Taille des sections, produits, temps de s\u00e9chage. Tous les secrets pour une d\u00e9finition parfaite.", readTime: "8 min", date: "12 Mars 2026", image: img.afro },
  { id: 4, cat: "HISTOIRE", title: "La signification culturelle des tresses africaines", excerpt: "Statut social, ethnie, \u00e2ge : quand la coiffure est un langage \u00e0 part enti\u00e8re.", readTime: "10 min", date: "10 Mars 2026", image: img.hero },
  { id: 5, cat: "GUIDE", title: "Choisir sa coupe selon la forme de son visage", excerpt: "Ovale, rond, carr\u00e9, c\u0153ur : les r\u00e8gles d'or pour trouver la coupe qui met en valeur.", readTime: "6 min", date: "8 Mars 2026", image: img.shortcut },
  { id: 6, cat: "PRODUIT", title: "Les 8 huiles indispensables pour cheveux naturels", excerpt: "Ricin, jojoba, argan, baobab, coco, avocat, p\u00e9pin de raisin, amande douce.", readTime: "5 min", date: "6 Mars 2026", image: img.haircare },
];

/* ── Galerie inspiration ── */
const gallery = [
  { image: img.hero, label: "Tresses naturelles" },
  { image: img.afro, label: "Afro glorieux" },
  { image: img.cornrows, label: "Cornrows cr\u00e9atifs" },
  { image: img.locs, label: "Locs \u00e9l\u00e9gantes" },
  { image: img.bohoLocs, label: "Boho locs" },
  { image: img.ponytail, label: "Queue de cheval" },
  { image: img.bantu, label: "Bantu knots" },
  { image: img.updo, label: "Chignon haut" },
  { image: img.turban, label: "Turban chic" },
  { image: img.accessories, label: "Accessoires dor\u00e9s" },
  { image: img.texture, label: "Texture naturelle" },
  { image: img.confident, label: "Confiance & beaut\u00e9" },
];

function SectionHeader({ tag, title, subtitle }: { tag: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10 lg:mb-14">
      <EditableSection pageId="coiffure" slotId="hero" />
      <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}>{tag}</span>
      <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 40px)", lineHeight: 1.15 }}>{title}</h2>
      {subtitle && <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14px", lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

export function Coiffure() {
  const [activeTab, setActiveTab] = React.useState(0);
  const tabs = ["Quotidien", "Coupes", "Couleur", "&Eacute;v&eacute;nements", "Soins"];

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span><span className="text-[#1A1A1A]">Coiffure</span>
        </div>
      </div>

      {/* ══════ HERO ══════ */}
      <section className="relative overflow-hidden" style={{ minHeight: "70vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Coiffure africaine" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16 lg:pb-20" style={{ minHeight: "70vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700, color: GOLD }}>Rubrique Coiffure</span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 60px)", lineHeight: 1.08 }}>
              La beaut&eacute; des cheveux,<br /><span style={{ color: GOLD }}>prolongement du style</span>
            </h1>
            <p className="text-white/75 max-w-lg mb-8" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Id&eacute;es de coiffures rapides, coupes qui valorisent le visage, routines de soins adapt&eacute;es &agrave; chaque texture, et inspirations pour chaque occasion. Tout pour une chevelure brillante, souple et facile &agrave; coiffer.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Coiffures du quotidien", "Coupes & formes", "Soins capillaires"].map((t, i) => (
                <span key={i} className="px-4 py-2 border border-white/25 text-white/90 hover:bg-white/10 transition-colors cursor-pointer" style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em" }}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════ NAVIGATION TABS ══════ */}
      <div className="sticky top-0 z-30 bg-white border-b border-black/8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex gap-0 overflow-x-auto">
          {["Quotidien", "Coupes", "Couleur", "\u00c9v\u00e9nements", "Soins"].map((tab, i) => (
            <button key={i} onClick={() => setActiveTab(i)} className={`px-5 py-3.5 whitespace-nowrap border-b-2 transition-all ${activeTab === i ? "border-[#B86B5A] text-[#1A1A1A]" : "border-transparent text-[#6B6355] hover:text-[#1A1A1A]"}`} style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em" }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ══════ GALERIE INSPIRATION ══════ */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="Inspiration" title="Galerie de styles" subtitle="Une s\u00e9lection de coiffures modernes qui c\u00e9l&egrave;brent la beaut\u00e9 capillaire africaine dans toute sa diversit\u00e9." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
            {gallery.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="group relative overflow-hidden cursor-pointer" style={{ aspectRatio: i % 3 === 0 ? "3/4" : "1/1" }}>
                <ImageWithFallback src={item.image} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white" style={{ fontSize: "12px", fontWeight: 700 }}>{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ COIFFURES DU QUOTIDIEN ══════ */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="Au quotidien" title="Coiffures rapides & chic" subtitle="Des inspirations qui tiennent toute la journ&eacute;e, avec peu de mat&eacute;riel et un rendu toujours soign&eacute;." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dailyStyles.map((style, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={style.image} alt={style.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-white/90 px-2.5 py-1 flex items-center gap-1">
                    <Clock size={10} className="text-[#6B6355]" />
                    <span className="text-[#1A1A1A]" style={{ fontSize: "10px", fontWeight: 700 }}>{style.time}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{style.name}</h4>
                  </div>
                </div>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{style.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Astuces express entre deux lavages ── */}
      <section className="py-12 lg:py-16 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700, color: GOLD }}>Astuces express</span>
              <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
                Gestes malins pour une chevelure impeccable
              </h2>
              <div className="space-y-3">
                {quickTips.map((tip, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: ACCENT }}>
                      <Check size={10} className="text-white" />
                    </div>
                    <p className="text-white/75 m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{tip}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback src={img.salon} alt="Salon de coiffure africain" className="w-full object-cover" style={{ aspectRatio: "4/5" }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════ COUPES ET FORMES ══════ */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="Coupes & Formes" title="Trouver la coupe id&eacute;ale" subtitle="Comment une coupe influence les proportions du visage, cr&eacute;e du volume ou adoucit les traits. Des rep&egrave;res clairs pour parler &agrave; son coiffeur." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cuts.map((cut, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group bg-white border border-black/6 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={cut.image} alt={cut.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: ACCENT }}>{cut.tag}</span>
                </div>
                <div className="p-5">
                  <h4 className="text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{cut.name}</h4>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{cut.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ COULEUR ET ÉCLAT ══════ */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <ImageWithFallback src={img.bohoLocs} alt="Couleur cheveux africaine" className="w-full object-cover" style={{ aspectRatio: "3/4" }} />
            </div>
            <div>
              <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}>Couleur & &eacute;clat</span>
              <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
                Nuances, reflets et entretien
              </h2>
              <p className="text-[#6B6355] mb-8" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                La couleur est un prolongement de la palette vestimentaire. Choisir des nuances coh&eacute;rentes avec le maquillage et la garde-robe pour un r&eacute;sultat harmonieux.
              </p>
              <div className="space-y-5">
                {colorTips.map((tip, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex gap-4 items-start">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 border border-black/8">
                      <tip.icon size={18} style={{ color: tip.color }} />
                    </div>
                    <div>
                      <h4 className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{tip.title}</h4>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{tip.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ COIFFURES D'ÉVÉNEMENTS ══════ */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="&Eacute;v&eacute;nements" title="Coiffures de c&eacute;r&eacute;monie" subtitle="Des looks qui tiennent toute la soir&eacute;e, subliment une tenue et captent la lumi&egrave;re des photos." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {eventStyles.map((style, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group cursor-pointer">
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={style.image} alt={style.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 uppercase tracking-[0.12em] text-white" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "rgba(212,182,138,0.85)" }}>{style.occasion}</span>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h4 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{style.name}</h4>
                    <p className="text-white/75 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{style.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ FEATURED : IMAGE PLEIN ÉCRAN ══════ */}
      <section className="relative" style={{ height: "50vh", minHeight: "350px" }}>
        <ImageWithFallback src={img.turban} alt="Turban africain" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-lg">
              <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700, color: GOLD }}>L'art du headwrap</span>
              <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 40px)", lineHeight: 1.1 }}>
                Le turban, accessoire roi
              </h2>
              <p className="text-white/70 mb-0" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                Pr&eacute;parer une base coiff&eacute;e, choisir un tissu wax ou satin, et ma&icirc;triser les techniques de nouage pour un look &eacute;l&eacute;gant en 3 minutes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ SOINS & SANTÉ DU CHEVEU ══════ */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="Soins capillaires" title="Routine sant&eacute; du cheveu" subtitle="Une chevelure brillante et souple commence par une routine coh&eacute;rente, adapt&eacute;e &agrave; la porosit&eacute;, la densit&eacute; et la texture." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {careRoutines.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-[#FAF8F5] border border-black/5 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700 }}>{step.step}</span>
                  <step.icon size={18} style={{ color: ACCENT }} />
                </div>
                <h4 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }}>{step.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Guides produits */}
          <div className="mb-4">
            <span className="uppercase tracking-[0.25em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700, color: ACCENT }}>Guide produits</span>
            <h3 className="text-[#1A1A1A] mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>
              Construire sa routine capillaire
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {productGuides.map((guide, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "1/1" }}>
                  <ImageWithFallback src={guide.image} alt={guide.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700 }}>{guide.name}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{guide.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ ARTICLES & TUTORIELS ══════ */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeader tag="Articles & tutoriels" title="Lire, apprendre, appliquer" subtitle="Tendances, guides pas &agrave; pas, histoire culturelle et s&eacute;lections produits pour enrichir sa pratique." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group cursor-pointer bg-white border border-black/5 overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 text-white uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: ACCENT2 }}>{a.cat}</span>
                </div>
                <div className="p-5">
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.4 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px", lineHeight: 1.6 }}>{a.excerpt}</p>
                  <div className="flex items-center justify-between text-[#6B6355]" style={{ fontSize: "11px" }}>
                    <div className="flex items-center gap-1.5"><Clock size={11} /><span>{a.readTime}</span></div>
                    <span>{a.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ SHOPPING ══════ */}
      <StripCTA
        text="Produits capillaires naturels, accessoires coiffure et outils professionnels"
        buttonText="Voir la boutique"
        buttonLink="/marketplace"
        variant="dark"
      />

      <ShopCatalogSection shopSlug="coiffure" />

      <BannerCTA
        variant="gradient"
        title="R&eacute;servez votre coiffure en ligne"
        subtitle="Tresses, locks, coupe afro et coiffures de c&eacute;r&eacute;monie &mdash; trouvez votre coiffeuse et r&eacute;servez en quelques clics."
        buttonText="Prendre rendez-vous"
        buttonLink="/conseil-personnalise"
        secondaryText="Voir les salons"
        secondaryLink="/boutiques"
      />
    </div>
  );
}