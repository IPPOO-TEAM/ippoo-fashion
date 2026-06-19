import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1661256545534-9770a8ea2146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW90aGVyJTIwYmFieSUyMHN0eWxpc2glMjBtb2Rlcm58ZW58MXx8fHwxNzczNTk5NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const elegantImg = "https://images.unsplash.com/photo-1672487074224-4db3ffde484c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc29waGlzdGljYXRlZCUyMG91dGZpdCUyMGNvY2t0YWlsJTIwZXZlbmluZyUyMGNoaWN8ZW58MXx8fHwxNzczODE1NTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const summerImg = "https://images.unsplash.com/photo-1658239827693-6665bfde11bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW90aGVyJTIwY2hpbGQlMjBzdHlsaXNoJTIwbW9kZXJuJTIwZmFtaWx5JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczODE0Mjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const formulas = [
  { name: "La Formule Express", items: "Jean droit + blouse fluide + baskets blanches", occasion: "Courses, ecole, cafe" },
  { name: "La Formule Bureau", items: "Pantalon taille haute + top structure + blazer", occasion: "Reunion, rendez-vous pro" },
  { name: "La Formule Weekend", items: "Robe longue + sandales + panier", occasion: "Brunch, sortie en famille" },
  { name: "La Formule Soiree", items: "Jupe midi + body elegant + talons", occasion: "Diner, evenement" },
];

export function FemmesMamans() {
  return (
    <div>
      <EditableSection pageId="femmes-mamans" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Femmes & Mamans</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
          Femmes & Mamans
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Style pratique, confort elegant. Pour les femmes actives qui veulent se sentir belles chaque jour.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8 cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={heroImg} alt="Femmes & Mamans" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>A la une</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Maternite et style : comment rester soi-meme avec elegance et confort
                  </h2>
                </div>
              </div>
            </div>

            {/* Articles */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>A lire</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { cat: "Style", title: "S'habiller apres l'accouchement : retrouver confiance et allure", image: elegantImg },
                { cat: "Pratique", title: "Dressing fonctionnel : les pieces qui sauvent chaque matin", image: summerImg },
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
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Formules Pretes a Porter</h4>
              <div className="space-y-4">
                {formulas.map((f) => (
                  <div key={f.name} className="bg-white p-4 hover:shadow-sm transition-shadow cursor-pointer">
                    <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }} className="mb-1">{f.name}</h5>
                    <p className="text-[#1A1A1A]/70" style={{ fontSize: "12px", lineHeight: 1.5 }}>{f.items}</p>
                    <span className="text-[#B86B5A] mt-1 block" style={{ fontSize: "10px" }}>{f.occasion}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>Newsletter Mamans</h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Conseils style, confort et bien-etre chaque semaine.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'abonner
              </button>
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="V&ecirc;tements confortables et &eacute;l&eacute;gants pour mamans &mdash; livr&eacute;s chez vous"
        buttonText="Voir la s&eacute;lection"
        buttonLink="/marketplace"
        variant="dark"
      />

      <ProductsSection seed="femmes" accentColor="#B86B5A" title="Shopping mamans" subtitle="Style & confort" />

      <BannerCTA
        variant="gradient"
        title="Mamans IPPOO : style et confort au quotidien"
        subtitle="Rejoignez notre communaut&eacute; et recevez des conseils mode adapt&eacute;s &agrave; chaque &eacute;tape de la maternit&eacute;."
        buttonText="Rejoindre le Club IPPOO"
        buttonLink="/club-ippoo"
      />
    </div>
  );
}