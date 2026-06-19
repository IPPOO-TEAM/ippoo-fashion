import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ArrowRight, Music, Headphones, Mic, Play, Star, Clock, TrendingUp, Heart, Eye, Lightbulb, ChevronRight } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1572124013743-1997454e3aa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbXVzaWMlMjBmYXNoaW9uJTIwY29uY2VydCUyMHN0eWxlfGVufDF8fHx8MTc3Mzc4OTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1583166614230-ce6c3a0d20b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbXVzaWMlMjBmZXN0aXZhbCUyMGNvbG9yZnVsJTIwZGFuY2UlMjBmYXNoaW9uJTIwY3Jvd2R8ZW58MXx8fHwxNzczNzk4NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vinyl: "https://images.unsplash.com/photo-1760302318644-40cb22d44a99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMGNvbGxlY3Rpb24lMjByZXRybyUyMG11c2ljfGVufDF8fHx8MTc3Mzc5MTQwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colorful: "https://images.unsplash.com/photo-1676220849540-b7566a366321?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3RyZWV0d2VhciUyMHlvdW5nJTIwd29tYW4lMjB2aWJyYW50JTIwb3V0Zml0JTIwdXJiYW58ZW58MXx8fHwxNzczNzk4NjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const genres = [
  { name: "Afrobeats", desc: "Le style Wizkid, Burna Boy : looks urbains, chaînes dorées, ensembles colorés et sneakers premium.", color: "#F97316", articles: 18, image: img.street },
  { name: "Amapiano", desc: "Élégance sud-africaine décontractée : bucket hats, lunettes vintage et coupes oversize.", color: "#0066FF", articles: 12, image: img.colorful },
  { name: "Coupé-Décalé", desc: "L'exubérance vestimentaire ivoirienne : sapologie, costumes flashy et accessoires excentriques.", color: "#D4568A", articles: 9, image: img.hero },
  { name: "Afro-Jazz", desc: "Sophistication et nonchalance : bérets, manteaux structurés et bijoux ethniques.", color: "#10B981", articles: 7, image: img.vinyl },
  { name: "Hip-Hop Africain", desc: "Streetwear revisité aux couleurs du continent : wax meets sneakers, graffiti meets bogolan.", color: "#EF4444", articles: 14, image: img.street },
  { name: "Mbalax", desc: "Le chic sénégalais en mouvement : boubous modernes, grands boubous brodés et bijoux en or.", color: "#C9A84C", articles: 8, image: img.colorful },
];

const playlists = [
  { title: "Getting Ready · Afrobeats Energy", tracks: 24, duration: "1h32", mood: "Énergie", color: "#F97316" },
  { title: "Soirée Élégante · Jazz & Soul", tracks: 18, duration: "1h15", mood: "Sophistiqué", color: "#10B981" },
  { title: "Runway Walk · Fashion Week Vibes", tracks: 20, duration: "1h20", mood: "Confiance", color: "#D4568A" },
  { title: "Sunday Chill · Amapiano Doux", tracks: 16, duration: "58 min", mood: "Détente", color: "#0066FF" },
];

const icones = [
  { name: "Beyoncé", influence: "L'art de m\u00ealer pr\u00eat \u00e0 porter de luxe africain et glamour international. Ses looks en wax et en créateurs africains ont révolutionné les tapis rouges.", genre: "R&B / Pop", image: img.colorful },
  { name: "Burna Boy", influence: "Le style décontracté-luxe qui a redéfini la garde-robe masculine africaine. Pioneer du casual premium en Afrique.", genre: "Afrobeats", image: img.street },
  { name: "Tiwa Savage", influence: "Ankara contemporain et accessoires statement sur scène. Sa capacité à mixer tradition et modernité inspire toute une génération.", genre: "Afrobeats", image: img.hero },
  { name: "Aya Nakamura", influence: "Streetwear parisien infusé de références africaines. Son style détone et crée des tendances mondiales.", genre: "Pop urbaine", image: img.colorful },
];

const articles = [
  { id: 1, cat: "Analyse", title: "Comment l'Afrobeats a révolutionné le streetwear mondial", excerpt: "De Lagos à New York, l'influence de la scène musicale africaine sur les tendances vestimentaires ne cesse de croître.", image: img.street, date: "16 Mars 2026", readTime: "8 min", views: 7340 },
  { id: 2, cat: "Décryptage", title: "Les 10 looks de clips les plus iconiques de 2026", excerpt: "De Burna Boy à Tems, les tenues qui ont marqué les clips cette saison et comment les reproduire.", image: img.colorful, date: "14 Mars 2026", readTime: "6 min", views: 5890 },
  { id: 3, cat: "Guide", title: "S'habiller pour un concert : le guide par genre musical", excerpt: "Afrobeats, jazz, hip-hop, mbalax : le dress code adapté à chaque ambiance musicale.", image: img.hero, date: "11 Mars 2026", readTime: "7 min", views: 4120 },
  { id: 4, cat: "Shopping", title: "Les sneakers préférées des artistes africains en 2026", excerpt: "Nike, Adidas, marques locales : les modèles qui dominent la scène musicale cette année.", image: img.vinyl, date: "9 Mars 2026", readTime: "5 min", views: 6210 },
  { id: 5, cat: "Culture", title: "Sapologie et coupé-décalé : quand la musique dicte l'élégance", excerpt: "L'histoire fascinante de la sapologie ivoirienne et congolaise, née dans les clubs de Kinshasa et d'Abidjan.", image: img.street, date: "7 Mars 2026", readTime: "9 min", views: 3560 },
];

