import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { Droplets, Sun, Leaf, Wind } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1772616748530-7cd73053f326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBzcGElMjBjYW5kbGVzJTIwYmF0aCUyMHJlbGF4YXRpb24lMjBwZWFjZWZ1bCUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzc5ODYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const skincareImg = "https://images.unsplash.com/photo-1737099970624-4685d194ebe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBpbmdyZWRpZW50cyUyMG9yZ2FuaWMlMjBoZXJicyUyMGNyZWFtJTIwYm93bHxlbnwxfHx8fDE3NzM3OTg2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const afroImg = "https://images.unsplash.com/photo-1758432169225-216a407c181f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB6ZW4lMjBtZWRpdGF0aW9uJTIwcGVhY2VmdWwlMjBnYXJkZW4lMjBuYXR1cmV8ZW58MXx8fHwxNzczNzk4MjM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const rituals = [
  { icon: Droplets, title: "Hydratation Profonde", desc: "Rituel au beurre de karite et huile de baobab pour une peau nourrie en profondeur.", time: "Soir" },
  { icon: Sun, title: "Eclat du Matin", desc: "Serum vitamine C, brume hydratante et protection solaire pour demarrer lumineuse.", time: "Matin" },
  { icon: Leaf, title: "Detox Naturelle", desc: "Masque a l'argile ghassoul et eau florale pour purifier et ressourcer la peau.", time: "Hebdo" },
  { icon: Wind, title: "Moment Calme", desc: "Bain aromatique aux huiles essentielles, gommage doux et auto-massage.", time: "Weekend" },
];

const benefits = [
  "Peau hydratee et lumineuse tout au long de la journee",
  "Reduction visible du stress sur le visage et le corps",
  "Sensation de bien-etre durable apres chaque rituel",
  "Ingredients naturels respectueux de la peau et de l'environnement",
  "Routines courtes adaptees aux emplois du temps charges",
];

export function Zen() {
  return (
    <div>
      <EditableSection pageId="zen" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Bien-Etre</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
          Zen & Bien-Etre
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Rituels beaute naturels, soins ancestraux et moments de calme pour se ressourcer.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8 cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={heroImg} alt="Zen" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Dossier</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Soins naturels africains : les rituels ancestraux pour une beaute rayonnante
                  </h2>
                </div>
              </div>
            </div>

            {/* Rituals */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Nos Rituels</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {rituals.map((r, i) => (
                <div key={r.title}
                  className="bg-[#F5F0EB] p-5 hover:shadow-sm transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#E8DCCB] flex items-center justify-center">
                      <r.icon size={18} className="text-[#B86B5A]" />
                    </div>
                    <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{r.time}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }} className="mb-1">{r.title}</h4>
                  <p className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>{r.desc}</p>
                </div>
              ))}
            </div>

            {/* Articles */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>A lire</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { cat: "Soin", title: "Les huiles africaines essentielles pour une peau eclatante", image: skincareImg },
                { cat: "Beaute", title: "Self-care : se reconnecter a soi a travers les rituels beaute", image: afroImg },
              ].map((a, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden mb-3">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{a.cat}</span>
                  <h4 className="mt-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.35 }}>{a.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Les Bienfaits</h4>
              <div className="space-y-3">
                {benefits.map((b, i) => (
                  <div key={i}
                    className="flex gap-3 items-start bg-white/60 p-3.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B86B5A] mt-1.5 shrink-0" />
                    <p className="text-[#1A1A1A]/70" style={{ fontSize: "13px", lineHeight: 1.5 }}>{b}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden">
              <ImageWithFallback src={heroImg} alt="Bien-etre" className="w-full aspect-[3/4] object-cover" />
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="Soins naturels, huiles essentielles et accessoires bien-&ecirc;tre africains"
        buttonText="Explorer"
        buttonLink="/marketplace"
        variant="accent"
      />

      <ProductsSection seed="zen" accentColor="#10B981" title="Shopping bien-etre" subtitle="Soins naturels" />

      <BannerCTA
        variant="dark"
        title="Offrez-vous un moment de s&eacute;r&eacute;nit&eacute;"
        subtitle="D&eacute;couvrez nos rituels bien-&ecirc;tre inspir&eacute;s des traditions africaines et nos produits 100% naturels."
        buttonText="D&eacute;couvrir les soins"
        buttonLink="/cosmetique"
        secondaryText="Lire nos guides"
        secondaryLink="/blog"
      />
    </div>
  );
}