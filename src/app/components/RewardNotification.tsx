import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Gift, X } from "lucide-react";

interface RewardNotificationProps {
  show: boolean;
  onClose: () => void;
  titre: string;
  description: string;
  montant?: number;
  points?: number;
  pourcentage?: number;
  icone?: React.ElementType;
  /** @deprecated Conservé pour compatibilité : la palette est désormais celle de la charte IPPOO. */
  couleur?: string;
  ctaLabel?: string;
}

// Confettis aux couleurs de la charte (terracotta, or, sable, rose, sauge, encre)
const CONFETTI_COLORS = ["bg-[#D4523A]", "bg-[#C9A84C]", "bg-[#D4B68A]", "bg-[#D4568A]", "bg-[#5A8F7B]", "bg-[#1A1A1A]"];

function Confetti() {
  const pieces = React.useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.45,
        duration: 2.2 + Math.random() * 1.6,
        rotate: (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360),
        drift: (Math.random() - 0.5) * 120,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        shape: i % 3 === 0 ? "h-1.5 w-1.5 rounded-full" : "h-3 w-[5px]",
      })),
    []
  );
  const height = typeof window !== "undefined" ? window.innerHeight : 900;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9001] overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -24, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: height + 40, x: p.drift, rotate: p.rotate, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: [0.25, 0.1, 0.4, 1] }}
          className={`absolute top-0 block ${p.color} ${p.shape}`}
          style={{ left: `${p.left}%` }}
        />
      ))}
    </div>
  );
}

function formatValue(montant?: number, points?: number, pourcentage?: number) {
  if (montant) return { value: montant.toLocaleString("fr-FR"), unit: "FCFA" };
  if (points) return { value: `+${points.toLocaleString("fr-FR")}`, unit: "points" };
  if (pourcentage) return { value: `−${pourcentage}`, unit: "%" };
  return null;
}

/**
 * Modal « bon cadeau » : talon encre & or façon ticket, corps blanc éditorial.
 */
export function RewardNotification({
  show,
  onClose,
  titre,
  description,
  montant,
  points,
  pourcentage,
  icone: CustomIcon,
  ctaLabel = "Réclamer mon gain",
}: RewardNotificationProps) {
  const reduceMotion = useReducedMotion();
  const [confetti, setConfetti] = React.useState(false);
  const titleId = React.useId();
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const Icon = CustomIcon || Gift;
  const reward = formatValue(montant, points, pourcentage);

  React.useEffect(() => {
    if (!show) return;
    if (!reduceMotion) {
      setConfetti(true);
      const t = window.setTimeout(() => setConfetti(false), 4200);
      return () => window.clearTimeout(t);
    }
  }, [show, reduceMotion]);

  // Focus sur la boîte de dialogue à l'ouverture (accessibilité clavier, sans contour parasite)
  React.useEffect(() => {
    if (show) dialogRef.current?.focus({ preventScroll: true });
  }, [show]);

  React.useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, onClose]);

  return (
    <>
      <AnimatePresence>{show && confetti && <Confetti />}</AnimatePresence>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#1A1A1A]/55 p-5 backdrop-blur-[3px]"
            onClick={onClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              tabIndex={-1}
              ref={dialogRef}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[400px] bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] outline-none"
            >
              {/* Talon du bon cadeau */}
              <div className="relative overflow-hidden bg-[#1A1A1A] px-7 pb-9 pt-6 text-white">
                {/* Motif d'arcs concentriques façon soleil / wax */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 text-[#C9A84C] opacity-[0.18]"
                  fill="none"
                  stroke="currentColor"
                >
                  {[30, 48, 66, 84, 98].map((r) => (
                    <circle key={r} cx="100" cy="100" r={r} strokeWidth="0.8" />
                  ))}
                </svg>

                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">
                    IPPOO Fashion
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fermer"
                    className="-mr-2 flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A830]"
                  >
                    <X size={17} strokeWidth={1.75} />
                  </button>
                </div>

                <motion.span
                  initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
                  className="relative mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A84C]/50 text-[#C9A84C]"
                >
                  <Icon size={20} strokeWidth={1.5} />
                </motion.span>

                <p className="relative mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C9A84C]">
                  {titre}
                </p>

                {reward && (
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="relative mt-2 flex items-baseline gap-2 leading-none"
                  >
                    <span className="text-[54px] font-medium tracking-[-0.01em] [font-variant-numeric:lining-nums] [font-family:'Playfair_Display',serif]">
                      {reward.value}
                    </span>
                    <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C9A84C]">
                      {reward.unit}
                    </span>
                  </motion.p>
                )}

                {/* Bord dentelé du ticket */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-[7px] [background-image:radial-gradient(circle_at_7px_7px,#FFFFFF_4.5px,transparent_5px)] [background-size:14px_7px] [background-repeat:repeat-x]"
                />
              </div>

              {/* Corps */}
              <div className="px-7 pb-7 pt-6">
                <h2
                  id={titleId}
                  className="text-[26px] font-medium leading-tight text-[#1A1A1A] [font-family:'Playfair_Display',serif]"
                >
                  Félicitations&nbsp;!
                </h2>
                <p
                  className="mt-2 text-[14px] leading-relaxed text-[#6B6355]"
                  dangerouslySetInnerHTML={{ __html: description }}
                />

                <button
                  type="button"
                  onClick={onClose}
                  className="group mt-6 flex w-full items-center justify-center gap-2 bg-[#1A1A1A] py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#D4523A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A830] focus-visible:ring-offset-2"
                >
                  {ctaLabel}
                  <ArrowRight size={15} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 w-full py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6355] transition-colors hover:text-[#1A1A1A]"
                >
                  Plus tard
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
