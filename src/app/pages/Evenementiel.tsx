import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { ArrowRight, Users, CalendarDays, Palette, Globe, CreditCard, Eye } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const IMG = {
  hero: "https://images.unsplash.com/photo-1663919402880-1b80b17a0270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2VsZWJyYXRpb24lMjBmYW1pbHklMjBkYW5jaW5nJTIwam95JTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzc0MzA2MDAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wedding: "https://images.unsplash.com/photo-1710116308235-b09c9ed4879e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwdHJhZGl0aW9uYWwlMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzQzMDU5OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  matching: "https://images.unsplash.com/photo-1667515400051-d779501d90b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBtYXRjaGluZyUyMEFmcmljYW4lMjBvdXRmaXRzJTIwY2VsZWJyYXRpb24lMjBldmVudHxlbnwxfHx8fDE3NzQzMDYwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  friends: "https://images.unsplash.com/photo-1744972974316-c6a5142da3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tZW4lMjBmcmllbmRzJTIwbGF1Z2hpbmclMjBtYXRjaGluZyUyMG91dGZpdHN8ZW58MXx8fHwxNzc0MzA2MDA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  group: "https://images.unsplash.com/photo-1547496727-11c450fe4e7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMGNlcmVtb255JTIwdHJhZGl0aW9uYWwlMjBhdHRpcmUlMjBncm91cHxlbnwxfHx8fDE3NzQzMDQ5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  weddingGroup: "https://images.unsplash.com/photo-1703883635743-79cc07b2208d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2VkZGluZyUyMGNlbGVicmF0aW9uJTIwZ3JvdXAlMjB0cmFkaXRpb25hbCUyMGF0dGlyZXxlbnwxfHx8fDE3NzQzMzA4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bridesmaids: "https://images.unsplash.com/photo-1630135485071-ecbd06865017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYnJpZGVzbWFpZHMlMjBtYXRjaGluZyUyMG91dGZpdHMlMjBjb2xvcmZ1bCUyMGNlcmVtb255fGVufDF8fHx8MTc3NDMzMDgzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  family: "https://images.unsplash.com/photo-1694286080811-e5e416f4fdb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwY2VsZWJyYXRpb24lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nJTIwZ3JvdXAlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMzA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  table: "https://images.unsplash.com/photo-1763553113332-800519753e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHBsYW5uaW5nJTIwZWxlZ2FudCUyMHRhYmxlJTIwZGVjb3JhdGlvbiUyMGNlcmVtb255fGVufDF8fHx8MTc3NDMzMDgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fabric: "https://images.unsplash.com/photo-1655682614757-a9a33fa45c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMEFmcmljYW4lMjBmYWJyaWMlMjByb2xscyUyMG1hcmtldCUyMGRpc3BsYXl8ZW58MXx8fHwxNzc0MzMwODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  manElegant: "https://images.unsplash.com/photo-1765910083971-aa0e3688be46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBhZ2JhZGElMjBib3Vib3UlMjBlbGVnYW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzExOTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const accent = "#7C3AED";

const features = [
  { icon: Users, title: "Créez votre groupe", desc: "Lancez une commande collective en un clic. Invitez vos proches par lien, gérez les inscriptions, suivez qui a validé.", image: IMG.family },
  { icon: Palette, title: "Harmonisez vos tenues", desc: "Palettes de couleurs, motifs complémentaires et tissus assortis pour un rendu cohérent et élégant.", image: IMG.fabric },
  { icon: CalendarDays, title: "Sur mesure, même en groupe", desc: "Chaque membre personnalise sa pièce : coupe, taille, finitions. Coordonner ne veut pas dire uniformiser.", image: IMG.bridesmaids },
  { icon: Globe, title: "Votre famille est partout ? Nous aussi.", desc: "Paris, Douala, Abidjan... Chacun passe sa commande à distance, avec suivi en temps réel.", image: IMG.weddingGroup },
  { icon: CreditCard, title: "Paiement flexible", desc: "Paiement individuel ou groupé, fractionné si besoin. Suivi des livraisons et historique complet.", image: IMG.table },
  { icon: Eye, title: "Voyez le résultat avant", desc: "Prévisualisez l'ensemble du groupe coordonné. Comparez les options, ajustez les couleurs, validez.", image: IMG.matching },
];

export function Evenementiel() {
  return (
    <div>
      <EditableSection pageId="evenementiel" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Événementiel &amp; Commandes de groupe" }} />
        </div>
      </div>

      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={IMG.hero} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="max-w-2xl">
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: accent }} dangerouslySetInnerHTML={{ __html: "Événementiel" }} />
            <h1 className="text-white mt-5 m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.05 }}>
              <span>Ensemble, c'est </span>
              <span className="text-[#E8A830]">encore plus beau.</span>
            </h1>
            <p className="text-white/55 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Un mariage, un baptême, une remise de diplômes, une fête de famille... Quand votre groupe veut être coordonné, harmonieux et élégant ensemble, IPPOO FASHION rend cela possible." }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/traditions-dot" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                <span dangerouslySetInnerHTML={{ __html: "Traditions &amp; Dot" }} />
                <ArrowRight size={14} />
              </Link>
              <Link to="/mariages" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>Mariages</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ GALERIE IMMERSIVE ══ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "Moments partagés" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "La beauté d'un groupe coordonné" }} />
            <p className="text-[#6B6355] mt-2 max-w-lg mx-auto" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Mariages, baptêmes, galas, fêtes de famille : chaque événement mérite une harmonie vestimentaire parfaite." }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.weddingGroup, label: "Mariage collectif", aspect: "aspect-[3/4]" },
              { src: IMG.bridesmaids, label: "Demoiselles d'honneur", aspect: "aspect-square" },
              { src: IMG.family, label: "Famille unie", aspect: "aspect-[3/4]" },
              { src: IMG.table, label: "Réception élégante", aspect: "aspect-square" },
              { src: IMG.matching, label: "Couple assorti", aspect: "aspect-square" },
              { src: IMG.wedding, label: "Cérémonie traditionnelle", aspect: "aspect-[3/4]" },
              { src: IMG.fabric, label: "Tissus coordonnés", aspect: "aspect-square" },
              { src: IMG.manElegant, label: "Style masculin", aspect: "aspect-[3/4]" },
            ].map((item, i) => (
              <div key={i} className={`relative overflow-hidden ${item.aspect}`}>
                <ImageWithFallback src={item.src} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <span className="text-white" style={{ fontSize: "11px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: item.label }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SLOGAN INTERLUDE ══ */}
      <section style={{ backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <div className="w-12 h-0.5 mx-auto mb-6" style={{ backgroundColor: accent }} />
          <blockquote className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.4, fontStyle: "italic" }} dangerouslySetInnerHTML={{ __html: "&laquo; On a tous vécu ce moment où la moitié du groupe<br/>porte le mauvais tissu.<br/>Avec nous, ces moments appartiennent au passé. &raquo;" }} />
          <p className="mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>IPPOO FASHION</p>
        </div>
      </section>

      {/* ══ FEATURE CARDS avec images ══ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Nos outils</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }} dangerouslySetInnerHTML={{ __html: "Six fonctionnalités pour un événement sans stress" }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-[#FAF8F5] border border-black/5 overflow-hidden">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <ImageWithFallback src={f.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                      <Icon size={18} style={{ color: accent }} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: f.title }} />
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HERO IMAGE MID ══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "360px" }}>
        <ImageWithFallback src={IMG.friends} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center" style={{ minHeight: "360px" }}>
          <div className="max-w-lg">
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: "Votre tribu, votre style,<br/>votre moment." }} />
            <p className="text-white/60 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Imaginez votre groupe de copines, toutes dans des tons assortis, chacune avec une coupe qui met en valeur sa silhouette. Cette image-là, elle n'a pas de prix." }} />
            <Link to="/mariages" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
              <span dangerouslySetInnerHTML={{ __html: "Découvrir Mariages" }} />
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EDITORIAL BLOCKS ══ */}
      <section style={{ backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="mb-8">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "Éditorial" }} />
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              <span>Ensemble, c'est </span>
              <span style={{ color: accent }}>encore plus beau.</span>
            </h2>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.wedding} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Vous préparez un événement et vous voulez que tout le monde soit sublime ? Vous savez à quel point c'est compliqué : envoyer des photos de tissus par WhatsApp, gérer les tailles de chacun, attendre que tout le monde se décide, relancer ceux qui traînent... Avec IPPOO FASHION, vous créez un espace dédié à votre événement." }} />
            </div>
          </div>

          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; On a tous vécu ce moment où la moitié du groupe porte le mauvais tissu et l'autre n'a pas reçu la bonne couleur. Avec nous, ces moments appartiennent au passé. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "- L'équipe IPPOO FASHION" }} />
          </div>

          <div className="my-10">
            <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
              <ImageWithFallback src={IMG.bridesmaids} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 text-white p-5 lg:p-8 m-0" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Être coordonnés, c'est montrer au monde que vous formez un tout. Et c'est magnifique." }} />
            </div>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="lg:order-2">
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.group} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:order-1">
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "La beauté d'un événement réussi, c'est quand chaque personne se sent belle individuellement tout en faisant partie d'un ensemble harmonieux. Nous vous donnons les outils pour y arriver sans le stress habituel : un chat intégré pour votre groupe, des suggestions automatiques selon le type de cérémonie, et la possibilité de sauvegarder un kit événement que vous pourrez réutiliser." }} />
            </div>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div>
              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <ImageWithFallback src={IMG.manElegant} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <p className="text-[#4A4A4A] m-0" style={{ fontSize: "14px", lineHeight: 1.85 }} dangerouslySetInnerHTML={{ __html: "Et quand le volume de commande est suffisant, nous ouvrons la possibilité de faire créer des pièces exclusives pour votre groupe : un tissu spécial, un motif unique, une création qui n'existera que pour vous. Agbada brodé pour les hommes, robes assorties pour les femmes, tenues miniatures pour les enfants." }} />
            </div>
          </div>

          <div className="my-10 lg:my-14 py-8 px-6 lg:px-12 border-l-4" style={{ borderColor: accent, backgroundColor: `${accent}08` }}>
            <p className="text-[#1A1A1A] m-0 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "&laquo; La prochaine fois qu'on vous dit &laquo; il faut qu'on s'organise pour les tenues &raquo;, vous saurez exactement où aller. &raquo;" }} />
            <span className="block mt-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }} dangerouslySetInnerHTML={{ __html: "- IPPOO FASHION" }} />
          </div>
        </div>
      </section>

      {/* ══ MODULES ══ */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accent }}>Fonctionnalités</span>
            <h2 className="m-0 mt-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>
              Les modules de cette section
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Votre Commande de Groupe", items: ["Créez votre espace événement en un clic", "Invitez vos proches par lien ou email", "Suivez les inscriptions en temps réel", "Tableau de bord organisateur complet"] },
              { title: "Harmonisation Facile", items: ["Palettes de couleurs suggérées", "Propositions de tissus assortis", "Prévisualisation du rendu collectif", "Alertes si quelque chose détonne"] },
              { title: "Chacun à Distance", items: ["Interface pour groupes éparpillés", "Suivi individuel des commandes", "Notifications à chaque étape", "Chat intégré pour votre groupe"] },
            ].map((m, i) => (
              <div key={i} className="bg-[#FAF8F5] border border-black/5 p-5">
                <h4 className="text-[#1A1A1A] m-0 mb-3" style={{ fontSize: "14px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: m.title }} />
                <ul className="m-0 p-0 list-none space-y-1.5">
                  {m.items.map((it, j) => (
                    <li key={j} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      <span style={{ color: accent, marginTop: "2px" }}>•</span>
                      <span dangerouslySetInnerHTML={{ __html: it }} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS ══ */}
      <ProductsSection seed="evenementiel" count={8} title="Pour vos cérémonies" subtitle="Tenues et accessoires coordonnés" accentColor={accent} />

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ImageWithFallback src={IMG.weddingGroup} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="text-center lg:text-left">
              <Users size={24} className="mx-auto lg:mx-0 mb-4" style={{ color: accent }} />
              <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }} dangerouslySetInnerHTML={{ __html: "Votre prochain événement mérite<br/>mieux que le chaos WhatsApp." }} />
              <p className="text-white/40 max-w-md mx-auto lg:mx-0 mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Découvrez aussi nos espaces mariages, traditions et commandes de groupe pour un événement parfaitement orchestré." }} />
              <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                <Link to="/traditions-dot" className="inline-flex items-center gap-2 text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: accent }}>
                  <span dangerouslySetInnerHTML={{ __html: "Traditions &amp; Dot" }} /> <ArrowRight size={14} />
                </Link>
                <Link to="/mariages" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Mariages <ArrowRight size={14} />
                </Link>
                <Link to="/cultures" className="inline-flex items-center gap-2 border text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700, borderColor: "rgba(255,255,255,0.2)" }}>
                  Cultures <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
