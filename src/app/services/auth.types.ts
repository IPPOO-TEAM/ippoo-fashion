/**
 * Types partagés pour tous les AuthService
 */

export type UserRole = "client" | "vendeur" | "admin";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
};

export type RegisterData = {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role?: UserRole; // Optionnel, default: "client"
};

export type AuthResult = {
  ok: boolean;
  error?: string;
  user?: AuthUser;
};

/**
 * Interface commune pour tous les AuthService
 * Permet de switcher entre LocalStorage et Supabase sans changer le code
 */
export interface IAuthService {
  /**
   * Connexion utilisateur
   */
  login(email: string, password: string): Promise<AuthResult>;

  /**
   * Inscription utilisateur
   */
  register(data: RegisterData): Promise<AuthResult>;

  /**
   * Déconnexion
   */
  logout(): Promise<void>;

  /**
   * Récupérer la session actuelle
   */
  getCurrentUser(): Promise<AuthUser | null>;

  /**
   * Mettre à jour le profil
   */
  updateProfile(userId: string, updates: Partial<AuthUser>): Promise<AuthResult>;

  /**
   * Vérifier si un email existe déjà
   */
  emailExists(email: string): Promise<boolean>;
}
