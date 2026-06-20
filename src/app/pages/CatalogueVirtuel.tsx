import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { Play, Eye, RotateCcw, Maximize2, Layers, Sparkles, ScanLine, Move3d, Camera, ChevronRight, ArrowRight,
  User, Ruler, Activity, Heart, Target, Palette, SlidersHorizontal, ShoppingBag, Bell, MessageCircle, BarChart3,
  Shield, BookOpen, Lightbulb, Shirt, CheckCircle, ChevronDown, History, Zap, Crown
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { VirtualFitting } from "../components/VirtualFitting";
import { EditableSection } from "../components/cms/EditableSection";

const IMG = {
  hero: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbW9kZWwlMjBmYXNoaW9uJTIwcnVud2F5JTIwd2Fsa2luZyUyMG1vdmVtZW50fGVufDF8fHx8MTc3NDExMDc1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  flow: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBmYWJyaWMlMjBmbG93aW5nfGVufDF8fHx8MTc3NDExMDc1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  texture: "https://images.unsplash.com/photo-1652385748879-cd7a0cdf466c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHRleHRpbGUlMjBjbG9zZSUyMHVwJTIwZGV0YWlsJTIwd2F4fGVufDF8fHx8MTc3NDExMDc1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  studio: "https://images.unsplash.com/photo-1704208316515-a32f81e373ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1vZGVsJTIwc3R1ZGlvJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDExMDc1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  urban: "https://images.unsplash.com/photo-1771771425345-ea40b23e8220?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb250ZW1wb3JhcnklMjBmYXNoaW9uJTIwc3R5bGUlMjB1cmJhbnxlbnwxfHx8fDE3NzQxMTA3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  silhouette: "https://images.unsplash.com/photo-1673447067622-bbc8a34e2c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbW9kZWwlMjBzaWxob3VldHRlJTIwZWxlZ2FudCUyMGJhY2tsaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDExMDc1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fabric: "https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFicmljJTIwdGV4dHVyZSUyMHBhdHRlcm4lMjBjb2xvcmZ1bCUyMGNsb3NlfGVufDF8fHx8MTc3NDExMDc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wind: "https://images.unsplash.com/photo-1769434059260-d0ceb9b0c677?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwZmxvd2luZyUyMGRyZXNzJTIwd2luZCUyMG1vdmVtZW50JTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzQxMTA3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  suit: "https://images.unsplash.com/photo-1641420874283-533c62fdf53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwZmFzaGlvbiUyMHN1aXQlMjBlbGVnYW50JTIwbW9kZXJufGVufDF8fHx8MTc3NDExMDc1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  couple: "https://images.unsplash.com/photo-1763346757081-6db3e7f324cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHN0eWxpc2h8ZW58MXx8fHwxNzc0MTEwNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dramatic: "https://images.unsplash.com/photo-1629437030682-543be0bbc54d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbW9kZWwlMjBwb3NlJTIwZHJhbWF0aWMlMjBsaWdodGluZyUyMHN0dWRpb3xlbnwxfHx8fDE3NzQxMTA3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  headwrap: "https://images.unsplash.com/photo-1723922967943-9d9fe2da5afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGZhc2hpb24lMjBjb2xvcmZ1bCUyMGJvbGR8ZW58MXx8fHwxNzc0MTEwNzYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  garden: "https://images.unsplash.com/photo-1636351738727-32d439bef6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBkcmVzcyUyMGdhcmRlbiUyMG5hdHVyYWwlMjBsaWdodCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDExMDc2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  embroidery: "https://images.unsplash.com/photo-1707327026373-fbdd3628c600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZHJlc3MlMjBlbWJyb2lkZXJ5JTIwZGV0YWlsJTIwZ29sZGVuJTIwdGhyZWFkfGVufDF8fHx8MTc3NDExMDc2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  red: "https://images.unsplash.com/photo-1534585303565-6d632b1e13d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjByZWQlMjBkcmVzcyUyMGNvbmZpZGVudCUyMHBvc2V8ZW58MXx8fHwxNzc0MTEwNzY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  backstage: "https://images.unsplash.com/photo-1590670796065-5c2469672e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBiYWNrc3RhZ2UlMjBtb2RlbCUyMHByZXBhcmF0aW9ufGVufDF8fHx8MTc3NDExMDc2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const features = [
  { icon: Play, title: "Mini-vidéos de mode", desc: "Des séquences courtes montrant le vêtement en mouvement, son tombé, sa fluidité et son rapport au corps.", color: "#D4523A" },
  { icon: RotateCcw, title: "Vues 360° animées", desc: "Explorez chaque pièce sous tous les angles grâce à des présentations rotatives interactives.", color: "#E8A830" },
  { icon: Maximize2, title: "Zoom texture & finitions", desc: "Approchez-vous au plus près des matières, des coutures, des broderies et des détails de fabrication.", color: "#10B981" },
  { icon: Layers, title: "Mises en situation", desc: "Visualisez les pièces dans différents contextes : cérémonie, quotidien, soirée, extérieur.", color: "#7C3AED" },
  { icon: ScanLine, title: "Comparaison visuelle", desc: "Comparez coupes, couleurs et styles côte à côte pour affiner votre sélection avec précision.", color: "#D4568A" },
  { icon: Move3d, title: "Simulation visuelle", desc: "À terme, associez les pièces à différents profils, morphologies et styles pour mieux vous projeter.", color: "#1A1A1A" },
];

const galleryItems = [
  { image: IMG.flow, label: "Robe drapée en mouvement", tag: "Vidéo", tagColor: "#D4523A" },
  { image: IMG.suit, label: "Costume contemporain africain", tag: "360°", tagColor: "#E8A830" },
  { image: IMG.headwrap, label: "Headwrap coloré audacieux", tag: "Vidéo", tagColor: "#D4523A" },
  { image: IMG.texture, label: "Détail textile wax artisanal", tag: "Zoom", tagColor: "#10B981" },
  { image: IMG.dramatic, label: "Pose éditoriale dramatique", tag: "Vidéo", tagColor: "#D4523A" },
  { image: IMG.embroidery, label: "Broderie fil doré sur tissu", tag: "Zoom", tagColor: "#10B981" },
  { image: IMG.wind, label: "Robe fluide en extérieur", tag: "Vidéo", tagColor: "#D4523A" },
  { image: IMG.red, label: "Look rouge confiance", tag: "Mise en situation", tagColor: "#7C3AED" },
  { image: IMG.couple, label: "Duo fashion éditorial", tag: "Vidéo", tagColor: "#D4523A" },
  { image: IMG.garden, label: "Mise en scène naturelle", tag: "Mise en situation", tagColor: "#7C3AED" },
  { image: IMG.studio, label: "Portrait studio éditorial", tag: "360°", tagColor: "#E8A830" },
  { image: IMG.fabric, label: "Motifs et couleurs wax", tag: "Zoom", tagColor: "#10B981" },
];

export function CatalogueVirtuel() {
  const [activeFilter, setActiveFilter] = React.useState("Tous");
  const filters = ["Tous", "Vid\u00e9o", "360\u00b0", "Zoom", "Mise en situation"];

  const filteredItems = activeFilter === "Tous"
    ? galleryItems
    : galleryItems.filter(item => {
        const decoded = new DOMParser().parseFromString(item.tag, "text/html").body.textContent || "";
        return decoded === activeFilter;
      });

  return (
    <div>
      <EditableSection pageId="catalogue-virtuel" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Catalogue virtuel</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "75vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.hero} alt="Catalogue virtuel IPPOO Fashion" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
          {/* Animated play overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 rounded-full border-2 border-white/20 flex items-center justify-center"
            >
              <div className="w-28 h-28 rounded-full border border-white/15 flex items-center justify-center">
                <Play size={32} className="text-white/30 ml-1" />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-20" style={{ minHeight: "75vh" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <span className="text-[#E8A830] uppercase tracking-[0.25em] mb-4 block" style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em" }}>
              Catalogue virtuel
            </span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 1.05 }}>
              Voir, <span className="text-[#E8A830]">imaginer</span>,<br />choisir
            </h1>
            <p className="text-white/70 max-w-xl mb-8" style={{ fontSize: "16px", lineHeight: 1.8 }}>
              Un catalogue vivant pour ressentir les pièces, mieux se projeter et affiner son choix à travers une expérience plus visuelle, plus immersive et plus précise.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4523A] text-white uppercase tracking-[0.15em] hover:bg-[#C04030] transition-colors"
              style={{ fontSize: "12px", fontWeight: 700 }}
            >
              <Eye size={16} />
              Découvrir le catalogue
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#D4523A] uppercase tracking-[0.2em] mb-4 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Expérience immersive
              </span>
              <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", lineHeight: 1.15 }}>
                Le vêtement prend <span className="text-[#D4523A]">vie</span>
              </h2>
              <div className="text-[#6B6355] space-y-4" style={{ fontSize: "14.5px", lineHeight: 1.85 }}>
                <p className="m-0">
                  Notre catalogue virtuel enrichit l'expérience d'achat en donnant au vêtement une présence plus réelle et plus expressive. Grâce à des mini-vidéos, des présentations animées, des mises en situation et des vues détaillées, l'utilisateur peut observer plus finement la coupe, le mouvement, le tombé, la texture et l'effet porté d'une pièce.
                </p>
                <p className="m-0">
                  Cette approche dépasse largement la simple photographie fixe, car elle permet de mieux apprécier la manière dont un vêtement vit, se place sur le corps et dialogue avec une silhouette, un style ou une attitude. Elle apporte davantage d'éléments pour comparer, imaginer, sélectionner et orienter son choix avec plus d'assurance.
                </p>
                
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <div className="overflow-hidden relative group cursor-pointer">
                    <ImageWithFallback src={IMG.flow} alt="Robe en mouvement" className="w-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Play size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="overflow-hidden relative group cursor-pointer">
                    <ImageWithFallback src={IMG.texture} alt="Texture tissu" className="w-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Maximize2 size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3 pt-8">
                  <div className="overflow-hidden relative group cursor-pointer">
                    <ImageWithFallback src={IMG.silhouette} alt="Silhouette mode" className="w-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "4/3" }} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <RotateCcw size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="overflow-hidden relative group cursor-pointer">
                    <ImageWithFallback src={IMG.urban} alt="Mode contemporaine" className="w-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "3/4" }} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Play size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-[#E8A830] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Fonctionnalités
            </span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.15 }}>
              Une expérience qui va au-delà de <span className="text-[#D4523A]">l'image fixe</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Le catalogue propose une lecture plus réaliste des articles, en montrant les vêtements dans le mouvement, dans la matière et dans leur rapport au corps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white p-7 border border-black/5 hover:border-[#E8A830]/30 hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-5 transition-colors"
                    style={{ backgroundColor: f.color + "12" }}>
                    <Icon size={20} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2 group-hover:text-[#D4523A] transition-colors"
                    style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.3 }}
                    dangerouslySetInnerHTML={{ __html: f.title }}
                  />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13.5px", lineHeight: 1.75 }}
                    dangerouslySetInnerHTML={{ __html: f.desc }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Argumentaire visual split */}
      <section className="py-0 bg-[#1A1A1A]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden" style={{ minHeight: "500px" }}>
            <ImageWithFallback src={IMG.backstage} alt="Backstage mode africaine" className="w-full h-full object-cover absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            {/* Floating mini-video indicators */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md px-4 py-3 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-[#D4523A] flex items-center justify-center">
                <Play size={12} className="text-white ml-0.5" />
              </div>
              <div>
                <span className="text-white block" style={{ fontSize: "11px", fontWeight: 700 }}>Mini-vidéo</span>
                <span className="text-white/50" style={{ fontSize: "9px" }}>Défilé en mouvement</span>
              </div>
            </motion.div>
          </div>
          <div className="flex items-center px-8 lg:px-16 py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#E8A830] uppercase tracking-[0.2em] mb-4 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Argument de valeur
              </span>
              <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 36px)", lineHeight: 1.2 }}>
                Rapprocher la découverte numérique d'une expérience <span className="text-[#E8A830]">plus concrète</span>
              </h2>
              <div className="text-white/60 space-y-4" style={{ fontSize: "14px", lineHeight: 1.85 }}>
                <p className="m-0">
                  Le catalogue propose une lecture plus réaliste des articles, en montrant les vêtements dans le mouvement, dans la matière et dans leur rapport au corps.
                </p>
                <p className="m-0">
                  Il améliore la projection avant achat, facilite la comparaison entre plusieurs pièces et devient un outil plus complet pour sélectionner selon le style, la coupe, l'effet visuel et les préférences personnelles.
                </p>
                <p className="m-0">
                  Cette approche donne davantage de profondeur à l'achat en ligne et rapproche la découverte numérique d'une expérience plus concrète.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { num: "360\u00b0", label: "Vues rotatives" },
                  { num: "HD", label: "Zoom texture" },
                  { num: "4K", label: "Mini-vid\u00e9os" },
                ].map((s, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 px-5 py-3 text-center">
                    <span className="text-[#E8A830] block" style={{ fontSize: "20px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{s.num}</span>
                    <span className="text-white/40" style={{ fontSize: "9px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery / Catalogue Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-[#D4523A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Galerie
            </span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 38px)", lineHeight: 1.15 }}>
              Explorez les pièces sous un <span className="text-[#E8A830]">autre angle</span>
            </h2>
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center flex-wrap gap-2 mb-10">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2.5 uppercase tracking-[0.1em] transition-all ${
                  activeFilter === f
                    ? "bg-[#1A1A1A] text-white"
                    : "bg-[#FAF8F5] text-[#6B6355] hover:bg-[#F0ECE6]"
                }`}
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map((item, i) => (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04 }}
                className="relative overflow-hidden group cursor-pointer"
              >
                <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="inline-block px-2.5 py-1 mb-2 text-white uppercase tracking-wider"
                      style={{ fontSize: "8px", fontWeight: 700, backgroundColor: item.tagColor }}
                      dangerouslySetInnerHTML={{ __html: item.tag }}
                    />
                    <h4 className="text-white m-0" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}
                      dangerouslySetInnerHTML={{ __html: item.label }}
                    />
                  </div>
                </div>
                {/* Play / Zoom icon */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.tag.includes("Vid") ? <Play size={14} className="text-white ml-0.5" /> :
                   item.tag.includes("Zoom") ? <Maximize2 size={14} className="text-white" /> :
                   item.tag.includes("360") ? <RotateCcw size={14} className="text-white" /> :
                   <Camera size={14} className="text-white" />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VIRTUAL FITTING INTERACTIVE TOOL ═══ */}
      <VirtualFitting />

      {/* Simulation preview section */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1">
              <div className="grid grid-cols-3 gap-3">
                {[IMG.red, IMG.suit, IMG.headwrap, IMG.garden, IMG.dramatic, IMG.couple].map((src, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="relative overflow-hidden group cursor-pointer"
                  >
                    <ImageWithFallback src={src} alt="Simulation visuelle" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ aspectRatio: "3/4" }} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-[#D4523A]/20 transition-colors" />
                    <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Sparkles size={10} className="text-[#D4523A]" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
              
              <h2 className="text-[#1A1A1A] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3.5vw, 36px)", lineHeight: 1.2 }}>
                Simulation visuelle et <span className="text-[#D4523A]">projection personnalisée</span>
              </h2>
              <p className="text-[#6B6355] mb-6 m-0" style={{ fontSize: "14.5px", lineHeight: 1.85 }}>
                Associez les pièces à différents profils, styles et morphologies pour renforcer votre projection et la qualité de votre expérience de sélection.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Comparer les coupes selon la morphologie",
                  "Visualiser les combinaisons de pièces",
                  "Adapter les suggestions au style personnel",
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#D4523A]/10 flex items-center justify-center mt-0.5 shrink-0">
                      <ChevronRight size={10} className="text-[#D4523A]" />
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "13.5px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: t }} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ MORPHOLOGY PROFILE SECTION ═══ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-[#E8A830] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Profil Morphologique
            </span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.15 }}>
              La mode adaptée à <span className="text-[#D4523A]">votre silhouette</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Enregistrez vos mensurations, définissez votre morphologie et bénéficiez de recommandations vestimentaires parfaitement adaptées à votre silhouette.
            </p>
          </motion.div>

          {/* 10 Feature modules grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Ruler, title: "Espace Mensurations", desc: "Saisie complète : taille, poitrine, taille, hanches, épaules, jambes. Sélection morphologie (A, V, H, O, X). Historique et mise à jour rapide.", color: "#D4523A" },
              { icon: Eye, title: "Assistance guidée", desc: "Tutoriels visuels étape par étape, vidéos explicatives, indications interactives et check-list dynamique pour chaque mesure.", color: "#E8A830" },
              { icon: Target, title: "Recommandation IA", desc: "Tri automatique des vêtements selon votre morphologie. Score de compatibilité, suggestions de coupes idéales et alertes intelligentes.", color: "#10B981" },
              { icon: Heart, title: "Sélections personnalisées", desc: "Page dédiée aux recommandations morphologiques, lookbooks adaptés, filtres &laquo; adapté à ma morphologie &raquo;.", color: "#7C3AED" },
              { icon: Move3d, title: "Ajustement virtuel 3D", desc: "Simulation sur avatar 3D correspondant à votre morphologie. Rotation 360°, comparaison de coupes, essayage virtuel.", color: "#D4568A" },
              { icon: Shield, title: "Confidentialité", desc: "Stockage sécurisé des mensurations. Choix de visibilité (privé, partiel, visible pour styliste). Exportation ou suppression.", color: "#1A1A1A" },
              { icon: Bell, title: "Notifications intelligentes", desc: "Rappels de mise à jour, alertes sur les nouvelles pièces compatibles, conseils saisonniers adaptés (couleurs, coupes, matières).", color: "#D4523A" },
              { icon: BookOpen, title: "Conseils &amp; Éducation", desc: "Articles personnalisés selon la silhouette, vidéos d'experts sur les coupes et couleurs, FAQ tailles et ajustements.", color: "#E8A830" },
              { icon: MessageCircle, title: "Support dynamique", desc: "Chatbot intelligent pour la prise de mesures. Assistance humaine sur demande. Solutions automatisées selon les données morphologiques.", color: "#10B981" },
              { icon: Zap, title: "Fonctionnalités bonus", desc: "Comparateur de tailles entre marques, wishlist intelligente, mode &laquo; shopping rapide &raquo; et programme de fidélité lié au profil.", color: "#7C3AED" },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="bg-[#FAF8F5] p-6 border border-black/5 hover:border-[#E8A830]/30 hover:shadow-md transition-all group cursor-pointer rounded-xl">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: f.color + "12" }}>
                    <Icon size={18} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2 group-hover:text-[#D4523A] transition-colors" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: f.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12.5px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ MORPHOLOGY FORM PREVIEW ═══ */}
      <section className="py-0 bg-[#1A1A1A]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden" style={{ minHeight: "450px" }}>
            <ImageWithFallback src="https://images.unsplash.com/photo-1761370981160-0e111d79ebc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBtZWFzdXJpbmclMjB0YXBlJTIwdGFpbG9yJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzQzMTMwOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="" className="w-full h-full object-cover absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
          </div>
          <div className="flex items-center px-8 lg:px-16 py-16 lg:py-20">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full max-w-md">
              <span className="text-[#E8A830] uppercase tracking-[0.2em] mb-4 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Créer mon profil
              </span>
              <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", lineHeight: 1.2 }}>
                Enregistrez vos <span className="text-[#E8A830]">mensurations</span>
              </h2>
              {/* Mock form */}
              <div className="space-y-3">
                {[
                  { label: "Morphologie", placeholder: "A, V, H, O, X..." },
                  { label: "Taille (cm)", placeholder: "170" },
                  { label: "Tour de poitrine (cm)", placeholder: "90" },
                  { label: "Tour de taille (cm)", placeholder: "75" },
                  { label: "Tour de hanches (cm)", placeholder: "100" },
                ].map((field, i) => (
                  <div key={i}>
                    <label className="block mb-1" style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: field.label }} />
                    <input type="text" placeholder={field.placeholder} className="w-full px-4 py-2.5 rounded-lg bg-white/8 border border-white/10 text-white placeholder-white/25 outline-none focus:border-[#D4523A] transition-colors" style={{ fontSize: "13px" }} />
                  </div>
                ))}
                <button className="w-full mt-3 rounded-lg py-3 text-white transition-opacity hover:opacity-90" style={{ backgroundColor: "#D4523A", fontSize: "13px", fontWeight: 700 }}>
                  Enregistrer mon profil
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ EVOLUTION PERSONNELLE & STYLE ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[#D4523A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Évolution &amp; Style
            </span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 38px)", lineHeight: 1.15 }}>
              La mode comme prolongement de <span className="text-[#E8A830]">l'identité</span>
            </h2>
            <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14.5px", lineHeight: 1.8 }}>
              Les silhouettes évoluent, les styles aussi. IPPOO FASHION s'adapte à vos transitions en reliant l'évolution du corps, le style souhaité et les choix vestimentaires.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { icon: Activity, title: "Évolution personnelle", desc: "Objectifs de silhouette et de style, questionnaire d'orientation, timeline d'évolution avec jalons.", color: "#D4523A" },
              { icon: SlidersHorizontal, title: "Morphologie &amp; Style actuel", desc: "Analyse des mensurations, détection de la morphologie, recommandations de coupes.", color: "#E8A830" },
              { icon: Target, title: "Objectifs &amp; Transformation", desc: "Profil dédié aux objectifs corporels, recommandations pour phases transitoires.", color: "#10B981" },
              { icon: Palette, title: "Style projectif", desc: "Vision board personnel, sélection automatique du style visé, avatar évolutif.", color: "#7C3AED" },
              { icon: BarChart3, title: "Pilotage du style", desc: "Vue synthétique, graphiques d'évolution, historique des looks, suivi des achats.", color: "#D4568A" },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-xl p-5 border border-black/5 text-center hover:shadow-md transition-all cursor-pointer">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: m.color + "12" }}>
                    <Icon size={18} style={{ color: m.color }} />
                  </div>
                  <h4 className="text-[#1A1A1A] mb-1.5" style={{ fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: m.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "11.5px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: m.desc }} />
                </motion.div>
              );
            })}
          </div>

          {/* Additional modules row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-5">
            {[
              { icon: Shirt, title: "Adaptation au mode de vie", desc: "Profession, rythme d'activité, préférences de confort, codes vestimentaires.", color: "#D4523A" },
              { icon: Heart, title: "Bien-être &amp; Nutrition", desc: "Capsules-conseils, mini-guides cohérence corps/style, notifications adaptées.", color: "#E8A830" },
              { icon: Crown, title: "Coaching intelligent", desc: "Chat d'accompagnement mode, coaching stylistique automatique ou humain.", color: "#10B981" },
              { icon: Sparkles, title: "Mode vivante", desc: "Styles évolutifs selon les saisons, tenues adaptées aux moments importants, lookbooks automatiques.", color: "#7C3AED" },
              { icon: Lightbulb, title: "Confiance &amp; Identité", desc: "Définition du ressenti recherché, cartes émotionnelles du style, suggestions identitaires.", color: "#D4568A" },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 + 0.3 }}
                  className="bg-white rounded-xl p-5 border border-black/5 text-center hover:shadow-md transition-all cursor-pointer">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: m.color + "12" }}>
                    <Icon size={18} style={{ color: m.color }} />
                  </div>
                  <h4 className="text-[#1A1A1A] mb-1.5" style={{ fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: m.title }} />
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "11.5px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: m.desc }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.silhouette} alt="Mode africaine" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#E8A830] uppercase tracking-[0.25em] mb-4 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Catalogue virtuel
            </span>
            <h2 className="text-white mb-6 mx-auto" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 44px)", lineHeight: 1.15, maxWidth: "700px" }}>
              Découvrez les pièces sous un <span className="text-[#E8A830]">autre angle</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-10 m-0" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Explorez notre catalogue virtuel et découvrez les pièces sous un autre angle, avec plus de détail, plus de mouvement et plus de possibilités de projection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-10 py-4 bg-[#D4523A] text-white uppercase tracking-[0.15em] hover:bg-[#C04030] transition-colors"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                <Play size={16} />
                Explorer le catalogue
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-10 py-4 border border-white/30 text-white uppercase tracking-[0.15em] hover:bg-white/10 transition-colors"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                <ArrowRight size={16} />
                Voir les collections
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}