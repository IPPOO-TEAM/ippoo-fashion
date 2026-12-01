import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { NotificationCard } from "../components/notifications/NotificationCard";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const TOAST_DURATION: Record<ToastType, number> = {
  success: 4500,
  info: 4500,
  warning: 6000,
  error: 7000,
};

const MAX_TOASTS = 4;

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const reduceMotion = useReducedMotion();

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // L'auto-fermeture est gérée par NotificationCard (pause au survol incluse).
  const showToast = React.useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }].slice(-MAX_TOASTS));
  }, []);

  const value = React.useMemo<ToastContextValue>(
    () => ({
      showToast,
      success: (message) => showToast(message, "success"),
      error: (message) => showToast(message, "error"),
      warning: (message) => showToast(message, "warning"),
      info: (message) => showToast(message, "info"),
    }),
    [showToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Toasts système : en bas à droite, pour ne pas croiser les notifications push (en haut) */}
      <section
        aria-label="Messages système"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-3 bottom-3 z-[9998] flex flex-col justify-end gap-2 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[360px]"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout={!reduceMotion}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 40, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="pointer-events-auto"
            >
              <NotificationCard
                tone={toast.type}
                message={toast.message}
                duration={TOAST_DURATION[toast.type]}
                onClose={() => removeToast(toast.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </section>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
