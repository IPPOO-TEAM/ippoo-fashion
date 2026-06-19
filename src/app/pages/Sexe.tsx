import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Heart, MessageCircle, BookOpen, Shield, Sparkles, Users, Lock, Star, Clock, Eye, Lightbulb, ChevronRight, ShoppingBag, Check, Gift, Minus, Plus, Flame, Droplets, Flower2, Moon, Wine, MapPin, Calendar, Coffee, Utensils, Handshake } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const img = {
  hero: "https://images.unsplash.com/photo-1661332306744-70f9ed1a7f40?w=400&q=80",
  couple: "https://images.unsplash.com/photo-1648328414427-fc902f51808c?w=400&q=80",
  wellness: "https://images.unsplash.com/photo-1665888009346-94ed9eb36b9c?w=400&q=80",
  massageOil: "https://images.unsplash.com/photo-1645396408010-a2920483c0a0?w=400&q=80",
  lingerieSatin: "https://images.unsplash.com/photo-1778208006401-62726d39b4d7?w=400&q=80",
  bathSpa: "https://images.unsplash.com/photo-1659714838890-43a3ef681277?w=400&q=80",
  coupleCards: "https://images.unsplash.com/photo-1661256686873-2a7f70f5ea49?w=400&q=80",
};

const rubriques = [
  { icon: Heart, title: "Intimité & Couple", desc: "Conseils pour entretenir la flamme, communiquer ses désirs et renforcer la complicité.", color: "#D4568A", count: 22 },
  { icon: Shield, title: "Santé Sexuelle", desc: "Informations fiables sur la contraception, les IST et le suivi gynécologique.", color: "#0066FF", count: 18 },
  { icon: MessageCircle, title: "Communication", desc: "Comment parler de sexualité avec son/sa partenaire : langages, limites et consentement.", color: "#10B981", count: 14 },
  { icon: Sparkles, title: "Bien-être Intime", desc: "Produits de soin, hygiène intime et auto-soin pour se sentir bien dans son corps.", color: "#C9A84C", count: 16 },
  { icon: BookOpen, title: "Éducation", desc: "Déconstruire les tabous, comprendre son corps et s'informer avec des sources fiables.", color: "#F97316", count: 20 },
  { icon: Users, title: "Témoignages", desc: "Histoires vraies, paroles libérées et partage d'expériences dans un espace bienveillant.", color: "#B86B5A", count: 12 },
];

const experts = [
  { name: "Dr Aminata Diallo", role: "Gynécologue-Obstétricienne", specialite: "Santé sexuelle féminine" },
  { name: "Fatima Bello", role: "Sexologue clinicienne", specialite: "Thérapie de couple" },
  { name: "Dr Kwame Asante", role: "Urologue", specialite: "Santé masculine" },
];

const articles = [
  { id: 1, cat: "Communication", title: "Communication dans le couple : oser dire ce que l'on aime", excerpt: "Les mots pour exprimer ses désirs sans maladresse, et les techniques d'écoute qui renforcent l'intimité.", image: img.couple, date: "16 Mars 2026", readTime: "7 min", views: 3420 },
  { id: 2, cat: "Santé", title: "Santé sexuelle : les dépistages essentiels à connaître", excerpt: "Quand se faire dépister, quels tests demander et comment interpréter les résultats.", image: img.hero, date: "14 Mars 2026", readTime: "5 min", views: 2890 },
  { id: 3, cat: "Éducation", title: "Le consentement : un guide complet et sans tabou", excerpt: "Comprendre, exprimer et respecter le consentement : le fondement de toute relation saine.", image: img.wellness, date: "12 Mars 2026", readTime: "8 min", views: 5120 },
  { id: 4, cat: "Bien-\u00eatre", title: "Produits de soin intime : comment bien choisir", excerpt: "pH, ingr\u00e9dients, textures : le guide pour choisir des produits d'hygi\u00e8ne intime respectueux.", image: "https://images.unsplash.com/photo-1764272620010-64cb1f370d1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNlbGYlMjBjYXJlJTIwd2VsbG5lc3MlMjByZWxheGF0aW9uJTIwcGVhY2VmdWx8ZW58MXx8fHwxNzczNzk3NzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", date: "10 Mars 2026", readTime: "4 min", views: 1980 },
  { id: 5, cat: "Couple", title: "Raviver la flamme : 10 gestes simples qui changent tout", excerpt: "Des petites attentions quotidiennes aux rituels de couple : recr\u00e9er la connexion intime.", image: "https://images.unsplash.com/photo-1746720681852-3ce8195200ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHMlMjByb21hbnRpYyUyMGFmcmljYW4lMjBsb3ZlfGVufDF8fHx8MTc3Mzc5NzcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", date: "8 Mars 2026", readTime: "6 min", views: 4560 },
  { id: 6, cat: "T\u00e9moignages", title: "Mon corps, mes choix : t\u00e9moignages de femmes africaines", excerpt: "3 femmes partagent leur parcours vers une sexualit\u00e9 \u00e9panouie et assum\u00e9e.", image: "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2F0aW4lMjByb2JlJTIwZmVtaW5pbmUlMjBlbGVnYW50JTIwYmVkcm9vbXxlbnwxfHx8fDE3NzM3OTc3MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", date: "6 Mars 2026", readTime: "9 min", views: 3200 },
];

