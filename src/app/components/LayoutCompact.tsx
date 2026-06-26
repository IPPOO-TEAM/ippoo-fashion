import React from "react";
import { Outlet, Link, useLocation, ScrollRestoration } from "react-router";
import { Menu, X, Search, Instagram, Youtube, Mail, Twitter, Facebook, Linkedin, User, LogIn, LogOut, UserPlus, ArrowRight, ChevronRight, LayoutDashboard, Store, ShoppingBag, Settings, Heart, MapPin, Lock } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import brandLogo from "../../imports/fashion_fav.jpg";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PWAUpdater } from "./PWAUpdater";
import { useSiteContent } from "../cms/SiteContentContext";
import { megaMenuConfig, MegaMenuDropdown } from "./MegaMenu";
import { NewsletterModal } from "./NewsletterModal";
import { SearchBar } from "./SearchBar";

// ─── Mobile sections ───────────────────────────────────────────────
const mobileSections = [
  {
    title: "Shopping",
    links: [
      { to: "/marketplace", label: "Marketplace" },
      { to: "/catalogue", label: "Catalogue" },
      { to: "/boutiques", label: "Boutiques" },
      { to: "/friperie", label: "Friperie" },
    ],
  },
  {
    title: "Mode",
    links: [
      { to: "/nouveautes", label: "Nouveautés" },
      { to: "/tendances", label: "Tendances" },
      { to: "/style", label: "Style" },
      { to: "/luxe", label: "Luxe" },
    ],
  },
  {
    title: "Beauté",
    links: [
      { to: "/beaute", label: "Beauté" },
      { to: "/cosmetique", label: "Cosmétique" },
      { to: "/maquillage", label: "Maquillage" },
    ],
  },
  {
    title: "Plus",
    links: [
      { to: "/rencontre", label: "Rencontre" },
      { to: "/club-ippoo", label: "Club IPPOO" },
      { to: "/espace-vendeur", label: "Espace Vendeur" },
    ],
  },
];

// ─── Icônes de marque non disponibles dans lucide ─────────────────
function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.518 5.26l-.999 3.648 3.97-1.039zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}
function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
    </svg>
  );
}

// ─── Réseaux sociaux ──────────────────────────────────────────────
const SOCIAL_EMAIL = "ippooz.up.2@gmail.com";
const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/", Icon: WhatsAppIcon },
  { label: "Facebook", href: "https://facebook.com/ippoofashion", Icon: Facebook },
  { label: "TikTok", href: "https://tiktok.com/@ippoofashion", Icon: TikTokIcon },
  { label: "Instagram", href: "https://instagram.com/ippoofashion", Icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com/company/ippoofashion", Icon: Linkedin },
  { label: "X", href: "https://x.com/ippoofashion", Icon: Twitter },
];

// ─── Footer groups ────────────────────────────────────────────────
const footerGroups = [
  {
    title: "Shopping",
    links: [
      { to: "/marketplace", label: "Marketplace" },
      { to: "/catalogue", label: "Catalogue" },
      { to: "/boutiques", label: "Boutiques" },
      { to: "/friperie", label: "Friperie" },
    ],
  },
  {
    title: "Mode & Beauté",
    links: [
      { to: "/mode", label: "Mode" },
      { to: "/tendances", label: "Tendances" },
      { to: "/beaute", label: "Beauté" },
      { to: "/style", label: "Style" },
    ],
  },
  {
    title: "Média & Plus",
    links: [
      { to: "/magazines", label: "Magazines" },
      { to: "/podcast", label: "Podcast" },
      { to: "/club-ippoo", label: "Club IPPOO" },
    ],
  },
];

