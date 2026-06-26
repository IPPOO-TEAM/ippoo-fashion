import React from "react";
import { Link, useParams } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { MapPin, Clock, Sparkles, Phone, ExternalLink, Heart, Share2, ChevronLeft, Navigation, Mail, Instagram, CheckCircle, Tag, ShoppingBag } from "lucide-react";
import { SEO } from "../components/SEO";

const img = {
  storefront: "https://images.unsplash.com/photo-1758633854736-8973bcd84dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYm91dGlxdWUlMjBzdG9yZWZyb250JTIwbHV4dXJ5JTIwYWZyaWNhbnxlbnwxfHx8fDE3NzM2MDY2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  interior: "https://images.unsplash.com/photo-1763771757680-f29b71d8bd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlJTIwaW50ZXJpb3IlMjBtb2Rlcm4lMjByYWNrcyUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dresses: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHN0b3JlJTIwY29sb3JmdWwlMjBkcmVzc2VzJTIwZGlzcGxheXxlbnwxfHx8fDE3NzM2MDY2NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1697380582263-ba9f5ef8cefa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwc2hvcCUyMGdvbGQlMjBhY2Nlc3NvcmllcyUyMGRpc3BsYXklMjBlbGVnYW50fGVufDF8fHx8MTc3MzYwNjY1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  atelier: "https://images.unsplash.com/photo-1684259498917-b0cde0133e14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYXRlbGllciUyMHdvcmtzaG9wJTIwc2V3aW5nJTIwZGVzaWduZXIlMjBzdHVkaW98ZW58MXx8fHwxNzczNjA2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  concept: "https://images.unsplash.com/photo-1758631279366-8e8aeaf94082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb25jZXB0JTIwc3RvcmUlMjBtb2Rlcm4lMjBtaW5pbWFsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  market: "https://images.unsplash.com/photo-1545206085-d0e519bdcecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwbWFya2V0JTIwc3RhbGwlMjBhZnJpY2FuJTIwZmFicmljJTIwdmVuZG9yfGVufDF8fHx8MTc3MzYwNjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beauty: "https://images.unsplash.com/photo-1673241073904-686d244b62e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGNvc21ldGljcyUyMHByb2R1Y3RzJTIwc2hlbHZlcyUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  shoes: "https://images.unsplash.com/photo-1762463463949-0ee2325a4ff2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9lJTIwc3RvcmUlMjBib3V0aXF1ZSUyMGhlZWxzJTIwY29sbGVjdGlvbiUyMGRpc3BsYXl8ZW58MXx8fHwxNzczNjA2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  leather: "https://images.unsplash.com/photo-1691437908532-b2cff54f20c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwZ29vZHMlMjBoYW5kYmFnJTIwYXJ0aXNhbiUyMHdvcmtzaG9wJTIwY3JhZnR8ZW58MXx8fHwxNzczNjA2NjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

type Product = {
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
};

type Review = { name: string; date: string; rating: number; text: string };

type BoutiqueData = {
  id: string; name: string; city: string; country: string; category: string;
  image: string; gallery: string[]; rating: number; reviews: number;
  address: string; phone: string; hours: string; priceRange: string;
  tags: string[]; desc: string; longDesc: string;
  specialties: string[]; website: string;
  social: { instagram?: string; email?: string };
  reviewsList: Review[];
  products: Product[];
  priceFrom: number;
};

const allBoutiques: BoutiqueData[] = [
  {
    id: "maison-loza", name: "Maison Loza", city: "Abidjan", country: "Côte d'Ivoire", category: "Pr\u00eat \u00e0 porter de luxe",
    image: img.storefront, gallery: [img.storefront, img.interior, img.dresses, img.concept],
    rating: 4.9, reviews: 127, address: "Rue du Commerce, Plateau, Abidjan",
    phone: "+225 07 08 09 10", hours: "Lun-Sam 9h-19h", priceRange: "$$$$",
    tags: ["Pr\u00eat \u00e0 porter de luxe", "Sur-mesure", "Mariages"],
    desc: "Atelier de pr\u00eat \u00e0 porter de luxe fonde par Aminata Loza, melant heritage ivoirien et elegance parisienne.",
    longDesc: "Fondee en 2018 par Aminata Loza, ancienne assistante chez Dior, Maison Loza est devenue en quelques annees la reference du pr\u00eat \u00e0 porter de luxe ivoirien. Installée dans un atelier lumineux du Plateau, l'equipe de 12 couturieres travaille exclusivement avec des tissus africains d'exception (bazin, soie de Korhogo, kente) pour creer des pieces uniques.\n\nChaque robe de mariee est le fruit de 3 a 6 mois de travail, avec pas moins de 150 heures de couture a la main. L'atelier propose egalement une ligne pret-a-porter luxe, plus accessible, qui reprend les codes esthetiques de la maison dans des coupes contemporaines.",
    specialties: ["Robes de mariee sur-mesure", "Tenues de ceremonie", "Pret-a-porter luxe", "Accessoires brodes", "Consultations style"],
    website: "maisonloza.ci",
    social: { instagram: "@maisonloza", email: "contact@maisonloza.ci" },
    reviewsList: [
      { name: "Aissatou D.", date: "12 Mars 2026", rating: 5, text: "Ma robe de mariee etait absolument parfaite. L'equipe est a l'ecoute et chaque detail etait soigne. Un vrai reve !" },
      { name: "Fatou N.", date: "28 Fev 2026", rating: 5, text: "J'ai commande une tenue pour un gala et le resultat a depasse mes attentes. Finitions impeccables." },
      { name: "Marie K.", date: "15 Fev 2026", rating: 4, text: "Tres bel atelier, equipe professionnelle. Les delais peuvent etre un peu longs en haute saison." },
    ],
    products: [
      { name: "Robe de mariee Soleil d'Or", price: 1850000, image: img.dresses, badge: "Best-seller" },
      { name: "Ensemble ceremonie Bazin brode", price: 750000, oldPrice: 890000, image: img.storefront },
      { name: "Robe cocktail Wax Signature", price: 285000, image: img.interior },
      { name: "Bustier brode perles", price: 195000, image: img.dresses },
      { name: "Jupe longue Soie de Korhogo", price: 165000, image: img.concept },
      { name: "Pochette brodee main", price: 85000, image: img.leather, badge: "Nouveau" },
    ],
    priceFrom: 85000,
  },
  {
    id: "studio-adire", name: "Studio Adire", city: "Lagos", country: "Nigeria", category: "Pret-a-porter",
    image: img.dresses, gallery: [img.dresses, img.concept, img.interior, img.market],
    rating: 4.7, reviews: 203, address: "Victoria Island, Lagos",
    phone: "+234 801 234 5678", hours: "Lun-Sam 10h-20h", priceRange: "$$$",
    tags: ["Ankara", "Adire", "Contemporain"],
    desc: "Concept store dedie a la mode nigeriane contemporaine.",
    longDesc: "Studio Adire est ne de la vision de Chidi Okonkwo, designer nigerien forme a Central Saint Martins. Le concept : redonner au tissu adire, teint traditionnellement a l'indigo par les femmes Yoruba, une place dans la mode contemporaine mondiale.\n\nLe studio propose des collections capsules trimestrielles, chacune explorant un theme different. Les pieces sont confectionnees a Lagos dans un atelier eco-responsable, avec des artisans locaux qui maitrisent les techniques ancestrales de teinture. Le concept store accueille egalement des expositions d'art et des ateliers creatifs.",
    specialties: ["Collections capsules", "Adire contemporain", "Ankara luxe", "Collaborations artistes", "Ateliers creatifs"],
    website: "studioadire.ng",
    social: { instagram: "@studioadire", email: "hello@studioadire.ng" },
    reviewsList: [
      { name: "Ngozi A.", date: "10 Mars 2026", rating: 5, text: "Mon endroit prefere a Lagos ! Les pieces sont uniques et l'ambiance du store est incroyable." },
      { name: "Emeka O.", date: "5 Mars 2026", rating: 4, text: "Collections toujours surprenantes. J'aime leur approche durable et locale." },
      { name: "Yemi B.", date: "20 Fev 2026", rating: 5, text: "Le adire revisité en version moderne est absolument magnifique. Bravo !" },
    ],
    products: [
      { name: "Robe Adire Indigo Ocean", price: 185000, image: img.dresses, badge: "Collection 2026" },
      { name: "Chemise Ankara Geometric", price: 95000, image: img.concept },
      { name: "Pantalon large Adire", price: 78000, oldPrice: 98000, image: img.interior },
      { name: "Kimono Tie-Dye Lagoon", price: 125000, image: img.market },
      { name: "Tote bag Adire", price: 35000, image: img.leather, badge: "Nouveau" },
      { name: "Combinaison Ankara Bold", price: 145000, image: img.dresses },
    ],
    priceFrom: 35000,
  },
  {
    id: "or-et-bronze", name: "Or & Bronze", city: "Dakar", country: "Senegal", category: "Bijoux & Accessoires",
    image: img.jewelry, gallery: [img.jewelry, img.leather, img.concept, img.storefront],
    rating: 4.8, reviews: 89, address: "Almadies, Dakar",
    phone: "+221 77 123 4567", hours: "Mar-Sam 10h-18h30", priceRange: "$$$",
    tags: ["Bijoux", "Or", "Artisanal"],
    desc: "Bijouterie artisanale specialisee dans les bijoux en or et bronze.",
    longDesc: "Or & Bronze est l'oeuvre de Mariam Sow, orfèvre formee aupres des maitres bijoutiers de Saint-Louis. Chaque piece est conçue et fabriquee dans l'atelier des Almadies, ou l'or et le bronze sont travailles selon des techniques traditionnelles senegalaises.\n\nLes collections s'inspirent des ornements des grandes civilisations africaines (bijoux Peuls, parures Wolof, ornements Serer) revisites dans un design contemporain epure. La maison propose egalement un service de creation sur-mesure pour les mariages et ceremonies.",
    specialties: ["Bijoux en or 18k", "Bronze sculpte", "Bijoux de mariage", "Personnalisation", "Reparation bijoux"],
    website: "oretbronze.sn",
    social: { instagram: "@oretbronze_dakar", email: "contact@oretbronze.sn" },
    reviewsList: [
      { name: "Aminata S.", date: "8 Mars 2026", rating: 5, text: "Les bijoux sont d'une qualite exceptionnelle. Mon collier en or est devenu ma piece fétiche." },
      { name: "Ibrahima D.", date: "1 Mars 2026", rating: 5, text: "J'ai fait faire les alliances de mon mariage ici. Un travail d'orfèvre au sens propre !" },
      { name: "Coumba B.", date: "14 Fev 2026", rating: 4, text: "Tres beau travail, les prix sont justifiés par la qualité artisanale." },
    ],
    products: [
      { name: "Collier Peul Or 18k", price: 485000, image: img.jewelry, badge: "Piece unique" },
      { name: "Bracelet Mandjak Bronze", price: 65000, image: img.jewelry },
      { name: "Boucles d'oreilles Serer", price: 125000, oldPrice: 155000, image: img.jewelry },
      { name: "Bague Signet Adinkra Or", price: 195000, image: img.jewelry },
      { name: "Pendentif Baobab Bronze", price: 45000, image: img.jewelry, badge: "Best-seller" },
      { name: "Chaine cheville Cowrie", price: 15000, image: img.jewelry },
    ],
    priceFrom: 15000,
  },
];

// Default boutique if not found
const defaultBoutique = allBoutiques[0];

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Sparkles key={i} size={size} className={i < Math.floor(rating) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#E8DCCB]"} />
      ))}
    </div>
  );
}