const astuces = [
  { title: "Parler AVANT, pas pendant", text: "Les discussions sur les désirs et limites se font dans un moment calme et intime, pas dans le feu de l'action." },
  { title: "Le check-up annuel", text: "Un bilan gynécologique annuel est essentiel. Ne le repoussez pas. C'est un acte de soin de soi, pas un luxe." },
  { title: "L'auto-soin est fondamental", text: "Connaître son corps est la première étape vers une vie intime épanouie. L'exploration personnelle n'est pas un tabou." },
  { title: "Le consentement est continu", text: "Le consentement se renouvelle à chaque étape, à chaque rencontre. Un oui passé n'est pas un oui permanent." },
];

// ---- BOUTIQUE BIEN-ETRE INTIME ----
const boutiqueLinesSexe = [
  { key: "tous", label: "Tous" },
  { key: "intimite", label: "Confort intime" },
  { key: "rituel", label: "Rituel & Ambiance" },
  { key: "lingerie", label: "Lingerie & Sensualit\u00e9" },
  { key: "bienetre", label: "Bien-\u00eatre" },
  { key: "couple", label: "Couples" },
];

const boutiqueSexeProducts = [
  { id: 101, image: "https://images.unsplash.com/photo-1764694187667-f28a05a52c0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwbHVicmljYW50JTIwaW50aW1hdGUlMjBjYXJlJTIwcHJvZHVjdCUyMG1pbmltYWx8ZW58MXx8fHwxNzczNzk3NzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Gel lubrifiant douceur", desc: "Base aqueuse, sans parfum, compatible muqueuses sensibles. Formule hypoallerg\u00e9nique certifi\u00e9e.", price: 8500, category: "intimite", badge: "Essentiel", colors: ["#F5F0EB"], sizes: ["50ml", "100ml", "200ml"] },
  { id: 102, image: img.bathSpa, name: "Nettoyant doux intime", desc: "pH adapt\u00e9 aux muqueuses, sans savon, enrichi en acide lactique et extrait d\u2019aloe vera.", price: 6500, category: "intimite", colors: ["#10B981"], sizes: ["150ml", "250ml"] },
  { id: 103, image: "https://images.unsplash.com/photo-1649434258453-efc78b6505d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWElMjByZWxheGF0aW9uJTIwc2xlZXAlMjB3ZWxsbmVzcyUyMG5hdHVyYWx8ZW58MXx8fHwxNzczNzk3NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Baume apaisant externe", desc: "Beurre de karit\u00e9 et calendula, formule douce pour soulager les irritations l\u00e9g\u00e8res.", price: 7200, category: "intimite", colors: ["#D4B68A"], sizes: ["30ml"] },
  { id: 104, image: img.massageOil, name: "Huile de massage sensuelle", desc: "Huiles d\u2019amande douce, jojoba et ylang-ylang. Texture soyeuse, parfum d\u00e9licat et enveloppant.", price: 14500, oldPrice: 18500, category: "rituel", badge: "Best-seller", colors: ["#D4B68A", "#D4568A"], sizes: ["100ml", "200ml"] },
  { id: 105, image: "https://images.unsplash.com/photo-1607713109008-d00372938c2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzY2VudGVkJTIwY2FuZGxlJTIwbWFzc2FnZSUyMHdheCUyMGRhcmslMjBtb29keXxlbnwxfHx8fDE3NzM3OTc3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Bougie de massage", desc: "Cire de soja fondant en huile ti\u00e8de. Parfum vanille-frangipane. 40 heures de combustion.", price: 19500, category: "rituel", badge: "Premium", colors: ["#1A1A1A", "#D4568A", "#F5F0EB"], sizes: ["180g", "350g"] },
  { id: 106, image: img.wellness, name: "Brume de linge \u00ab Nuit Douce \u00bb", desc: "Spray parfum\u00e9 lavande, n\u00e9roli et musc blanc pour draps et oreillers. Favorise la d\u00e9tente.", price: 9800, category: "rituel", colors: ["#6B4A8A", "#F5F0EB"], sizes: ["100ml"] },
  { id: 107, image: "https://images.unsplash.com/photo-1663181766879-431c2f4c2ca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRoJTIwc2FsdHMlMjByb3NlJTIwcGV0YWxzJTIwcm9tYW50aWMlMjBzcGElMjBzZXQlMjBnaWZ0fGVufDF8fHx8MTc3Mzc5Nzc1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Set de bain romantique", desc: "Sels de bain, p\u00e9tales s\u00e9ch\u00e9s, bougie flottante et huile essentielle. Coffret pr\u00eat \u00e0 offrir.", price: 24500, oldPrice: 32000, category: "rituel", badge: "Coffret", colors: ["#D4568A", "#C9A84C"], sizes: ["Unique"] },
  { id: 108, image: img.lingerieSatin, name: "Body seconde peau", desc: "Microfibre stretch ultra-douce, coutures plates invisibles. Confort absolu sous les v\u00eatements.", price: 18500, category: "lingerie", colors: ["#1A1A1A", "#F5F0EB", "#D4568A", "#6B4A8A"], sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 109, image: "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2F0aW4lMjByb2JlJTIwZmVtaW5pbmUlMjBlbGVnYW50JTIwYmVkcm9vbXxlbnwxfHx8fDE3NzM3OTc3MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Nuisette \u00e9l\u00e9gante satin", desc: "Satin de soie m\u00fbrier, bretelles r\u00e9glables, finitions dentelle. Tombe avec gr\u00e2ce.", price: 32500, oldPrice: 42000, category: "lingerie", badge: "Nouveau", colors: ["#1A1A1A", "#8B2252", "#D4B68A"], sizes: ["S", "M", "L"] },
  { id: 110, image: "https://images.unsplash.com/photo-1673855946021-41263edd904f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRpbiUyMGtpbW9ubyUyMHJvYmUlMjBlbGVnYW50JTIwd29tYW4lMjBkcmVzc2luZ3xlbnwxfHx8fDE3NzM3OTc3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Kimono peignoir satin", desc: "Satin fluide, ceinture \u00e0 nouer, coupe ample. Port\u00e9 en tenue d\u00e9int\u00e9rieur ou en d\u00e9shabill\u00e9.", price: 28500, category: "lingerie", colors: ["#1A1A1A", "#D4B68A", "#2F4F4F", "#D4568A"], sizes: ["S/M", "L/XL"] },
  { id: 111, image: "https://images.unsplash.com/photo-1716972065552-e8ed1216ce98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGdpZnQlMjBib3glMjBlc3NlbnRpYWwlMjBvaWxzJTIwcmVsYXhhdGlvbiUyMHNldHxlbnwxfHx8fDE3NzM3OTc3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Coffret relaxation bien-\u00eatre", desc: "Huile essentielle, roll-on tempes, tisane sommeil et spray oreiller. Pour retrouver un repos profond.", price: 27500, category: "bienetre", badge: "Bio", colors: ["#10B981"], sizes: ["Unique"] },
  { id: 112, image: "https://images.unsplash.com/photo-1713470599399-aa0d2b068eae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYm9vayUyMHRhYmxldCUyMHJlYWRpbmclMjBjb3VwbGUlMjBqb3VybmFsJTIwbm90ZWJvb2t8ZW58MXx8fHwxNzczNzk3NzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Guide \u00ab Charge mentale & D\u00e9sir \u00bb", desc: "E-book IPPOO : comprendre l\u2019impact du stress sur le d\u00e9sir et retrouver une sexualit\u00e9 apais\u00e9e.", price: 4500, category: "bienetre", colors: ["#D4568A"], sizes: ["PDF"] },
  { id: 113, image: "https://images.unsplash.com/photo-1616424548599-2f08a5d926a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZXJzYXRpb24lMjBjYXJkcyUyMGdhbWUlMjBjb3VwbGVzJTIwcmVsYXRpb25zaGlwJTIwZnVufGVufDF8fHx8MTc3Mzc5Nzc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Jeu de cartes \u00ab Connexion \u00bb", desc: "52 questions pour couples : d\u00e9sir, limites, r\u00eaves, souvenirs. Ouvrir le dialogue avec douceur.", price: 12500, category: "couple", badge: "Best-seller", colors: ["#D4568A", "#C9A84C"], sizes: ["Unique"] },
  { id: 114, image: img.coupleCards, name: "Carnet de d\u00e9sir partag\u00e9", desc: "Carnet \u00e0 remplir \u00e0 deux : envies, limites, exp\u00e9riences, gratitude. Couverture personnalisable.", price: 8500, category: "couple", colors: ["#1A1A1A", "#D4568A"], sizes: ["A5"] },
  { id: 115, image: img.coupleCards, name: "Guide \u00ab Parler d\u2019Intimit\u00e9 \u00bb", desc: "PDF t\u00e9l\u00e9chargeable : 30 pages de techniques de communication, exercices et scripts de conversation.", price: 3500, category: "couple", colors: ["#0066FF"], sizes: ["PDF"] },
];

