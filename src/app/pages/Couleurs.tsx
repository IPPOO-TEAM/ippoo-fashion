import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import figColorful from "figma:asset/98f23ebc2627d6879db5047c5558d9626d2e8141.png";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1768289222318-fd35f29a8403?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ28lMjBmYWJyaWMlMjBhZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBwYXR0ZXJufGVufDF8fHx8MTc3MzU5OTUzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const textileImg = "https://images.unsplash.com/photo-1761498186739-90a020de29a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXJyYWNvdHRhJTIwZmFicmljJTIwdGV4dGlsZSUyMGNvbG9yJTIwcGFsZXR0ZXxlbnwxfHx8fDE3NzM1OTk1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const afroImg = "https://images.unsplash.com/photo-1737357127080-e04402cc1ef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwaGFpciUyMGN1cmx5JTIwYmVhdXR5JTIwc21pbGUlMjBqb3l8ZW58MXx8fHwxNzczNzk4NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const elegantImg = "https://images.unsplash.com/photo-1712196053033-d35490ace1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwbG9uZyUyMGRyZXNzJTIwd2FybSUyMGxpZ2h0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczODE1NTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const palettes = [
  { name: "Terre & Sable", colors: ["#B86B5A", "#D4B68A", "#E8DCCB", "#8B6F47", "#C9A882"], desc: "Teintes chaudes inspirees des paysages africains." },
  { name: "Indigo Profond", colors: ["#1B3A5C", "#2C5F8A", "#4A7FB5", "#E8DCCB", "#1A1A1A"], desc: "L'intensite de l'indigo traditionnel revisitee." },
  { name: "Safran & Or", colors: ["#E8A317", "#D4B68A", "#F5E6CC", "#B86B5A", "#3D2B1F"], desc: "Eclat dore et chaleur solaire." },
  { name: "Prune & Ivoire", colors: ["#5C2D50", "#8B4573", "#E8DCCB", "#D4B68A", "#1A1A1A"], desc: "Contraste sophistique et moderne." },
];

const tips = [
  { title: "Illuminer le teint", desc: "Choisissez des couleurs qui contrastent avec votre carnation pour un eclat immediat. Les tons dores et terracotta subliment les peaux foncees." },
  { title: "Creer de la profondeur", desc: "Les camaieux bien construits ajoutent de la dimension. Variez les nuances d'une meme famille de couleur pour un resultat riche." },
  { title: "Introduire la couleur subtilement", desc: "Un foulard, un sac ou un rouge a levres suffisent pour apporter du relief sans transformer toute la garde-robe." },
];

const articles = [
  { cat: "Colorimetrie", title: "Indigo, safran, prune : maitriser les couleurs qui illuminent votre teint", image: heroImg },
  { cat: "Harmonie", title: "L'art du camaieu : la profondeur avec une seule famille de couleur", image: afroImg },
  { cat: "Astuces", title: "Introduire la couleur dans un dressing 100% neutre", image: elegantImg },
];

export function Couleurs() {
  return (
    <div>
      <EditableSection pageId="couleurs" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Couleurs</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
              Couleurs & Formes
            </h1>
            <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Palettes, contrastes et harmonie. L'art de la couleur au service du style.
            </p>
          </div>
          <div
            className="hidden lg:block shrink-0 -mb-8"
          >
            <img src={figColorful} alt="Couleurs IPPOO" className="w-[150px] h-auto drop-shadow-[0_8px_30px_rgba(201,168,76,0.15)]" />
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8 cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={heroImg} alt="Couleurs" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Dossier</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Les teintes du continent : comment les couleurs africaines inspirent la mode mondiale
                  </h2>
                </div>
              </div>
            </div>

            {/* Palettes */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Palettes Inspirantes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {palettes.map((p, i) => (
                <div key={p.name} className="bg-white border border-black/5 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex h-24">
                    {p.colors.map((c, ci) => <div key={ci} className="flex-1" style={{ backgroundColor: c }} />)}
                  </div>
                  <div className="p-4">
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }} className="mb-1">{p.name}</h4>
                    <p className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }}>{p.desc}</p>
                    <div className="flex gap-2 mt-3">
                      {p.colors.map((c, ci) => (
                        <div key={ci} className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full border border-black/5" style={{ backgroundColor: c }} />
                          <span className="text-[#6B6355]/60 mt-0.5" style={{ fontSize: "8px" }}>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Articles */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>A lire</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {articles.map((a, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden mb-3">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{a.cat}</span>
                  <h4 className="mt-1 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.35 }}>{a.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Guide Pratique</h4>
              <div className="space-y-5">
                {tips.map((t, i) => (
                  <div key={i} className="border-b border-black/5 pb-4 last:border-0 last:pb-0">
                    <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }} className="mb-1.5">{t.title}</h5>
                    <p className="text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden">
              <ImageWithFallback src={textileImg} alt="Textiles" className="w-full aspect-[3/4] object-cover" />
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="D&eacute;couvrez nos pi&egrave;ces class&eacute;es par couleur dans le catalogue"
        buttonText="Explorer par couleur"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ProductsSection seed="couleurs" accentColor="#B86B5A" title="Shopping couleurs" subtitle="Nos essentiels" />

      <BannerCTA
        variant="terracotta"
        title="Trouvez votre palette id&eacute;ale"
        subtitle="Notre guide colorim&eacute;trique vous aide &agrave; identifier les couleurs qui subliment votre teint."
        buttonText="Conseil personnalis&eacute;"
        buttonLink="/conseil-personnalise"
      />
    </div>
  );
}