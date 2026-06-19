import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Clock, Eye, Zap, TrendingUp, Sparkles } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1650057947130-9d465d4f240f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjBmYXNoaW9uJTIwY29sbGVjdGlvbiUyMHNwcmluZyUyMHJ1bndheSUyMG1vZGVsfGVufDF8fHx8MTc3MzYwOTk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  collection: "https://images.unsplash.com/photo-1689141957558-9f7264494ac8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3aGl0ZSUyMGxpbmVuJTIwb3V0Zml0JTIwbWluaW1hbGlzdCUyMGNoaWN8ZW58MXx8fHwxNzczODE0Mjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  brand: "https://images.unsplash.com/photo-1770283556410-426d250b4196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGJyYW5kJTIwZGVzaWduZXIlMjBhdGVsaWVyJTIwc2V3aW5nfGVufDF8fHx8MTc3MzYwOTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  selection: "https://images.unsplash.com/photo-1762834923135-f125e65b88eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHJhY2slMjBib3V0aXF1ZSUyMGNvbG9yZnVsJTIwZHJlc3Nlc3xlbnwxfHx8fDE3NzM2MTQ3NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gold: "https://images.unsplash.com/photo-1764265149077-b9b0dde8970b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM1OTk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1767294344040-4563fbc2ad5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZGVzaWduZXIlMjBmYXNoaW9uJTIwcnVud2F5JTIwYmFja3N0YWdlJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NzM4MTQyODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const newArrivals = [
  { id: 1, type: "Collection", title: "Maison Loza, Collection Terre Promise SS26", image: img.collection, date: "15 Mars 2026", pieces: 24, desc: "Une collection inspiree des paysages d'Afrique de l'Est, entre terres ocre et ciels infinis." },
  { id: 2, type: "Lancement", title: "NKlass Shoes, Premiere ligne de sacs en cuir", image: img.brand, date: "13 Mars 2026", pieces: 8, desc: "La marque de chaussures nigeriane se lance dans la maroquinerie avec une collection capsule." },
  { id: 3, type: "Selection", title: "Selection du mois : Mars 2026 par la redaction IPPOO", image: img.selection, date: "10 Mars 2026", pieces: 15, desc: "Nos coups de coeur editoriaux du mois, mode, beaute et accessoires." },
];

const articles = [
  { id: 1, cat: "Lancement", title: "Naya Beauty lance une gamme de soins au baobab bio", excerpt: "La marque ivoirienne elargit sa gamme avec 5 nouveaux soins certifies bio.", image: img.gold, date: "15 Mars 2026", readTime: "5 min", views: 4320 },
  { id: 2, cat: "Defiles", title: "Dakar Fashion Week SS26 : les defiles a ne pas manquer", excerpt: "Apercu des collections les plus attendues de la semaine de la mode dakaroise.", image: img.runway, date: "14 Mars 2026", readTime: "8 min", views: 6780 },
  { id: 3, cat: "Capsule", title: "Vlisco x IPPOO : une capsule exclusive en edition limitee", excerpt: "Collaboration inedite entre le geant du wax et notre plateforme pour 5 pieces exclusives.", image: img.collection, date: "12 Mars 2026", readTime: "6 min", views: 5670 },
  { id: 4, cat: "Tendance", title: "Les 8 pieces qui vont tout casser au printemps 2026", excerpt: "Notre radar anticipe les bestsellers de la saison, a ajouter a votre wishlist.", image: img.selection, date: "10 Mars 2026", readTime: "7 min", views: 3980 },
];

export function Nouveautes() {
  return (
    <div>
      <EditableSection pageId="nouveautes" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Nouveautes</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Nouveautes" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#F97316" }}>Nouveautes</span>
              <span className="text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Mars 2026</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Dernieres nouveautes
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Collections recentes, lancements de marques et selections mensuelles curatees par la redaction IPPOO.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Just in</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>A la une ce mois-ci</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {newArrivals.map((n, i) => (
              <motion.div key={n.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer h-full" style={{ aspectRatio: i === 0 ? "3/4" : "4/5" }}>
                  <ImageWithFallback src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-75" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="px-2 py-0.5 text-white uppercase tracking-[0.1em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#F97316" }}>{n.type}</span>
                    <h3 className="text-white m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", lineHeight: 1.3 }}>{n.title}</h3>
                    <p className="text-white/50 m-0 mb-3 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{n.desc}</p>
                    <div className="flex items-center gap-3 text-white/40">
                      <span style={{ fontSize: "10px", fontWeight: 700 }}>{n.date}</span>
                      <span style={{ fontSize: "10px", fontWeight: 700 }}>{n.pieces} pieces</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Actualites</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Articles & lancements</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-black/6 hover:border-black/15 overflow-hidden cursor-pointer hover:shadow-sm transition-all">
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-[#F97316] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                  <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                  <p className="text-[#6B6355] m-0 mb-2 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-3 text-[#6B6355]">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={10} /> {a.views.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductsSection seed="nouveautes" count={8} title="Nouveaux produits" subtitle="Fraichement arrive" accentColor="#F97316" />

      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20 text-center">
          <Zap size={24} className="text-[#F97316] mx-auto mb-4" />
          <h2 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)" }}>Soyez les premieres informees</h2>
          <p className="text-white/35 max-w-md mx-auto mb-8" style={{ fontSize: "13px", lineHeight: 1.7 }}>Lancements exclusifs et nouveautes dans votre boite mail.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 bg-white/8 border border-white/15 px-5 py-3 text-white placeholder-white/25 text-[13px]" />
            <button className="text-white px-6 py-3 uppercase tracking-[0.12em] hover:opacity-90 transition-opacity" style={{ fontSize: "11px", fontWeight: 700, backgroundColor: "#F97316" }}>S'abonner</button>
          </div>
        </div>
      </section>
    </div>
  );
}