// ─── Rencontres & Connexion ────────────────────────────────────
const rencontreImagesSexe = {
  couple: "https://images.unsplash.com/photo-1649700732460-2e2672d8ef82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwYmVhY2glMjBzdW5zZXQlMjByb21hbnRpYyUyMGxvdmUlMjBlbWJyYWNlfGVufDF8fHx8MTc3MzgyNzY3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cooking: "https://images.unsplash.com/photo-1683619871228-9e5babf14e91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwY29va2luZyUyMHRvZ2V0aGVyJTIwa2l0Y2hlbiUyMGhvbWUlMjBsb3ZlfGVufDF8fHx8MTc3MzgyNzY4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dance: "https://images.unsplash.com/photo-1660528682209-cf7d403c2613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwZGFuY2luZyUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBqb3klMjBjb25uZWN0aW9ufGVufDF8fHx8MTc3MzgyNzY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const rencontreConseils = [
  { icon: Heart, title: "Communiquer ses d\u00e9sirs", desc: "Un couple \u00e9panoui parle librement de ses envies. Apprenez \u00e0 exprimer vos besoins dans un espace s\u00fbr et bienveillant.", color: "#D4568A" },
  { icon: Shield, title: "Consentement & Respect", desc: "Le consentement est la base de toute rencontre intime. Il se renouvelle, se respecte et se communique clairement.", color: "#0066FF" },
  { icon: Sparkles, title: "Raviver la flamme", desc: "Des id\u00e9es de rendez-vous, rituels et gestes tendres pour r\u00e9inventer la connexion au quotidien dans le couple.", color: "#C9A84C" },
  { icon: Coffee, title: "Rencontres s\u00e9rieuses", desc: "Conseils pour aborder les rencontres avec authenticit\u00e9, fixer ses crit\u00e8res et reconna\u00eetre une connexion vraie.", color: "#10B981" },
  { icon: MessageCircle, title: "Langages amoureux", desc: "D\u00e9couvrir son langage amoureux et celui de son/sa partenaire pour mieux donner et recevoir de l'affection.", color: "#F97316" },
  { icon: Handshake, title: "Apr\u00e8s la rupture", desc: "Se reconstruire, retrouver confiance en soi et en l'autre. Un guide pour oser aimer \u00e0 nouveau.", color: "#B86B5A" },
];

