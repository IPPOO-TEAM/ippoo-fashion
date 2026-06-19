import React from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Search, Instagram, Youtube, Mail, ChevronRight, ChevronDown, Twitter, User, LogIn, UserPlus, ArrowRight } from "lucide-react";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import ippooLogo from "figma:asset/c982f0d5cbe3604558371bad9d18d2f42806762d.png";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PWAUpdater } from "./PWAUpdater";
import { useSiteContent } from "../cms/SiteContentContext";
import { NewsletterModal } from "./NewsletterModal";

// ─── Flat link list (for footer / search) ─────────────────────────
const allLinks = [
  { to: "/", label: "Accueil" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/catalogue-virtuel", label: "Catalogue virtuel" },
  { to: "/mode-jeune", label: "Mode Jeune" },
  { to: "/boutiques", label: "Boutiques" },
  { to: "/rencontre", label: "Rencontre" },
  { to: "/friperie", label: "Friperie" },
  { to: "/friperie/haut-de-gamme", label: "Friperie Haut de Gamme" },
  { to: "/daradarafo", label: "DaraDaraFo" },
  { to: "/mode-durable", label: "Mode Durable" },
  { to: "/seduction", label: "&Eacute;rotisme et S&eacute;duction" },
  { to: "/sexe", label: "Sexe &amp; Bien-&ecirc;tre" },
  { to: "/nouveautes", label: "Nouveaut&eacute;s" },
  { to: "/mode", label: "Mode" },
  { to: "/tendances", label: "Tendances" },
  { to: "/luxe", label: "Luxe" },
  { to: "/style", label: "Style" },
  { to: "/beaute", label: "Beaut&eacute;" },
  { to: "/lifestyle", label: "Lifestyle" },
  { to: "/magazines", label: "Magazines" },
  { to: "/club-ippoo", label: "Club IPPOO" },
  { to: "/vetements", label: "V&ecirc;tements" },
  { to: "/accessoires", label: "Accessoires" },
  { to: "/chaussures", label: "Chaussures" },
  { to: "/bijoux", label: "Bijoux" },
  { to: "/lunettes", label: "Lunettes" },
  { to: "/coffrets-chapeaux", label: "Coiffes, coffrets &amp; Chapeaux" },
  { to: "/tissus", label: "Tissus" },
  { to: "/textile", label: "Textile" },
  { to: "/mercerie", label: "Mercerie" },
  { to: "/motifs", label: "Motifs" },
  { to: "/imprimes", label: "Imprim&eacute;s" },
  { to: "/couleurs", label: "Couleurs" },
  { to: "/cahier-tendances", label: "Cahier Tendances" },
  { to: "/relooking", label: "Relooking" },
  { to: "/marques", label: "Marques" },
  { to: "/decoration", label: "D&eacute;coration" },
  { to: "/cosmetique", label: "Cosm&eacute;tique" },
  { to: "/maquillage", label: "Maquillage" },
  { to: "/coiffure", label: "Coiffure" },
  { to: "/mariages", label: "Mariages" },
  { to: "/generations", label: "G&eacute;n&eacute;rations" },
  { to: "/femmes-fortes", label: "Femmes Fortes" },
  { to: "/femmes-mamans", label: "Femmes &amp; Mamans" },
  { to: "/femmes-enceintes", label: "Femmes Enceintes" },
  { to: "/nouveau-ne", label: "Nouveau-N&eacute;" },
  { to: "/zen", label: "Bien-&Ecirc;tre" },
  { to: "/forme", label: "Forme" },
  { to: "/sport", label: "Sport" },
  { to: "/cultures", label: "Cultures" },
  { to: "/evenements", label: "&Eacute;v&eacute;nements" },
  { to: "/musiques", label: "Musiques &amp; Mode" },
  { to: "/horoscope", label: "Horoscope" },
  { to: "/podcast", label: "Podcast" },
  { to: "/formation-stylisme", label: "Formation" },
  { to: "/partenaires", label: "Partenaires" },
  { to: "/espace-vendeur", label: "Espace Vendeur" },
  { to: "/mouvements", label: "Mouvements" },
  { to: "/mode-therapie", label: "Mode &amp; Th&eacute;rapie" },
  { to: "/transmission", label: "Transmission" },
  { to: "/representation", label: "Repr&eacute;sentation" },
  { to: "/conseil-personnalise", label: "Conseil personnalis&eacute;" },
  { to: "/evolution-style", label: "&Eacute;volution &amp; Style" },
  { to: "/sante-esthetique", label: "Sant&eacute; &amp; Esth&eacute;tique" },
  { to: "/evenementiel", label: "&Eacute;v&eacute;nementiel" },
  { to: "/traditions-dot", label: "Traditions &amp; Dot" },
  { to: "/reprise-seconde-vie", label: "Reprise &amp; Seconde vie" },
  { to: "/entretien", label: "Entretien" },
  { to: "/dimension-culturelle", label: "Dimension culturelle" },
];

// ─── Desktop Row 1: Primary destinations ──────────────────────────
const primaryNav: { to: string; label: string; accent?: boolean }[] = [
  { to: "/marketplace", label: "Marketplace" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/catalogue-virtuel", label: "Catalogue virtuel" },
  { to: "/mode-jeune", label: "Mode Jeune" },
  { to: "/boutiques", label: "Boutiques" },
  { to: "/rencontre", label: "Rencontre" },
  { to: "/friperie", label: "Friperie" },
  { to: "/friperie/haut-de-gamme", label: "Friperie Haut de Gamme" },
  { to: "/daradarafo", label: "DaraDaraFo" },
  { to: "/mode-durable", label: "Mode Durable" },
  { to: "/seduction", label: "&Eacute;rotisme et S&eacute;duction" },
  { to: "/sexe", label: "Sexe &amp; Bien-&ecirc;tre" },
  { to: "/nouveautes", label: "Nouveaut&eacute;s", accent: true },
  { to: "/mode", label: "Mode" },
  { to: "/tendances", label: "Tendances" },
  { to: "/luxe", label: "Luxe" },
  { to: "/style", label: "Style" },
  { to: "/beaute", label: "Beaut&eacute;" },
  { to: "/lifestyle", label: "Lifestyle" },
  { to: "/magazines", label: "Magazines" },
  { to: "/club-ippoo", label: "Club IPPOO" },
];

// ─── Desktop Row 2: Secondary — grouped with separators ───────────
type NavGroup = { links: { to: string; label: string }[] };

const secondaryGroups: NavGroup[] = [
  // Produits
  {
    links: [
      { to: "/vetements", label: "V&ecirc;tements" },
      { to: "/accessoires", label: "Accessoires" },
      { to: "/chaussures", label: "Chaussures" },
      { to: "/bijoux", label: "Bijoux" },
      { to: "/lunettes", label: "Lunettes" },
      { to: "/coffrets-chapeaux", label: "Coiffes, coffrets &amp; Chapeaux" },
    ],
  },
  // Textiles & Mati&egrave;res
  {
    links: [
      { to: "/tissus", label: "Tissus" },
      { to: "/textile", label: "Textile" },
      { to: "/mercerie", label: "Mercerie" },
      { to: "/motifs", label: "Motifs" },
      { to: "/imprimes", label: "Imprim&eacute;s" },
      { to: "/couleurs", label: "Couleurs" },
    ],
  },
  // Inspiration & Style
  {
    links: [
      { to: "/cahier-tendances", label: "Cahier Tendances" },
      { to: "/mode-durable", label: "Mode Durable" },
      { to: "/relooking", label: "Relooking" },
      { to: "/marques", label: "Marques" },
      { to: "/decoration", label: "D&eacute;coration" },
    ],
  },
  // Beaut&eacute; & Soins
  {
    links: [
      { to: "/cosmetique", label: "Cosm&eacute;tique" },
      { to: "/maquillage", label: "Maquillage" },
      { to: "/coiffure", label: "Coiffure" },
    ],
  },
  // Famille & C&eacute;r&eacute;monies
  {
    links: [
      { to: "/mariages", label: "Mariages" },
      { to: "/generations", label: "G&eacute;n&eacute;rations" },
      { to: "/femmes-fortes", label: "Femmes Fortes" },
      { to: "/femmes-mamans", label: "Femmes &amp; Mamans" },
      { to: "/femmes-enceintes", label: "Femmes Enceintes" },
      { to: "/nouveau-ne", label: "Nouveau-N&eacute;" },
    ],
  },
  // Bien-&ecirc;tre & Corps
  {
    links: [
      { to: "/zen", label: "Bien-&Ecirc;tre" },
      { to: "/forme", label: "Forme" },
      { to: "/sport", label: "Sport" },
    ],
  },
  // Culture & Divertissement
  {
    links: [
      { to: "/cultures", label: "Cultures" },
      { to: "/evenements", label: "&Eacute;v&eacute;nements" },
      { to: "/musiques", label: "Musiques &amp; Mode" },
      { to: "/lifestyle", label: "Lifestyle" },
      { to: "/horoscope", label: "Horoscope" },
      { to: "/mouvements", label: "Mouvements" },
      { to: "/mode-therapie", label: "Mode &amp; Th&eacute;rapie" },
      { to: "/transmission", label: "Transmission" },
      { to: "/representation", label: "Repr&eacute;sentation" },
      { to: "/conseil-personnalise", label: "Conseil personnalis&eacute;" },
      { to: "/evolution-style", label: "&Eacute;volution &amp; Style" },
      { to: "/sante-esthetique", label: "Sant&eacute; &amp; Esth&eacute;tique" },
      { to: "/evenementiel", label: "&Eacute;v&eacute;nementiel" },
      { to: "/traditions-dot", label: "Traditions &amp; Dot" },
      { to: "/reprise-seconde-vie", label: "Reprise &amp; Seconde vie" },
      { to: "/entretien", label: "Entretien" },
      { to: "/dimension-culturelle", label: "Dimension culturelle" },
    ],
  },
  // M&eacute;dia & Pro
  {
    links: [
      { to: "/blog", label: "Blog" },
      { to: "/podcast", label: "Podcast" },
      { to: "/formation-stylisme", label: "Formation" },
      { to: "/partenaires", label: "Partenaires" },
      { to: "/espace-vendeur", label: "Espace Vendeur" },
    ],
  },
];

// ─── Mobile: Sections with headers ────────────────────────────────
const mobileSections = [
  {
    title: "Shopping",
    links: [
      { to: "/marketplace", label: "Marketplace" },
      { to: "/catalogue", label: "Catalogue" },
      { to: "/catalogue-virtuel", label: "Catalogue virtuel" },
      { to: "/mode-jeune", label: "Mode Jeune" },
      { to: "/boutiques", label: "Boutiques" },
      { to: "/rencontre", label: "Rencontre" },
      { to: "/friperie", label: "Friperie" },
      { to: "/friperie/haut-de-gamme", label: "Friperie Haut de Gamme" },
      { to: "/daradarafo", label: "DaraDaraFo" },
      { to: "/nouveautes", label: "Nouveaut&eacute;s" },
      { to: "/espace-vendeur", label: "Espace Vendeur" },
    ],
  },
  {
    title: "Mode & Style",
    links: [
      { to: "/mode", label: "Mode" },
      { to: "/tendances", label: "Tendances" },
      { to: "/cahier-tendances", label: "Cahier Tendances" },
      { to: "/luxe", label: "Luxe" },
      { to: "/style", label: "Style" },
      { to: "/relooking", label: "Relooking" },
      { to: "/mode-durable", label: "Mode Durable" },
      { to: "/marques", label: "Marques" },
    ],
  },
  {
    title: "Produits",
    links: [
      { to: "/vetements", label: "V&ecirc;tements" },
      { to: "/accessoires", label: "Accessoires" },
      { to: "/chaussures", label: "Chaussures" },
      { to: "/bijoux", label: "Bijoux" },
      { to: "/lunettes", label: "Lunettes" },
      { to: "/coffrets-chapeaux", label: "Coiffes, coffrets &amp; Chapeaux" },
      { to: "/decoration", label: "D&eacute;coration" },
    ],
  },
  {
    title: "Textiles & Mati&egrave;res",
    links: [
      { to: "/tissus", label: "Tissus" },
      { to: "/textile", label: "Textile" },
      { to: "/mercerie", label: "Mercerie" },
      { to: "/motifs", label: "Motifs" },
      { to: "/imprimes", label: "Imprim&eacute;s" },
      { to: "/couleurs", label: "Couleurs" },
    ],
  },
  {
    title: "Beaut&eacute; & Soins",
    links: [
      { to: "/beaute", label: "Beaut&eacute;" },
      { to: "/cosmetique", label: "Cosm&eacute;tique" },
      { to: "/maquillage", label: "Maquillage" },
      { to: "/coiffure", label: "Coiffure" },
    ],
  },
  {
    title: "Famille & C&eacute;r&eacute;monies",
    links: [
      { to: "/mariages", label: "Mariages" },
      { to: "/generations", label: "G&eacute;n&eacute;rations" },
      { to: "/femmes-fortes", label: "Femmes Fortes" },
      { to: "/femmes-mamans", label: "Femmes &amp; Mamans" },
      { to: "/femmes-enceintes", label: "Femmes Enceintes" },
      { to: "/nouveau-ne", label: "Nouveau-N&eacute;" },
    ],
  },
  {
    title: "Bien-&ecirc;tre & Corps",
    links: [
      { to: "/zen", label: "Bien-&Ecirc;tre" },
      { to: "/forme", label: "Forme" },
      { to: "/sport", label: "Sport" },
      { to: "/seduction", label: "&Eacute;rotisme et S&eacute;duction" },
      { to: "/sexe", label: "Sexe &amp; Bien-&ecirc;tre" },
    ],
  },
  {
    title: "Culture & Divertissement",
    links: [
      { to: "/cultures", label: "Cultures" },
      { to: "/evenements", label: "&Eacute;v&eacute;nements" },
      { to: "/musiques", label: "Musiques &amp; Mode" },
      { to: "/lifestyle", label: "Lifestyle" },
      { to: "/horoscope", label: "Horoscope" },
    ],
  },
  {
    title: "M&eacute;dia & Communaut&eacute;",
    links: [
      { to: "/magazines", label: "Magazines" },
      { to: "/blog", label: "Blog" },
      { to: "/podcast", label: "Podcast" },
      { to: "/formation-stylisme", label: "Formation" },
      { to: "/club-ippoo", label: "Club IPPOO" },
      { to: "/partenaires", label: "Partenaires" },
      { to: "/espace-vendeur", label: "Espace Vendeur" },
    ],
  },
];

// ─── Footer grouped links ─────────────────────────────────────────
const footerGroups = [
  {
    title: "Shopping",
    links: [
      { to: "/marketplace", label: "Marketplace" },
      { to: "/catalogue", label: "Catalogue" },
      { to: "/mode-jeune", label: "Mode Jeune" },
      { to: "/boutiques", label: "Boutiques" },
      { to: "/rencontre", label: "Rencontre" },
      { to: "/friperie", label: "Friperie" },
      { to: "/friperie/haut-de-gamme", label: "Friperie Haut de Gamme" },
      { to: "/daradarafo", label: "DaraDaraFo" },
      { to: "/nouveautes", label: "Nouveaut&eacute;s" },
      { to: "/espace-vendeur", label: "Espace Vendeur" },
    ],
  },
  {
    title: "Mode & Beaut&eacute;",
    links: [
      { to: "/mode", label: "Mode" },
      { to: "/tendances", label: "Tendances" },
      { to: "/luxe", label: "Luxe" },
      { to: "/style", label: "Style" },
      { to: "/beaute", label: "Beaut&eacute;" },
      { to: "/mariages", label: "Mariages" },
      { to: "/marques", label: "Marques" },
    ],
  },
  {
    title: "M&eacute;dia & Plus",
    links: [
      { to: "/magazines", label: "Magazines" },
      { to: "/blog", label: "Blog" },
      { to: "/podcast", label: "Podcast" },
      { to: "/lifestyle", label: "Lifestyle" },
      { to: "/cultures", label: "Cultures" },
      { to: "/formation-stylisme", label: "Formation" },
      { to: "/club-ippoo", label: "Club IPPOO" },
    ],
  },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const [newsletterOpen, setNewsletterOpen] = React.useState(false);
  const location = useLocation();
  const { state: cmsState } = useSiteContent();
  const cmsGlobal = cmsState.global;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  React.useEffect(() => {
    if (!userMenuOpen) return;
    const close = () => setUserMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [userMenuOpen]);

  // Check if current path is within a section (for mobile highlight)
  const isActiveLink = (to: string) => location.pathname === to;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top bar */}
      <div className="bg-[#1A1A1A] text-white/70 hidden lg:block" style={{ fontSize: "11px" }}>
        <div className="max-w-[1400px] mx-auto px-8 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span style={{ fontWeight: 600 }}>Mode &bull; Beaut&eacute; &bull; Culture &bull; Lifestyle</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram size={13} /></a>
            <a href="https://twitter.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter"><Twitter size={13} /></a>
            <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="YouTube"><Youtube size={13} /></a>
            <span className="ml-2 text-white/40">|</span>
            <button onClick={() => setNewsletterOpen(true)} className="hover:text-white transition-colors ml-2 bg-transparent border-0 cursor-pointer">Newsletter</button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_8px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        {/* Logo row */}
        <div className="border-b border-black/5">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-4 lg:py-5 flex items-center justify-between relative">
            {/* Left: hamburger + search */}
            <div className="flex items-center gap-3 w-[120px]">
              <button
                onClick={() => setMenuOpen(true)}
                className="p-1.5 hover:bg-black/5 rounded-full transition-colors lg:hidden"
                aria-label="Menu"
              >
                <Menu size={22} className="text-[#1A1A1A]" />
              </button>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 hover:bg-black/5 rounded-full transition-colors"
                aria-label="Rechercher"
              >
                <Search size={20} className="text-[#1A1A1A]" />
              </button>
            </div>

            {/* Center: Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-center">
              <h1
                className="text-[#1A1A1A] uppercase m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(24px, 4vw, 38px)",
                  letterSpacing: "0.15em",
                  lineHeight: 1,
                }}
              >
                IPPOO <span className="text-[#D4523A]">FASHION</span>
              </h1>
            </Link>

            {/* Right: subscribe */}
            <div className="flex items-center gap-3 w-[120px] justify-end">
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }}
                  className="p-1.5 hover:bg-black/5 rounded-full transition-colors"
                  aria-label="Compte"
                >
                  <User size={20} className="text-[#1A1A1A]" />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-[200px] bg-white border border-black/8 shadow-[0_8px_30px_rgba(0,0,0,0.10)] z-50"
                      onClick={(e) => e.stopPropagation()}
                    >
                    <div className="px-4 pt-4 pb-2">
                      <span className="text-[#6B6355] uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Mon compte</span>
                    </div>
                    <Link
                      to="/login"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LogIn size={16} className="text-[#D4523A]" />
                      <span style={{ fontSize: "13px", fontWeight: 700 }}>Se connecter</span>
                    </Link>
                    <Link
                      to="/login?mode=register"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <UserPlus size={16} className="text-[#D4523A]" />
                      <span style={{ fontSize: "13px", fontWeight: 700 }}>S&rsquo;inscrire</span>
                    </Link>
                    <div className="border-t border-black/5 mx-4 my-1" />
                    <div className="px-4 pb-3 pt-2">
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "10px", lineHeight: 1.4 }}>
                        Rejoignez IPPOO pour sauvegarder vos favoris et suivre vos commandes.
                      </p>
                    </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
              <button
                onClick={() => setNewsletterOpen(true)}
                className="hidden sm:block bg-[#1A1A1A] text-white px-4 py-2 uppercase tracking-[0.1em] hover:bg-black transition-colors"
                style={{ fontSize: "10px" }}
              >
                S&rsquo;abonner
              </button>
            </div>
          </div>
        </div>

        {/* ═══ Desktop navigation ═══ */}
        <nav className="border-b border-black/8 hidden lg:block">
          <div className="max-w-[1400px] mx-auto px-4">
            {/* Row 1 — Primary destinations */}
            <div className="flex items-center justify-center flex-wrap gap-0 border-b border-black/4">
              {primaryNav.map((link, i) => {
                // Add visual separators between logical groups
                const showSep = i === 9 || i === 14 || i === 16;
                return (
                  <React.Fragment key={link.to}>
                    <Link
                      to={link.to}
                      className={`relative px-3 py-2.5 uppercase tracking-[0.06em] transition-colors hover:text-[#D4523A] whitespace-nowrap ${
                        isActiveLink(link.to)
                          ? "text-[#D4523A]"
                          : link.accent
                          ? "text-[#D4523A]"
                          : "text-[#1A1A1A]"
                      }`}
                      style={{ fontSize: "11.5px", fontWeight: 800 }}
                    >
                      <span dangerouslySetInnerHTML={{ __html: link.label }} />
                      {isActiveLink(link.to) && (
                        <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#D4523A]" />
                      )}
                    </Link>
                    {showSep && (
                      <span className="text-black/10 mx-1 select-none" style={{ fontSize: "14px" }}>&bull;</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            {/* Row 2 — Secondary: grouped with separators */}
            <div className="flex items-center justify-center flex-wrap gap-0">
              {secondaryGroups.map((group, gi) => (
                <React.Fragment key={gi}>
                  {gi > 0 && (
                    <span className="text-black/10 mx-0.5 select-none" style={{ fontSize: "10px" }}>|</span>
                  )}
                  {group.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`relative px-2 py-2 uppercase tracking-[0.04em] transition-colors hover:text-[#D4523A] whitespace-nowrap ${
                        isActiveLink(link.to) ? "text-[#D4523A]" : "text-[#6B6355]"
                      }`}
                      style={{ fontSize: "9.5px", fontWeight: 700 }}
                    >
                      <span dangerouslySetInnerHTML={{ __html: link.label }} />
                      {isActiveLink(link.to) && (
                        <div className="absolute bottom-0 left-2 right-2 h-[1.5px] bg-[#D4523A]" />
                      )}
                    </Link>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </nav>

        {/* Search overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-b border-black/8 overflow-hidden"
            >
            <div className="max-w-[700px] mx-auto px-4 py-4">
              <div className="flex items-center gap-3 bg-[#F5F0EB] rounded-full px-5 py-3">
                <Search size={18} className="text-[#6B6355]" />
                <input
                  type="text"
                  placeholder="Rechercher un article, une tendance, un sujet..."
                  className="bg-transparent outline-none flex-1 placeholder-[#6B6355]/60 text-[#1A1A1A]"
                  style={{ fontSize: "14px" }}
                  autoFocus
                />
                <button onClick={() => setSearchOpen(false)} className="text-[#6B6355] hover:text-[#1A1A1A] transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </header>

      {/* ═══ Mobile menu overlay ═══ */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: -310 }}
              animate={{ x: 0 }}
              exit={{ x: -310 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed left-0 top-0 bottom-0 w-[310px] z-[70] bg-white flex flex-col shadow-2xl"
            >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-black/8">
              <button
                onClick={() => setMenuOpen(false)}
                className="p-1 hover:bg-black/5 rounded-full"
                aria-label="Fermer"
              >
                <X size={22} className="text-[#1A1A1A]" />
              </button>
              <a
                href="https://www.figma.com/proto/9xrlHjWyTJR683a2IPX4MZ/Sans-titre?node-id=10-970&p=f&viewport=-3032%2C-885%2C1.18&t=EHKhirmMOdZ3fdSe-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=10%3A970&show-proto-sidebar=1&page-id=0%3A1"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-1/2 -translate-x-1/2"
              >
                <img
                  src={ippooLogo}
                  alt="IPPOO FASHION"
                  className="h-[70px] w-auto object-contain"
                />
              </a>
              <div className="w-[30px]" />
            </div>

            {/* Accueil link */}
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between px-6 py-3.5 border-b border-black/5 transition-colors hover:bg-[#F5F0EB] ${
                isActiveLink("/") ? "text-[#D4523A] bg-[#F5F0EB]/50" : "text-[#1A1A1A]"
              }`}
              style={{ fontSize: "13px", letterSpacing: "0.04em", fontWeight: 700 }}
            >
              <span className="uppercase">Accueil</span>
              <ChevronRight size={13} className="text-[#6B6355]/30" />
            </Link>

            {/* Sections */}
            <nav className="flex-1 overflow-y-auto">
              {allLinks.filter(l => l.to !== "/").map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-6 py-2.5 border-b border-black/4 transition-colors hover:bg-[#F5F0EB] ${
                    isActiveLink(link.to)
                      ? "text-[#D4523A] bg-[#F5F0EB]/50"
                      : "text-[#1A1A1A]"
                  }`}
                  style={{ fontSize: "13px", fontWeight: 600 }}
                >
                  <span dangerouslySetInnerHTML={{ __html: link.label }} />
                  <ChevronRight size={11} className="text-[#6B6355]/20" />
                </Link>
              ))}
            </nav>

            {/* Auth buttons mobile */}
            <div className="border-t border-black/8 px-5 py-4 space-y-2">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 bg-[#1A1A1A] text-white transition-colors hover:bg-black"
              >
                <LogIn size={16} />
                <span className="uppercase tracking-[0.08em]" style={{ fontSize: "12px", fontWeight: 700 }}>Se connecter</span>
              </Link>
              <Link
                to="/login?mode=register"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 border border-[#D4523A] text-[#D4523A] transition-colors hover:bg-[#D4523A] hover:text-white"
              >
                <UserPlus size={16} />
                <span className="uppercase tracking-[0.08em]" style={{ fontSize: "12px", fontWeight: 700 }}>S&rsquo;inscrire</span>
              </Link>
            </div>

            <div className="border-t border-black/8 px-6 py-5">
              <div className="flex items-center gap-5">
                <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="text-[#6B6355] hover:text-[#D4523A] transition-colors" aria-label="Instagram"><Instagram size={18} /></a>
                <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="text-[#6B6355] hover:text-[#D4523A] transition-colors" aria-label="YouTube"><Youtube size={18} /></a>
                <button onClick={() => setNewsletterOpen(true)} className="text-[#6B6355] hover:text-[#D4523A] transition-colors bg-transparent border-0 p-0 cursor-pointer" aria-label="Newsletter"><Mail size={18} /></button>
              </div>
            </div>
          </motion.div>
        </>
      )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      <PWAUpdater />

      <NewsletterModal isOpen={newsletterOpen} onClose={() => setNewsletterOpen(false)} />

      {/* ═══ Footer ═══ */}
      <footer className="bg-[#1A1A1A] text-white relative overflow-hidden">
        <div className="hidden xl:block absolute right-12 bottom-8 pointer-events-none z-[1] opacity-[0.06]">
          <img src={figTwoWomen} alt="" className="w-[280px] h-auto" />
        </div>

        <div className="max-w-[1400px] mx-auto px-5 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <h3
                className="uppercase tracking-[0.2em] mb-5"
                style={{ fontFamily: "'Playfair Display', serif", color: "#E8A830", fontSize: "22px" }}
              >
                IPPOO <span style={{ color: "#D4523A" }}>FASHION</span>
              </h3>
              <p className="text-white/50 max-w-sm" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                La plateforme &eacute;ditoriale fashion &amp; beaut&eacute; qui c&eacute;l&egrave;bre la cr&eacute;ativit&eacute; contemporaine
                et les cultures d&rsquo;Afrique.
              </p>
              <Link
                to="/partenaires"
                className="inline-flex items-center gap-2 mt-4 text-[#E8A830] hover:text-white transition-colors uppercase tracking-[0.12em]"
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                Nos partenaires <ArrowRight size={12} />
              </Link>
              {/* Social */}
              <div className="flex gap-4 mt-6">
                <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
                <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors" aria-label="YouTube">
                  <Youtube size={16} />
                </a>
                <a href="https://twitter.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors" aria-label="Twitter">
                  <Twitter size={16} />
                </a>
                <button onClick={() => setNewsletterOpen(true)} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors border-0 cursor-pointer" aria-label="Newsletter">
                  <Mail size={16} />
                </button>
              </div>
            </div>

            {/* Footer link groups */}
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h4
                  className="uppercase tracking-[0.15em] text-[#E8A830] mb-5"
                  style={{ fontSize: "11px" }}
                  dangerouslySetInnerHTML={{ __html: group.title }}
                />
                <div className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="text-white/50 hover:text-white transition-colors"
                      style={{ fontSize: "12px" }}
                    >
                      <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mt-12 pt-10 border-t border-white/8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletterOpen(true);
              }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
            >
              <div className="flex-1">
                <h4 className="uppercase tracking-[0.15em] text-[#E8A830] mb-1" style={{ fontSize: "11px" }}>
                  Newsletter
                </h4>
                <p className="text-white/40" style={{ fontSize: "12px" }}>
                  Recevez le meilleur d&rsquo;IPPOO chaque semaine.
                </p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <input
                  type="email"
                  placeholder="Votre email"
                  required
                  className="bg-white/8 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 flex-1 sm:w-[260px] text-[13px]"
                />
                <button
                  type="submit"
                  className="bg-[#D4523A] text-white px-5 py-2.5 hover:bg-[#B8432E] transition-colors text-[12px] uppercase tracking-wider"
                >
                  OK
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-white/8">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p
              className="text-white/30"
              style={{ fontSize: "11px" }}
              dangerouslySetInnerHTML={{
                __html: cmsGlobal.footerText || "&copy; 2026 IPPOO FASHION. Tous droits r&eacute;serv&eacute;s.",
              }}
            />
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Mentions l&eacute;gales</a>
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Confidentialit&eacute;</a>
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Contact</a>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}