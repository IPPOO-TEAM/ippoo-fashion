import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, ChevronDown, MapPin, Sparkles } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

// ─── Figma asset imports ────────────────────────────────────────
import imgPatchwork from "figma:asset/33b746f0533221a050794825365e08e316729fee.png";
import imgFloralWax from "figma:asset/470c2e8d5c0f86730b123a3ecc43714f63112e22.png";
import imgGeoDots from "figma:asset/49ec1d7bdffef0584715ecb57a09216c4277bbf4.png";
import imgPrintGrid from "figma:asset/62f9ef52bfc2ab4aed00b4e74f33fb55d25a7537.png";
import imgNeonPatchwork from "figma:asset/6eff40bbd1c17bae8e35300ad52aee3c5771b84b.png";
import imgBogolan from "figma:asset/97d7ec5c7d2a355c531052aa1bdcac1dc215e28c.png";

const img = {
  kente: "https://images.unsplash.com/photo-1628690570318-9d1e75e4f590?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwd2VhdmluZyUyMGdoYW5hJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzczNjA1MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bogolan: imgBogolan,
  geometric: imgGeoDots,
  wax: imgFloralWax,
  indigo: "https://images.unsplash.com/photo-1632726733402-4a059a476028?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ28lMjBkeWUlMjBmYWJyaWMlMjBhZnJpY2FuJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA1MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  embroidery: "https://images.unsplash.com/photo-1558642843-d6351b0ccf51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwZGV0YWlsJTIwdHJhZGl0aW9uYWwlMjBhZnJpY2FuJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA1MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ankara: imgNeonPatchwork,
  market: imgPatchwork,
  floral: "https://images.unsplash.com/photo-1764337593581-aeff42c68165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBwcmludCUyMHRyb3BpY2FsJTIwYm90YW5pY2FsJTIwZmFicmljJTIwcGF0dGVybnxlbnwxfHx8fDE3NzM2MDUwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cotton: "https://images.unsplash.com/photo-1601241773118-9e67091e199e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBsaW5lbiUyMG5hdHVyYWwlMjBmYWJyaWMlMjB0ZXh0dXJlJTIwd2VhdmV8ZW58MXx8fHwxNzczNjA1MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

type Motif = {
  id: number;
  name: string;
  origin: string;
  type: string;
  image: string;
  meaning: string;
  desc: string;
  colors: string[];
  usage: string[];
};

const motifs: Motif[] = [
  {
    id: 1, name: "Nkyinkyim", origin: "Ghana (Ashanti)", type: "Geometrique", image: img.kente,
    meaning: "Torsion, changement de direction. Symbolise l'initiative, la versatilite et la resilience face aux epreuves de la vie.",
    desc: "Ce motif en zigzag est l'un des symboles Adinkra les plus connus. Tisse dans le kente, il rappelle que la vie n'est pas un chemin droit.",
    colors: ["#D4B68A", "#1A1A1A", "#B86B5A", "#E8DCCB"], usage: ["Kente", "Adinkra", "Mode contemporaine"],
  },
  {
    id: 2, name: "Djenné", origin: "Mali", type: "Architectural", image: img.bogolan,
    meaning: "Inspire de l'architecture en adobe de la Grande Mosquee de Djenne. Represente la grandeur et la spiritualite.",
    desc: "Les motifs de Djenne reproduisent les formes geometriques des façades en terre cuite du patrimoine malien, creant des compositions structurees et majestueuses.",
    colors: ["#5C3D2E", "#E8DCCB", "#1A1A1A", "#8B6F47"], usage: ["Bogolan", "Art mural", "Decoration"],
  },
  {
    id: 3, name: "Losanges Berberesques", origin: "Maroc / Afrique du Nord", type: "Geometrique", image: img.geometric,
    meaning: "Le losange represente la feminite, la fertilite et la protection dans la culture berbere.",
    desc: "Motifs ancestraux tisses dans les tapis et textiles nord-africains, les losanges berberesques forment des compositions hypnotiques et symetriques.",
    colors: ["#B86B5A", "#E8DCCB", "#1A1A1A", "#D4B68A"], usage: ["Tapis", "Tissage", "Mode ethique"],
  },
  {
    id: 4, name: "Fani (Chevrons)", origin: "Burkina Faso", type: "Lineaire", image: img.cotton,
    meaning: "Les chevrons symbolisent le mouvement de l'eau, le passage du temps et la continuite des generations.",
    desc: "Tisses dans le coton faso dan fani, ces motifs en bandes paralleles sont l'expression textile de la philosophie Burkinabe de perseverance.",
    colors: ["#E8DCCB", "#6B6355", "#1A1A1A", "#B86B5A"], usage: ["Faso Dan Fani", "Pret-a-porter", "Accessoires"],
  },
  {
    id: 5, name: "Adire Eleko", origin: "Nigeria (Yoruba)", type: "Organique", image: img.indigo,
    meaning: "Motifs traces a la main avec de l'amidon de manioc avant teinture a l'indigo. Art de la resistance de la teinture.",
    desc: "L'adire eleko est un art textile ou les motifs sont peints au pochoir d'amidon, creant des reserves blanches sur fond bleu indigo profond.",
    colors: ["#1B3A5C", "#E8DCCB", "#2C5F8A", "#F5F0EB"], usage: ["Adire", "Mode artisanale", "Art textile"],
  },
  {
    id: 6, name: "Broderies Haoussa", origin: "Nigeria / Niger", type: "Ornemental", image: img.embroidery,
    meaning: "Les broderies des robes « babban riga » sont des marques de prestige, de sagesse et de rang social.",
    desc: "Broderies elaborees executees a la main sur les grandes robes masculines haoussa. Les motifs spirales et entrelacs sont d'une precision remarquable.",
    colors: ["#D4B68A", "#E8DCCB", "#B86B5A", "#1A1A1A"], usage: ["Agbada", "Ceremonies", "Tenues de prestige"],
  },
  {
    id: 7, name: "Sankofa", origin: "Ghana (Akan)", type: "Symbolique", image: img.ankara,
    meaning: "« Retourne et prends ». Il n'est pas interdit de revenir en arriere pour recuperer ce que l'on a oublie.",
    desc: "L'un des symboles Adinkra les plus celebres, Sankofa represente un oiseau qui se retourne pour prendre un oeuf sur son dos. Il incarne l'importance de tirer les lecons du passe.",
    colors: ["#1A1A1A", "#D4B68A", "#B86B5A", "#E8DCCB"], usage: ["Bijoux", "Textiles", "Art contemporain"],
  },
  {
    id: 8, name: "Ndop", origin: "Cameroun (Bamiléké)", type: "Geometrique", image: img.market,
    meaning: "Tissu royal reserve aux chefs et dignitaires, les motifs representent des cosmogrammes et des constellations.",
    desc: "Le ndop est un tissu teint a l'indigo, orne de motifs reserves par couture. Chaque panneau raconte l'histoire d'un lignage ou d'un pouvoir royal.",
    colors: ["#1B3A5C", "#E8DCCB", "#4A7FB5", "#1A1A1A"], usage: ["Ceremonies royales", "Art", "Collections museales"],
  },
];

const families = [
  { name: "Geometriques", count: 3, desc: "Lignes, losanges, chevrons et zigzags : l'expression mathematique de la beaute africaine.", color: "#B86B5A" },
  { name: "Symboliques", count: 2, desc: "Motifs porteurs de sens : proverbes, philosophies et sagesse ancestrale.", color: "#D4B68A" },
  { name: "Organiques", count: 1, desc: "Formes fluides inspirees de la nature : eau, plantes, mouvements.", color: "#6B6355" },
  { name: "Ornementaux", count: 1, desc: "Broderies, entrelacs et arabesques d'une finesse remarquable.", color: "#5C3D2E" },
  { name: "Architecturaux", count: 1, desc: "Motifs inspires des grandes constructions et facades du continent.", color: "#1A1A1A" },
];

export function Motifs() {
  const [openMotif, setOpenMotif] = React.useState<number | null>(1);

  return (
    <div>
      <EditableSection pageId="motifs" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/mode" className="hover:text-[#B86B5A] transition-colors">Mode</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Motifs</span>
        </div>
      </div>

      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#B86B5A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px" }}>Encyclopedie</span>
          <Link to="/tissus" className="text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px" }}>← Tissus</Link>
          <Link to="/imprimes" className="text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "11px" }}>Imprimes →</Link>
        </div>
        <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
          Motifs & Symboles
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Les motifs africains sont un langage visuel millénaire. Chaque forme, chaque ligne porte une signification profonde liee a l'histoire, la spiritualite et la vie quotidienne.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main */}
          <div className="lg:col-span-8">
            {/* Featured image */}
            <div className="group block mb-8">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={img.geometric} alt="Motifs africains" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Dossier</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Le langage secret des motifs africains : symboles, geometries et significations cachees
                  </h2>
                </div>
              </div>
            </div>

            {/* Motifs accordion */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
              Les Motifs Iconiques · <span className="text-[#B86B5A]">{motifs.length} references</span>
            </h3>
            <div className="space-y-3 mb-8">
              {motifs.map((motif, i) => (
                <motion.div
                  key={motif.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                  className={`border transition-all ${openMotif === motif.id ? "border-[#B86B5A] shadow-sm" : "border-black/5"}`}
                >
                  {/* Header row */}
                  <button
                    onClick={() => setOpenMotif(openMotif === motif.id ? null : motif.id)}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-[#F5F0EB]/50 transition-colors"
                  >
                    <div className="w-16 h-16 shrink-0 overflow-hidden">
                      <ImageWithFallback src={motif.image} alt={motif.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "9px" }}>{motif.type}</span>
                        <span className="text-[#6B6355]/30">|</span>
                        <span className="text-[#6B6355]/50 flex items-center gap-1" style={{ fontSize: "9px" }}>
                          <MapPin size={9} /> {motif.origin}
                        </span>
                      </div>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", lineHeight: 1.3 }}>
                        {motif.name}
                      </h4>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#6B6355] shrink-0 transition-transform ${openMotif === motif.id ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Detail panel */}
                  <AnimatePresence>
                    {openMotif === motif.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 border-t border-black/5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            <div className="aspect-[4/3] overflow-hidden">
                              <ImageWithFallback src={motif.image} alt={motif.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 mb-2">
                                <Sparkles size={13} className="text-[#D4B68A]" />
                                <span className="text-[#D4B68A] uppercase tracking-wider" style={{ fontSize: "10px" }}>Signification</span>
                              </div>
                              <p className="text-[#1A1A1A] mb-3" style={{ fontSize: "13px", lineHeight: 1.7, fontStyle: "italic" }}>
                                "{motif.meaning}"
                              </p>
                              <p className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>{motif.desc}</p>

                              {/* Colors */}
                              <div className="mt-4">
                                <span className="text-[#6B6355] uppercase tracking-wider" style={{ fontSize: "9px" }}>Palette associee</span>
                                <div className="flex gap-2 mt-1.5">
                                  {motif.colors.map((c, ci) => (
                                    <div key={ci} className="w-7 h-7 rounded-full border border-black/5" style={{ backgroundColor: c }} />
                                  ))}
                                </div>
                              </div>

                              {/* Usage */}
                              <div className="mt-3 flex gap-2 flex-wrap">
                                {motif.usage.map(u => (
                                  <span key={u} className="bg-[#F5F0EB] text-[#6B6355] px-2.5 py-1" style={{ fontSize: "10px" }}>{u}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Families */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Familles de Motifs
              </h4>
              <div className="space-y-4">
                {families.map(f => (
                  <div key={f.name} className="flex gap-3 items-start">
                    <div className="w-3 h-3 rounded-full mt-1 shrink-0" style={{ backgroundColor: f.color }} />
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{f.name}</h5>
                        <span className="text-[#B86B5A]" style={{ fontSize: "10px" }}>({f.count})</span>
                      </div>
                      <p className="text-[#6B6355] mt-0.5" style={{ fontSize: "12px", lineHeight: 1.5 }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map conceptual */}
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white mb-6">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-4 pb-3 border-b border-white/15" style={{ fontSize: "12px" }}>
                Origines Geographiques
              </h4>
              <div className="space-y-3">
                {[
                  { region: "Afrique de l'Ouest", motifs: "Adinkra, Kente, Fani, Bogolan" },
                  { region: "Nigeria", motifs: "Adire, Broderies Haoussa, Aso-Oke" },
                  { region: "Afrique du Nord", motifs: "Losanges Berberes, Zellige" },
                  { region: "Afrique Centrale", motifs: "Ndop, Kuba, Raphia" },
                  { region: "Afrique de l'Est", motifs: "Kanga, Kitenge, Masai" },
                ].map(r => (
                  <div key={r.region} className="border-b border-white/8 pb-3 last:border-0 last:pb-0">
                    <h5 className="text-[#D4B68A]" style={{ fontSize: "13px" }}>{r.region}</h5>
                    <p className="text-white/50 mt-0.5" style={{ fontSize: "11px" }}>{r.motifs}</p>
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
              <Link to="/imprimes" className="flex items-center justify-between bg-[#E8DCCB] p-4 hover:bg-[#DFD0BD] transition-colors group">
                <div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>Explorer</span>
                  <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>Les Imprimes Tendances</h5>
                </div>
                <ArrowRight size={18} className="text-[#B86B5A] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Products Section */}
      <ProductsSection seed="motifs" accentColor="#B86B5A" title="Shopping motifs" subtitle="Textiles artisanaux" />

      <BannerCTA
        variant="dark"
        title="Commandez vos tissus &agrave; motifs sur mesure"
        subtitle="Nos artisans tisserands cr&eacute;ent des motifs exclusifs selon vos envies. Wax, bogolan, kente et plus."
        buttonText="Voir les tissus"
        buttonLink="/tissus"
        secondaryText="Contacter un artisan"
        secondaryLink="/boutiques"
      />
    </div>
  );
}