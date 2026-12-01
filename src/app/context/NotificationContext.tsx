import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { NotificationCard } from "../components/notifications/NotificationCard";
import type { NotificationTone } from "../components/notifications/notificationTones";

type NotificationType = "success" | "info" | "warning" | "reward" | "promo" | "game" | "gift";

interface Notification {
  id: string;
  type: NotificationType;
  titre: string;
  message: string;
  /** Icône personnalisée (sinon l'icône du ton est utilisée) */
  icone?: React.ElementType;
  /** Étiquette personnalisée (sinon l'étiquette du ton est utilisée) */
  etiquette?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

type ShowFn = (titre: string, message: string, action?: Notification["action"]) => void;

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
  showReward: ShowFn;
  showPromo: ShowFn;
  showGame: ShowFn;
  showGift: ShowFn;
  showSuccess: (titre: string, message: string) => void;
  showInfo: (titre: string, message: string) => void;
  showWarning: (titre: string, message: string) => void;
}

/** Nombre maximal de notifications visibles simultanément ; les suivantes attendent leur tour. */
const MAX_VISIBLE = 3;

const DEFAULT_DURATION: Record<NotificationType, number> = {
  reward: 7000,
  gift: 7000,
  promo: 6500,
  game: 6500,
  warning: 6000,
  success: 4500,
  info: 4500,
};

const NotificationContext = React.createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = React.useState<Notification[]>([]);

  const removeNotification = React.useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  }, []);

  // Le minuteur d'auto-fermeture est géré par la carte elle-même : il ne démarre
  // qu'une fois la notification réellement visible et se met en pause au survol.
  const addNotification = React.useCallback((notification: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => [...prev, { ...notification, id }]);
  }, []);

  const make = React.useCallback(
    (type: NotificationType): ShowFn =>
      (titre, message, action) =>
        addNotification({ type, titre, message, action }),
    [addNotification]
  );

  const value = React.useMemo<NotificationContextType>(
    () => ({
      notifications,
      addNotification,
      removeNotification,
      showReward: make("reward"),
      showPromo: make("promo"),
      showGame: make("game"),
      showGift: make("gift"),
      showSuccess: (titre, message) => addNotification({ type: "success", titre, message }),
      showInfo: (titre, message) => addNotification({ type: "info", titre, message }),
      showWarning: (titre, message) => addNotification({ type: "warning", titre, message }),
    }),
    [notifications, addNotification, removeNotification, make]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer notifications={notifications} onClose={removeNotification} />
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = React.useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications doit être utilisé dans NotificationProvider");
  }
  return context;
}

// Pile de notifications : en haut au centre sur mobile, en haut à droite sur desktop.
function NotificationContainer({
  notifications,
  onClose,
}: {
  notifications: Notification[];
  onClose: (id: string) => void;
}) {
  const reduceMotion = useReducedMotion();
  // Les plus anciennes s'affichent d'abord (elles expireront en premier),
  // la plus récente est placée en haut de la pile, comme sur mobile.
  const visible = notifications.slice(0, MAX_VISIBLE).reverse();
  const waiting = Math.max(notifications.length - MAX_VISIBLE, 0);

  return (
    <section
      aria-label="Notifications"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-3 z-[9999] flex flex-col gap-2.5 sm:inset-x-auto sm:right-5 sm:top-5 sm:w-[380px]"
    >
      <AnimatePresence initial={false}>
        {visible.map((notification) => (
          <motion.div
            key={notification.id}
            layout={!reduceMotion}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 40, scale: 0.98, transition: { duration: 0.22 } }}
            transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.9 }}
            drag={reduceMotion ? false : "x"}
            dragSnapToOrigin
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 600) {
                onClose(notification.id);
              }
            }}
            className="pointer-events-auto touch-pan-y"
          >
            <NotificationCard
              tone={notification.type as NotificationTone}
              title={notification.titre}
              message={notification.message}
              icon={notification.icone}
              label={notification.etiquette}
              action={notification.action}
              duration={notification.duration ?? DEFAULT_DURATION[notification.type]}
              onClose={() => onClose(notification.id)}
              showTimestamp
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {waiting > 0 && (
        <p className="pointer-events-none self-end bg-[#1A1A1A] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90">
          +{waiting} {waiting > 1 ? "notifications" : "notification"} en attente
        </p>
      )}
    </section>
  );
}
