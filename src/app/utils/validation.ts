import { z } from "zod";

// ── Login ──
export const loginSchema = z.object({
  email: z.string().trim().min(1, "Email requis").email("Email invalide"),
  password: z.string().min(8, "Mot de passe : 8 caractères minimum"),
  remember: z.boolean().optional(),
});
export type LoginInput = z.infer<typeof loginSchema>;

// ── Register ──
export const registerSchema = z
  .object({
    nom: z.string().trim().min(2, "Nom : 2 caractères minimum"),
    prenom: z.string().trim().min(2, "Prénom : 2 caractères minimum"),
    email: z.string().trim().min(1, "Email requis").email("Email invalide"),
    telephone: z
      .string()
      .trim()
      .regex(/^(\+?\d{1,3}[\s.-]?)?\d{6,14}$/, "Numéro de téléphone invalide"),
    password: z
      .string()
      .min(8, "Mot de passe : 8 caractères minimum")
      .regex(/[A-Z]/, "Doit contenir une majuscule")
      .regex(/[0-9]/, "Doit contenir un chiffre"),
    confirmPassword: z.string(),
    terms: z.literal(true, { message: "Vous devez accepter les conditions" }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });
export type RegisterInput = z.infer<typeof registerSchema>;

// ── Checkout ──
export const checkoutSchema = z.object({
  prenom: z.string().trim().min(2, "Prénom requis"),
  nom: z.string().trim().min(2, "Nom requis"),
  email: z.string().trim().email("Email invalide"),
  telephone: z
    .string()
    .trim()
    .regex(/^(\+?\d{1,3}[\s.-]?)?\d{6,14}$/, "Numéro invalide"),
  adresse: z.string().trim().min(5, "Adresse trop courte"),
  ville: z.string().trim().min(2, "Ville requise"),
  pays: z.string().trim().min(2, "Pays requis"),
  codePostal: z.string().trim().optional(),
  paymentMethod: z.enum(["wave", "orange-money", "mtn", "card", "cod"], {
    message: "Sélectionnez un mode de paiement",
  }),
  notes: z.string().max(500, "500 caractères max").optional(),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

// ── Newsletter ──
export const newsletterSchema = z.object({
  email: z.string().trim().email("Email invalide"),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;

// ── Contact ──
export const contactSchema = z.object({
  nom: z.string().trim().min(2, "Nom requis"),
  email: z.string().trim().email("Email invalide"),
  sujet: z.string().trim().min(3, "Sujet requis"),
  message: z.string().trim().min(10, "Message : 10 caractères minimum").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
