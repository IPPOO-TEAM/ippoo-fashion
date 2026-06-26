import React from "react";
import { Outlet, Link, useLocation, useNavigate, ScrollRestoration } from "react-router";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Store,
  Users,
  FileText,
  Upload,
  Activity,
  BarChart3,
  Settings,
  Layers,
  Image as ImageIcon,
  Megaphone,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "../utils/motion-shim";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/produits", label: "Produits", icon: Package },
  { to: "/admin/commandes", label: "Commandes", icon: ShoppingCart },
  { to: "/admin/boutiques", label: "Boutiques", icon: Store },
  { to: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { to: "/admin/contenu", label: "Contenu", icon: FileText },
  { to: "/admin/page-builder", label: "Page Builder", icon: Layers },
  { to: "/admin/medias", label: "Médias", icon: ImageIcon },
  { to: "/admin/publicite", label: "Publicité", icon: Megaphone },
  { to: "/admin/import", label: "Import", icon: Upload },
  { to: "/admin/audit", label: "Audit", icon: Activity },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/parametres", label: "Paramètres", icon: Settings },
];

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);

  const isActive = (to: string, end?: boolean) => {
    if (end) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  const handleLogout = () => {
    // Logique de déconnexion
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <ScrollRestoration />
      {/* Top bar */}
      <header className="bg-white border-b border-black/8 sticky top-0 z-40">
        <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
          {/* Left: Menu + Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-black/5 rounded-lg transition-colors"
            >
              <Menu size={20} className="text-[#1A1A1A]" />
            </button>
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#D4523A] flex items-center justify-center">
                <span className="text-white text-xs font-bold">IP</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-[#1A1A1A] m-0 text-sm font-bold uppercase tracking-wider">
                  IPPOO Admin
                </h1>
                <p className="text-[#6B6355] m-0 text-xs">Back Office</p>
              </div>
            </Link>
          </div>

          {/* Center: Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 bg-[#F8F9FA] border border-black/8 rounded-lg text-sm outline-none focus:border-[#D4523A] transition-colors"
              />
            </div>
          </div>

          {/* Right: Notifications + User */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-black/5 rounded-lg transition-colors">
              <Bell size={18} className="text-[#6B6355]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full" />
            </button>
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-black/5 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-[#D4523A] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AD</span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-[#1A1A1A] text-xs font-semibold m-0">Admin IPPOO</p>
                  <p className="text-[#6B6355] text-xs m-0">Administrateur</p>
                </div>
                <ChevronDown size={14} className="text-[#6B6355]" />
              </button>
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-black/8 shadow-lg rounded-lg overflow-hidden"
                  >
                    <Link
                      to="/admin/parametres"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F8F9FA] transition-colors text-[#1A1A1A]"
                    >
                      <Settings size={16} />
                      <span className="text-sm">Paramètres</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#FEE2E2] transition-colors text-[#EF4444]"
                    >
                      <LogOut size={16} />
                      <span className="text-sm">Déconnexion</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-black/8 min-h-[calc(100vh-65px)]">
          <nav className="p-4 space-y-1">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to, link.end);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    active
                      ? "bg-[#D4523A] text-white"
                      : "text-[#6B6355] hover:bg-[#F8F9FA] hover:text-[#1A1A1A]"
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium" dangerouslySetInnerHTML={{ __html: link.label }} />
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Sidebar Mobile */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.3 }}
                className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-2xl lg:hidden"
              >
                <div className="flex items-center justify-between px-4 py-4 border-b border-black/8">
                  <h2 className="text-[#1A1A1A] font-bold uppercase tracking-wider text-sm m-0">
                    Menu Admin
                  </h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <nav className="p-4 space-y-1">
                  {adminLinks.map((link) => {
                    const Icon = link.icon;
                    const active = isActive(link.to, link.end);
                    return (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          active
                            ? "bg-[#D4523A] text-white"
                            : "text-[#6B6355] hover:bg-[#F8F9FA] hover:text-[#1A1A1A]"
                        }`}
                      >
                        <Icon size={18} />
                        <span className="text-sm font-medium" dangerouslySetInnerHTML={{ __html: link.label }} />
                      </Link>
                    );
                  })}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