export function BoutiqueDetail() {
  const { id } = useParams();
  const boutique = allBoutiques.find(b => b.id === id) || defaultBoutique;
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [isFavorite, setIsFavorite] = React.useState(false);

  const otherBoutiques = allBoutiques.filter(b => b.id !== boutique.id).slice(0, 3);

  return (
    <div>
      <SEO
        title={boutique.name}
        description={`Découvrez la boutique ${boutique.name} sur IPPOO Fashion.`}
        url={`/boutique/${boutique.id}`}
      />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/boutiques" className="hover:text-[#B86B5A] transition-colors">Boutiques</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">{boutique.name}</span>
        </div>
      </div>

      {/* Back link */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pt-4">
        <Link to="/boutiques" className="inline-flex items-center gap-1.5 text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px" }}>
          <ChevronLeft size={14} /> Toutes les boutiques
        </Link>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-5 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main */}
          <div className="lg:col-span-8">
            {/* Gallery */}
            <div className="mb-6">
              <div className="aspect-[16/10] overflow-hidden mb-3">
                <motion.div key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <ImageWithFallback src={boutique.gallery[selectedImage]} alt={boutique.name} className="w-full h-full object-cover" />
                </motion.div>
              </div>
              <div className="flex gap-2">
                {boutique.gallery.map((g, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`w-20 h-16 overflow-hidden transition-all ${selectedImage === i ? "ring-2 ring-[#B86B5A] opacity-100" : "opacity-50 hover:opacity-80"}`}>
                    <ImageWithFallback src={g} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="bg-[#B86B5A] text-white px-2.5 py-0.5 uppercase tracking-wider" style={{ fontSize: "10px" }}>{boutique.category}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{boutique.priceRange}</span>
                </div>
                <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 38px)", lineHeight: 1.15, letterSpacing: "0.02em" }}>
                  {boutique.name}
                </h1>
                <div className="flex items-center gap-1.5 mt-1.5 text-[#6B6355]" style={{ fontSize: "13px" }}>
                  <MapPin size={13} /> {boutique.city}, {boutique.country}
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <StarRating rating={boutique.rating} />
                  <span className="text-[#1A1A1A]" style={{ fontSize: "14px" }}>{boutique.rating}</span>
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>({boutique.reviews} avis)</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-10 h-10 flex items-center justify-center border transition-all ${isFavorite ? "border-[#B86B5A] bg-[#B86B5A]/5" : "border-black/10 hover:bg-[#F5F0EB]"}`}>
                  <Heart size={18} className={isFavorite ? "text-[#B86B5A] fill-[#B86B5A]" : "text-[#6B6355]"} />
                </button>
                <button className="w-10 h-10 flex items-center justify-center border border-black/10 hover:bg-[#F5F0EB] transition-colors">
                  <Share2 size={18} className="text-[#6B6355]" />
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap mb-6">
              {boutique.tags.map(t => (
                <span key={t} className="bg-[#F5F0EB] text-[#6B6355] px-3 py-1" style={{ fontSize: "11px" }}>{t}</span>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>A Propos</h3>
              {boutique.longDesc.split("\n\n").map((p, i) => (
                <p key={i} className="text-[#6B6355] mb-4 last:mb-0" style={{ fontSize: "14px", lineHeight: 1.8 }}>{p}</p>
              ))}
            </div>

            {/* Specialties */}
            <div className="mb-8">
              <h3 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Specialites</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {boutique.specialties.map(s => (
                  <div key={s} className="flex items-center gap-2.5 bg-[#F5F0EB] p-3.5">
                    <CheckCircle size={16} className="text-[#B86B5A] shrink-0" />
                    <span style={{ fontSize: "13px" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Products Catalogue */}
            <div className="mb-8">
              <h3 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A] flex items-center justify-between" style={{ fontSize: "12px" }}>
                <span className="flex items-center gap-2"><ShoppingBag size={14} className="text-[#B86B5A]" /> Produits & Tarifs</span>
                <span className="text-[#6B6355] normal-case tracking-normal">A partir de <span className="text-[#B86B5A]" style={{ fontFamily: "'Playfair Display', serif" }}>{formatFCFA(boutique.priceFrom)}</span></span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {boutique.products.map((p, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="group border border-black/5 hover:shadow-md transition-all cursor-pointer">
                    <div className="relative aspect-square overflow-hidden">
                      <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      {p.badge && (
                        <div className="absolute top-2 left-2">
                          <span className="bg-[#1A1A1A] text-white px-2 py-0.5 uppercase tracking-wider" style={{ fontSize: "8px" }}>{p.badge}</span>
                        </div>
                      )}
                      {p.oldPrice && (
                        <div className="absolute top-2 right-2">
                          <span className="bg-[#B86B5A] text-white px-2 py-0.5" style={{ fontSize: "9px" }}>-{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h5 className="line-clamp-1 group-hover:text-[#B86B5A] transition-colors mb-1.5" style={{ fontSize: "13px", lineHeight: 1.3 }}>{p.name}</h5>
                      <div className="flex items-center gap-2">
                        <span className="text-[#B86B5A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{formatFCFA(p.price)}</span>
                        {p.oldPrice && (
                          <span className="text-[#6B6355]/40 line-through" style={{ fontSize: "12px" }}>{formatFCFA(p.oldPrice)}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="mb-8">
              <h3 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A] flex items-center justify-between" style={{ fontSize: "12px" }}>
                <span>Avis Clients ({boutique.reviewsList.length})</span>
                <div className="flex items-center gap-2">
                  <StarRating rating={boutique.rating} size={12} />
                  <span className="text-[#B86B5A]">{boutique.rating}/5</span>
                </div>
              </h3>
              <div className="space-y-4">
                {boutique.reviewsList.map((r, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="border border-black/5 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#E8DCCB] flex items-center justify-center">
                          <span className="text-[#B86B5A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px" }}>{r.name[0]}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: "13px" }}>{r.name}</span>
                          <span className="text-[#6B6355]/50 ml-2" style={{ fontSize: "11px" }}>{r.date}</span>
                        </div>
                      </div>
                      <StarRating rating={r.rating} size={11} />
                    </div>
                    <p className="text-[#6B6355]" style={{ fontSize: "13px", lineHeight: 1.6 }}>{r.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Other boutiques */}
            {otherBoutiques.length > 0 && (
              <div>
                <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                  Vous aimerez aussi
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {otherBoutiques.map(b => (
                    <Link key={b.id} to={`/boutiques/${b.id}`} className="group">
                      <div className="aspect-[4/3] overflow-hidden mb-2">
                        <ImageWithFallback src={b.image} alt={b.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "9px" }}>{b.category}</span>
                      <h4 className="mt-0.5 group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }}>
                        {b.name}
                      </h4>
                      <span className="text-[#6B6355]/50 flex items-center gap-1 mt-0.5" style={{ fontSize: "10px" }}>
                        <MapPin size={9} /> {b.city}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Info card */}
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6">
              <h4 className="uppercase tracking-[0.12em] mb-4 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>
                Informations Pratiques
              </h4>
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <MapPin size={16} className="text-[#B86B5A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#6B6355] uppercase tracking-wider block mb-0.5" style={{ fontSize: "9px" }}>Adresse</span>
                    <p style={{ fontSize: "13px" }}>{boutique.address}</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Clock size={16} className="text-[#B86B5A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#6B6355] uppercase tracking-wider block mb-0.5" style={{ fontSize: "9px" }}>Horaires</span>
                    <p style={{ fontSize: "13px" }}>{boutique.hours}</p>
                    <span className="text-green-600 flex items-center gap-1 mt-0.5" style={{ fontSize: "11px" }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Ouvert maintenant
                    </span>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Phone size={16} className="text-[#B86B5A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#6B6355] uppercase tracking-wider block mb-0.5" style={{ fontSize: "9px" }}>Telephone</span>
                    <a href={`tel:${boutique.phone}`} className="hover:text-[#B86B5A] transition-colors" style={{ fontSize: "13px" }}>{boutique.phone}</a>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ExternalLink size={16} className="text-[#B86B5A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#6B6355] uppercase tracking-wider block mb-0.5" style={{ fontSize: "9px" }}>Site Web</span>
                    <a href={boutique.website.startsWith("http") ? boutique.website : `https://${boutique.website}`} target="_blank" rel="noopener noreferrer" className="text-[#B86B5A] hover:text-[#9A5548] transition-colors" style={{ fontSize: "13px" }}>{boutique.website}</a>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="border-t border-black/8 mt-4 pt-4 flex gap-3">
                {boutique.social.instagram && (
                  <a href={`https://instagram.com/${boutique.social.instagram.replace(/^@/, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px" }}>
                    <Instagram size={14} /> {boutique.social.instagram}
                  </a>
                )}
                {boutique.social.email && (
                  <a href={`mailto:${boutique.social.email}`} className="flex items-center gap-1.5 text-[#6B6355] hover:text-[#B86B5A] transition-colors" style={{ fontSize: "12px" }}>
                    <Mail size={14} /> Email
                  </a>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2 mb-6">
              <button className="w-full bg-[#B86B5A] text-white py-3 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors flex items-center justify-center gap-2" style={{ fontSize: "12px" }}>
                <Navigation size={14} /> Itineraire
              </button>
              <button className="w-full border border-[#1A1A1A] text-[#1A1A1A] py-3 uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-all flex items-center justify-center gap-2" style={{ fontSize: "12px" }}>
                <Phone size={14} /> Appeler
              </button>
            </div>

            {/* Map placeholder */}
            <div className="bg-[#E8DCCB] aspect-[4/3] mb-6 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-[#B86B5A] mx-auto mb-2" />
                <p className="text-[#6B6355] uppercase tracking-wider" style={{ fontSize: "11px" }}>{boutique.city}, {boutique.country}</p>
                <p className="text-[#6B6355]/50 mt-1" style={{ fontSize: "10px" }}>{boutique.address}</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>
                Bonnes Adresses
              </h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Recevez nos decouvertes de boutiques et ateliers chaque mois.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'inscrire
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function formatFCFA(amount: number): string {
  return amount.toLocaleString("fr-FR") + " FCFA";
}