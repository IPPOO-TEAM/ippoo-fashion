import React from "react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  X,
  Gift,
  Star,
  Trophy,
  ShoppingBag,
  Zap,
  Tag,
  Heart,
  CheckCircle,
  AlertCircle,
  Info,
  Sparkles,
} from "lucide-react";

type NotificationType = "success" | "info" | "warning" | "reward" | "promo" | "game" | "gift";

interface Notification {
  id: string;
  type: NotificationType;
  titre: string;
  message: string;
  icone?: any;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
  showReward: (titre: string, message: string, action?: Notification["action"]) => void;
  showPromo: (titre: string, message: string, action?: Notification["action"]) => void;
  showGame: (titre: string, message: string, action?: Notification["action"]) => void;
  showGift: (titre: string, message: string, action?: Notification["action"]) => void;
  showSuccess: (titre: string, message: string) => void;
  showInfo: (titre: string, message: string) => void;
  showWarning: (titre: string, message: string) => void;
}

const NotificationContext = React.createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = React.useState<Notification[]>([]);

  const addNotification = React.useCallback((notification: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newNotification = { ...notification, id };

    setNotifications((prev) => [...prev, newNotification]);

    // Auto-remove après la durée spécifiée
    const duration = notification.duration || 5000;
    setTimeout(() => {
      removeNotification(id);
    }, duration);
  }, []);

  const removeNotification = React.useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  }, []);

  const showReward = React.useCallback(
    (titre: string, message: string, action?: Notification["action"]) => {
      addNotification({
        type: "reward",
        titre,
        message,
        icone: Trophy,
        action,
        duration: 7000,
      });
    },
    [addNotification]
  );

  const showPromo = React.useCallback(
    (titre: string, message: string, action?: Notification["action"]) => {
      addNotification({
        type: "promo",
        titre,
        message,
        icone: Tag,
        action,
        duration: 6000,
      });
    },
    [addNotification]
  );

  const showGame = React.useCallback(
    (titre: string, message: string, action?: Notification["action"]) => {
      addNotification({
        type: "game",
        titre,
        message,
        icone: Zap,
        action,
        duration: 6000,
      });
    },
    [addNotification]
  );

  const showGift = React.useCallback(
    (titre: string, message: string, action?: Notification["action"]) => {
      addNotification({
        type: "gift",
        titre,
        message,
        icone: Gift,
        action,
        duration: 7000,
      });
    },
    [addNotification]
  );

  const showSuccess = React.useCallback(
    (titre: string, message: string) => {
      addNotification({
        type: "success",
        titre,
        message,
        icone: CheckCircle,
        duration: 4000,
      });
    },
    [addNotification]
  );

  const showInfo = React.useCallback(
    (titre: string, message: string) => {
      addNotification({
        type: "info",
        titre,
        message,
        icone: Info,
        duration: 4000,
      });
    },
    [addNotification]
  );

  const showWarning = React.useCallback(
    (titre: string, message: string) => {
      addNotification({
        type: "warning",
        titre,
        message,
        icone: AlertCircle,
        duration: 5000,
      });
    },
    [addNotification]
  );

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    showReward,
    showPromo,
    showGame,
    showGift,
    showSuccess,
    showInfo,
    showWarning,
  };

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

// Composant de container pour afficher les notifications
function NotificationContainer({
  notifications,
  onClose,
}: {
  notifications: Notification[];
  onClose: (id: string) => void;
}) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Composant individuel de notification
function NotificationItem({
  notification,
  onClose,
}: {
  notification: Notification;
  onClose: (id: string) => void;
}) {
  const getStyle = (type: NotificationType) => {
    switch (type) {
      case "reward":
        return {
          bg: "bg-gradient-to-r from-purple-500 to-pink-500",
          border: "border-purple-400",
          shadow: "shadow-purple-500/50",
        };
      case "promo":
        return {
          bg: "bg-gradient-to-r from-orange-500 to-red-500",
          border: "border-orange-400",
          shadow: "shadow-orange-500/50",
        };
      case "game":
        return {
          bg: "bg-gradient-to-r from-blue-500 to-cyan-500",
          border: "border-blue-400",
          shadow: "shadow-blue-500/50",
        };
      case "gift":
        return {
          bg: "bg-gradient-to-r from-yellow-500 to-orange-500",
          border: "border-yellow-400",
          shadow: "shadow-yellow-500/50",
        };
      case "success":
        return {
          bg: "bg-green-500",
          border: "border-green-400",
          shadow: "shadow-green-500/50",
        };
      case "warning":
        return {
          bg: "bg-yellow-500",
          border: "border-yellow-400",
          shadow: "shadow-yellow-500/50",
        };
      case "info":
        return {
          bg: "bg-blue-500",
          border: "border-blue-400",
          shadow: "shadow-blue-500/50",
        };
      default:
        return {
          bg: "bg-gray-800",
          border: "border-gray-700",
          shadow: "shadow-gray-800/50",
        };
    }
  };

  const style = getStyle(notification.type);
  const Icon = notification.icone || Info;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -100, opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="pointer-events-auto"
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`${style.bg} text-white rounded-2xl shadow-2xl ${style.shadow} border-2 ${style.border} overflow-hidden`}
      >
        <div className="p-4">
          <div className="flex items-start gap-3">
            {/* Icône animée */}
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="flex-shrink-0"
            >
              <Icon className="w-6 h-6" />
            </motion.div>

            {/* Contenu */}
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm mb-1">{notification.titre}</h4>
              <p className="text-sm text-white/90 leading-snug">{notification.message}</p>

              {/* Action button */}
              {notification.action && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={notification.action.onClick}
                  className="mt-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  {notification.action.label}
                </motion.button>
              )}
            </div>

            {/* Bouton fermer */}
            <button
              onClick={() => onClose(notification.id)}
              className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Barre de progression */}
        <motion.div
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: (notification.duration || 5000) / 1000, ease: "linear" }}
          className="h-1 bg-white/30"
        />
      </motion.div>
    </motion.div>
  );
}
