import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { Clock, Gift, Crown, Star, Sun, Heart, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1701884314987-09fb749e023b?w=1080",
};

const chapeaux = [
  { icon: Crown, name: "Headwrap Wax", desc: "Le headwrap en tissu wax, pi\u00e8ce signature de l'\u00e9l\u00e9gance africaine. Des noeuds spectaculaires aux styles minimalistes.", color: "#C9A84C" },
  { icon: Sun, name: "Chapeaux de Paille", desc: "Capelines, canotiers et fedoras en paille naturelle pour un \u00e9t\u00e9 chic et prot\u00e9g\u00e9 du soleil.", color: "#F97316" },
  { icon: Crown, name: "Turbans Satin", desc: "Le turban en satin, alli\u00e9 des cheveux naturels. Protecteur, \u00e9l\u00e9gant et disponible dans toutes les couleurs.", color: "#D4568A" },
  { icon: Sparkles, name: "Gel\u00e9 Nig\u00e9rian", desc: "L'art du gel\u00e9 nig\u00e9rian : des structures imposantes et sculpt\u00e9es pour les grandes occasions.", color: "#7C3AED" },
];

const coffrets = [
  { name: "Coffret D\u00e9couverte", desc: "3 pi\u00e8ces essentielles pour d\u00e9buter sa collection d'accessoires.", price: "25 000 FCFA", badge: "Best-seller" },
  { name: "Coffret Premium", desc: "5 pi\u00e8ces soigneusement s\u00e9lectionn\u00e9es avec \u00e9crin luxe.", price: "55 000 FCFA", badge: "Populaire" },
  { name: "Coffret Cadeau", desc: "L'id\u00e9e cadeau parfaite : accessoires + soins dans un coffret \u00e9l\u00e9gant.", price: "40 000 FCFA", badge: "Id\u00e9e cadeau" },
  { name: "Coffret VIP", desc: "La collection compl\u00e8te : 8 pi\u00e8ces exclusives en \u00e9dition limit\u00e9e.", price: "95 000 FCFA", badge: "Exclusif" },
];

export function CoffretsChapeaux() {
  const [tab, setTab] = React.useState<"chapeaux" | "coffrets">("chapeaux");

  return (
    <div>
      <EditableSection pageId="coffrets-chapeaux" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span><span className="text-[#1A1A1A]">Coiffes, coffrets & Chapeaux</span>
        </div>
      </div>

      <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Coiffes, coffrets & Chapeaux" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16" style={{ minHeight: "60vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Coiffes, coffrets & Chapeaux</span>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1 }}>
              Couronner le <span className="text-[#C9A84C]">style</span>,<br />offrir l'élégance
            </h1>
            <p className="text-white/70 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              Headwraps spectaculaires, chapeaux de caractère et coffrets cadeaux soigneusement composés : l'art de sublimer et de faire plaisir.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Toggle tabs */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="flex justify-center gap-3 mb-12">
            <button onClick={() => setTab("chapeaux")} className={`px-6 py-3 uppercase tracking-[0.1em] transition-all ${tab === "chapeaux" ? "bg-[#1A1A1A] text-white" : "bg-white text-[#6B6355] border border-black/10"}`} style={{ fontSize: "11px", fontWeight: 700 }}>
              <Crown size={14} className="inline mr-2" />Chapeaux & Headwraps
            </button>
            <button onClick={() => setTab("coffrets")} className={`px-6 py-3 uppercase tracking-[0.1em] transition-all ${tab === "coffrets" ? "bg-[#1A1A1A] text-white" : "bg-white text-[#6B6355] border border-black/10"}`} style={{ fontSize: "11px", fontWeight: 700 }}>
              <Gift size={14} className="inline mr-2" />Coffrets Cadeaux
            </button>
          </div>

          {tab === "chapeaux" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {chapeaux.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="bg-white p-6 border border-black/5 hover:border-[#C9A84C]/40 transition-all cursor-pointer">
                    <Icon size={28} style={{ color: c.color }} className="mb-4" />
                    <h3 className="text-[#1A1A1A] mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{c.name}</h3>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{c.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {coffrets.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white p-6 border border-black/5 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <Gift size={24} className="text-[#C9A84C]" />
                    <span className="bg-[#C9A84C]/10 text-[#C9A84C] px-2 py-0.5 uppercase tracking-wider" style={{ fontSize: "8px", fontWeight: 700 }}>{c.badge}</span>
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{c.name}</h3>
                  <p className="text-[#6B6355] mb-4 m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{c.desc}</p>
                  <span className="text-[#B86B5A]" style={{ fontSize: "18px", fontWeight: 700 }}>{c.price}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ShopCatalogSection shopSlug="coffrets-chapeaux" />
    </div>
  );
}