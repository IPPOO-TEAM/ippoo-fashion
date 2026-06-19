import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditorialSection } from "../components/EditorialSection";
import { ArrowRight, Clock, Eye, Globe, Sparkles, MapPin } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1772268337010-03e52e5b9a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBmZXN0aXZhbCUyMHRyYWRpdGlvbmFsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzczNjE0NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  artisanat: "https://images.unsplash.com/photo-1743404025672-3f55573e6c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYXJ0aXNhbiUyMHdlYXZpbmclMjB0ZXh0aWxlJTIwY3JhZnQlMjBoYW5kbWFkZXxlbnwxfHx8fDE3NzM4MTQyODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  kente: "https://images.unsplash.com/photo-1628690570318-9d1e75e4f590?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW50ZSUyMGNsb3RoJTIwd2VhdmluZyUyMGdoYW5hJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzczNjA1MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fusion: "https://images.unsplash.com/photo-1703883635743-79cc07b2208d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGN1bHR1cmUlMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9uJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzczODE0MjgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  events: "https://images.unsplash.com/photo-1765229285144-9adddf61410e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWxhJTIwZXZlbmluZyUyMGRyZXNzJTIwZWxlZ2FudCUyMHBhcnR5JTIwd29tYW58ZW58MXx8fHwxNzczNjE0NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bogolan: "https://images.unsplash.com/photo-1652355008626-22da23215341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWRjbG90aCUyMGJvZ29sYW4lMjBhZnJpY2FuJTIwcGF0dGVybiUyMGhhbmRtYWRlfGVufDF8fHx8MTc3MzYwNTA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const themes = [
  { name: "Mode africaine", count: 18, image: img.fusion, desc: "L'effervescence creative du continent, de Dakar a Johannesburg.", color: "#10B981" },
  { name: "Artisanat textile", count: 14, image: img.artisanat, desc: "Savoir-faire ancestraux : kente, bogolan, indigo et plus.", color: "#B86B5A" },
  { name: "Evenements culturels", count: 10, image: img.events, desc: "Fashion weeks africaines, expositions et rencontres creatives.", color: "#F97316" },
  { name: "Fusion internationale", count: 12, image: img.kente, desc: "Quand les cultures se melangent avec elegance et respect.", color: "#0066FF" },
];

const articles = [
  { id: 1, cat: "Heritage", title: "Le kente, tissu royal : histoire et signification des motifs", excerpt: "Plongez dans l'univers du kente Ashanti, chaque motif raconte une histoire millenaire.", image: img.kente, date: "15 Mars 2026", readTime: "12 min", views: 8900 },
  { id: 2, cat: "Artisanat", title: "Bogolan : le mudcloth malien conquiert le pr\u00eat \u00e0 porter de luxe mondial", excerpt: "Comment un tissu artisanal traditionnel est devenu l'obsession des maisons de luxe.", image: img.bogolan, date: "14 Mars 2026", readTime: "9 min", views: 6780 },
  { id: 3, cat: "Fusion", title: "Afro-futurisme : quand la mode africaine rencontre le futur", excerpt: "Les createurs qui imaginent une mode africaine post-moderne et visionnaire.", image: img.fusion, date: "13 Mars 2026", readTime: "8 min", views: 5430 },
  { id: 4, cat: "Evenement", title: "Lagos Fashion Week 2026 : les moments forts en images", excerpt: "Retour sur l'evenement mode le plus influent du continent africain.", image: img.events, date: "12 Mars 2026", readTime: "6 min", views: 7120 },
  { id: 5, cat: "Tradition", title: "Les textiles sacres d'Afrique : entre spiritualite et mode", excerpt: "Quand la mode rencontre le sacre : tissus ceremonials et leurs significations.", image: img.artisanat, date: "11 Mars 2026", readTime: "10 min", views: 4560 },
];

