import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, TrendingUp } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

// ─── Figma asset imports ────────────────────────────────────────
import imgPatchwork from "figma:asset/33b746f0533221a050794825365e08e316729fee.png";
import imgFloralWax from "figma:asset/470c2e8d5c0f86730b123a3ecc43714f63112e22.png";
import imgEditorialModel from "figma:asset/53c81f8fba7dc5bdf57ef6234d24feac21671381.png";
import imgGeoDots from "figma:asset/49ec1d7bdffef0584715ecb57a09216c4277bbf4.png";
import imgPrintGrid from "figma:asset/62f9ef52bfc2ab4aed00b4e74f33fb55d25a7537.png";
import imgNeonPatchwork from "figma:asset/6eff40bbd1c17bae8e35300ad52aee3c5771b84b.png";
import imgBogolan from "figma:asset/97d7ec5c7d2a355c531052aa1bdcac1dc215e28c.png";

const img = {
  wax: imgFloralWax,
  ankara: imgNeonPatchwork,
  indigo: imgGeoDots,
  floral: "https://images.unsplash.com/photo-1764337593581-aeff42c68165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBwcmludCUyMHRyb3BpY2FsJTIwYm90YW5pY2FsJTIwZmFicmljJTIwcGF0dGVybnxlbnwxfHx8fDE3NzM2MDUwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  geometric: "https://images.unsplash.com/photo-1549042201-28cefa61dc8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJuJTIwYWZyaWNhbiUyMGRlc2lnbiUyMGFic3RyYWN0fGVufDF8fHx8MTc3MzYwNTA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bogolan: imgBogolan,
  market: imgPatchwork,
  embroidery: "https://images.unsplash.com/photo-1558642843-d6351b0ccf51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwZGV0YWlsJTIwdHJhZGl0aW9uYWwlMjBhZnJpY2FuJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA1MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  kente: "https://images.unsplash.com/photo-1628690570318-9d1e75e4f590?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwd2VhdmluZyUyMGdoYW5hJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzczNjA1MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

type Imprime = {
  id: number; name: string; type: string; origin: string; image: string;
  desc: string; trend: "Incontournable" | "Tendance" | "Emergent" | "Classique";
  howToWear: string[]; bestFor: string[];
};

const imprimes: Imprime[] = [
  {
    id: 1, name: "Wax Block Print", type: "Imprime traditionnel", origin: "Afrique de l'Ouest", image: img.wax,
    desc: "L'imprime wax est obtenu par impression a la cire sur coton. Ses motifs colores et symetriques recto-verso sont devenus l'embleme visuel de la mode africaine dans le monde.",
    trend: "Incontournable",
    howToWear: ["En piece unique avec des basiques neutres", "En total look pour les audacieuses", "En accessoire (turban, sac) pour initier en douceur", "Mix avec du denim pour un style casual-chic"],
    bestFor: ["Robes", "Jupes", "Blazers structures", "Accessoires"],
  },
  {
    id: 2, name: "Ankara Contemporain", type: "Imprime moderne", origin: "Nigeria", image: img.ankara,
    desc: "Evolution moderne du wax, l'ankara se distingue par des motifs plus graphiques, des couleurs souvent plus vives et des designs qui integrent des references pop et urbaines.",
    trend: "Tendance",
    howToWear: ["En robe cocktail pour les evenements", "Pantalon ankara + top uni pour le bureau", "En veste over-size sur un look monochrome", "Combiner deux motifs ankara pour un effet maximaliste"],
    bestFor: ["Pret-a-porter", "Tenues de soiree", "Costumes", "Sacs"],
  },
  {
    id: 3, name: "Adire (Tie & Dye Indigo)", type: "Imprime artisanal", origin: "Nigeria (Yoruba)", image: img.indigo,
    desc: "L'adire est un art textile yoruba de resist-dyeing a l'indigo. Les motifs, obtenus par nouage, pliage ou application d'amidon, creent des compositions organiques et uniques.",
    trend: "Emergent",
    howToWear: ["En piece decontractee avec des sandales", "Combinaison adire monochrome pour un look recherche", "Echarpe ou foulard en adire comme point focal", "Mix avec du lin naturel pour un esprit boheme-chic"],
    bestFor: ["Chemises", "Robes fluides", "Foulards", "Caftans"],
  },
  {
    id: 4, name: "Imprime Floral Tropical", type: "Imprime contemporain", origin: "Pan-africain", image: img.floral,
    desc: "Inspires de la flore luxuriante du continent (hibiscus, bougainvillers, frangipaniers), ces imprimes floraux africains se distinguent par leurs couleurs saturees et leurs compositions exuberantes.",
    trend: "Tendance",
    howToWear: ["En robe longue pour un brunch ou un mariage", "Blouse fleurie avec un pantalon tailoring", "En jupe midi avec un body uni", "Coordonne avec des bijoux en or mat"],
    bestFor: ["Robes d'ete", "Chemisiers", "Jupes", "Kimonos"],
  },
  {
    id: 5, name: "Motifs Geometriques Kente", type: "Imprime patrimonial", origin: "Ghana", image: img.kente,
    desc: "Les bandes colorees aux motifs geometriques du kente, initialement tisses, sont aujourd'hui reproduits en impression sur divers supports, demecratisant ce textile royal.",
    trend: "Classique",
    howToWear: ["En etole ou echarpe pour les ceremonies", "En details (col, poches, revers) sur une tenue unie", "En jupe crayon pour un effet chic et culturel", "En accessoire homme (cravate, pochette)"],
    bestFor: ["Etoles", "Accessoires", "Tenues ceremonielles", "Details mode"],
  },
  {
    id: 6, name: "Bogolan Print", type: "Imprime artisanal", origin: "Mali", image: img.bogolan,
    desc: "L'esthetique terre et graphique du bogolan, motifs geometriques en noir et brun sur fond ecru, est desormais imprimee industriellement tout en conservant son esprit brut et ancestral.",
    trend: "Emergent",
    howToWear: ["En veste ou manteau pour un statement subtil", "Mix avec du cuir pour un look contemporain", "En coussin et decoration d'interieur", "Sac bogolan avec une tenue minimaliste"],
    bestFor: ["Vestes", "Decoration", "Sacs", "Accessoires maison"],
  },
];

const trendingCombinations = [
  { name: "Wax + Denim", desc: "Le mix classique-moderne par excellence", colors: ["#B86B5A", "#4A7FB5", "#E8DCCB"] },
  { name: "Adire + Lin", desc: "L'alliance boheme-chic naturelle", colors: ["#1B3A5C", "#E8DCCB", "#F5F0EB"] },
  { name: "Ankara + Noir", desc: "Sophistication urbaine africaine", colors: ["#D4B68A", "#B86B5A", "#1A1A1A"] },
  { name: "Kente + Blanc", desc: "Elegance ceremonielle epuree", colors: ["#D4B68A", "#B86B5A", "#F5F0EB"] },
  { name: "Bogolan + Cuir", desc: "Le contraste brut et contemporain", colors: ["#5C3D2E", "#1A1A1A", "#E8DCCB"] },
];

const trendLabels: Record<string, { bg: string; text: string }> = {
  "Incontournable": { bg: "#B86B5A", text: "#fff" },
  "Tendance": { bg: "#D4B68A", text: "#1A1A1A" },
  "Emergent": { bg: "#1A1A1A", text: "#D4B68A" },
  "Classique": { bg: "#6B6355", text: "#fff" },
};

export function Imprimes() {
  const [selected, setSelected] = React.useState<Imprime | null>(null);

  return (
    <div>
      <EditableSection pageId="imprimes" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/mode" className="hover:text-[#B86B5A] transition-colors">Mode</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Imprimes</span>
        </div>
      </div>

      {/* Header */}
      <div className="relative overflow-hidden border-b border-black/8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-[#B86B5A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px" }}>Guide</span>
            <Link to="/tissus" className="text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px" }}>← Tissus</Link>
            <Link to="/motifs" className="text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px" }}>← Motifs</Link>
          </div>
          <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
            Imprimes & Tendances
          </h1>
          <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
            Du wax au tie-dye, des motifs floraux aux geometries kente : guide complet des imprimes africains et comment les porter avec style.
          </p>
        </div>
        {/* Floating editorial portrait */}
        <motion.div
          className="absolute right-4 lg:right-[6%] -bottom-2 hidden md:block pointer-events-none"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 0.3, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img src={imgEditorialModel} alt="" className="h-[260px] lg:h-[320px] object-contain" style={{ filter: "brightness(1.05)" }} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main */}
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={img.market} alt="Imprimes" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Dossier</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Les imprimes africains : comment les choisir, les combiner et les porter avec assurance
                  </h2>
                </div>
              </div>
            </div>

            {/* Prints catalogue */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
              Catalogue des Imprimes · <span className="text-[#B86B5A]">{imprimes.length} references</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {imprimes.map((p, i) => {
                const label = trendLabels[p.trend];
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={`group cursor-pointer border transition-all ${selected?.id === p.id ? "border-[#B86B5A] shadow-md" : "border-black/5 hover:shadow-md"}`}
                    onClick={() => setSelected(p)}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-0.5 uppercase tracking-wider" style={{ fontSize: "9px", backgroundColor: label.bg, color: label.text }}>{p.trend}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{p.type}</span>
                        <span className="text-[#6B6355]/50" style={{ fontSize: "10px" }}>{p.origin}</span>
                      </div>
                      <h4 className="group-hover:text-[#B86B5A] transition-colors mb-1.5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>
                        {p.name}
                      </h4>
                      <p className="text-[#6B6355] line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>{p.desc}</p>
                      <div className="flex gap-1.5 mt-3 flex-wrap">
                        {p.bestFor.slice(0, 3).map(b => (
                          <span key={b} className="bg-[#F5F0EB] text-[#6B6355] px-2 py-0.5" style={{ fontSize: "10px" }}>{b}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Selected detail */}
            {selected ? (
              <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[#1A1A1A] text-white p-5 lg:p-6 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 uppercase tracking-wider"
                    style={{ fontSize: "9px", backgroundColor: trendLabels[selected.trend].bg, color: trendLabels[selected.trend].text }}>
                    {selected.trend}
                  </span>
                </div>
                <h4 className="text-[#D4B68A] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>{selected.name}</h4>
                <p className="text-white/40 mb-4" style={{ fontSize: "11px" }}>{selected.origin} • {selected.type}</p>
                <p className="text-white/60 mb-5" style={{ fontSize: "13px", lineHeight: 1.7 }}>{selected.desc}</p>

                <h5 className="text-[#D4B68A] uppercase tracking-wider mb-3" style={{ fontSize: "10px" }}>Comment le porter</h5>
                <ul className="space-y-2 mb-5">
                  {selected.howToWear.map((h, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="w-1 h-1 rounded-full bg-[#D4B68A] mt-2 shrink-0" />
                      <span className="text-white/60" style={{ fontSize: "12px", lineHeight: 1.5 }}>{h}</span>
                    </li>
                  ))}
                </ul>

                <h5 className="text-[#D4B68A] uppercase tracking-wider mb-2" style={{ fontSize: "10px" }}>Ideal pour</h5>
                <div className="flex gap-2 flex-wrap">
                  {selected.bestFor.map(b => (
                    <span key={b} className="border border-[#D4B68A]/30 text-[#D4B68A] px-2.5 py-1" style={{ fontSize: "10px" }}>{b}</span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6 text-center">
                <p className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                  Cliquez sur un imprime pour decouvrir comment le porter et avec quoi l'associer.
                </p>
              </div>
            )}

            {/* Trending combinations */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A] flex items-center gap-2" style={{ fontSize: "12px" }}>
                <TrendingUp size={14} className="text-[#B86B5A]" /> Combinaisons Tendances
              </h4>
              <div className="space-y-4">
                {trendingCombinations.map(c => (
                  <div key={c.name} className="border-b border-black/5 pb-3 last:border-0 last:pb-0">
                    <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }} className="mb-0.5">{c.name}</h5>
                    <p className="text-[#6B6355]" style={{ fontSize: "11px" }}>{c.desc}</p>
                    <div className="flex gap-1.5 mt-2">
                      {c.colors.map((color, ci) => (
                        <div key={ci} className="w-5 h-5 rounded-full border border-black/5" style={{ backgroundColor: color }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross links */}
            <div className="space-y-3">
              <Link to="/tissus" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>Voir aussi</span>
                  <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Guide des Tissus</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/motifs" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>Explorer</span>
                  <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Motifs & Symboles</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/boutiques" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>Shopping</span>
                  <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Boutiques & Ateliers</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Products Section */}
      <ProductsSection seed="imprimes" accentColor="#B86B5A" title="Shopping imprimes" subtitle="Textiles tendance" />

      {/* Print gallery banner */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <span className="text-[#D4B68A] uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>Galerie</span>
            <h2 className="text-white m-0 mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "0.04em" }}>
              Explorer les textures
            </h2>
          </motion.div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 lg:gap-3">
            {[imgFloralWax, imgGeoDots, imgPatchwork, imgNeonPatchwork, imgBogolan, imgPrintGrid].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative aspect-square overflow-hidden group"
              >
                <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StripCTA
        text="Commandez vos tissus imprim&eacute;s africains &mdash; wax, ankara, bogolan et plus"
        buttonText="Commander"
        buttonLink="/marketplace"
        variant="accent"
      />
    </div>
  );
}