import type { IAuthService, AuthUser, RegisterData, AuthResult } from "./auth.types";

/**
 * SupabaseAuthService - Prêt pour migration
 *
 * ÉTAT ACTUEL: Stub/placeholder
 * MIGRATION: Décommenter le code Supabase et configurer les env vars
 *
 * Installation requise:
 *   pnpm add @supabase/supabase-js
 *
 * Variables d'environnement (.env):
 *   VITE_SUPABASE_URL=https://your-project.supabase.co
 *   VITE_SUPABASE_ANON_KEY=your-anon-key
 */

// import { createClient, SupabaseClient } from "@supabase/supabase-js";

export class SupabaseAuthService implements IAuthService {
  // private supabase: SupabaseClient;

  constructor() {
    // const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    // const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    //
    // if (!supabaseUrl || !supabaseKey) {
    //   throw new Error("Missing Supabase credentials in .env");
    // }
    //
    // this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  async login(email: string, password: string): Promise<AuthResult> {
    // MIGRATION: Décommenter ce code
    // try {
    //   const { data, error } = await this.supabase.auth.signInWithPassword({
    //     email,
    //     password,
    //   });
    //
    //   if (error) {
    //     return { ok: false, error: error.message };
    //   }
    //
    //   if (!data.user) {
    //     return { ok: false, error: "Connexion impossible" };
    //   }
    //
    //   // Récupérer les métadonnées utilisateur depuis la table profiles
    //   const { data: profile, error: profileError } = await this.supabase
    //     .from("profiles")
    //     .select("*")
    //     .eq("id", data.user.id)
    //     .single();
    //
    //   if (profileError) {
    //     return { ok: false, error: "Erreur lors de la récupération du profil" };
    //   }
    //
    //   const user: AuthUser = {
    //     id: data.user.id,
    //     email: data.user.email!,
    //     name: profile.name,
    //     phone: profile.phone,
    //     avatar: profile.avatar,
    //     role: profile.role,
    //     createdAt: data.user.created_at,
    //   };
    //
    //   return { ok: true, user };
    // } catch (err) {
    //   return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" };
    // }

    // Placeholder pour compilation
    throw new Error("SupabaseAuthService non configuré. Utiliser LocalStorageAuthService pour le dev.");
  }

  async register(data: RegisterData): Promise<AuthResult> {
    // MIGRATION: Décommenter ce code
    // try {
    //   const { data: authData, error } = await this.supabase.auth.signUp({
    //     email: data.email,
    //     password: data.password,
    //   });
    //
    //   if (error) {
    //     return { ok: false, error: error.message };
    //   }
    //
    //   if (!authData.user) {
    //     return { ok: false, error: "Inscription impossible" };
    //   }
    //
    //   // Créer le profil dans la table profiles
    //   const { error: profileError } = await this.supabase.from("profiles").insert({
    //     id: authData.user.id,
    //     email: data.email,
    //     name: data.name,
    //     phone: data.phone,
    //     role: data.role || "client",
    //   });
    //
    //   if (profileError) {
    //     return { ok: false, error: "Erreur lors de la création du profil" };
    //   }
    //
    //   const user: AuthUser = {
    //     id: authData.user.id,
    //     email: data.email,
    //     name: data.name,
    //     phone: data.phone,
    //     role: data.role || "client",
    //     createdAt: authData.user.created_at,
    //   };
    //
    //   return { ok: true, user };
    // } catch (err) {
    //   return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" };
    // }

    throw new Error("SupabaseAuthService non configuré. Utiliser LocalStorageAuthService pour le dev.");
  }

  async logout(): Promise<void> {
    // MIGRATION: Décommenter ce code
    // await this.supabase.auth.signOut();
    throw new Error("SupabaseAuthService non configuré.");
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    // MIGRATION: Décommenter ce code
    // try {
    //   const { data: { user } } = await this.supabase.auth.getUser();
    //
    //   if (!user) return null;
    //
    //   const { data: profile } = await this.supabase
    //     .from("profiles")
    //     .select("*")
    //     .eq("id", user.id)
    //     .single();
    //
    //   if (!profile) return null;
    //
    //   return {
    //     id: user.id,
    //     email: user.email!,
    //     name: profile.name,
    //     phone: profile.phone,
    //     avatar: profile.avatar,
    //     role: profile.role,
    //     createdAt: user.created_at,
    //   };
    // } catch {
    //   return null;
    // }

    return null;
  }

  async updateProfile(userId: string, updates: Partial<AuthUser>): Promise<AuthResult> {
    // MIGRATION: Décommenter ce code
    // try {
    //   const { error } = await this.supabase
    //     .from("profiles")
    //     .update(updates)
    //     .eq("id", userId);
    //
    //   if (error) {
    //     return { ok: false, error: error.message };
    //   }
    //
    //   const updatedUser = await this.getCurrentUser();
    //   return { ok: true, user: updatedUser || undefined };
    // } catch (err) {
    //   return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" };
    // }

    throw new Error("SupabaseAuthService non configuré.");
  }

  async emailExists(email: string): Promise<boolean> {
    // MIGRATION: Décommenter ce code
    // try {
    //   const { data } = await this.supabase
    //     .from("profiles")
    //     .select("id")
    //     .eq("email", email)
    //     .single();
    //
    //   return !!data;
    // } catch {
    //   return false;
    // }

    return false;
  }
}

// Instance (inactive pour l'instant)
// export const supabaseAuthService = new SupabaseAuthService();
