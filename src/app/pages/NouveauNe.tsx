import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShopCatalogSection } from "../components/ShopCatalogSection";
import { ArrowRight, Baby, Heart, Sparkles, Shield, Leaf, Gift, Clock, Eye, Lightbulb, ChevronRight, CheckCircle } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1765871045954-d292f6bdd5c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdib3JuJTIwYmFieSUyMHN0eWxpc2glMjBjdXRlJTIwb3V0Zml0fGVufDF8fHx8MTc3Mzc4OTg0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  knit: "https://images.unsplash.com/photo-1602897791198-b3f25e0fde4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdib3JuJTIwYmFieSUyMHNvZnQlMjBrbml0JTIwb3V0Zml0JTIwdGlueXxlbnwxfHx8fDE3NzM3OTE0MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  clothes: "https://images.unsplash.com/photo-1643286131725-5e0ad3b3ca02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwY2xvdGhlcyUyMG9yZ2FuaWMlMjBjb3R0b24lMjBwYXN0ZWx8ZW58MXx8fHwxNzczNzkxNDE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const categories = [
  { icon: Baby, name: "0–3 mois", desc: "Bodies, grenouillères, bonnets et chaussons pour les tout-petits.", count: 34, color: "#D4568A" },
  { icon: Heart, name: "3–12 mois", desc: "Ensembles, robes, salopettes et premiers pas dans le style.", count: 48, color: "#0066FF" },
  { icon: Gift, name: "Coffrets naissance", desc: "Lots cadeaux, paniers garnis et trousseau de naissance complet.", count: 18, color: "#C9A84C" },
  { icon: Leaf, name: "Bio & naturel", desc: "Vêtements en coton bio, teintures naturelles et textiles certifiés.", count: 22, color: "#10B981" },
];

const trousseau = [
  { piece: "Bodies manches longues", quantite: 7, priorite: "Essentiel" },
  { piece: "Pyjamas/grenouillères", quantite: 5, priorite: "Essentiel" },
  { piece: "Bonnets de naissance", quantite: 3, priorite: "Essentiel" },
  { piece: "Chaussons/chaussettes", quantite: 4, priorite: "Essentiel" },
  { piece: "Gigoteuses (été/hiver)", quantite: 2, priorite: "Essentiel" },
  { piece: "Bavoirs", quantite: 5, priorite: "Pratique" },
  { piece: "Couverture d'emmaillotage", quantite: 2, priorite: "Recommandé" },
  { piece: "Mini boubou / ensemble wax", quantite: 1, priorite: "Style" },
];

const conseils = [
  { title: "Les matières idéales", desc: "Privilégiez le coton bio, le bambou et le lin pour la peau sensible de bébé. Évitez les synthétiques.", icon: Leaf },
  { title: "Tailles & croissance", desc: "Achetez une taille au-dessus : bébé grandit vite ! Préférez les systèmes de boutons-pression évolutifs.", icon: Baby },
  { title: "Entretien délicat", desc: "Lavez les vêtements neufs avant utilisation. Utilisez une lessive hypoallergénique sans parfum.", icon: Shield },
  { title: "Style africain bébé", desc: "Mini boubous, ensembles en wax doux, bonnets en bogolan : initiez bébé à la mode du continent.", icon: Sparkles },
  { title: "Économiser malin", desc: "Friperie bébé, échanges entre mamans, location de vêtements : des options durables et économiques.", icon: Gift },
  { title: "La sécurité avant tout", desc: "Pas de cordons, pas de petits boutons, pas de capuche avant 12 mois. Privilégiez les fermetures éclair.", icon: Shield },
];

const marques = [
  { name: "Kiko Kids", origin: "Sénégal", specialite: "Layettes en coton bio africain", prix: "8 000 – 25 000 FCFA" },
  { name: "Mini Ankara", origin: "Nigeria", specialite: "Vêtements bébé en wax doux", prix: "12 000 – 35 000 FCFA" },
  { name: "Baobab Baby", origin: "Côte d'Ivoire", specialite: "Coffrets naissance artisanaux", prix: "20 000 – 60 000 FCFA" },
  { name: "Petit Bogolan", origin: "Mali", specialite: "Textiles traditionnels pour bébé", prix: "10 000 – 28 000 FCFA" },
];