const dateIdeas = [
  { title: "Cours de cuisine \u00e0 deux", desc: "Pr\u00e9parer un plat africain ensemble cr\u00e9e de la complicit\u00e9, des fous rires et un souvenir gustatif.", image: rencontreImagesSexe.cooking, type: "Couple" },
  { title: "Danse afro ou kizomba", desc: "Se connecter par le mouvement. La danse est le langage universel de la s\u00e9duction et de l'harmonie.", image: rencontreImagesSexe.dance, type: "Rencontre" },
  { title: "Coucher de soleil & pique-nique", desc: "Un moment suspendu, loin des \u00e9crans. Fruit, vin, musique douce et conversation profonde.", image: rencontreImagesSexe.couple, type: "Couple" },
];

export function Sexe() {
  const [boutiqueFilter, setBoutiqueFilter] = React.useState("tous");
  const [selectedProduct, setSelectedProduct] = React.useState<typeof boutiqueSexeProducts[0] | null>(null);
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [addedToCart, setAddedToCart] = React.useState<number | null>(null);

  const filteredBoutiqueProducts = boutiqueFilter === "tous"
    ? boutiqueSexeProducts
    : boutiqueSexeProducts.filter((p) => p.category === boutiqueFilter);

  const handleAddToCart = (id: number) => {
    setAddedToCart(id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <div>
      <EditableSection pageId="sexe" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link><span>/</span>
          <Link to="/seduction" className="hover:text-[#B86B5A] transition-colors">Séduction</Link><span>/</span>
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Sexe & Bien-être</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0">
          <ImageWithFallback src={img.hero} alt="Sexe & Bien-être" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 text-white uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#D4568A" }}>Sexe & Bien-être</span>
              <span className="px-3 py-1.5 text-white/60 uppercase tracking-[0.15em] border border-white/15" style={{ fontSize: "9px", fontWeight: 700 }}>
                <Lock size={9} className="inline mr-1" />Espace bienveillant
              </span>
            </div>
            <h1 className="text-white uppercase m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "0.06em", lineHeight: 1.05 }}>
              Intimité, santé & bien-être
            </h1>
            <p className="text-white/50 mb-8 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              Un espace safe et bienveillant pour parler d'intimité, de santé sexuelle et de bien-être du couple. Informations fiables, témoignages et conseils d'experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* RUBRIQUES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {rubriques.map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group border border-black/5 p-5 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${r.color}12` }}>
                  <r.icon size={20} style={{ color: r.color }} />
                </div>
                <h4 className="m-0 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "14px", fontWeight: 700 }}>{r.title}</h4>
                <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>{r.desc}</p>
                <span className="text-[#B86B5A]" style={{ fontSize: "10px", fontWeight: 700 }}>{r.count} articles</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE ÉDITORIALE */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="h-[300px] lg:h-[400px] overflow-hidden">
              <ImageWithFallback src={img.couple} alt="Couple" className="w-full h-full object-cover" />
            </motion.div>
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Notre approche</span>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                Libérer la parole avec respect
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                La sexualité est une composante essentielle du bien-être. Chez IPPOO, nous abordons ce sujet avec la même rigueur éditoriale que la mode et la beauté : informations vérifiées par des experts, ton bienveillant et respect de l'intimité.
              </p>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                Nos articles sont relus par des professionnels de santé. Nous ne remplaçons pas une consultation médicale mais nous vous donnons les clés pour mieux comprendre votre corps et vos besoins.
              </p>
              <div className="flex items-center gap-2 text-[#D4568A]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <Shield size={14} /> Contenu vérifié par des professionnels de santé
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOS EXPERTS */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="text-center mb-10">
            <span className="text-[#D4B68A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Experts</span>
            <h2 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Nos experts contribuent</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {experts.map((e, i) => (
              <motion.div key={e.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-5 text-center hover:border-white/20 transition-colors">
                <div className="w-16 h-16 rounded-full bg-[#D4568A]/15 flex items-center justify-center mx-auto mb-3">
                  <Users size={24} className="text-[#D4568A]" />
                </div>
                <h4 className="text-white m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{e.name}</h4>
                <span className="text-[#D4B68A] block mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>{e.role}</span>
                <span className="text-white/40" style={{ fontSize: "11px" }}>{e.specialite}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ASTUCES */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="text-center mb-10">
            <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Astuces</span>
            <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>Conseils de nos experts</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {astuces.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-[#FAFAF8] border border-black/5 p-5">
                <Lightbulb size={18} className="text-[#D4568A] mb-3" />
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{a.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{a.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SELF CARE IMAGE */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
          <div className="h-[250px] lg:h-[350px] overflow-hidden relative">
            <ImageWithFallback src={img.wellness} alt="Self care" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
              <div className="max-w-md px-8">
                <p className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontStyle: "italic", lineHeight: 1.5 }}>
                  "Prendre soin de son intimité, c'est prendre soin de son bien-être tout entier."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOUTIQUE BIEN-ETRE INTIME */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <ShoppingBag size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>{"Boutique Bien-\u00eatre Intime"}</span>
            </div>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              {"Produits s\u00e9lectionn\u00e9s avec soin"}
            </h2>
            <p className="text-[#6B6355] max-w-lg mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              {"Des produits orient\u00e9s bien-\u00eatre intime, confort, sensualit\u00e9 et rituel, choisis avec une approche adulte, respectueuse et centr\u00e9e sur le consentement."}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {boutiqueLinesSexe.map((line) => (
              <button
                key={line.key}
                onClick={() => setBoutiqueFilter(line.key)}
                className={`px-4 py-2 border transition-all uppercase tracking-[0.08em] ${
                  boutiqueFilter === line.key
                    ? "bg-[#D4568A] text-white border-[#D4568A]"
                    : "bg-[#FAFAF8] text-[#6B6355] border-black/10 hover:border-[#D4568A]/40"
                }`}
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {line.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredBoutiqueProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#FAFAF8] border border-black/5 group cursor-pointer hover:shadow-md transition-all"
                onClick={() => { setSelectedProduct(p); setSelectedColor(0); setSelectedSize(0); setQty(1); }}
              >
                <div className="relative overflow-hidden" style={{ height: "200px" }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {p.badge && (
                    <span className="absolute top-3 left-3 bg-[#D4568A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{p.badge}</span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="text-[#1A1A1A] mb-1 group-hover:text-[#D4568A] transition-colors m-0" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                  <p className="text-[#6B6355] mb-3 m-0" style={{ fontSize: "11px", lineHeight: 1.5 }}>{p.desc.slice(0, 90)}...</p>
                  <div className="flex items-center gap-1.5 mb-2">
                    {p.colors.slice(0, 4).map((c, ci) => (
                      <span key={ci} className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#D4568A]" style={{ fontSize: "16px", fontWeight: 700 }}>{p.price.toLocaleString("fr-FR")} FCFA</span>
                    {p.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "12px" }}>{p.oldPrice.toLocaleString("fr-FR")}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Product detail modal */}
          {selectedProduct && (
            <>
              <div className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed inset-4 sm:inset-8 lg:inset-x-[15%] lg:inset-y-[8%] z-[90] bg-white overflow-y-auto shadow-2xl"
              >
                <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors" style={{ fontSize: "18px" }}>&times;</button>
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full">
                  <div className="relative" style={{ minHeight: "280px" }}>
                    <ImageWithFallback src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover absolute inset-0" />
                    {selectedProduct.badge && (
                      <span className="absolute top-4 left-4 bg-[#D4568A] text-white px-4 py-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{selectedProduct.badge}</span>
                    )}
                  </div>
                  <div className="p-6 lg:p-10 flex flex-col">
                    <span className="text-[#D4568A] uppercase tracking-[0.15em] mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>
                      {boutiqueLinesSexe.find((l) => l.key === selectedProduct.category)?.label}
                    </span>
                    <h2 className="text-[#1A1A1A] mb-3 m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", lineHeight: 1.2 }}>{selectedProduct.name}</h2>
                    <p className="text-[#6B6355] mb-5" style={{ fontSize: "13px", lineHeight: 1.7 }}>{selectedProduct.desc}</p>
                    <div className="flex items-baseline gap-3 mb-6">
                      <span className="text-[#D4568A]" style={{ fontSize: "26px", fontWeight: 700 }}>{selectedProduct.price.toLocaleString("fr-FR")} FCFA</span>
                      {selectedProduct.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "15px" }}>{selectedProduct.oldPrice.toLocaleString("fr-FR")}</span>}
                    </div>
                    <div className="mb-5">
                      <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Couleur</span>
                      <div className="flex gap-2">
                        {selectedProduct.colors.map((c, ci) => (
                          <button key={ci} onClick={() => setSelectedColor(ci)} className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === ci ? "border-[#D4568A] scale-110" : "border-black/10"}`} style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    </div>
                    <div className="mb-5">
                      <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Taille / Format</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((s, si) => (
                          <button key={si} onClick={() => setSelectedSize(si)} className={`px-4 py-2 border transition-all ${selectedSize === si ? "border-[#D4568A] bg-[#FDF2F8] text-[#D4568A]" : "border-black/10 text-[#6B6355]"}`} style={{ fontSize: "12px", fontWeight: 600 }}>{s}</button>
                        ))}
                      </div>
                    </div>
                    <div className="mb-6">
                      <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>{"Quantit\u00e9"}</span>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-[#D4568A]"><Minus size={14} /></button>
                        <span className="w-10 text-center" style={{ fontSize: "16px", fontWeight: 700 }}>{qty}</span>
                        <button onClick={() => setQty(qty + 1)} className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-[#D4568A]"><Plus size={14} /></button>
                      </div>
                    </div>
                    <div className="mt-auto pt-4 border-t border-black/5">
                      <div className="flex items-baseline justify-between mb-4">
                        <span className="text-[#6B6355]" style={{ fontSize: "13px" }}>Total</span>
                        <span className="text-[#1A1A1A]" style={{ fontSize: "22px", fontWeight: 700 }}>{(selectedProduct.price * qty).toLocaleString("fr-FR")} FCFA</span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(selectedProduct.id)}
                        className={`w-full py-4 uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 ${
                          addedToCart === selectedProduct.id ? "bg-green-600 text-white" : "bg-[#D4568A] text-white hover:bg-[#B8426E]"
                        }`}
                        style={{ fontSize: "12px", fontWeight: 700 }}
                      >
                        {addedToCart === selectedProduct.id ? (<><Check size={16} /> {"Ajout\u00e9 au panier !"}</>) : (<><ShoppingBag size={16} /> Ajouter au panier</>)}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </section>

      {/* ═══ RENCONTRES & CONNEXION ═══════════════════════════ */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Heart size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Rencontres & Connexion</span>
            </div>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              {"Cr\u00e9er du lien, nourrir l'intimit\u00e9"}
            </h2>
            <p className="text-[#6B6355] max-w-[600px] mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              {"Que vous soyez c\u00e9libataire en qu\u00eate de connexion ou en couple \u00e0 la recherche de nouvelles \u00e9tincelles, explorez nos conseils pour des rencontres authentiques et \u00e9panouissantes."}
            </p>
          </div>

          {/* Conseils Rencontre */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {rencontreConseils.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/5 p-5 hover:shadow-sm transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${c.color}12` }}>
                  <c.icon size={20} style={{ color: c.color }} />
                </div>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#D4568A] transition-colors" style={{ fontSize: "14px", fontWeight: 700 }}>{c.title}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Id&eacute;es de rendez-vous */}
          <div className="bg-[#1A1A1A] p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Flower2 size={20} className="text-[#D4568A]" />
              <h3 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                {"Id\u00e9es de rendez-vous"}
              </h3>
            </div>
            <p className="text-white/50 mb-8 max-w-xl" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              {"Des exp\u00e9riences \u00e0 vivre \u00e0 deux pour renforcer la connexion, red\u00e9couvrir l'autre ou faire une premi\u00e8re impression m\u00e9morable."}
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {dateIdeas.map((d, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group overflow-hidden">
                  <div className="relative h-[180px] overflow-hidden">
                    <ImageWithFallback src={d.image} alt={d.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 px-2 py-1 bg-[#D4568A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "8px", fontWeight: 700 }}>{d.type}</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-5">
                    <h4 className="text-white m-0 mb-2 group-hover:text-[#D4568A] transition-colors" style={{ fontSize: "15px", fontWeight: 700 }}>{d.title}</h4>
                    <p className="text-white/50 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{d.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Aide & Ressources */}
          <div className="mt-10 bg-white border border-black/5 p-6 lg:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0066FF]/10 flex items-center justify-center shrink-0">
                <Shield size={22} className="text-[#0066FF]" />
              </div>
              <div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "16px", fontWeight: 700 }}>{"Besoin d'aide ou de ressources ?"}</h4>
                <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {"Si vous vivez une situation difficile (violence, harc\u00e8lement, relation toxique), des ressources existent. IPPOO vous oriente vers des lignes d'\u00e9coute et des associations sp\u00e9cialis\u00e9es."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0066FF]/8 text-[#0066FF]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    <MessageCircle size={12} /> Ligne d'&eacute;coute 24h/24
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#10B981]/8 text-[#10B981]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    <Users size={12} /> Associations partenaires
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D4568A]/8 text-[#D4568A]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    <BookOpen size={12} /> Guides & Ressources
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="bg-[#FAFAF8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[2px] bg-[#D4568A]" />
              <div>
                <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Blog</span>
                <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>Nos derniers articles</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="group cursor-pointer">
              <div className="relative h-[260px] overflow-hidden mb-4">
                <ImageWithFallback src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-[#D4568A] text-white uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{articles[0].cat}</span>
              </div>
              <div className="flex items-center gap-3 mb-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
                <span className="flex items-center gap-1"><Clock size={11} /> {articles[0].readTime}</span>
                <span className="flex items-center gap-1"><Eye size={11} /> {articles[0].views.toLocaleString()}</span>
                <span>{articles[0].date}</span>
              </div>
              <h3 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: 1.3 }}>{articles[0].title}</h3>
              <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{articles[0].excerpt}</p>
            </motion.div>
            <div className="space-y-4">
              {articles.slice(1).map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group flex gap-4 cursor-pointer border border-black/5 hover:border-black/15 p-3 transition-all bg-white">
                  <div className="w-[100px] h-[75px] shrink-0 overflow-hidden">
                    <ImageWithFallback src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#D4568A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                    <h4 className="m-0 mt-1 mb-1 text-[#1A1A1A] group-hover:text-[#B86B5A] transition-colors" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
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

      {/* ═══ ART DE VIVRE L'INTIMITÉ ═════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-24">
          <div className="text-center mb-14">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>{"Art de vivre l'intimit\u00e9"}</span>
            <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", color: "#1A1A1A" }}>
              {"Le lien intime, avec \u00e9l\u00e9gance et responsabilit\u00e9"}
            </h2>
            <p className="text-[#6B6355] max-w-[700px] mx-auto m-0" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              {"L'intimit\u00e9 n'est pas un terrain de performance. C'est un espace o\u00f9 l'attention, la pr\u00e9sence et le respect construisent une connexion profonde et durable."}
            </p>
          </div>

          {/* Pr\u00e9paration du couple */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[320px] lg:h-[400px] overflow-hidden">
              <ImageWithFallback src={img.couple} alt="Couple" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Heart size={16} className="text-[#D4568A]" />
                <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Le couple au quotidien"}</span>
              </div>
              <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#1A1A1A" }}>
                {"La s\u00e9duction ne devrait pas dispara\u00eetre avec l'habitude"}
              </h3>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"L'habitude peut rassurer mais elle peut aussi endormir l'attention. Dans un couple, chaque partenaire peut cultiver une discipline d'amour o\u00f9 l'effort n'est pas une obligation mais un geste qui nourrit le lien au quotidien."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FAF8F5] p-4 border-l-2 border-[#B86B5A]">
                  <span className="text-[#B86B5A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Pour lui</span>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    {"La consid\u00e9ration, la fa\u00e7on de parler, la ponctualit\u00e9 \u00e9motionnelle et la capacit\u00e9 \u00e0 cr\u00e9er un climat o\u00f9 l'autre se sent vu(e)."}
                  </p>
                </div>
                <div className="bg-[#FAF8F5] p-4 border-l-2 border-[#D4568A]">
                  <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Pour elle</span>
                  <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    {"Se sentir bien dans sa peau sans pression. L'essentiel est que le corps n'exprime pas une fatigue int\u00e9rieure non \u00e9cout\u00e9e."}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Communication \u00e9motionnelle & Compatibilit\u00e9 */}
          <div className="bg-[#1A1A1A] p-8 lg:p-10 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MessageCircle size={16} className="text-[#10B981]" />
                  <span className="text-[#10B981] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Communication \u00e9motionnelle"}</span>
                </div>
                <h3 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                  {"Parler sans humilier, \u00e9couter sans juger"}
                </h3>
                <p className="text-white/60 m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                  {"\u00catre compatibles ne signifie pas \u00eatre identiques, mais \u00eatre capables d'\u00e9couter, de comprendre, d'ajuster et de parler sans humilier. La majorit\u00e9 des couples doit apprendre \u00e0 se rencontrer."}
                </p>
                <div className="space-y-3">
                  {[
                    "Habitudes de dialogue r\u00e9gulier",
                    "Moments de v\u00e9rit\u00e9 sans accusation",
                    "Volont\u00e9 de r\u00e9parer les tensions",
                    "La parole douce comme r\u00e8gle",
                    "La capacit\u00e9 de dire non, respect\u00e9e",
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Sparkles size={12} className="text-[#10B981] shrink-0" />
                      <span className="text-white/70" style={{ fontSize: "12px" }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Moon size={16} className="text-[#C9A84C]" />
                  <span className="text-[#C9A84C] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Rituels d'apaisement"}</span>
                </div>
                <h3 className="text-white m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                  {"Pr\u00e9parer le corps et l'esprit"}
                </h3>
                <p className="text-white/60 m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                  {"Un esprit agit\u00e9 ou un corps tendu peut rendre le contact difficile. Des pratiques simples aident \u00e0 revenir au calme et \u00e0 retrouver une pr\u00e9sence plus profonde."}
                </p>
                <div className="space-y-3">
                  {[
                    { titre: "Marcher ensemble", desc: "Synchroniser les pas, partager un silence" },
                    { titre: "Respiration partag\u00e9e", desc: "3 minutes de respirations profondes c\u00f4te \u00e0 c\u00f4te" },
                    { titre: "Silence complice", desc: "S'accorder un moment sans paroles ni \u00e9crans" },
                    { titre: "Contact physique doux", desc: "Main dans la main, t\u00eate sur l'\u00e9paule, sans attente" },
                  ].map((r, i) => (
                    <div key={i} className="border border-white/10 p-3">
                      <span className="text-white block" style={{ fontSize: "13px", fontWeight: 700 }}>{r.titre}</span>
                      <span className="text-white/50" style={{ fontSize: "11px" }}>{r.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Ambiance, Sens, Responsabilit\u00e9 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              { icon: Flame, color: "#C9A84C", titre: "Ambiance & Lumi\u00e8re", texte: "La lumi\u00e8re influence l'humeur et la d\u00e9tente. Une lumi\u00e8re douce cr\u00e9e un sentiment de s\u00e9curit\u00e9 et d'intimit\u00e9. Les bougies, les tonalit\u00e9s chaudes r\u00e9chauffent l'atmosph\u00e8re et soutiennent l'\u00e9motion." },
              { icon: Droplets, color: "#6B4A8A", titre: "Parfum & M\u00e9moire", texte: "Le parfum s'attache au souvenir et peut faire revenir une \u00e9motion en quelques secondes. Port\u00e9 avec mesure, il devient une signature intime. Tenir compte des allergies et de la sensibilit\u00e9 de l'autre." },
              { icon: Shield, color: "#0066FF", titre: "Responsabilit\u00e9 & Dignit\u00e9", texte: "Le d\u00e9sir ne donne pas tous les droits. La libert\u00e9 de l'autre doit rester intacte. La dignit\u00e9 n'est pas n\u00e9gociable. Les cl\u00e9s : respect, consentement, protection et communication." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#FAFAF8] border border-black/5 p-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${item.color}12` }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <h4 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{item.titre}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{item.texte}</p>
              </motion.div>
            ))}
          </div>

          {/* S\u00e9duction culinaire */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Wine size={16} className="text-[#B86B5A]" />
                <span className="text-[#B86B5A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"S\u00e9duction culinaire"}</span>
              </div>
              <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>
                {"Manger ensemble cr\u00e9e un rythme partag\u00e9"}
              </h3>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"Ce rythme permet au couple de s'\u00e9couter autrement et de se retrouver loin du stress. Un repas r\u00e9ussi n'est pas forc\u00e9ment cher, mais pens\u00e9, avec des saveurs \u00e9quilibr\u00e9es et une attention \u00e0 ce que l'autre aime r\u00e9ellement."}
              </p>
              <div className="space-y-2">
                {[
                  "Un repas l\u00e9ger rend l'esprit disponible et le corps plus r\u00e9ceptif",
                  "La simplicit\u00e9 \u00e9l\u00e9gante plut\u00f4t que l'excès",
                  "La pr\u00e9sentation et la douceur du moment comptent",
                  "L'enjeu n'est pas d'impressionner mais de cr\u00e9er du bien-\u00eatre",
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Star size={11} className="text-[#B86B5A] mt-1 shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[300px] overflow-hidden">
              <ImageWithFallback src={rencontreImagesSexe.cooking} alt={"S\u00e9duction culinaire"} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Dimension culturelle */}
          <div className="bg-[#FAF8F5] border border-black/5 p-8 lg:p-10">
            <div className="flex items-center gap-2 mb-4">
              <Users size={16} className="text-[#D4523A]" />
              <span className="text-[#D4523A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Dimension culturelle"}</span>
            </div>
            <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>
              {"L'amour n'a pas une seule langue ni une seule forme"}
            </h3>
            <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.8 }}>
              {"Les cinquante-quatre pays africains offrent autant de mani\u00e8res de courtiser, de se marier, de c\u00e9l\u00e9brer et de vivre le d\u00e9sir. Les traditions, les symboles, les styles vestimentaires et les codes de pudeur varient selon les histoires et les valeurs."}
            </p>
            <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7, fontStyle: "italic" }}>
              {"La culture peut inspirer sans obliger. L'int\u00e9r\u00eat est de comprendre ce qui renforce le couple dans chaque contexte : la fiert\u00e9, la dignit\u00e9, la f\u00eate, la famille ou la discr\u00e9tion, selon les lieux et les sensibilit\u00e9s."}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5F0EB] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 text-center">
          <Heart size={32} className="text-[#D4568A] mx-auto mb-4" />
          <h3 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
            L'intimité mérite attention et bienveillance
          </h3>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/seduction" className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 hover:bg-[#333] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Séduction <ArrowRight size={14} />
            </Link>
            <Link to="/zen" className="inline-flex items-center gap-2 border border-[#B86B5A] text-[#B86B5A] px-6 py-3 hover:bg-[#B86B5A] hover:text-white transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Bien-Être <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}