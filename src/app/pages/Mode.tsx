import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Clock } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { EditorialSection } from "../components/EditorialSection";
import { BannerCTA, DualCTA, StripCTA, ArticleCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjb250ZW1wb3JhcnklMjBmYXNoaW9uJTIwbW9kZWwlMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzczNTk5NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  fashion: "https://images.unsplash.com/photo-1723922967943-9d9fe2da5afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXx8fHwxNzczNTk5NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegant: "https://images.unsplash.com/photo-1773237896107-7c15b85ab553?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBvdXRkb29yJTIwd2FybSUyMHRvbmVzfGVufDF8fHx8MTc3MzU5OTUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gold: "https://images.unsplash.com/photo-1764265149077-b9b0dde8970b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM1OTk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colorful: "https://images.unsplash.com/photo-1579748294772-1d1da7ce0411?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIweYllbG93JTIwZHJlc3MlMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc3MzgxNDI3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1634155323530-385a795dd103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwYWZyaWNhbiUyMGRlc2lnbmVyJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NzM2MDQxMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  summer: "https://images.unsplash.com/photo-1636351738727-32d439bef6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdW1tZXIlMjBkcmVzcyUyMGdhcmRlbiUyMHN1bnNoaW5lJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczODE0MjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1765146487752-cd00fe1aaf50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBzdHlsZSUyMGFmcmljYW4lMjB1cmJhbiUyMGZhc2hpb24lMjBMYWdvc3xlbnwxfHx8fDE3NzM1OTk1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  textile: "https://images.unsplash.com/photo-1768289222318-fd35f29a8403?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ28lMjBmYWJyaWMlMjBhZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBwYXR0ZXJufGVufDF8fHx8MTc3MzU5OTUzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const articles = [
  { id: 1, cat: "Tendances", title: "Les silhouettes structurees : epaules marquees et volumes maitrises", excerpt: "L'allure architecturale revient en force avec des coupes precises et des proportions travaillees.", image: img.hero, date: "15 Mars 2026", readTime: "6 min" },
  { id: 2, cat: "Lookbook", title: "Wax contemporain : les imprimes africains revisites en coupes modernes", excerpt: "Quand la tradition rencontre le design epure pour des pieces uniques et portables.", image: img.colorful, date: "14 Mars 2026", readTime: "7 min" },
  { id: 3, cat: "Createurs", title: "Fashion Week Dakar : les collections qui ont marque les esprits", excerpt: "Retour sur les defiles les plus remarques de cette edition exceptionnelle.", image: img.runway, date: "13 Mars 2026", readTime: "8 min" },
  { id: 4, cat: "Style", title: "10 looks de printemps du bureau au cocktail", excerpt: "Des formules pretes a reproduire pour chaque moment de la journee.", image: img.elegant, date: "12 Mars 2026", readTime: "5 min" },
  { id: 5, cat: "Astuces", title: "L'art du monochrome avec profondeur et textures", excerpt: "Comment creer des looks monochromes riches sans paraitre monotone.", image: img.gold, date: "11 Mars 2026", readTime: "4 min" },
  { id: 6, cat: "Capsule", title: "Garde-robe capsule africaine : les 15 pieces essentielles", excerpt: "Composer un dressing polyvalent, elegant et ancre dans la culture.", image: img.summer, date: "10 Mars 2026", readTime: "10 min" },
];

const tips = [
  "Equilibrer les volumes entre le haut et le bas",
  "Choisir une piece forte par tenue",
  "Privilegier les matieres naturelles pour un tombe elegant",
  "Adapter la longueur des ourlets a la hauteur des chaussures",
  "Miser sur les accessoires pour transformer un basique",
];

const sideArticles = [
  { cat: "Street Style", title: "Lagos, Accra, Abidjan : les capitales du style urbain africain", image: img.street },
  { cat: "Matieres", title: "Lin, bogolan, coton organique : les tissus qui font la difference", image: img.textile },
  { cat: "Conseil", title: "Comment allonger visuellement la silhouette en 5 etapes", image: img.fashion },
];

