import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, Clock, Eye, Heart, Sun, Moon, Flame, Feather, Zap } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtdWx0aXBsZSUyMHN0eWxlcyUyMHZlcnNhdGlsZSUyMGZhc2hpb24lMjBsb29rcyUyMGNvbGxhZ2V8ZW58MXx8fHwxNzczODI4NDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  minimal: "https://images.unsplash.com/photo-1739424464070-63b6cc9086aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtaW5pbWFsaXN0JTIwY2hpYyUyMHNpbXBsZSUyMGVsZWdhbnQlMjBibGFjayUyMG91dGZpdHxlbnwxfHx8fDE3NzM4Mjg0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const facettes = [
  { icon: Moon, titre: "La Minimaliste", desc: "Moins c'est plus. Des lignes \u00e9pur\u00e9es, des couleurs neutres, une \u00e9l\u00e9gance qui ne crie pas. La s\u00e9duction dans la retenue et la pr\u00e9cision.", color: "#1A1A1A", signature: "Total look noir, bijou unique, parfum bois\u00e9", manifeste: "\"Je n'ai pas besoin d'en faire plus. Ma pr\u00e9sence parle.\"", vetements: ["Blazer noir structur\u00e9", "Pantalon droit", "Escarpins sobres"], beaute: "Teint parfait, zero maquillage visible", parfum: "Bois\u00e9 sec, v\u00e9tiver, cuir" },
  { icon: Sparkles, titre: "La Glamour", desc: "L'\u00e9clat assume. Paillettes, soie, talons vertigineux. Quand on entre dans une pi\u00e8ce, on est vue, entendue, remarqu\u00e9e.", color: "#C9A84C", signature: "Robe satin\u00e9e, clutch dor\u00e9e, smoky eye", manifeste: "\"La vie est trop courte pour ne pas briller.\"", vetements: ["Robe longue fendue", "Top \u00e0 sequins", "Talons sculpt\u00e9s"], beaute: "Smoky eye intense, l\u00e8vres bold", parfum: "Oriental floral, ambre, jasmin" },
  { icon: Moon, titre: "La Myst\u00e9rieuse", desc: "L'art de ne pas tout montrer. Silhouettes enveloppantes, regards voil\u00e9s, aura de myst\u00e8re. On veut en savoir plus.", color: "#6B4A8A", signature: "Manteau long, col montant, eyeliner", manifeste: "\"Le myst\u00e8re est le plus puissant des aphrodisiaques.\"", vetements: ["Trench long", "Col roul\u00e9", "Gants longs"], beaute: "Liner graphique, teint mat", parfum: "Oud, encens, cuir" },
  { icon: Sun, titre: "La Solaire", desc: "L'\u00e9nergie lumineuse. Couleurs vives, rire communicatif, mouvement libre. La s\u00e9duction dans la joie de vivre.", color: "#F97316", signature: "Robe color\u00e9e, sandales, peau nue", manifeste: "\"Mon \u00e9nergie est contagieuse, ma joie est magn\u00e9tique.\"", vetements: ["Robe portefeuille color\u00e9e", "Sandales plates dor\u00e9es", "Accessoires bold"], beaute: "Glow naturel, blush p\u00each\u00e9", parfum: "Agrumes, n\u00e9roli, fleur d'oranger" },
  { icon: Flame, titre: "La Rebelle", desc: "Les r\u00e8gles ? Quelles r\u00e8gles ? M\u00e9langer les genres, casser les codes, surprendre. La s\u00e9duction dans l'inattendu.", color: "#DC2626", signature: "Cuir + dentelle, baskets + robe, rouge \u00e0 l\u00e8vres dark", manifeste: "\"Je ne suis pas un genre, je suis un \u00e9tat d'esprit.\"", vetements: ["Perfecto cuir", "Jupe tulle + baskets", "Corset sur chemise"], beaute: "L\u00e8vres sombres, regard charbonneux", parfum: "Cuir, tabac, poivre" },
  { icon: Feather, titre: "La Romantique", desc: "La douceur comme force. Tissus fluides, tons poudr\u00e9s, d\u00e9tails d\u00e9licats. La s\u00e9duction dans la tendresse et la gr\u00e2ce.", color: "#D4568A", signature: "Robe fleurie, bijoux fins, parfum floral", manifeste: "\"La douceur n'est pas de la faiblesse. C'est de la gr\u00e2ce.\"", vetements: ["Robe midi fleurie", "Cardigan cachemire", "Sandales \u00e0 lacets"], beaute: "Blush rose, gloss transparent", parfum: "Rose, pivoine, musc blanc" },
];

const articles = [
  { id: 1, cat: "STYLE", title: "Quel archetype de s\u00e9duction \u00eates-vous ?", excerpt: "Un quiz et un guide pour identifier votre facette dominante et l'assumer pleinement.", date: "16 Mars 2026", readTime: "8 min", views: 6200 },
  { id: 2, cat: "LOOK", title: "Passer d'un style \u00e0 l'autre : le guide de transition", excerpt: "Minimaliste le lundi, glamour le samedi. Comment naviguer entre vos facettes.", date: "14 Mars 2026", readTime: "6 min", views: 3800 },
  { id: 3, cat: "INSPIRATION", title: "6 ic\u00f4nes africaines, 6 styles de s\u00e9duction", excerpt: "De Lupita Nyong'o \u00e0 Tiwa Savage : comment chaque ic\u00f4ne incarne sa facette unique.", date: "12 Mars 2026", readTime: "7 min", views: 4500 },
  { id: 4, cat: "CAPSULE", title: "La garde-robe capsule multi-facettes", excerpt: "20 pi\u00e8ces pour incarner toutes vos facettes. Le dressing intelligent de la femme plurielle.", date: "10 Mars 2026", readTime: "9 min", views: 5100 },
];

