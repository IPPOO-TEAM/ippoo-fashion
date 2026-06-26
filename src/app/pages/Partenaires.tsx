import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Handshake, Crown, ShoppingBag, Footprints, Smartphone, Tv, Landmark, ArrowRight, Mail, ChevronRight, Sparkles, Globe, Users, TrendingUp } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1733322987002-2d20ff6a527a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGluZHVzdHJ5JTIwY29sbGFib3JhdGlvbiUyMG1vZGVybnxlbnwxfHx8fDE3NzM2MTczNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080";

type PartnerCategory = {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  partners: { name: string; initials: string; logo: string }[];
};

const categories: PartnerCategory[] = [
  {
    id: "luxe",
    name: "Luxe & Pr\u00eat \u00e0 porter de luxe",
    subtitle: "Les maisons qui definissent l'excellence",
    icon: <Crown size={20} />,
    color: "#D4B68A",
    partners: [
      { name: "LVMH", initials: "LV", logo: "https://logo.clearbit.com/lvmh.com" },
      { name: "Kering", initials: "KR", logo: "https://logo.clearbit.com/kering.com" },
      { name: "Richemont", initials: "RC", logo: "https://logo.clearbit.com/richemont.com" },
      { name: "Chanel", initials: "CH", logo: "https://logo.clearbit.com/chanel.com" },
      { name: "Hermès", initials: "HM", logo: "https://logo.clearbit.com/hermes.com" },
      { name: "Prada", initials: "PR", logo: "https://logo.clearbit.com/prada.com" },
      { name: "Valentino", initials: "VL", logo: "https://logo.clearbit.com/valentino.com" },
      { name: "Capri Holdings", initials: "CP", logo: "https://logo.clearbit.com/capriholdings.com" },
      { name: "Tapestry", initials: "TP", logo: "https://logo.clearbit.com/tapestry.com" },
      { name: "PVH", initials: "PV", logo: "https://logo.clearbit.com/pvh.com" },
    ],
  },
  {
    id: "mode",
    name: "Mode & Retail",
    subtitle: "Les leaders du pret-a-porter mondial",
    icon: <ShoppingBag size={20} />,
    color: "#B86B5A",
    partners: [
      { name: "Inditex", initials: "IN", logo: "https://logo.clearbit.com/inditex.com" },
      { name: "H&M", initials: "HM", logo: "https://logo.clearbit.com/hm.com" },
      { name: "Fast Retailing", initials: "FR", logo: "https://logo.clearbit.com/fastretailing.com" },
      { name: "Shein", initials: "SH", logo: "https://logo.clearbit.com/shein.com" },
      { name: "Gap Inc.", initials: "GP", logo: "https://logo.clearbit.com/gap.com" },
    ],
  },
  {
    id: "sport",
    name: "Sport & Lifestyle",
    subtitle: "L'innovation au service du style",
    icon: <Footprints size={20} />,
    color: "#0066FF",
    partners: [
      { name: "Nike", initials: "NK", logo: "https://logo.clearbit.com/nike.com" },
      { name: "Adidas", initials: "AD", logo: "https://logo.clearbit.com/adidas.com" },
      { name: "Puma", initials: "PM", logo: "https://logo.clearbit.com/puma.com" },
      { name: "VF Corporation", initials: "VF", logo: "https://logo.clearbit.com/vfc.com" },
    ],
  },
  {
    id: "telecom",
    name: "Telecom & Digital",
    subtitle: "Connecter l'Afrique au monde",
    icon: <Smartphone size={20} />,
    color: "#FFCC00",
    partners: [
      { name: "MTN", initials: "MT", logo: "https://logo.clearbit.com/mtn.com" },
    ],
  },
  {
    id: "media",
    name: "Media & Entertainment",
    subtitle: "Amplifier la culture africaine",
    icon: <Tv size={20} />,
    color: "#1A1A1A",
    partners: [
      { name: "Canal+", initials: "C+", logo: "https://logo.clearbit.com/canalplus.com" },
    ],
  },
  {
    id: "finance",
    name: "Finance & Banking",
    subtitle: "Soutenir la croissance du continent",
    icon: <Landmark size={20} />,
    color: "#0B5D3F",
    partners: [
      { name: "ECOBANK", initials: "EB", logo: "https://logo.clearbit.com/ecobank.com" },
    ],
  },
];

const stats = [
  { value: "22", label: "Partenaires mondiaux", icon: <Globe size={18} /> },
  { value: "6", label: "Secteurs representes", icon: <TrendingUp size={18} /> },
  { value: "54", label: "Pays couverts en Afrique", icon: <Users size={18} /> },
  { value: "10M+", label: "Audience combinee", icon: <Sparkles size={18} /> },
];

