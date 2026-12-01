import React from "react";
import { ArrowRight, X } from "lucide-react";
import { NOTIFICATION_TONES, type NotificationTone } from "./notificationTones";

export interface NotificationCardAction {
  label: string;
  onClick: () => void;
}

interface NotificationCardProps {
  tone: NotificationTone;
  message: string;
  title?: string;
  /** Remplace l'icône par défaut du ton */
  icon?: React.ElementType;
  /** Remplace l'étiquette par défaut du ton (ex. « Vente flash ») */
  label?: string;
  action?: NotificationCardAction;
  /** Durée d'affichage en ms (le minuteur se met en pause au survol / focus) */
  duration: number;
  onClose: () => void;
  /** Affiche « à l'instant » comme une notification native */
  showTimestamp?: boolean;
}

/**
 * Carte de notification commune à tout le site (push marketing + toasts admin).
 * Design « dépêche éditoriale » : carte blanche à angles droits, filet fin,
 * étiquette en capitales espacées, titre Playfair, barre de progression fine.
 */
export function NotificationCard({
  tone,
  message,
  title,
  icon,
  label,
  action,
  duration,
  onClose,
  showTimestamp = false,
}: NotificationCardProps) {
  const style = NOTIFICATION_TONES[tone];
  const Icon = icon ?? style.icon;
  const [paused, setPaused] = React.useState(false);

  // Minuteur pausable : le temps restant est conservé entre deux pauses.
  const remaining = React.useRef(duration);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  React.useEffect(() => {
    if (paused) return;
    const startedAt = Date.now();
    const timer = window.setTimeout(() => onCloseRef.current(), Math.max(remaining.current, 0));
    return () => {
      window.clearTimeout(timer);
      remaining.current -= Date.now() - startedAt;
    };
  }, [paused]);

  const isUrgent = tone === "warning" || tone === "error";

  return (
    <div
      role={isUrgent ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="group relative overflow-hidden bg-white border border-black/[0.08] shadow-[0_14px_32px_-20px_rgba(26,26,26,0.28),0_1px_3px_rgba(26,26,26,0.05)]"
    >
      <div className="flex items-start gap-3.5 py-4 pl-4 pr-2.5">
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.wash} ${style.ink}`}
        >
          <Icon size={18} strokeWidth={1.75} />
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-center gap-2 text-[10px] uppercase leading-none tracking-[0.18em]">
            <span className={`font-semibold ${style.ink}`}>{label ?? style.label}</span>
            {showTimestamp && (
              <>
                <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-[#1A1A1A]/25" />
                <span className="font-medium tracking-[0.12em] text-[#8C8377]">à l'instant</span>
              </>
            )}
          </div>

          {title ? (
            <>
              <p className="mt-2 text-[16px] font-medium leading-snug text-[#1A1A1A] [font-family:'Playfair_Display',serif]">
                {title}
              </p>
              <p className="mt-1 text-[13px] leading-[1.55] text-[#6B6355]">{message}</p>
            </>
          ) : (
            <p className="mt-2 text-[13.5px] font-medium leading-[1.5] text-[#1A1A1A]">{message}</p>
          )}

          {action && (
            <button
              type="button"
              onClick={() => {
                action.onClick();
                onClose();
              }}
              className="mt-3 inline-flex items-center gap-1.5 border-b border-[#1A1A1A] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A] transition-[gap,color,border-color] duration-200 hover:gap-2.5 hover:border-[#D4523A] hover:text-[#D4523A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A830] focus-visible:ring-offset-2"
            >
              {action.label}
              <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la notification"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#8C8377] transition-colors hover:bg-[#F5F0EB] hover:text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A830]"
        >
          <X size={15} strokeWidth={1.75} />
        </button>
      </div>

      {/* Barre de progression : se fige au survol, masquée si mouvements réduits */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1A1A1A]/[0.04] motion-reduce:hidden">
        <span
          className={`block h-full w-full origin-left ${style.bar} animate-[ippooNotifProgress_linear_forwards]`}
          style={{ animationDuration: `${duration}ms`, animationPlayState: paused ? "paused" : "running" }}
        />
      </span>
    </div>
  );
}