const articles = [
  { id: 1, cat: "Guide", title: "Le trousseau de naissance parfait : la liste complète sans superflu", excerpt: "Ni trop, ni pas assez. La liste raisonnée et pratique pour accueillir bébé avec tout le nécessaire.", image: img.knit, date: "16 Mars 2026", readTime: "7 min", views: 8920 },
  { id: 2, cat: "Shopping", title: "Mode bébé africaine : 10 créateurs qui habillent les tout-petits avec style", excerpt: "Mini boubous, wax baby et ensembles ethniques : la mode africaine commence dès la naissance.", image: img.hero, date: "14 Mars 2026", readTime: "5 min", views: 5430 },
  { id: 3, cat: "Éco", title: "Seconde main bébé : le guide complet pour acheter malin", excerpt: "Friperies, vide-dressings et échanges : comment habiller bébé sans se ruiner.", image: img.clothes, date: "11 Mars 2026", readTime: "6 min", views: 4120 },
  { id: 4, cat: "Conseils", title: "Matières textiles et peau de bébé : ce qu'il faut savoir", excerpt: "Coton bio, bambou, laine mérinos : les matières sûres et celles à éviter pour les nouveau-nés.", image: img.knit, date: "9 Mars 2026", readTime: "4 min", views: 3670 },
];

export function NouveauNe() {
  return (
    <div>
      <EditableSection pageId="nouveau-ne" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Nouveau-Né</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Nouveau-Né" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Nouveau-Né</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>0–12 mois</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Les premiers looks de bébé
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Trousseau, matières douces et premiers looks africains : tout pour habiller bébé avec style, confort et sécurité dès la naissance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="text-center p-5 border border-black/5 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${c.color}12` }}>
                  <c.icon size={22} style={{ color: c.color }} />
                </div>
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{c.name}</h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{c.desc}</p>
                <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{c.count} articles</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TROUSSEAU */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[2px] bg-[#D4568A]" />
                <div>
                  <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Checklist</span>
                  <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Le trousseau essentiel</h2>
                </div>
              </div>
              <div className="space-y-2">
                {trousseau.map((t, i) => (
                  <motion.div key={t.piece} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="bg-white border border-black/5 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-[#10B981]" />
                      <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{t.piece}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>x{t.quantite}</span>
                      <span className={`px-2 py-0.5 uppercase tracking-[0.05em] ${t.priorite === "Essentiel" ? "bg-[#D4568A] text-white" : t.priorite === "Recommandé" ? "bg-[#C9A84C] text-white" : t.priorite === "Style" ? "bg-[#0066FF] text-white" : "bg-[#F5F0EB] text-[#6B6355]"}`}
                        style={{ fontSize: "8px", fontWeight: 700 }}>{t.priorite}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.knit} alt="Trousseau bébé" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONSEILS */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Conseils</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Guide pratique jeunes parents</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {conseils.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 p-5 hover:border-white/20 transition-colors">
                <c.icon size={18} className="text-[#D4B68A] mb-3" />
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>{c.title}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[2px] bg-[#C9A84C]" />
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Marques</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Marques bébé africaines</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {marques.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="border border-black/6 p-5 text-center hover:shadow-sm transition-all cursor-pointer">
                <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{m.name}</h4>
                <span className="text-[#B86B5A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{m.origin}</span>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px" }}>{m.specialite}</p>
                <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{m.prix}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4568A]" />
              <div>
                <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Articles Nouveau-Né</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-white border border-black/5 overflow-hidden hover:shadow-md transition-all">
                <div className="h-[160px] overflow-hidden relative">
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#D4568A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                </div>
                <div className="p-4">
                  <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                  <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px" }}>
                    <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <Baby size={32} className="text-[#D4568A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Bienvenue au nouveau-né
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Découvrez aussi notre rubrique Femmes Enceintes pour préparer l'arrivée en beauté.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/femmes-enceintes" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Femmes Enceintes <ArrowRight size={14} />
            </Link>
            <Link to="/femmes-mamans" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Femmes & Mamans <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ShopCatalogSection shopSlug="nouveau-ne" />
    </div>
  );
}