export function SeductionFacettes() {
  const [activeFacette, setActiveFacette] = React.useState(0);
  return (
    <div>
      <EditableSection pageId="seduction-facettes" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Toutes les Facettes</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Facettes" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#1A1A1A", border: "1px solid rgba(255,255,255,0.3)" }}>Dimension 6</span>
              <Sparkles size={16} className="text-[#C9A84C]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Toutes les Facettes
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"Minimaliste, glamour, myst\u00e9rieuse, solaire, rebelle, romantique. Chaque femme explore ce qui la rend unique et cr\u00e9e sa propre signature."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8 text-center">
          <Sparkles size={24} className="text-[#C9A84C] mx-auto mb-4" />
          <h2 className="text-[#1A1A1A] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            {"Vous n'\u00eates pas un seul style"}
          </h2>
          <p className="text-[#6B6355]" style={{ fontSize: "14px", lineHeight: 1.9 }}>
            {"La s\u00e9duction n'a pas une seule forme. Vous \u00eates plurielle, changeante, riche de contradictions magnifiques. Explorez chaque facette, trouvez votre dominante, et surtout : osez les m\u00e9langer."}
          </p>
        </div>
      </section>

      {/* FACETTES INTERACTIVES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>{"Arch\u00e9types"}</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les 6 arch\u00e9types de s\u00e9duction"}</h2>
          </div>

          {/* Tab selector */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {facettes.map((f, i) => {
              const Icon = f.icon;
              return (
                <button key={i} onClick={() => setActiveFacette(i)}
                  className={`px-4 py-2.5 border transition-all flex items-center gap-2 ${activeFacette === i ? "text-white" : "bg-white text-[#6B6355] border-black/10 hover:border-black/30"}`}
                  style={activeFacette === i ? { backgroundColor: f.color, borderColor: f.color, fontSize: "11px", fontWeight: 700 } : { fontSize: "11px", fontWeight: 700 }}>
                  <Icon size={14} /> {f.titre}
                </button>
              );
            })}
          </div>

          {/* Active facette detail */}
          <motion.div key={activeFacette} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            {(() => {
              const f = facettes[activeFacette];
              return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Manifeste */}
                  <div className="lg:col-span-1 p-8 flex flex-col justify-center" style={{ backgroundColor: f.color }}>
                    <f.icon size={32} className="text-white/80 mb-4" />
                    <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>{f.titre}</h3>
                    <p className="text-white/70 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }}>{f.desc}</p>
                    <blockquote className="text-white/90 m-0 border-l-2 border-white/30 pl-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontStyle: "italic", lineHeight: 1.5 }}>
                      {f.manifeste}
                    </blockquote>
                  </div>

                  {/* Details */}
                  <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="bg-[#FAFAF8] border border-black/5 p-5">
                      <span className="uppercase tracking-[0.15em] block mb-3" style={{ fontSize: "10px", fontWeight: 700, color: f.color }}>Signature Look</span>
                      <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "13px" }}>{f.signature}</p>
                      <div className="space-y-2">
                        {f.vetements.map((v, vi) => (
                          <div key={vi} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: f.color }} />
                            <span className="text-[#1A1A1A]" style={{ fontSize: "12px" }}>{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#FAFAF8] border border-black/5 p-5">
                      <span className="uppercase tracking-[0.15em] block mb-3" style={{ fontSize: "10px", fontWeight: 700, color: f.color }}>{"Beaut\u00e9"}</span>
                      <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px" }}>{f.beaute}</p>
                      <span className="uppercase tracking-[0.15em] block mb-3" style={{ fontSize: "10px", fontWeight: 700, color: f.color }}>Parfum</span>
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "13px" }}>{f.parfum}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </div>
      </section>

      {/* IMAGE EDITORIAL */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.minimal} alt="Multi-facettes" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Philosophie</span>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {"Explorez, m\u00e9langez, assumez"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Aucune femme n'est un seul arch\u00e9type. Vous pouvez \u00eatre minimaliste le matin au bureau et glamour le soir en soir\u00e9e. Myst\u00e9rieuse le premier rendez-vous et solaire le dixi\u00e8me."}
              </p>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                {"La cl\u00e9 est d'identifier vos facettes dominantes, de comprendre quand et comment les activer, et de cr\u00e9er un dressing qui sert toutes vos humeurs."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Articles Facettes</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-[#FAFAF8] border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#C9A84C] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#C9A84C] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "11px", lineHeight: 1.6 }}>{a.excerpt}</p>
                <div className="flex items-center gap-3 text-[#6B6355]">
                  <span className="flex items-center gap-1" style={{ fontSize: "10px" }}><Clock size={10} /> {a.readTime}</span>
                  <span className="flex items-center gap-1" style={{ fontSize: "10px" }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection seed="seduction-facettes" count={8} title="Shopping Multi-Facettes" subtitle={"Pi\u00e8ces polyvalentes"} accentColor="#C9A84C" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Sparkles size={24} className="text-[#C9A84C] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>{"Explorer les autres dimensions"}</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/vetement" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"V\u00eatement"}</Link>
            <Link to="/seduction/couleur" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Couleur</Link>
            <Link to="/seduction/beaute" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Beaut\u00e9"}</Link>
            <Link to="/seduction/attitude" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Attitude</Link>
            <Link to="/seduction/parfum" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Parfum</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