const advantages = [
  {
    title: "Visibilite premium",
    desc: "Integrez votre marque dans l'ecosysteme IPPOO : magazine, catalogue, boutiques et evenements exclusifs.",
    icon: "01",
  },
  {
    title: "Audience qualifiee",
    desc: "Touchez une communaute engagee de passionnes de mode, beaute et lifestyle africain a fort pouvoir d'achat.",
    icon: "02",
  },
  {
    title: "Co-creation editoriale",
    desc: "Collaborez sur des contenus editoriaux, des lookbooks et des campagnes qui resonnent avec l'Afrique moderne.",
    icon: "03",
  },
  {
    title: "Evenements exclusifs",
    desc: "Participez a nos Fashion Weeks, pop-ups et masterclasses dans les grandes capitales du continent.",
    icon: "04",
  },
];

export function Partenaires() {
  const [formSent, setFormSent] = React.useState(false);

  return (
    <div>
      <EditableSection pageId="partenaires" slotId="hero" />
      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative overflow-hidden" style={{ minHeight: "55vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={heroImg} alt="Partenariats IPPOO" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 flex flex-col justify-center" style={{ minHeight: "55vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Handshake size={16} className="text-[#D4B68A]" />
              <span className="text-[#D4B68A] uppercase tracking-[0.25em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                Ecosysteme IPPOO
              </span>
            </div>
            <h1 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1, letterSpacing: "0.02em" }}>
              Nos partenaires
            </h1>
            <p className="text-white/60 m-0 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              IPPOO FASHION collabore avec les plus grands noms de la mode, du luxe, du sport et des technologies pour celebrer et promouvoir l'excellence africaine a l'echelle mondiale.
            </p>
            <a href="#devenir-partenaire" className="inline-flex items-center gap-2 bg-[#D4B68A] text-[#1A1A1A] px-6 py-3 uppercase tracking-[0.12em] hover:bg-[#C9A84C] transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>
              Devenir partenaire <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ STATS ══════════════════ */}
      <section className="bg-[#1A1A1A] border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                <div className="text-[#D4B68A] flex justify-center mb-2">{s.icon}</div>
                <p className="text-white m-0 mb-1" style={{ fontSize: "32px", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{s.value}</p>
                <p className="text-white/40 m-0 uppercase tracking-[0.1em]" style={{ fontSize: "10px" }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ PARTNER CATEGORIES ══════════════════ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-14">
            <span className="text-[#B86B5A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
              Ecosysteme mondial
            </span>
            <h2 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "0.03em" }}>
              Des partenaires d'exception
            </h2>
            <p className="text-[#6B6355] m-0 max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Des leaders mondiaux de la mode, du luxe, du sport et de la technologie qui partagent notre vision d'une Afrique creatrice et influente.
            </p>
          </div>

          <div className="space-y-12 lg:space-y-16">
            {categories.map((cat, catIdx) => (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: catIdx * 0.05 }}>
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: cat.color + "15", color: cat.color }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="m-0 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", letterSpacing: "0.02em" }}>
                      {cat.name}
                    </h3>
                    <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px" }}>{cat.subtitle}</p>
                  </div>
                  <div className="flex-1 h-[1px] bg-black/6 ml-4 hidden sm:block" />
                </div>

                {/* Partners grid */}
                <div className={`grid gap-3 lg:gap-4 ${
                  cat.partners.length <= 4 ? "grid-cols-2 sm:grid-cols-4" :
                  cat.partners.length <= 5 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" :
                  "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                }`}>
                  {cat.partners.map((partner, pIdx) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: pIdx * 0.04 }}
                      className="group bg-white border border-black/6 hover:border-black/15 p-5 lg:p-6 flex flex-col items-center justify-center text-center transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)] cursor-default"
                      style={{ minHeight: "120px" }}
                    >
                      {/* Real logo */}
                      <div
                        className="w-16 h-16 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"
                      >
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-w-[56px] max-h-[56px] object-contain"
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.style.display = "none";
                            const fallback = target.nextElementSibling as HTMLElement;
                            if (fallback) fallback.style.display = "flex";
                          }}
                        />
                        <div
                          className="w-14 h-14 rounded-full items-center justify-center hidden"
                          style={{ backgroundColor: cat.color + "10", border: `1.5px solid ${cat.color}30` }}
                        >
                          <span style={{ fontSize: "16px", fontWeight: 700, color: cat.color, letterSpacing: "0.05em" }}>
                            {partner.initials}
                          </span>
                        </div>
                      </div>
                      <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.02em" }}>
                        {partner.name}
                      </span>
                      <span className="text-[#6B6355] mt-0.5" style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                        {cat.name.split(" ")[0]}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ AVANTAGES ══════════════════ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.25em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
              Pourquoi nous rejoindre
            </span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "0.03em" }}>
              Les avantages partenaires
            </h2>
            <p className="text-white/40 m-0 max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Rejoindre l'ecosysteme IPPOO, c'est s'associer a la premiere plateforme de mode africaine et acceder a une audience unique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {advantages.map((adv, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-white/8 p-6 lg:p-7 hover:border-[#D4B68A]/30 transition-all group"
              >
                <span className="text-[#D4B68A] block mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, opacity: 0.6 }}>
                  {adv.icon}
                </span>
                <h3 className="text-white m-0 mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>
                  {adv.title}
                </h3>
                <p className="text-white/40 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {adv.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ DEVENIR PARTENAIRE CTA ══════════════════ */}
      <section id="devenir-partenaire" className="bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: CTA text */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-2 mb-4">
                <Handshake size={16} className="text-[#B86B5A]" />
                <span className="text-[#B86B5A] uppercase tracking-[0.25em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                  Collaborons
                </span>
              </div>
              <h2 className="m-0 mb-4 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3.5vw, 40px)", lineHeight: 1.15, letterSpacing: "0.02em" }}>
                Devenez partenaire IPPOO Fashion
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Vous representez une marque, un groupe ou une institution qui souhaite s'associer a la mode africaine ?
                Rejoignez notre ecosysteme de partenaires et beneficiez d'une visibilite premium aupres de notre communaute engagee.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Presence editoriale dans nos rubriques thematiques",
                  "Integration dans notre catalogue et boutiques partenaires",
                  "Acces aux evenements et Fashion Weeks IPPOO",
                  "Co-creation de contenus et campagnes exclusives",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-[#B86B5A]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <ChevronRight size={10} className="text-[#B86B5A]" />
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Partner logos mini strip */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-[#6B6355] uppercase tracking-[0.1em] mr-1" style={{ fontSize: "9px" }}>Ils nous font confiance</span>
                {[
                  { name: "LVMH", logo: "https://logo.clearbit.com/lvmh.com" },
                  { name: "Nike", logo: "https://logo.clearbit.com/nike.com" },
                  { name: "MTN", logo: "https://logo.clearbit.com/mtn.com" },
                  { name: "Canal+", logo: "https://logo.clearbit.com/canalplus.com" },
                  { name: "Chanel", logo: "https://logo.clearbit.com/chanel.com" },
                ].map((n) => (
                  <div key={n.name} className="w-8 h-8 bg-white border border-black/6 flex items-center justify-center p-1 rounded-sm">
                    <img src={n.logo} alt={n.name} className="max-w-full max-h-full object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Contact form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              {formSent ? (
                <div className="bg-white border border-black/6 p-8 lg:p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-4">
                    <Mail size={24} className="text-[#10B981]" />
                  </div>
                  <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                    Demande envoyee !
                  </h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                    Merci pour votre interet. Notre equipe partenariats vous recontactera sous 48h pour discuter des opportunites de collaboration.
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-black/6 p-6 lg:p-8">
                  <h3 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>
                    Formulaire de partenariat
                  </h3>
                  <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "12px" }}>
                    Remplissez ce formulaire et notre equipe vous recontactera.
                  </p>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Prenom</label>
                        <input type="text" placeholder="Votre prenom" className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors" style={{ fontSize: "13px" }} />
                      </div>
                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Nom</label>
                        <input type="text" placeholder="Votre nom" className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors" style={{ fontSize: "13px" }} />
                      </div>
                    </div>
                    <div>
                      <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Entreprise / Marque</label>
                      <input type="text" placeholder="Nom de l'entreprise" className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors" style={{ fontSize: "13px" }} />
                    </div>
                    <div>
                      <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Email professionnel</label>
                      <input type="email" placeholder="contact@entreprise.com" className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors" style={{ fontSize: "13px" }} />
                    </div>
                    <div>
                      <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Secteur</label>
                      <select className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors bg-white text-[#1A1A1A]" style={{ fontSize: "13px" }}>
                        <option value="">Selectionnez un secteur</option>
                        <option>Luxe & Pr\u00eat \u00e0 porter de luxe</option>
                        <option>Mode & Retail</option>
                        <option>Sport & Lifestyle</option>
                        <option>Telecom & Digital</option>
                        <option>Media & Entertainment</option>
                        <option>Finance & Banking</option>
                        <option>Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px", fontWeight: 700 }}>Message</label>
                      <textarea rows={3} placeholder="Decrivez votre projet de partenariat..." className="w-full border border-black/10 px-4 py-2.5 outline-none focus:border-[#B86B5A] transition-colors resize-none" style={{ fontSize: "13px" }} />
                    </div>
                    <button
                      onClick={() => setFormSent(true)}
                      className="w-full bg-[#B86B5A] text-white py-3 uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors flex items-center justify-center gap-2"
                      style={{ fontSize: "11px", fontWeight: 700 }}
                    >
                      <Handshake size={14} /> Devenir partenaire
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════ MARQUEE LOGOS ══════════════════ */}
      <section className="bg-white border-t border-black/5 overflow-hidden">
        <div className="py-8">
          <div className="flex items-center justify-center gap-10 lg:gap-14 flex-wrap px-4">
            {categories.flatMap(c => c.partners).map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 opacity-30 hover:opacity-80 transition-opacity">
                <img
                  src={p.logo}
                  alt={p.name}
                  className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}