import React from "react";
import { Link, useLocation } from "react-router";
import {
  Menu,
  X,
  Plus,
  Minus,
  ArrowRight,
  ArrowUpRight,
  Search,
  User,
  LogIn,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Store,
  ShoppingBag,
  Settings,
  Heart,
  MapPin,
  Lock,
  Mail,
  Instagram,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "../../utils/motion-shim";
import { useAuth, type AuthUser } from "../../contexts/AuthContext";
import brandLogo from "../../../imports/fashion_fav.jpg";
import { SearchBar } from "../SearchBar";
import { NAV_ITEMS, UTILITY_LINKS, type NavItem } from "./navigation";
import { THEME_COLOR, isLightColor, onLight } from "./palette";
import { Backdrop } from "./Backdrop";

const EASE = [0.22, 1, 0.36, 1] as const;
const DISPLAY = { fontFamily: "var(--ff-display)", fontWeight: 400, letterSpacing: "-0.01em" } as const;
const pad = (n: number) => String(n).padStart(2, "0");

const ROLE_LABEL: Record<AuthUser["role"], string> = { client: "Client", vendeur: "Vendeur", admin: "Administrateur" };

/** Rubrique active : page d'entrée en priorité, puis premier lien correspondant. */
function findActiveId(pathname: string) {
  const byPath = NAV_ITEMS.find((i) => pathname === i.path || pathname.startsWith(i.path + "/"));
  if (byPath) return byPath.id;
  return NAV_ITEMS.find((i) => i.columns.some((c) => c.items.some((l) => l.to === pathname)))?.id ?? null;
}

function accountLinks(user: AuthUser): { to: string; label: string; Icon: LucideIcon }[] {
  return [
    ...(user.role === "admin" ? [{ to: "/admin", label: "Administration", Icon: LayoutDashboard }] : []),
    ...(user.role === "vendeur" || user.role === "admin" ? [{ to: "/vendeur/dashboard", label: "Espace vendeur", Icon: Store }] : []),
    { to: "/profile", label: "Mon profil", Icon: User },
    { to: "/mes-commandes", label: "Mes commandes", Icon: ShoppingBag },
    { to: "/mes-favoris", label: "Mes favoris", Icon: Heart },
    { to: "/mes-adresses", label: "Mes adresses", Icon: MapPin },
    { to: "/securite", label: "Sécurité", Icon: Lock },
    { to: "/parametres", label: "Paramètres", Icon: Settings },
  ];
}

/** Logo du header et sa signature. */
function HeaderBrand() {
  return (
    <span className="flex flex-col items-end gap-1">
      <img
        src={brandLogo}
        alt="IPPOO FASHION"
        className="h-6 sm:h-7 lg:h-8 w-auto max-w-[180px] sm:max-w-none object-contain mix-blend-multiply select-none"
        draggable={false}
      />
      <span className="text-[9px] sm:text-[10px] leading-none tracking-[0.08em] text-[#6B6355] whitespace-nowrap">by APTDC-Z-UP.2/TDO</span>
    </span>
  );
}

function Avatar({ user, className = "w-6 h-6" }: { user: AuthUser; className?: string }) {
  if (user.avatar) return <img src={user.avatar} alt="" className={`${className} rounded-full object-cover`} />;
  return (
    <span className={`${className} rounded-full bg-[#E8A830] text-[#1A1A1A] flex items-center justify-center text-[11px] uppercase`} style={{ fontWeight: 600 }}>
      {(user.name || user.email).charAt(0)}
    </span>
  );
}

interface HeaderProps {
  onOpenNewsletter: () => void;
}

export function Header({ onOpenNewsletter }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const member = isAuthenticated ? user : null;

  React.useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setOpenMenu(null);
    setSearchOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    if (!userMenuOpen) return;
    const close = () => setUserMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [userMenuOpen]);

  // La recherche et le méga-menu s'excluent mutuellement.
  React.useEffect(() => {
    if (openMenu) setSearchOpen(false);
  }, [openMenu]);

  const toggleSearch = () => {
    setOpenMenu(null);
    setUserMenuOpen(false);
    setSearchOpen((v) => !v);
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    await logout();
  };

  const activeId = findActiveId(location.pathname);
  const activeMega = NAV_ITEMS.find((i) => i.id === openMenu);

  return (
    <>
      {/* ── Header principal ── */}
      <header
        className="sticky top-0 z-[100] bg-creme"
        onMouseLeave={() => setOpenMenu(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null);
        }}
      >
        <div className="relative">
          {/* Filets haut et bas, à la couleur de la PWA dans la barre d'état */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[3px] h-[3px] z-10" style={{ backgroundColor: THEME_COLOR }} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[3px] z-10" style={{ backgroundColor: THEME_COLOR }} />

          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[72px] lg:h-[80px] gap-6">
              <Link to="/" className="shrink-0" aria-label="IPPOO FASHION by APTDC-Z-UP.2/TDO · Accueil">
                <HeaderBrand />
              </Link>

              {/* Navigation desktop */}
              <nav className="hidden xl:flex items-center h-full" aria-label="Navigation principale">
                {NAV_ITEMS.map((item) => {
                  const active = activeId === item.id;
                  const open = openMenu === item.id;
                  return (
                    <div key={item.id} className="h-full flex items-center" onMouseEnter={() => setOpenMenu(item.id)}>
                      <Link
                        to={item.path}
                        onFocus={() => setOpenMenu(item.id)}
                        aria-expanded={open}
                        aria-haspopup="true"
                        className={`relative h-full flex items-center px-3 2xl:px-4 text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                          active || open ? "text-[#1A1A1A]" : "text-[#3A3631] hover:text-[#1A1A1A]"
                        }`}
                        style={{ fontWeight: 500 }}
                      >
                        {item.label}
                        <span
                          className={`absolute left-3 right-3 2xl:left-4 2xl:right-4 bottom-[6px] h-[3px] origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            active || open ? "scale-x-100" : "scale-x-0"
                          }`}
                          style={{ backgroundColor: item.accent }}
                        />
                      </Link>
                    </div>
                  );
                })}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  onClick={toggleSearch}
                  className={`w-10 h-10 flex items-center justify-center transition-colors ${searchOpen ? "text-[#D4523A]" : "text-[#1A1A1A] hover:text-[#D4523A]"}`}
                  aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
                  aria-expanded={searchOpen}
                >
                  {searchOpen ? <X className="w-[18px] h-[18px]" strokeWidth={1.5} /> : <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />}
                </button>

                {member ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUserMenuOpen((v) => !v);
                      }}
                      className="sm:hidden w-10 h-10 flex items-center justify-center"
                      aria-label="Mon compte"
                      aria-haspopup="menu"
                      aria-expanded={userMenuOpen}
                    >
                      <Avatar user={member} className="w-7 h-7" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUserMenuOpen((v) => !v);
                      }}
                      className="hidden sm:inline-flex btn-cos btn-cos-dark min-h-10 pl-3 pr-4 ml-1 gap-2.5"
                      aria-haspopup="menu"
                      aria-expanded={userMenuOpen}
                    >
                      <Avatar user={member} />
                      Mon compte
                      <ChevronDown className={`transition-transform duration-300 ${userMenuOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="absolute right-0 top-full mt-3 w-[260px] bg-creme border border-[#E2D8CB] shadow-[0_30px_50px_-30px_rgba(26,26,26,0.45)] z-50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="px-5 pt-5 pb-4 border-b border-[#E2D8CB]">
                            <p className="eyebrow mb-2">Connecté</p>
                            <p className="text-[18px] text-[#1A1A1A] truncate" style={DISPLAY}>
                              {member.name || member.email}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6355] mt-1">{ROLE_LABEL[member.role] ?? member.role}</p>
                          </div>
                          <ul className="py-2">
                            {accountLinks(member).map(({ to, label, Icon }) => (
                              <li key={to}>
                                <Link
                                  to={to}
                                  role="menuitem"
                                  className="group flex items-center gap-3 px-5 py-2.5 text-[13px] text-[#1A1A1A] hover:bg-lin/60 transition-colors"
                                  onClick={() => setUserMenuOpen(false)}
                                >
                                  <Icon className="w-4 h-4 text-[#B8432E]" strokeWidth={1.5} />
                                  <span className="flex-1">{label}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-5 py-3.5 border-t border-[#E2D8CB] text-left text-[11px] uppercase tracking-[0.16em] text-[#1A1A1A] hover:bg-lin/60 transition-colors"
                            style={{ fontWeight: 500 }}
                          >
                            <LogOut className="w-4 h-4" strokeWidth={1.5} />
                            Se déconnecter
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="hidden sm:flex w-10 h-10 items-center justify-center text-[#1A1A1A] hover:text-[#D4523A] transition-colors"
                      aria-label="Se connecter"
                      title="Se connecter"
                    >
                      <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    </Link>
                    <Link to="/login?mode=register" className="hidden sm:inline-flex btn-cos btn-cos-ocre min-h-10 px-5 ml-1">
                      S’inscrire
                    </Link>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className="xl:hidden w-10 h-10 flex items-center justify-center text-[#1A1A1A] border-2 hover:bg-lin transition-colors"
                  style={{ borderColor: THEME_COLOR }}
                  aria-label="Ouvrir le menu"
                >
                  <Menu className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

        {/* ── Méga-menu pleine largeur ── */}
        <AnimatePresence>{activeMega && <MegaPanel key={activeMega.id} item={activeMega} index={NAV_ITEMS.indexOf(activeMega) + 1} />}</AnimatePresence>
      </header>

      {/* Voile sous le méga-menu */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            className="hidden xl:block fixed inset-0 z-[90] bg-[#1A1A1A]/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpenMenu(null)}
          />
        )}
      </AnimatePresence>

      {/* ── Menu mobile plein écran ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[110] bg-creme xl:hidden flex flex-col"
            initial={{ opacity: 0, x: "6%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "6%" }}
            transition={{ duration: 0.4, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between h-[72px] px-4 sm:px-6 border-b border-[#E2D8CB] shrink-0">
              <Link to="/" aria-label="IPPOO FASHION · Accueil">
                <HeaderBrand />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] border-2 hover:bg-lin transition-colors"
                style={{ borderColor: THEME_COLOR }}
                aria-label="Fermer le menu"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {member && (
              <div className="px-4 sm:px-6 py-4 bg-lin flex items-center gap-3 shrink-0">
                <Avatar user={member} className="w-10 h-10" />
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] text-[#1A1A1A] truncate" style={{ fontWeight: 500 }}>
                    {member.name || member.email}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#6B6355]">{ROLE_LABEL[member.role] ?? member.role}</div>
                </div>
              </div>
            )}

            <nav className="flex-1 overflow-y-auto px-4 sm:px-6 py-4" aria-label="Navigation mobile">
              <Link to="/" className="flex items-center justify-between py-4 border-b border-[#E2D8CB] text-[24px] text-[#1A1A1A]" style={DISPLAY}>
                Accueil
              </Link>
              {NAV_ITEMS.map((item, idx) => {
                const expanded = mobileExpanded === item.id;
                return (
                  <motion.div
                    key={item.id}
                    className="border-b border-[#E2D8CB]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 + idx * 0.04, ease: EASE }}
                  >
                    <div className="flex items-center">
                      <Link to={item.path} className="flex-1 py-4 text-[24px] text-[#1A1A1A] flex items-center gap-4" style={DISPLAY}>
                        <span className={`w-2.5 h-2.5 shrink-0 ${activeId === item.id ? "" : "opacity-60"}`} style={{ backgroundColor: item.accent }} />
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.id)}
                        className="w-11 h-11 flex items-center justify-center text-[#1A1A1A]"
                        aria-label={expanded ? `Replier ${item.label}` : `Déplier ${item.label}`}
                        aria-expanded={expanded}
                      >
                        {expanded ? <Minus className="w-4 h-4" strokeWidth={1.5} /> : <Plus className="w-4 h-4" strokeWidth={1.5} />}
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 pb-5 pl-[26px]">
                            {item.columns.map((col) => (
                              <div key={col.title}>
                                <p className="eyebrow mb-1.5" style={{ color: onLight(item.accent) }}>
                                  {col.title}
                                </p>
                                <ul>
                                  {col.items.map((link) => (
                                    <li key={link.to + link.label}>
                                      <Link to={link.to} className="flex items-center justify-between gap-4 py-2 pr-2 text-[15px] text-[#1A1A1A]">
                                        {link.label}
                                        {link.badge && <Badge accent={item.accent}>{link.badge}</Badge>}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-[11px] uppercase tracking-[0.16em] text-[#6B6355]">
                {UTILITY_LINKS.map((l) => (
                  <Link key={l.path} to={l.path} className="hover:text-[#1A1A1A]">
                    {l.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenNewsletter();
                  }}
                  className="uppercase tracking-[0.16em] text-[11px] hover:text-[#1A1A1A]"
                  style={{ fontWeight: 400 }}
                >
                  Newsletter
                </button>
              </div>
              <div className="flex items-center gap-5 pt-5 text-[#6B6355]">
                <a href="https://instagram.com/ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors" aria-label="Instagram">
                  <Instagram className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </a>
                <a href="https://youtube.com/@ippoofashion" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors" aria-label="YouTube">
                  <Youtube className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </a>
                <a href="mailto:ippooz.up.2@gmail.com" className="hover:text-[#1A1A1A] transition-colors" aria-label="Email">
                  <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </a>
              </div>
            </nav>

            <div className="shrink-0 px-4 sm:px-6 py-5 border-t border-[#E2D8CB] grid grid-cols-2 gap-3">
              {member ? (
                <>
                  <Link to="/profile" className="btn-cos btn-cos-dark">
                    Mon profil
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-cos btn-cos-outline">
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-cos btn-cos-outline">
                    <LogIn />
                    Connexion
                  </Link>
                  <Link to="/login?mode=register" className="btn-cos btn-cos-ocre">
                    S’inscrire
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Badge({ accent, children }: { accent: string; children: React.ReactNode }) {
  return (
    <span
      className="shrink-0 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] leading-none"
      style={{ backgroundColor: accent, color: isLightColor(accent) ? "#1A1A1A" : "#FFFFFF", fontWeight: 600 }}
    >
      {children}
    </span>
  );
}

function MegaPanel({ item, index }: { item: NavItem; index: number }) {
  const light = isLightColor(item.accent);
  // Avec quatre colonnes, la vignette ne s'affiche qu'en très grand écran pour laisser respirer les liens.
  const wide = item.columns.length > 3;

  return (
    <motion.div
      className="hidden xl:block absolute left-0 right-0 top-full bg-creme border-t border-[#E2D8CB] shadow-[0_40px_60px_-40px_rgba(26,26,26,0.35)]"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div className="max-w-[1400px] mx-auto px-8 py-12 grid grid-cols-12 gap-10">
        <div
          className={`relative isolate overflow-hidden col-span-3 flex flex-col p-8 ${light ? "text-[#1A1A1A]" : "text-white"}`}
          style={{ backgroundColor: item.accent }}
        >
          <Backdrop src={item.feature.image} on={item.accent} side="bottom" strength="strong" />
          <p className={`relative eyebrow mb-6 ${light ? "text-[#1A1A1A]" : "text-white"}`}>
            {pad(index)} — {item.label}
          </p>
          <p className="relative text-[26px] leading-[1.2] mb-8" style={DISPLAY}>
            {item.intro}
          </p>
          <Link to={item.path} className="relative link-cos self-start mt-auto">
            Tout découvrir
            <ArrowRight />
          </Link>
        </div>

        <div className={wide ? "col-span-9 2xl:col-span-6" : "col-span-6"}>
          <div className="grid gap-x-8 gap-y-8" style={{ gridTemplateColumns: `repeat(${item.columns.length}, minmax(0, 1fr))` }}>
            {item.columns.map((col, ci) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 + ci * 0.05, ease: EASE }}
              >
                <p className="eyebrow flex gap-3 pb-3 mb-1 border-b border-[#E2D8CB]">
                  <span style={{ color: onLight(item.accent) }}>{pad(ci + 1)}</span>
                  {col.title}
                </p>
                <ul>
                  {col.items.map((link) => (
                    <li key={link.to + link.label}>
                      <Link to={link.to} className="group flex items-start justify-between gap-3 py-2">
                        <span className="text-[16px] leading-snug text-[#1A1A1A] transition-transform duration-500 group-hover:translate-x-1" style={DISPLAY}>
                          {link.label}
                        </span>
                        {link.badge ? (
                          <span className="mt-1">
                            <Badge accent={item.accent}>{link.badge}</Badge>
                          </span>
                        ) : (
                          <ArrowUpRight
                            className="w-3.5 h-3.5 mt-1 shrink-0 text-[#1A1A1A] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                            strokeWidth={1.5}
                          />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <Link
          to={item.path}
          className={`group relative overflow-hidden min-h-[300px] bg-lin ${wide ? "hidden 2xl:block col-span-3" : "block col-span-3"}`}
        >
          <img src={item.feature.image} alt="" className="img-zoom absolute inset-0 w-full h-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/10 to-transparent" />
          <span className="absolute left-0 right-0 bottom-0 p-6">
            <span
              className="inline-block mb-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em]"
              style={{ backgroundColor: item.accent, color: light ? "#1A1A1A" : "#FFFFFF" }}
            >
              À la une
            </span>
            <span className="block text-white text-[19px] leading-snug" style={DISPLAY}>
              {item.feature.title}
            </span>
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