export function Cultures() {
  return (
    <div>
      <EditableSection pageId="cultures" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/catalogue" className="hover:text-[#B86B5A] transition-colors">Catalogue</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Cultures</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Cultures" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em] mb-5 inline-block" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#10B981" }}>Cultures & Heritage</span>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 56px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Cultures & traditions
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Mode africaine, artisanat textile ancestral, evenements culturels et inspirations fusion. L'ame du continent a travers sa mode.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {themes.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <div className="group relative overflow-hidden cursor-pointer" style={{ aspectRatio: "3/4" }}>
                  <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: t.color }} />
                    <h3 className="text-white m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{t.name}</h3>
                    <p className="text-white/50 m-0 mb-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>{t.desc}</p>
                    <span className="text-white/40" style={{ fontSize: "10px", fontWeight: 700 }}>{t.count} articles</span>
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
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Magazine</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>Articles cultures</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="group relative overflow-hidden bg-[#1A1A1A] cursor-pointer" style={{ aspectRatio: "16/10" }}>
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="px-2.5 py-1 text-white uppercase tracking-[0.12em] mb-3 inline-block" style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "#10B981" }}>{articles[0].cat}</span>
                  <h3 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.3 }}>{articles[0].title}</h3>
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={11} /> {articles[0].readTime}</span>
                    <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="lg:col-span-5 space-y-4">
              {articles.slice(1, 5).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex gap-4 bg-white border border-black/6 hover:border-black/15 p-3 transition-all cursor-pointer hover:shadow-sm">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="text-[#10B981] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "8px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#B86B5A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", lineHeight: 1.3 }}>{a.title}</h4>
                    <div className="flex items-center gap-3 text-[#6B6355]">
                      <span className="flex items-center gap-1" style={{ fontSize: "10px", fontWeight: 700 }}><Clock size={10} /> {a.readTime}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EditorialSection
        accentColor="#10B981"
        tag="M&eacute;moire du corps"
        title="Le corps comme espace de"
        titleAccent="m&eacute;moire et de r&eacute;sistance"
        heroImage="https://images.unsplash.com/photo-1749400676697-128c88cbea09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJpYmFsJTIwc2NhcmlmaWNhdGlvbiUyMGJvZHklMjBhcnR8ZW58MXx8fHwxNzc0MzAwMjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Scarifications et art corporel africain"
        subtitle="Scarifications, tatouages, marques corporelles : quand le corps devient le premier espace de m&eacute;moire."
        topics={["Scarifications", "Tatouages", "Marques corporelles", "Ornementation du corps", "Identification des peuples", "R&eacute;sistance &agrave; l'effacement culturel"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1701974833100-2c31f9b18d2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMGNvbG9yZnVsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzc0MzAwMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "C&eacute;r&eacute;monie traditionnelle africaine",
            text: "Les scarifications, les tatouages, les marques corporelles, tout comme certaines formes d'ornementation ou de stylisation du corps, ont toujours servi &agrave; bien plus qu'&agrave; embellir l'apparence. Dans de nombreuses civilisations, elles ont &eacute;t&eacute; des signes d'appartenance, de r&eacute;sistance, de distinction sociale, de spiritualit&eacute;, de gu&eacute;rison, et parfois m&ecirc;me de survie. Ces pratiques, loin d'&ecirc;tre primitives, t&eacute;moignent d'une sophistication symbolique que l'Occident a longtemps refus&eacute; de reconna&icirc;tre.",
          },
          {
            type: "quote",
            quote: "Le corps est devenu l'un des premiers espaces de m&eacute;moire. Il portait les traces du pass&eacute;, les blessures de l'histoire, mais aussi les signes d'une identit&eacute; que l'on refusait d'effacer. M&ecirc;me d&eacute;racin&eacute;, le corps se souvient.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1588538861226-e39cd50040ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZGFuY2VyJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMG1vdmVtZW50fGVufDF8fHx8MTc3NDMwMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Danse traditionnelle africaine",
            text: "Les gestes, les rythmes, les parures : dans la danse c&eacute;r&eacute;monielle, le corps tout entier devient le r&eacute;ceptacle d'une m&eacute;moire ancestrale.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1604325359319-a4acb8e74c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcHJvdGVzdCUyMG1hcmNoJTIwdW5pdHklMjBzb2xpZGFyaXR5fGVufDF8fHx8MTc3NDMwMDI5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "R&eacute;sistance et solidarit&eacute;",
            text: "Ainsi, m&ecirc;me lorsque les hommes &eacute;taient arrach&eacute;s &agrave; leur terre, &agrave; leur langue et &agrave; leurs coutumes, ils conservaient dans leurs gestes, dans leurs chants, dans leurs rythmes corporels et dans leurs marques visibles ou invisibles, une mani&egrave;re de continuer &agrave; exister. C'est cette m&eacute;moire incarn&eacute;e qui a travers&eacute; les si&egrave;cles et qui a donn&eacute; naissance &agrave; des expressions culturelles immenses.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1770750738012-3af3fe631a67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbXVzZXVtJTIwYXJ0JTIwc2N1bHB0dXJlJTIwY3VsdHVyYWwlMjBoZXJpdGFnZXxlbnwxfHx8fDE3NzQzMDExMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "H&eacute;ritage culturel africain",
            text: "Aujourd'hui, ces expressions culturelles trouvent un &eacute;cho renouvel&eacute; dans la mode contemporaine. Les cr&eacute;ateurs africains puisent dans ce r&eacute;servoir de signes et de symboles pour cr&eacute;er des collections qui parlent au monde entier, transformant ce qui &eacute;tait autrefois stigmatis&eacute; en source de fiert&eacute; et de cr&eacute;ativit&eacute;.",
          },
        ]}
      />

      <StripCTA
        text="Artisanat, tissus traditionnels et pi&egrave;ces culturelles dans notre catalogue"
        buttonText="D&eacute;couvrir"
        buttonLink="/catalogue"
        variant="dark"
      />

      <ProductsSection seed="cultures" count={8} title="Shopping cultures" subtitle="Artisanat & heritage" accentColor="#10B981" />

      <BannerCTA
        variant="terracotta"
        title="Explorez la dimension culturelle de la mode"
        subtitle="Plongez dans nos dossiers sur les traditions textiles, les symboles et l'h&eacute;ritage vestimentaire africain."
        buttonText="Lire nos dossiers"
        buttonLink="/dimension-culturelle"
        secondaryText="Voir les tissus"
        secondaryLink="/tissus"
      />
    </div>
  );
}