export function LayoutCompact() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = React.useState<string | null>(null);
  const [newsletterOpen, setNewsletterOpen] = React.useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { state: cmsState } = useSiteContent();
  const cmsGlobal = cmsState.global;

  React.useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  React.useEffect(() => {
    if (!userMenuOpen) return;
    const close = () => setUserMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [userMenuOpen]);

  // Fermer le mega menu quand la recherche s'ouvre
  React.useEffect(() => {
    if (searchOpen) {
      setActiveMegaMenu(null);
      setUserMenuOpen(false);
    }
  }, [searchOpen]);

  // Fermer la recherche quand le mega menu s'ouvre
  React.useEffect(() => {
    if (activeMegaMenu) {
      setSearchOpen(false);
    }
  }, [activeMegaMenu]);

  const isActiveLink = (to: string) => location.pathname === to;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Haut de page à chaque navigation ; position restaurée au retour (back/forward) */}
      <ScrollRestoration />
      {/* Top bar */}
      <div className="bg-[#1A1A1A] text-white/70 hidden lg:block" style={{ fontSize: "11px" }}>
        <div className="max-w-[1400px] mx-auto px-8 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span style={{ fontWeight: 600 }}>Mode • Beauté • Culture • Lifestyle</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram size={13} /></a>
            <a href="https://twitter.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter"><Twitter size={13} /></a>
            <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="YouTube"><Youtube size={13} /></a>
            <span className="ml-2 text-white/40">|</span>
            <button onClick={() => setNewsletterOpen(true)} className="hover:text-white transition-colors ml-2 bg-transparent border-0 cursor-pointer text-white/70">Newsletter</button>
          </div>
        </div>
      </div>

      {/* Main Header - COMPACT */}
      <header
        className={`sticky top-0 z-[100] bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_8px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="border-b border-black/5">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center justify-between" style={{ height: "70px" }}>
            {/* Left: hamburger + search (mobile) */}
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => setMenuOpen(true)}
                className="p-1.5 hover:bg-black/5 rounded-full transition-colors"
                aria-label="Menu"
              >
                <Menu size={22} className="text-[#1A1A1A]" />
              </button>
            </div>

            {/* Center/Left: Logo */}
            <Link to="/" className="lg:mr-8 flex items-center shrink-0" aria-label="IPPOO FASHION - Accueil">
              <img
                src={brandLogo}
                alt="IPPOO FASHION"
                className="w-auto object-contain h-6 max-w-[150px] sm:h-7 sm:max-w-[210px] lg:h-9 lg:max-w-none"
              />
            </Link>

            {/* Center: Mega Menu (desktop only) */}
            <nav className="hidden lg:flex items-center flex-1">
              {megaMenuConfig.map((category, index) => (
                <MegaMenuDropdown
                  key={category.id}
                  category={category}
                  isActive={activeMegaMenu === category.id}
                  onMouseEnter={() => setActiveMegaMenu(category.id)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                  alignRight={index >= 4}
                />
              ))}
            </nav>

            {/* Right: actions */}
            <div className="flex items-center gap-3 relative z-10">
              <button
                onClick={() => {
                  console.log("Search button clicked, current state:", searchOpen);
                  setSearchOpen(!searchOpen);
                }}
                className="p-1.5 hover:bg-black/5 rounded-full transition-colors cursor-pointer"
                aria-label="Rechercher"
                type="button"
              >
                <Search size={20} className="text-[#1A1A1A]" />
              </button>

              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }}
                  className="relative p-1.5 hover:bg-black/5 rounded-full transition-colors"
                  aria-label="Compte"
                >
                  <User size={20} className={isAuthenticated ? "text-[#D4523A]" : "text-[#1A1A1A]"} />
                  {isAuthenticated && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#D4523A] rounded-full ring-2 ring-white" />
                  )}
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
                      {isAuthenticated && user ? (
                        <>
                          <div className="px-4 pt-4 pb-2 border-b border-black/8">
                            <span className="block text-[#6B6355] uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>Connecté</span>
                            <span className="block text-[#1A1A1A] truncate mt-1" style={{ fontSize: "13px", fontWeight: 700 }}>{user.name || user.email}</span>
                            <span className="block text-[#6B6355] uppercase tracking-[0.1em] mt-1" style={{ fontSize: "9px" }}>{user.role}</span>
                          </div>
                          {user.role === "admin" && (
                            <Link to="/admin" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                              <LayoutDashboard size={16} className="text-[#D4523A]" />
                              <span style={{ fontSize: "13px", fontWeight: 700 }}>Administration</span>
                            </Link>
                          )}
                          {(user.role === "vendeur" || user.role === "admin") && (
                            <Link to="/vendeur/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                              <Store size={16} className="text-[#D4523A]" />
                              <span style={{ fontSize: "13px", fontWeight: 700 }}>Espace vendeur</span>
                            </Link>
                          )}
                          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <User size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Mon profil</span>
                          </Link>
                          <Link to="/mes-commandes" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <ShoppingBag size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Mes commandes</span>
                          </Link>
                          <Link to="/mes-favoris" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <Heart size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Mes favoris</span>
                          </Link>
                          <Link to="/mes-adresses" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <MapPin size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Mes adresses</span>
                          </Link>
                          <Link to="/securite" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <Lock size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Sécurité</span>
                          </Link>
                          <Link to="/parametres" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A]" onClick={() => setUserMenuOpen(false)}>
                            <Settings size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Paramètres</span>
                          </Link>
                          <button
                            type="button"
                            onClick={async () => { setUserMenuOpen(false); await logout(); }}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0EB] transition-colors text-[#1A1A1A] border-t border-black/8 text-left"
                          >
                            <LogOut size={16} className="text-[#D4523A]" />
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>Se déconnecter</span>
                          </button>
                        </>
                      ) : (
                        <>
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
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>S’inscrire</span>
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setNewsletterOpen(true)}
                className="hidden sm:block bg-[#1A1A1A] text-white px-4 py-2 uppercase tracking-[0.1em] hover:bg-black transition-colors"
                style={{ fontSize: "10px" }}
              >
                S’abonner
              </button>
            </div>
          </div>
        </div>

        {/* Search bar overlay */}
        <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      {/* Mobile menu overlay */}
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
              className="fixed left-0 top-0 bottom-0 w-[310px] z-[70] bg-white flex flex-col shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-black/8">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-1 hover:bg-black/5 rounded-full"
                  aria-label="Fermer"
                >
                  <X size={22} className="text-[#1A1A1A]" />
                </button>
                <img src={brandLogo} alt="IPPOO FASHION" className="h-7 w-auto max-w-[200px] object-contain" />
                <div className="w-[30px]" />
              </div>

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-6 py-3.5 border-b border-black/5 hover:bg-[#F5F0EB]"
              >
                <span style={{ fontSize: "14px", fontWeight: 700 }}>Accueil</span>
              </Link>

              {mobileSections.map((section) => (
                <div key={section.title} className="border-b border-black/5">
                  <div className="px-6 py-3 bg-[#FAFAFA]">
                    <span
                      className="uppercase tracking-[0.15em] text-[#D4523A]"
                      style={{ fontSize: "10px", fontWeight: 700 }}
                      dangerouslySetInnerHTML={{ __html: section.title }}
                    />
                  </div>
                  {section.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-6 py-3 hover:bg-[#F5F0EB] transition-colors"
                    >
                      <span style={{ fontSize: "13px" }} dangerouslySetInnerHTML={{ __html: link.label }} />
                      <ChevronRight size={14} className="text-[#6B6355]" />
                    </Link>
                  ))}
                </div>
              ))}

              {/* Auth buttons mobile */}
              <div className="border-t border-black/8 px-5 py-4 space-y-2 mt-auto">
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
                  <span className="uppercase tracking-[0.08em]" style={{ fontSize: "12px", fontWeight: 700 }}>S’inscrire</span>
                </Link>
              </div>

              {/* Social mobile */}
              <div className="border-t border-black/8 px-6 py-5">
                <div className="flex items-center gap-5">
                  <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="text-[#6B6355] hover:text-[#D4523A] transition-colors" aria-label="Instagram"><Instagram size={18} /></a>
                  <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="text-[#6B6355] hover:text-[#D4523A] transition-colors" aria-label="YouTube"><Youtube size={18} /></a>
                  <button onClick={() => { setMenuOpen(false); setNewsletterOpen(true); }} className="text-[#6B6355] hover:text-[#D4523A] transition-colors bg-transparent border-0 p-0 cursor-pointer" aria-label="Newsletter"><Mail size={18} /></button>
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

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white relative overflow-hidden">
        {/* Bande logo - blanc opaque pleine largeur */}
        <div className="w-full bg-white py-6 px-4 flex items-center justify-center">
          <img
            src={brandLogo}
            alt="IPPOO FASHION"
            className="h-9 sm:h-11 w-auto max-w-[85%] object-contain"
          />
        </div>

        <div className="hidden xl:block absolute right-12 bottom-8 pointer-events-none z-[1] opacity-[0.06]">
          <img src={figTwoWomen} alt="" className="w-[280px] h-auto" />
        </div>

        <div className="max-w-[1400px] mx-auto px-5 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            <div className="lg:col-span-2">
              <h3
                className="uppercase tracking-[0.2em] mb-5"
                style={{ fontFamily: "'Playfair Display', serif", color: "#E8A830", fontSize: "22px" }}
              >
                IPPOO <span style={{ color: "#D4523A" }}>FASHION</span>
              </h3>
              <p className="text-white/50 max-w-sm" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                La plateforme éditoriale fashion &amp; beauté qui célèbre la créativité contemporaine
                et les cultures d’Afrique.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={16} />
                  </a>
                ))}
                <a
                  href={`mailto:${SOCIAL_EMAIL}`}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4523A] transition-colors"
                  aria-label="Email"
                  title={SOCIAL_EMAIL}
                >
                  <Mail size={16} />
                </a>
              </div>
              <a
                href={`mailto:${SOCIAL_EMAIL}`}
                className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mt-4"
                style={{ fontSize: "12px" }}
              >
                <Mail size={13} /> {SOCIAL_EMAIL}
              </a>
            </div>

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
        </div>

        <div className="border-t border-white/8">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p
              className="text-white/30"
              style={{ fontSize: "11px" }}
              dangerouslySetInnerHTML={{
                __html: cmsGlobal.footerText || "&copy; 2026 IPPOO FASHION. Tous droits réservés.",
              }}
            />
            <div className="flex items-center gap-6">
              <Link to="/a-propos" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Mentions légales</Link>
              <Link to="/a-propos" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Confidentialité</Link>
              <a href="mailto:ippooz.up.2@gmail.com" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: "11px" }}>Contact</a>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
