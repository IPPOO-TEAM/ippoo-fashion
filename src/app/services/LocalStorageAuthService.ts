import bcrypt from "bcryptjs";
import type { IAuthService, AuthUser, RegisterData, AuthResult } from "./auth.types";

const STORAGE_KEY = "ippoo:auth:v2";
const USERS_KEY = "ippoo:users:v2";

type StoredUser = AuthUser & { passwordHash: string };

/**
 * AuthService basé sur localStorage avec hashing bcrypt
 *
 * ATTENTION: Cette implémentation est pour DEV/DEMO uniquement.
 * En production, utiliser SupabaseAuthService.
 */
export class LocalStorageAuthService implements IAuthService {
  private readonly SALT_ROUNDS = 10;
  private seedPromise: Promise<void> | null = null;

  constructor() {
    // Seed default users si besoin (async, mais on attend dans les méthodes)
    if (typeof window !== "undefined" && !localStorage.getItem(USERS_KEY)) {
      this.seedPromise = this.seedDefaultUsers();
    }
  }

  private async seedDefaultUsers(): Promise<void> {
    const now = new Date().toISOString();
    const users: StoredUser[] = [
      {
        id: "seed-admin",
        email: "admin@ippoo.com",
        name: "Admin IPPOO",
        role: "admin",
        createdAt: now,
        passwordHash: await bcrypt.hash("admin123", this.SALT_ROUNDS),
      },
      {
        id: "seed-vendeur",
        email: "vendeur@ippoo.com",
        name: "Vendeur Test",
        role: "vendeur",
        createdAt: now,
        passwordHash: await bcrypt.hash("vendeur123", this.SALT_ROUNDS),
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  private async ensureSeeded(): Promise<void> {
    if (this.seedPromise) {
      await this.seedPromise;
      this.seedPromise = null;
    }
  }

  private loadUsers(): StoredUser[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveUsers(users: StoredUser[]): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (err) {
      console.error("Failed to save users:", err);
    }
  }

  private saveSession(user: AuthUser): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (err) {
      console.error("Failed to save session:", err);
    }
  }

  private clearSession(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEY);
  }

  async login(email: string, password: string): Promise<AuthResult> {
    await this.ensureSeeded();
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 400));

    const users = this.loadUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return { ok: false, error: "Aucun compte avec cet email" };
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      return { ok: false, error: "Mot de passe incorrect" };
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...safeUser } = user;
    this.saveSession(safeUser);

    return { ok: true, user: safeUser };
  }

  async register(data: RegisterData): Promise<AuthResult> {
    await this.ensureSeeded();
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 400));

    const users = this.loadUsers();

    // Check duplicate email
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { ok: false, error: "Un compte existe déjà avec cet email" };
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, this.SALT_ROUNDS);

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: data.role || "client",
      createdAt: new Date().toISOString(),
      passwordHash,
    };

    users.push(newUser);
    this.saveUsers(users);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _, ...safeUser } = newUser;
    this.saveSession(safeUser);

    return { ok: true, user: safeUser };
  }

  async logout(): Promise<void> {
    this.clearSession();
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    await this.ensureSeeded();
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  async updateProfile(userId: string, updates: Partial<AuthUser>): Promise<AuthResult> {
    const users = this.loadUsers();
    const index = users.findIndex((u) => u.id === userId);

    if (index === -1) {
      return { ok: false, error: "Utilisateur introuvable" };
    }

    // Update stored user
    users[index] = { ...users[index], ...updates };
    this.saveUsers(users);

    // Update session
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...safeUser } = users[index];
    this.saveSession(safeUser);

    return { ok: true, user: safeUser };
  }

  async emailExists(email: string): Promise<boolean> {
    const users = this.loadUsers();
    return users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  }
}

// Singleton instance
export const localStorageAuthService = new LocalStorageAuthService();
