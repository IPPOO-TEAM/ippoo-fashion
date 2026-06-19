import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Feather, ArrowRight, Check, ChevronRight, Star, Eye, Clock, Shirt, Sparkles, Heart, Scissors } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1746868908744-7bafce51a9e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBmaXR0ZWQlMjBkcmVzcyUyMHNpbGhvdWV0dGUlMjBlbGVnYW50JTIwZmFzaGlvbiUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzM4Mjg0NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  draped: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBkcmFwZWQlMjBmYWJyaWMlMjBzaWxrJTIwd3JhcCUyMGRyZXNzJTIwZmxvd2luZ3xlbnwxfHx8fDE3NzM4Mjg0Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  minimal: "https://images.unsplash.com/photo-1739424464070-63b6cc9086aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtaW5pbWFsaXN0JTIwY2hpYyUyMHNpbXBsZSUyMGVsZWdhbnQlMjBibGFjayUyMG91dGZpdHxlbnwxfHx8fDE3NzM4Mjg0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const coupes = [
  { title: "La robe portefeuille", desc: "La coupe cache-c\u0153ur qui marque la taille et cr\u00e9e un d\u00e9collet\u00e9 flatteur. Elle convient \u00e0 toutes les morphologies et s'adapte \u00e0 toutes les occasions.", avantage: "Universellement flatteuse", image: img.draped },
  { title: "Le pantalon taille haute", desc: "Allonge la silhouette, affirme la taille, donne de la pr\u00e9sence. En version fluide pour la gr\u00e2ce, ajust\u00e9 pour la structure.", avantage: "\u00c9l\u00e8gue visuellement", image: img.hero },
  { title: "Le blazer structur\u00e9", desc: "La pi\u00e8ce d'autorit\u00e9 par excellence. \u00c9paules l\u00e9g\u00e8rement marqu\u00e9es, taille cintr\u00e9e, longueur mi-fesse : le blazer qui fait tout.", avantage: "Autorit\u00e9 \u00e9l\u00e9gante", image: img.minimal },
  { title: "La jupe crayon midi", desc: "Suit les courbes avec pr\u00e9cision, arr\u00eate au genou pour un effet classique intemporel. Le v\u00eatement de la femme qui sait ce qu'elle veut.", avantage: "Pr\u00e9cision des courbes", image: img.draped },
];

const matieres = [
  { nom: "Soie & Satin", effet: "Captent la lumi\u00e8re, effleurent la peau, cr\u00e9ent un mouvement fluide et sensuel.", icon: Sparkles },
  { nom: "Cr\u00eape & Jersey", effet: "Tombent avec gr\u00e2ce, \u00e9pousent les formes sans coller. Le confort de l'\u00e9l\u00e9gance.", icon: Feather },
  { nom: "Dentelle & Tulle", effet: "R\u00e9v\u00e8lent par transparence, jouent avec l'imaginaire. Le charme du d\u00e9voilement subtil.", icon: Heart },
  { nom: "Cuir & Velours", effet: "Affirment la pr\u00e9sence, ajoutent de la texture et du caract\u00e8re. Pour une s\u00e9duction assumée.", icon: Star },
];

const articles = [
  { id: 1, cat: "COUPES", title: "Les 5 coupes qui sculptent la silhouette sans effort", excerpt: "Robe portefeuille, pantalon taille haute, blazer ajust\u00e9... Les pi\u00e8ces cl\u00e9s pour valoriser chaque morphologie.", date: "16 Mars 2026", readTime: "7 min", views: 3420 },
  { id: 2, cat: "MATI\u00c8RES", title: "Soie, satin, cr\u00eape : les tissus de la s\u00e9duction", excerpt: "Comment choisir la mati\u00e8re qui capte la lumi\u00e8re et accompagne chaque mouvement.", date: "14 Mars 2026", readTime: "6 min", views: 2870 },
  { id: 3, cat: "SILHOUETTE", title: "L'\u00e9quilibre ajust\u00e9/fluide : la r\u00e8gle d'or", excerpt: "Pi\u00e8ce moulante en haut + fluide en bas, ou l'inverse. La cl\u00e9 d'une allure raffin\u00e9e.", date: "12 Mars 2026", readTime: "5 min", views: 2150 },
  { id: 4, cat: "D\u00c9TAIL", title: "Les d\u00e9tails qui changent tout : fente, d\u00e9collet\u00e9, dos nu", excerpt: "Un seul point de r\u00e9v\u00e9lation suffit. L'art de montrer juste ce qu'il faut.", date: "10 Mars 2026", readTime: "6 min", views: 4100 },
];