const astuces = [
  { title: "Le concert outdoor", text: "Optez pour des sneakers confortables, un short ou pantalon large, un crop top ou un tee graphique et une banane/sacoche. Pensez chapeau et lunettes." },
  { title: "La soirée club", text: "Jeu de textures brillantes, talons confortables (bloc de préférence), mini-sac statement et maquillage qui tient la nuit." },
  { title: "Le festival", text: "Superposez les couches, il fait chaud le jour, frais la nuit. Bottes, short, kimono en wax et bijoux XXL." },
  { title: "Le jazz bar", text: "Élégance décontractée : pantalon fluide, top en soie, blazer oversize et mocassins. Minimalisme sophistiqué." },
];

export function Musiques() {
  return (
    <div>
      <EditableSection pageId="musiques" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Musiques & Mode</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Musiques & Mode" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#F97316" }}>Musiques & Mode</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>6 genres</span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Quand la musique habille le style
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              L'influence des artistes africains sur la mode, les looks iconiques des clips et concerts, et les playlists pour s'habiller avec rythme.
            </p>
          </motion.div>
        </div>
      </section>

      {/* GENRES MUSICAUX */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#F97316]" />
            <div>
              <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Univers</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Style par genre musical</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {genres.map((g, i) => (
              <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer border border-black/6 overflow-hidden hover:shadow-md transition-all">
                <div className="h-[180px] relative overflow-hidden">
                  <ImageWithFallback src={g.image} alt={g.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <span className="text-white uppercase tracking-[0.1em]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700 }}>{g.name}</span>
                    <span className="px-2 py-1 text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: g.color }}>{g.articles} articles</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{g.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ICÔNES STYLE */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Icônes</span>
            <h2 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)" }}>
              Les artistes qui inspirent la mode
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {icones.map((ic, i) => (
              <motion.div key={ic.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-5 bg-white/5 border border-white/10 p-5 hover:border-white/20 transition-colors">
                <div className="w-[100px] h-[100px] shrink-0 overflow-hidden rounded-full">
                  <ImageWithFallback src={ic.image} alt={ic.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-white m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px" }}>{ic.name}</h3>
                  <span className="text-[#D4B68A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px", fontWeight: 700 }}>{ic.genre}</span>
                  <p className="text-white/50 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{ic.influence}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PLAYLISTS */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#D4568A]" />
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Playlists</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>S'habiller en musique</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {playlists.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/5 p-5 flex items-center gap-4 cursor-pointer hover:shadow-sm transition-all">
                <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${p.color}15` }}>
                  <Play size={24} style={{ color: p.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="m-0 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.2 }}>{p.title}</h4>
                  <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "11px" }}>
                    <span className="flex items-center gap-1"><Music size={11} /> {p.tracks} titres</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {p.duration}</span>
                    <span className="px-2 py-0.5 bg-[#F5F0EB]" style={{ fontSize: "9px", fontWeight: 700 }}>{p.mood}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ASTUCES DRESS CODE */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Astuces</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
              Quel look pour quel événement musical ?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {astuces.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-[#FAFAF8] border border-black/5 p-5">
                <Lightbulb size={18} className="text-[#C9A84C] mb-3" />
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{a.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{a.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES BLOG */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#F97316]" />
              <div>
                <span className="text-[#F97316] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>À lire sur Musiques & Mode</h2>
              </div>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-1.5 text-[#B86B5A] uppercase tracking-[0.1em] hover:text-[#9A5548]" style={{ fontSize: "10px", fontWeight: 700 }}>
              Tous les articles <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="group cursor-pointer">
              <div className="relative h-[280px] lg:h-[340px] overflow-hidden mb-4">
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-[#F97316] text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{articles[0].cat}</span>
              </div>
              <div className="flex items-center gap-3 mb-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
                <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                <span className="flex items-center gap-1"><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                <span>{articles[0].date}</span>
              </div>
              <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1.3 }}>
                {articles[0].title}
              </h3>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{articles[0].excerpt}</p>
            </motion.div>
            <div className="space-y-4">
              {articles.slice(1).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group flex gap-4 cursor-pointer border border-black/5 hover:border-black/15 p-3 transition-all">
                  <div className="w-[120px] h-[90px] shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#F97316] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="m-0 mt-1 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "10px" }}>
                      <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                      <span className="flex items-center gap-1"><Eye size={10} /> {a.views.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ÉDITORIAL : MUSIQUE & MÉMOIRE ═══ */}
      <EditorialSection
        accentColor="#F97316"
        tag="&Eacute;ditorial"
        title="La musique comme archive de la"
        titleAccent="souffrance et de la r&eacute;sistance"
        heroImage="https://images.unsplash.com/photo-1585659299557-d97daee2ba2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1hbiUyMGphenolMjBtdXNpY2lhbiUyMHNheG9waG9uZXxlbnwxfHx8fDE3NzQzMDAyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Musicien jazz afro-am&eacute;ricain"
        subtitle="Des plantations aux sc&egrave;nes du monde : comment la douleur a engendr&eacute; les plus grandes musiques."
        topics={["Esclavage", "Plantations", "Chants de travail", "Blues", "Jazz", "Gospel", "Soul", "Funk", "Disco", "Rap", "RnB", "R&eacute;sistance"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1767293940906-6aa1c13b514b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZHJ1bW1lciUyMHRyYWRpdGlvbmFsJTIwbXVzaWMlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzQzMDAyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Percussionniste africain",
            text: "&Agrave; travers les souffrances de l'esclavage, des plantations, du travail forc&eacute; et de l'exploitation syst&eacute;matique des corps noirs, se sont form&eacute;es des formes nouvelles de musicalit&eacute;, de langage, d'esth&eacute;tique et de cr&eacute;ation. Il ne faut pas r&eacute;duire cet h&eacute;ritage &agrave; quelques genres connus uniquement dans l'espace am&eacute;ricain, car ce qui est n&eacute; de cette histoire est beaucoup plus vaste. Du djemb&eacute; au steel drum, du balafon au banjo, les instruments eux-m&ecirc;mes racontent la diaspora.",
          },
          {
            type: "quote",
            quote: "Les champs, les ports, les lieux de servitude ont vu na&icirc;tre des rythmes, des chants de travail, des cris, des r&eacute;ponses collectives, des spiritualit&eacute;s sonores qui ont progressivement donn&eacute; naissance &agrave; des musiques enti&egrave;res. Chaque note est une pri&egrave;re, chaque refrain une r&eacute;sistance.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1740112252288-6c5c5a149766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMHBsYXllciUyMHR1cm50YWJsZSUyMG11c2ljJTIwcmV0cm98ZW58MXx8fHwxNzc0MzAxMTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Platine vinyle",
            text: "Du vinyle au streaming, les formats changent mais la vibration reste : chaque sillon grav&eacute; porte la m&eacute;moire d'un peuple.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1759867628749-d65d462982cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNjbyUyMGZ1bmslMjBkYW5jZSUyMGZsb29yJTIwcmV0cm8lMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMwMDI5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Ambiance disco funk",
            text: "Le blues, le jazz, le gospel, la soul, le funk, puis plus tard le disco, le rap, le RnB, et bien d'autres encore, ne sont pas de simples divertissements : ils sont des archives vivantes de la douleur, de la r&eacute;sistance, de la joie reconquise et de l'invention de soi. Chaque musique raconte un moment de l'histoire humaine, une condition sociale, une fa&ccedil;on de survivre &agrave; l'oppression tout en recr&eacute;ant de la beaut&eacute;. Et chacun de ces genres a forg&eacute; sa propre esth&eacute;tique vestimentaire, cr&eacute;ant des silhouettes, des attitudes et des mani&egrave;res d'habiter le monde.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1588538861226-e39cd50040ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZGFuY2VyJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMG1vdmVtZW50fGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Danse traditionnelle africaine",
            text: "En Afrique m&ecirc;me, la musique traditionnelle a toujours &eacute;t&eacute; ins&eacute;parable du mouvement du corps et de la parure. Les danses c&eacute;r&eacute;monielles exigent des tenues sp&eacute;cifiques, des ornements symboliques, des couleurs rituelles. L'afrobeat de Fela Kuti a impos&eacute; autant une vision politique qu'une esth&eacute;tique vestimentaire, m&ecirc;lant sensualit&eacute;, provocation et affirmation culturelle.",
          },
        ]}
      />

      {/* CTA */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <Music size={32} className="text-[#F97316] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            Mode & musique : la vibration parfaite
          </h3>
          <p className="text-[#6B6355] max-w-lg mx-auto mb-6 m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
            Explorez l'univers où le son rencontre le style. Découvrez nos autres rubriques lifestyle.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/cultures" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Cultures <ArrowRight size={14} />
            </Link>
            <Link to="/evenements" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Événements <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}