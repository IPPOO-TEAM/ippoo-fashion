import React from "react";
import { Link } from "react-router";
import {
  ChevronLeft, Info, FileText, Shield, Globe, Heart, Sparkles,
  Leaf, Users, BadgeCheck, Award,
} from "lucide-react";

const values = [
  {
    icon: Globe,
    title: "Panafricaine",
    desc: "Une vitrine qui célèbre la créativité de tout le continent, de Dakar à Nairobi, de Lagos à Abidjan.",
  },
  {
    icon: Sparkles,
    title: "Premium",
    desc: "Une sélection exigeante de pièces, de matières nobles et de savoir-faire d'exception.",
  },
  {
    icon: Leaf,
    title: "Responsable",
    desc: "Mode durable, seconde vie et circuits qui valorisent les artisans et les coopératives locales.",
  },
  {
    icon: Users,
    title: "Communautaire",
    desc: "Un écosystème qui relie créateurs, boutiques, vendeurs et passionnés autour d'une même culture.",
  },
];

const certifications = [
  {
    code: "OCTEGO-A",
    ref: "N001KHAM/51-26-02/OCTEGO-A",
    title: "Ordre de Conception, des Techniques d'Évaluations Garanties d'Origine Ancestrale",
    color: "#C9A84C",
  },
  {
    code: "OPT",
    ref: "N001PAAG/51-26-02/OPT",
    title: "Produit du Terroir garanti d'Origine Ancestrale",
    color: "#10B981",
  },
];

export function ParametresAPropos() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/parametres" className="flex items-center gap-2 text-[#6B6355] hover:text-[#D4523A] mb-6 transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
          <ChevronLeft size={16} /> Retour aux paramètres
        </Link>

        <div className="mb-8">
          <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>À propos</h1>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Informations sur IPPOO FASHION</p>
        </div>

        {/* Présentation */}
        <div className="bg-white border border-black/10 p-8 mb-6 text-center">
          <div className="w-20 h-20 bg-[#D4523A] mx-auto mb-4 flex items-center justify-center">
            <span className="text-white" style={{ fontSize: "32px", fontWeight: 700 }}>I</span>
          </div>
          <h2 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "24px", fontWeight: 700 }}>IPPOO FASHION</h2>
          <p className="text-[#6B6355] mb-4" style={{ fontSize: "14px" }}>Version 1.0.0</p>
          <p className="text-[#6B6355] max-w-2xl mx-auto" style={{ fontSize: "13px", lineHeight: 1.8 }}>
            IPPOO FASHION est la plateforme éditoriale et marketplace de référence dédiée à la mode
            et à la beauté africaines contemporaines. Nous réunissons en un seul lieu créateurs,
            boutiques, artisans et marques de tout le continent pour offrir une sélection premium de
            vêtements, bijoux, cosmétiques, accessoires et pièces de friperie haut de gamme. Bien plus
            qu'une boutique en ligne, IPPOO FASHION est un média qui raconte la richesse des cultures
            africaines, valorise les savoir-faire ancestraux et accompagne une nouvelle génération de
            talents qui réinventent l'élégance africaine, de l'atelier au podium.
          </p>
        </div>

        {/* Nos valeurs */}
        <div className="bg-white border border-black/10 p-8 mb-6">
          <h3 className="text-[#1A1A1A] m-0 mb-5 flex items-center gap-2" style={{ fontSize: "18px", fontWeight: 700 }}>
            <Heart size={18} className="text-[#D4523A]" /> Nos valeurs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="flex gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#D4523A]/10 flex items-center justify-center">
                    <Icon size={18} className="text-[#D4523A]" />
                  </div>
                  <div>
                    <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "13px", fontWeight: 700 }}>{v.title}</div>
                    <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notre mission */}
        <div className="bg-white border border-black/10 p-8 mb-6">
          <h3 className="text-[#1A1A1A] m-0 mb-3 flex items-center gap-2" style={{ fontSize: "18px", fontWeight: 700 }}>
            <Globe size={18} className="text-[#D4523A]" /> Notre mission
          </h3>
          <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.8 }}>
            Faire rayonner la mode africaine à travers le monde en donnant à chaque créateur, boutique
            et artisan du continent une vitrine premium, des outils de vente performants et une
            communauté engagée. Nous croyons en une mode qui valorise les identités, respecte les
            traditions et bâtit des opportunités économiques durables pour toute l'Afrique.
          </p>
        </div>

        {/* Normes & Certifications */}
        <div className="bg-[#1A1A1A] text-white p-8 mb-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 uppercase tracking-[0.15em] mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>
              <BadgeCheck size={13} className="text-[#C9A84C]" /> Normes & Certifications Officielles
            </div>
            <h3 className="m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
              Des standards de qualité uniques
            </h3>
            <p className="text-white/60 max-w-2xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              IPPOO FASHION garantit la qualité, l'authenticité et la traçabilité des produits à travers
              deux normes exclusives, ancrées dans les savoir-faire et les traditions ancestrales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((c) => (
              <div key={c.code} className="bg-white/5 border border-white/10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Award size={20} style={{ color: c.color }} />
                    <span className="text-white" style={{ fontSize: "18px", fontWeight: 700 }}>{c.code}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-1 uppercase tracking-[0.12em]" style={{ fontSize: "8px", fontWeight: 700, color: "#10B981", backgroundColor: "#10B981" + "20" }}>
                    <BadgeCheck size={11} /> Vérifié
                  </span>
                </div>
                <div className="font-mono text-white/50 mb-3 break-all" style={{ fontSize: "10px" }}>{c.ref}</div>
                <p className="text-white/80 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{c.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Liens légaux */}
        <div className="space-y-3">
          <Link to="/a-propos" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <FileText size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Conditions d'utilisation</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Consultez nos conditions générales</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Link to="/a-propos" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <Shield size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Politique de confidentialité</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Comment nous protégeons vos données</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Link to="/a-propos" className="flex items-center gap-4 p-5 bg-white border border-black/10 hover:bg-[#FAF8F5] transition-colors">
            <Info size={20} className="text-[#D4523A]" />
            <div className="flex-1">
              <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Licences open source</div>
              <div className="text-[#6B6355]" style={{ fontSize: "11px" }}>Technologies utilisées</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6B6355]">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[#6B6355] m-0" style={{ fontSize: "11px" }}>
            © 2026 IPPOO FASHION. Tous droits réservés.
          </p>
        </div>
      </div>
    </div>
  );
}
