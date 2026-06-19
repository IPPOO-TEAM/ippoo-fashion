import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductsSection } from "../components/ProductsSection";
import { ExternalLink, MapPin, Heart } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const heroImg = "https://images.unsplash.com/photo-1769349661389-0737f39a8507?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduZXIlMjBhdGVsaWVyJTIwYWZyaWNhbiUyMHRleHRpbGV8ZW58MXx8fHwxNzczNTk5NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const runwayImg = "https://images.unsplash.com/photo-1590670796065-5c2469672e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBjYXR3YWxrJTIwbW9kZWwlMjB3YWxraW5nJTIwYXVkaWVuY2V8ZW58MXx8fHwxNzczODE0MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const streetImg = "https://images.unsplash.com/photo-1740991314530-eb652f68c5cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBwYW50cyUyMHNuZWFrZXJzJTIwbW9kZXJuJTIwZmFzaGlvbiUyMHdhbGk4&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const brands = [
  { name: "Maison Loza", category: "Pr\u00eat \u00e0 porter de luxe", origin: "Abidjan", desc: "Creations couture qui fusionnent heritage ivoirien et modernite parisienne.", rating: 5 },
  { name: "Studio Adire", category: "Pret-a-porter", origin: "Lagos", desc: "Pieces contemporaines en tissu adire traditionnel reinventees.", rating: 4 },
  { name: "Atelier Kente", category: "Accessoires", origin: "Accra", desc: "Sacs et bijoux en kente tisse main, entre artisanat et design.", rating: 5 },
  { name: "Bogolan Luxe", category: "Capsules", origin: "Bamako", desc: "Le bogolan eleve au rang de matiere premiere luxe.", rating: 4 },
  { name: "Dakar Couture", category: "Ceremonial", origin: "Dakar", desc: "Tenues ceremoniales senegalaises avec une finesse exceptionnelle.", rating: 5 },
  { name: "Sahel Design", category: "Pret-a-porter", origin: "Ouagadougou", desc: "Mode ethique et creative inspiree des couleurs du Sahel.", rating: 4 },
];

export function Marques() {
  return (
    <div>
      <EditableSection pageId="marques" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Marques</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
              Marques & Createurs
            </h1>
            <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Designers contemporains, ateliers textiles, artisans luxe du continent africain.
            </p>
          </div>
          <div className="hidden lg:block shrink-0 -mb-8">
            <img src="https://images.unsplash.com/photo-1769349661389-0737f39a8507?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduZXIlMjBhdGVsaWVyJTIwYWZyaWNhbiUyMHRleHRpbGV8ZW58MXx8fHwxNzczNTk5NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Marques IPPOO" className="w-[140px] h-auto drop-shadow-[0_8px_30px_rgba(184,107,90,0.12)]" />
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <div className="group block mb-8 cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={heroImg} alt="Marques" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>Portrait</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.25 }}>
                    Les ateliers africains qui reinventent le luxe artisanal contemporain
                  </h2>
                </div>
              </div>
            </div>

            {/* Brands */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Createurs a Decouvrir</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {brands.map((b, i) => (
                <div key={b.name} className="border border-black/5 p-5 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{b.category}</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{b.origin}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }} className="mb-1.5">{b.name}</h4>
                  <p className="text-[#6B6355] mb-2" style={{ fontSize: "13px", lineHeight: 1.5 }}>{b.desc}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Heart key={si} size={12} className={si < b.rating ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { cat: "Decouverte", title: "5 jeunes labels africains a suivre absolument", image: runwayImg },
                { cat: "Analyse", title: "Luxe artisanal : reconnaitre une piece d'exception", image: streetImg },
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
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Nos Criteres</h4>
              <div className="space-y-4">
                {[
                  { icon: ExternalLink, label: "Qualite des matieres", desc: "Tissus, finitions et construction" },
                  { icon: MapPin, label: "Coherence creative", desc: "Vision artistique et identite" },
                ].map((c) => (
                  <div key={c.label} className="flex gap-3 items-start">
                    <div className="w-9 h-9 rounded-full bg-[#E8DCCB] flex items-center justify-center shrink-0">
                      <c.icon size={16} className="text-[#B86B5A]" />
                    </div>
                    <div>
                      <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{c.label}</h5>
                      <p className="text-[#6B6355]" style={{ fontSize: "11px" }}>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>Newsletter Createurs</h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Decouvertes, portraits et analyses chaque semaine.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'abonner
              </button>
            </div>
          </aside>
        </div>
      </div>

      <ProductsSection seed="marques" accentColor="#D4B68A" title="Shopping createurs" subtitle="Pieces d'exception" />
    </div>
  );
}