export function Mode() {
  return (
    <div>
      <EditableSection pageId="mode" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Mode</span>
        </div>
      </div>

      {/* Page header */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <div className="flex items-end justify-between">
          <div>
            <h1
              className="uppercase m-0"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}
            >
              Mode
            </h1>
            <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Tendances, silhouettes, lookbooks et conseils style. La mode comme langue vivante.
            </p>
          </div>
        </div>
      </div>

      {/* Featured + Side */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main */}
          <div className="lg:col-span-8">
            {/* Featured article */}
            <Link to="/blog" className="group block mb-6">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={img.fashion} alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>A la une</span>
                  <h2
                    className="text-white mt-3 max-w-xl"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", lineHeight: 1.25 }}
                  >
                    Elegance africaine contemporaine : les createurs qui redefinissent la mode
                  </h2>
                  <p className="text-white/60 mt-2 max-w-md hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    De Lagos a Paris, une nouvelle generation de designers impose une vision audacieuse.
                  </p>
                </div>
              </div>
            </Link>

            {/* Article grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {articles.map((a, i) => (
                <article
                  key={a.id}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden mb-3">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{a.cat}</span>
                  <h3
                    className="mt-1.5 mb-1.5 group-hover:text-[#B86B5A] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.35 }}
                  >
                    {a.title}
                  </h3>
                  <p className="text-[#6B6355] line-clamp-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>{a.excerpt}</p>
                  <div className="flex items-center gap-3 mt-2 text-[#6B6355]/50" style={{ fontSize: "11px" }}>
                    <span>{a.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{a.readTime}</span>
                  </div>
                  <ArticleCTA link="/blog" text="Lire l'article" />
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Tips */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Astuces de style
              </h4>
              <div className="space-y-4">
                {tips.map((tip, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-[#B86B5A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[#1A1A1A]/70 border-b border-black/5 pb-3 flex-1" style={{ fontSize: "13px", lineHeight: 1.6 }}>{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            <div className="mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                A lire aussi
              </h4>
              <div className="space-y-4">
                {sideArticles.map((a, i) => (
                  <div key={i} className="group flex gap-3 items-start cursor-pointer">
                    <div className="w-[100px] h-[70px] shrink-0 overflow-hidden">
                      <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div>
                      <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "9px" }}>{a.cat}</span>
                      <h5
                        className="mt-0.5 group-hover:text-[#B86B5A] transition-colors line-clamp-3"
                        style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", lineHeight: 1.4 }}
                      >
                        {a.title}
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>
                Newsletter Mode
              </h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Tendances, lookbooks et conseils chaque semaine.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'abonner
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Editorial banner — Group of women */}
      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
            <div className="relative overflow-hidden h-[300px] lg:h-[400px] order-2 lg:order-1">
              <ImageWithFallback src={img.hero} alt="Mode africaine IPPOO" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1A1A1A]/40 pointer-events-none" />
            </div>
            <div className="py-10 lg:py-16 lg:pl-10 order-1 lg:order-2">
              <span className="text-[#D4B68A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Identite & fierte
              </span>
              <h2
                className="text-white m-0 mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3.5vw, 34px)",
                  lineHeight: 1.15,
                  letterSpacing: "0.02em",
                }}
              >
                La mode africaine, une force collective
              </h2>
              <p className="text-white/50 m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                Des silhouettes majestueuses aux parures ancestrales, la mode du continent est une celebration de l'heritage, de la creativite et de la beaute plurielle.
              </p>
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 bg-[#D4B68A] text-[#1A1A1A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.1em]"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Explorer le catalogue <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StripCTA
        text="Explorez notre catalogue de plus de 2 000 pi&egrave;ces mode africaine"
        buttonText="Voir le catalogue"
        buttonLink="/catalogue"
        variant="accent"
      />

      <ProductsSection seed="mode" accentColor="#B86B5A" title="Shopping mode" subtitle="Nos coups de coeur" />

      <DualCTA
        leftTitle="Conseil personnalis&eacute;"
        leftDesc="Un styliste IPPOO vous accompagne pour cr&eacute;er votre garde-robe id&eacute;ale, adapt&eacute;e &agrave; votre style et votre morphologie."
        leftButton="Prendre rendez-vous"
        leftLink="/conseil-personnalise"
        rightTitle="Devenir vendeur IPPOO"
        rightDesc="Vous &ecirc;tes cr&eacute;ateur ou artisan ? Rejoignez notre marketplace et touchez des milliers de clientes."
        rightButton="Ouvrir ma boutique"
        rightLink="/espace-vendeur"
      />

      <EditorialSection
        accentColor="#B86B5A"
        tag="H&eacute;ritage culturel"
        title="Le v&ecirc;tement comme langage, comme"
        titleAccent="m&eacute;moire visible, comme trace de civilisation"
        heroImage="https://images.unsplash.com/photo-1700912679829-bd525d1724a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMGRlc2lnbmVyJTIwZmFicmljJTIwdGV4dGlsZXxlbnwxfHx8fDE3NzQzMDAyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        heroImageAlt="Designer africain et textiles"
        subtitle="Le v&ecirc;tement n'est pas seulement utilitaire : il est langage, m&eacute;moire visible, trace de civilisation."
        topics={["V&ecirc;tement comme langage", "M&eacute;moire visible", "Trace de civilisation", "Lien musique-mode", "Disco", "Rock", "Punk", "Hip-hop", "Soul", "Funk", "Afrobeat", "RnB"]}
        blocks={[
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1701974833100-2c31f9b18d2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueSUyMGNvbG9yZnVsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzc0MzAwMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "C&eacute;r&eacute;monie traditionnelle",
            text: "Cette histoire musicale est ins&eacute;parable de l'histoire vestimentaire. Le v&ecirc;tement n'est pas seulement un objet utilitaire destin&eacute; &agrave; couvrir le corps ; il est aussi un langage, un outil d'identification, une m&eacute;moire visible, une trace de civilisation. &Agrave; travers les &eacute;poques, la mode a accompagn&eacute; les mouvements sociaux, les r&eacute;volutions culturelles, les luttes politiques, les appartenances communautaires et les transformations des sensibilit&eacute;s. Chaque tissu raconte un combat, chaque motif porte une parole ancestrale.",
          },
          {
            type: "quote",
            quote: "Chaque g&eacute;n&eacute;ration a produit une musique, mais aussi une mani&egrave;re de se pr&eacute;senter au monde. Le disco, le rock, le punk, le hip-hop, la soul, le funk, l'afrobeat ou encore le RnB n'ont pas seulement cr&eacute;&eacute; des sons : ils ont impos&eacute; des silhouettes, des mati&egrave;res, des couleurs, des coupes, des gestes et des attitudes.",
            quoteAuthor: "IPPOO &Eacute;ditorial",
          },
          {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFzaGlvbiUyMHNob3clMjBydW53YXklMjBtb2RlbCUyMHdhbGtpbmd8ZW58MXx8fHwxNzc0MzAxMTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "D&eacute;fil&eacute; de mode africain",
            text: "Sur les podiums africains, une nouvelle g&eacute;n&eacute;ration de cr&eacute;ateurs r&eacute;invente les codes et impose sa vision au monde.",
          },
          {
            type: "text-image",
            image: "https://images.unsplash.com/photo-1767036840849-4e8f68fa58ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBzdHJlZXR3ZWFyJTIwdXJiYW4lMjBmYXNoaW9uJTIwYmxhY2t8ZW58MXx8fHwxNzc0MzAwMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Streetwear urbain",
            text: "Un style vestimentaire devient alors le prolongement d'une ambiance, d'une revendication ou d'une m&eacute;moire collective. Il ne s'agit donc pas seulement d'esth&eacute;tique, mais de signification. Le v&ecirc;tement devient la trace concr&egrave;te d'un moment historique et l'expression de ceux qui ont voulu marquer leur passage dans le temps. Du wax au streetwear, du boubou au costume, chaque pi&egrave;ce est un manifeste silencieux.",
          },
          {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2xvcmZ1bCUyMHdheCUyMHByaW50JTIwZHJlc3MlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMDExMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            imageAlt: "Femme en robe wax",
            text: "La mode africaine contemporaine puise dans cet h&eacute;ritage immense pour cr&eacute;er des pi&egrave;ces qui parlent &agrave; la fois au pass&eacute; et au futur. Les cr&eacute;ateurs du continent ne copient pas les tendances occidentales : ils proposent une autre vision de l'&eacute;l&eacute;gance, ancr&eacute;e dans la richesse de leurs cultures, la puissance de leurs couleurs et la noblesse de leurs mati&egrave;res.",
          },
        ]}
      />
    </div>
  );
}