import {
  AlertTriangle,
  Check,
  Crown,
  Dices,
  Gift,
  Info,
  OctagonAlert,
  Tag,
  type LucideIcon,
} from "lucide-react";

/**
 * Palette unique des notifications IPPOO.
 *
 * Toutes les teintes sont issues de la charte du site (terracotta, or, rose,
 * sauge, sable, taupe, encre). Pour chaque ton :
 *  - `ink`  : version assombrie, utilisée pour le texte et l'icône (contraste AA sur blanc)
 *  - `wash` : lavis très clair pour la pastille d'icône
 *  - `bar`  : teinte d'origine pour la barre de progression
 */
export type NotificationTone =
  | "reward"
  | "promo"
  | "game"
  | "gift"
  | "success"
  | "info"
  | "warning"
  | "error";

export interface ToneStyle {
  label: string;
  icon: LucideIcon;
  ink: string;
  wash: string;
  bar: string;
}

export const NOTIFICATION_TONES: Record<NotificationTone, ToneStyle> = {
  reward: {
    label: "Récompense",
    icon: Crown,
    ink: "text-[#8A6A1E]",
    wash: "bg-[#F6EFDD]",
    bar: "bg-[#C9A84C]",
  },
  promo: {
    label: "Offre",
    icon: Tag,
    ink: "text-[#B5432C]",
    wash: "bg-[#FBEAE5]",
    bar: "bg-[#D4523A]",
  },
  gift: {
    label: "Cadeau",
    icon: Gift,
    ink: "text-[#A8406E]",
    wash: "bg-[#F9E8EF]",
    bar: "bg-[#D4568A]",
  },
  game: {
    label: "Jeu",
    icon: Dices,
    ink: "text-[#1A1A1A]",
    wash: "bg-[#EEDDC8]",
    bar: "bg-[#1A1A1A]",
  },
  success: {
    label: "Confirmé",
    icon: Check,
    ink: "text-[#3F6F5D]",
    wash: "bg-[#E6F0EB]",
    bar: "bg-[#5A8F7B]",
  },
  info: {
    label: "Information",
    icon: Info,
    ink: "text-[#5D5347]",
    wash: "bg-[#F5F0EB]",
    bar: "bg-[#6B6355]",
  },
  warning: {
    label: "Attention",
    icon: AlertTriangle,
    ink: "text-[#8F5A0A]",
    wash: "bg-[#FCF1DC]",
    bar: "bg-[#E8A830]",
  },
  error: {
    label: "Erreur",
    icon: OctagonAlert,
    ink: "text-[#B3261E]",
    wash: "bg-[#FBE9E7]",
    bar: "bg-[#C8382B]",
  },
};