const regles = [
  { num: "01", titre: "Une seule zone d\u00e9voil\u00e9e", texte: "D\u00e9collet\u00e9 OU dos OU jambes. Jamais tout en m\u00eame temps. Le myst\u00e8re est plus s\u00e9duisant que la r\u00e9v\u00e9lation totale." },
  { num: "02", titre: "La coupe avant la marque", texte: "Un v\u00eatement bien coup\u00e9 \u00e0 petit prix vaut mieux qu'un cr\u00e9ateur mal ajust\u00e9. La coupe est le v\u00e9ritable luxe." },
  { num: "03", titre: "La pi\u00e8ce signature", texte: "Avoir une pi\u00e8ce qu'on porte r\u00e9guli\u00e8rement et qui dit quelque chose de soi : un type de col, une coupe, un accessoire." },
  { num: "04", titre: "Le mouvement", texte: "Un v\u00eatement s\u00e9duisant est un v\u00eatement dans lequel on se d\u00e9place avec aisance. La contrainte tue le charme." },
  { num: "05", titre: "L'essayage critique", texte: "Se regarder de dos, de profil, en mouvement. S'asseoir avec. Si \u00e7a tire, \u00e7a remonte ou \u00e7a boudine : ce n'est pas la bonne taille." },
];

export function SeductionVetement() {
  return (
    <div>
      <EditableSection pageId="seduction-vetement" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">{"S\u00e9duction"}</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>{"S\u00e9duire par le V\u00eatement"}</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt={"S\u00e9duire par le V\u00eatement"} className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#B86B5A" }}>Dimension 1</span>
              <Feather size={16} className="text-[#B86B5A]" />
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              {"S\u00e9duire par le V\u00eatement"}
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              {"L'\u00e9quilibre entre ajust\u00e9 et fluide, entre peau d\u00e9voil\u00e9e et zones couvertes. Les coupes qui sculptent la silhouette avec subtilit\u00e9."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8 text-center">
          <Feather size={24} className="text-[#B86B5A] mx-auto mb-4" />
          <h2 className="text-[#1A1A1A] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
            {"L'art des coupes qui sculptent"}
          </h2>
          <p className="text-[#6B6355]" style={{ fontSize: "14px", lineHeight: 1.9 }}>
            {"Le v\u00eatement est la premi\u00e8re impression que l'on donne. Avant les mots, avant le parfum, avant le regard \u2014 il y a la silhouette. Les coupes, les mati\u00e8res, les d\u00e9tails racontent une histoire de pr\u00e9sence et de subtilit\u00e9."}
          </p>
        </div>
      </section>

      {/* COUPES ESSENTIELLES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Les essentielles</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>Les coupes qui s&eacute;duisent</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {coupes.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group overflow-hidden border border-black/5 hover:shadow-md transition-all">
                <div className="relative h-[220px] overflow-hidden">
                  <ImageWithFallback src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 left-3 bg-[#B86B5A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{c.avantage}</span>
                </div>
                <div className="p-5">
                  <h3 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{c.title}</h3>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MATIERES */}
      <section className="py-14 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>{"Mati\u00e8res"}</span>
            <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>{"Les tissus de la s\u00e9duction"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {matieres.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="border border-white/10 p-6 hover:border-[#B86B5A]/40 transition-colors">
                <m.icon size={24} className="text-[#B86B5A] mb-4" />
                <h4 className="text-white m-0 mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{m.nom}</h4>
                <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{m.effet}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REGLES D'OR */}
      <section className="py-14 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={img.draped} alt="Style" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>{"R\u00e8gles d'or"}</span>
              <h2 className="m-0 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {"Les 5 principes du v\u00eatement s\u00e9ducteur"}
              </h2>
              <div className="space-y-5">
                {regles.map((r, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-[#B86B5A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, opacity: 0.3 }}>{r.num}</span>
                    <div>
                      <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{r.titre}</h4>
                      <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.texte}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#B86B5A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Articles &amp; Conseils</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-[#FAFAF8] border border-black/5 p-5 hover:shadow-sm cursor-pointer transition-all">
                <span className="text-[#B86B5A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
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

      <ProductsSection seed="seduction-vetement" count={8} title={"Shopping S\u00e9duction"} subtitle={"Pi\u00e8ces s\u00e9lectionn\u00e9es"} accentColor="#B86B5A" />

      {/* CTA */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 text-center">
          <Feather size={24} className="text-[#B86B5A] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)" }}>
            {"Explorer les autres dimensions de la s\u00e9duction"}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/seduction/couleur" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Couleur</Link>
            <Link to="/seduction/beaute" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Beaut\u00e9"}</Link>
            <Link to="/seduction/attitude" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Attitude</Link>
            <Link to="/seduction/parfum" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Parfum</Link>
            <Link to="/seduction/facettes" className="px-5 py-2.5 border border-white/20 text-white hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Facettes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
