import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Clock } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import figHeadwrap from "figma:asset/ff5a361b0e2f19271dfb36ad6e6a0caada226bdf.png";
import { BannerCTA, ArticleCTA, StripCTA, CardCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1644672014230-cf7cf1abed27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBiZWF1dHklMjBtYWtldXAlMjBjbG9zZXVwfGVufDF8fHx8MTc3MzU5OTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  afro: "https://images.unsplash.com/photo-1633257245586-9addcf688fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBhZnJvJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNTk5NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  skincare: "https://images.unsplash.com/photo-1760614034530-a0d34463e03d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmUlMjBwcm9kdWN0cyUyMG5hdHVyYWwlMjBsdXh1cnl8ZW58MXx8fHwxNzczNjA0MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  braids: "https://images.unsplash.com/photo-1613730317928-246094cb6a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnJhaWRzJTIwaGFpcnN0eWxlJTIwd29tYW4lMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfHx8fDE3NzM2MDQxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  spa: "https://images.unsplash.com/photo-1761864293840-cf73a186bff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMG5hdHVyYWwlMjBza2luY2FyZSUyMHNoZWElMjBidXR0ZXJ8ZW58MXx8fHwxNzczNTk5NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  gold: "https://images.unsplash.com/photo-1764265149077-b9b0dde8970b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM1OTk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const routines = [
  { title: "Teint Lumineux Naturel", desc: "Base hydratante, fond de teint leger, highlighter subtil pour un eclat sain au quotidien.", duration: "10 min", level: "Quotidien" },
  { title: "Regard Intense Soiree", desc: "Ombres terracotta, liner precis et mascara volumisant pour un regard captivant.", duration: "8 min", level: "Soiree" },
  { title: "Peau Sublime Rituel", desc: "Nettoyage doux, serum vitamine C, creme nourrissante au karite pur.", duration: "5 min", level: "Matin" },
  { title: "Ceremonie Chic", desc: "Teint longue tenue, contouring delicat, levres sophistiquees pour les grands jours.", duration: "20 min", level: "Evenement" },
];

const articles = [
  { id: 1, cat: "Soin", title: "Les 8 ingredients naturels africains pour une peau eclatante", excerpt: "Du karite au baobab : les tresors du continent au service de votre routine beaute.", image: img.skincare, date: "14 Mars 2026", readTime: "7 min" },
  { id: 2, cat: "Coiffure", title: "Braids, locks et tresses : 20 inspirations protectrices pour l'ete", excerpt: "Les coiffures qui allient beaute, praticite et heritage culturel.", image: img.braids, date: "13 Mars 2026", readTime: "6 min" },
  { id: 3, cat: "Maquillage", title: "No-makeup makeup : sublimer votre teint au naturel", excerpt: "Les techniques pour un rendu frais, lumineux et imperceptible.", image: img.afro, date: "12 Mars 2026", readTime: "5 min" },
  { id: 4, cat: "Tendances", title: "Maquillage dore et terracotta : les looks de la saison", excerpt: "Comment integrer les teintes chaudes dans votre routine beaute.", image: img.gold, date: "11 Mars 2026", readTime: "8 min" },
];

const ingredients = [
  { name: "Beurre de Karite", origin: "Afrique de l'Ouest", benefit: "Hydratation profonde" },
  { name: "Huile de Baobab", origin: "Savane africaine", benefit: "Regeneration cellulaire" },
  { name: "Argile Ghassoul", origin: "Maroc", benefit: "Purification naturelle" },
  { name: "Huile de Marula", origin: "Afrique du Sud", benefit: "Anti-age puissant" },
];

export function Beaute() {
  return (
    <div>
      <EditableSection pageId="beaute" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Beaute</span>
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
              Beaute & Cosmetique
            </h1>
            <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Soin, maquillage et confiance en soi. Des routines adaptees aux peaux du continent.
            </p>
          </div>
          <div
            className="hidden lg:block shrink-0 -mb-8"
          >
            <img src={figHeadwrap} alt="Beaute IPPOO" className="w-[140px] h-auto drop-shadow-[0_8px_30px_rgba(212,86,138,0.15)]" />
          </div>
        </div>
      </div>

      {/* Featured + Side */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured */}
            <Link to="/blog" className="group block mb-6">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback src={img.hero} alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-1 uppercase tracking-wider" style={{ fontSize: "10px" }}>A la une</span>
                  <h2 className="text-white mt-3 max-w-xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 30px)", lineHeight: 1.25 }}>
                    Beaute africaine : les rituels ancestraux qui enrichissent les routines modernes
                  </h2>
                </div>
              </div>
            </Link>

            {/* Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {articles.map((a, i) => (
                <article key={a.id} className="group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden mb-3">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{a.cat}</span>
                  <h3 className="mt-1.5 mb-1.5 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.35 }}>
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
            {/* Routines */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Routines Beaute
              </h4>
              <div className="space-y-4">
                {routines.map((r) => (
                  <div key={r.title} className="border-b border-black/5 pb-4 last:border-0 last:pb-0 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="flex gap-2 mb-1.5">
                      <span className="bg-[#B86B5A] text-white px-2 py-0.5 rounded-sm" style={{ fontSize: "9px" }}>{r.level}</span>
                      <span className="bg-white text-[#6B6355] px-2 py-0.5 rounded-sm" style={{ fontSize: "9px" }}>{r.duration}</span>
                    </div>
                    <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{r.title}</h5>
                    <p className="text-[#6B6355] mt-0.5" style={{ fontSize: "12px", lineHeight: 1.5 }}>{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Sidebar */}
            <CardCTA
              title="Conseil beaut&eacute; personnalis&eacute;"
              desc="Recevez des recommandations adapt&eacute;es &agrave; votre type de peau et votre style."
              buttonText="D&eacute;couvrir"
              buttonLink="/conseil-personnalise"
              variant="filled"
            />

            {/* Ingredients */}
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-4 pb-3 border-b border-white/15" style={{ fontSize: "12px" }}>
                Tresors Naturels
              </h4>
              <div className="space-y-4">
                {ingredients.map((ing) => (
                  <div key={ing.name} className="border-b border-white/8 pb-3 last:border-0 last:pb-0">
                    <h5 style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px" }}>{ing.name}</h5>
                    <div className="flex gap-3 mt-0.5">
                      <span className="text-[#D4B68A]" style={{ fontSize: "11px" }}>{ing.origin}</span>
                      <span className="text-white/40" style={{ fontSize: "11px" }}>{ing.benefit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>

      <StripCTA
        text="Produits de beaut&eacute; naturels, soins capillaires et maquillage &mdash; livraison partout en Afrique"
        buttonText="Explorer la boutique"
        buttonLink="/marketplace"
        variant="dark"
      />

      <ProductsSection seed="beaute" accentColor="#B86B5A" title="Shopping beaute" subtitle="Nos essentiels" />

      <BannerCTA
        variant="gradient"
        title="Rejoignez la communaut&eacute; IPPOO Beaut&eacute;"
        subtitle="Conseils exclusifs, tutoriels vid&eacute;o et acc&egrave;s aux ventes priv&eacute;es beaut&eacute;. Inscrivez-vous gratuitement."
        buttonText="S'inscrire maintenant"
        buttonLink="/club-ippoo"
        secondaryText="En savoir plus"
        secondaryLink="/magazine"
      />
    </div>
  );
}