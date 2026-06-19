import React from "react";
import { Navigate } from "react-router";
import { localStorageAuthService } from "../services/LocalStorageAuthService";
import type { AuthUser } from "../services/auth.types";

export type { AuthUser };

type AuthContextType = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: {
    email: string;
    password: string;
    name: string;
    phone?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<AuthUser>) => Promise<void>;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  // Load user on mount
  React.useEffect(() => {
    localStorageAuthService.getCurrentUser().then((currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
  }, []);

  const login = React.useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const result = await localStorageAuthService.login(email, password);
        if (result.ok && result.user) {
          setUser(result.user);
        }
        return result;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const register = React.useCallback(
    async (data: { email: string; password: string; name: string; phone?: string }) => {
      setIsLoading(true);
      try {
        const result = await localStorageAuthService.register(data);
        if (result.ok && result.user) {
          setUser(result.user);
        }
        return result;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = React.useCallback(async () => {
    await localStorageAuthService.logout();
    setUser(null);
  }, []);

  const updateProfile = React.useCallback(async (patch: Partial<AuthUser>) => {
    if (!user) return;
    const result = await localStorageAuthService.updateProfile(user.id, patch);
    if (result.ok && result.user) {
      setUser(result.user);
    }
  }, [user]);

  const value = React.useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, isLoading, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Route guard
export function RequireAuth({
  children,
  fallback,
  role,
  redirectTo = "/login",
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  role?: AuthUser["role"] | AuthUser["role"][];
  redirectTo?: string;
}) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return null;

  if (!isAuthenticated || !user) {
    if (fallback) return <>{fallback}</>;
    return <Navigate to={redirectTo} replace />;
  }

  if (role) {
    const allowed = Array.isArray(role) ? role : [role];
    if (!allowed.includes(user.role)) {
      if (fallback) return <>{fallback}</>;
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-6 text-center">
          <div className="max-w-md">
            <h1 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>
              Accès refusé
            </h1>
            <p className="text-[#6B6355] mb-6" style={{ fontSize: "14px" }}>
              Vous n'avez pas les droits nécessaires pour accéder à cette page.
            </p>
            <a href="/" className="inline-block bg-[#B86B5A] text-white px-6 py-3 uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              Retour à l'accueil
            </a>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
}

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth role={["admin"]} redirectTo="/admin/login">
      {children}
    </RequireAuth>
  );
}

export function RequireVendeur({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth role={["vendeur", "admin"]} redirectTo="/login">
      {children}
    </RequireAuth>
  );
}
