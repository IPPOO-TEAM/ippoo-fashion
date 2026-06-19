import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, DualCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const weddingImg = "https://images.unsplash.com/photo-1656413089283-f4fe0eb2147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGNvdXBsZSUyMGVsZWdhbnQlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM1OTk1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const goldImg = "https://images.unsplash.com/photo-1741885179307-403129e9d80b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnJpZGUlMjB0cmFkaXRpb25hbCUyMHdlZGRpbmclMjBvdXRmaXQlMjBnb2xkJTIwamV3ZWxyeXxlbnwxfHx8fDE3NzM4MTQyNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const coupleImg = "https://images.unsplash.com/photo-1765292783362-91affd475cb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwZWxlZ2FudCUyMGZvcm1hbCUyMGV2ZW50fGVufDF8fHx8MTc3MzYwNDEzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const colorfulImg = "https://images.unsplash.com/photo-1599095856234-2b09e81f48f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGNvbG9ycyUyMHBhbGV0dGUlMjB2aWJyYW50JTIwZmFicmljJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzczODE1NTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const roles = [
  { role: "Mariee", tips: ["Silhouette sirene pour allonger", "Blanc casse ou ivoire pour sublimer la peau", "Accessoires dores pour l'eclat ceremoniel"] },
  { role: "Invitee", tips: ["Couleurs chaudes : terracotta, safran, indigo", "Eviter le blanc et le noir trop strict", "Miser sur une piece statement"] },
  { role: "Demoiselle d'Honneur", tips: ["Coordination de couleur avec subtilite", "Robes fluides et confortables", "Accessoires assortis mais personnels"] },
  { role: "Temoin", tips: ["Tenue distinctive mais harmonieuse", "Couleur qui se demarque avec elegance", "Style soigne du matin au soir"] },
];

const dressCodes = [
  { code: "Traditionnel Africain", desc: "Boubou couture, agbada, kaba : les tenues traditionnelles sublimees dans des tissus nobles." },
  { code: "Chic Contemporain", desc: "Melange de codes modernes et de references culturelles pour une allure actuelle et raffinee." },
  { code: "Garden Party", desc: "Tissus legers, couleurs florales, silhouettes aeriennes pour les celebrations en exterieur." },
  { code: "Soiree de Gala", desc: "Longues robes, textures luxueuses, bijoux statement pour un effet spectaculaire." },
];

export function Mariages() {
  return (
    <div>
      <EditableSection pageId="mariages" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Mariages</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
          Mariages & Evenements
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Elegance ceremonielle, tenues traditionnelles modernisees, ornements dores et conseils pratiques.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8 cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={weddingImg} alt="Mariages" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Guide Complet</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Mariage africain : le guide ultime pour une celebration elegante et authentique
                  </h2>
                </div>
              </div>
            </div>

            {/* Roles grid */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Votre Tenue selon votre Role</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {roles.map((r, i) => (
                <div key={r.role} className="bg-[#F5F0EB] p-5 hover:shadow-sm transition-shadow">
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }} className="mb-3 text-[#B86B5A]">{r.role}</h4>
                  <ul className="space-y-2">
                    {r.tips.map((t, ti) => (
                      <li key={ti} className="flex gap-2 items-start">
                        <span className="w-1 h-1 rounded-full bg-[#D4B68A] mt-2 shrink-0" />
                        <span className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.5 }}>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Articles row */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Inspirations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { cat: "Accessoires", title: "Bijoux dores et ornements ceremoniels iconiques", image: goldImg },
                { cat: "Invitee", title: "Comment briller sans voler la vedette a la mariee", image: coupleImg },
                { cat: "Couleurs", title: "Les palettes ideales pour un mariage de saison", image: colorfulImg },
              ].map((a, i) => (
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
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white mb-6">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-4 pb-3 border-b border-white/15" style={{ fontSize: "12px" }}>Dress Codes</h4>
              <div className="space-y-4">
                {dressCodes.map((dc) => (
                  <div key={dc.code} className="border-b border-white/8 pb-4 last:border-0 last:pb-0">
                    <h5 className="text-[#D4B68A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px" }}>{dc.code}</h5>
                    <p className="text-white/50 mt-1" style={{ fontSize: "12px", lineHeight: 1.6 }}>{dc.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F5F0EB] p-5 lg:p-6">
              <h4 className="uppercase tracking-[0.12em] mb-3" style={{ fontSize: "12px" }}>Besoin de Conseils ?</h4>
              <p className="text-[#6B6355] mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Recevez nos guides mariages et evenements directement par email.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white border border-black/8 px-4 py-2.5 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'inscrire
              </button>
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="Robes de mari&eacute;e, costumes de c&eacute;r&eacute;monie et accessoires &mdash; tout pour le grand jour"
        buttonText="Voir la collection"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ProductsSection seed="mariages" accentColor="#D4B68A" title="Shopping ceremonie" subtitle="Selection fete" />

      <BannerCTA
        variant="dark"
        title="Planifiez votre mariage avec IPPOO"
        subtitle="Conseil styling mari&eacute;e, coordination de tenues pour le cortège et guide des dress codes africains."
        buttonText="Prendre rendez-vous"
        buttonLink="/conseil-personnalise"
        secondaryText="Explorer les boutiques"
        secondaryLink="/boutiques"
      />
    </div>
  );
}