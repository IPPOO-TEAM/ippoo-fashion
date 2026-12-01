import React from "react";
import { useNotifications } from "../context/NotificationContext";
import { RewardNotification } from "../components/RewardNotification";
import { Gift } from "lucide-react";

interface WelcomeRewardState {
  showWelcomeModal: boolean;
  hasSeenWelcome: boolean;
}

// Espace insécable avant « ! », « : », « % » (typographie française)
const NBSP = "\u00A0";

/** Les notifications marketing n'ont pas leur place dans le back-office. */
function isAdminRoute() {
  return typeof window !== "undefined" && window.location.pathname.startsWith("/admin");
}

export function useWelcomeReward() {
  const { showGift, showReward, showPromo, showGame } = useNotifications();
  const [state, setState] = React.useState<WelcomeRewardState>({
    showWelcomeModal: false,
    hasSeenWelcome: false,
  });
  const timers = React.useRef<number[]>([]);

  /** Planifie une notification et vérifie la route au moment de l'affichage. */
  const later = React.useCallback((fn: () => void, ms: number) => {
    timers.current.push(
      window.setTimeout(() => {
        if (!isAdminRoute()) fn();
      }, ms)
    );
  }, []);

  const checkDailyLogin = React.useCallback(() => {
    const today = new Date().toDateString();
    const lastLogin = localStorage.getItem("ippoo_last_login");
    if (lastLogin === today) return;

    localStorage.setItem("ippoo_last_login", today);
    const days = parseInt(localStorage.getItem("ippoo_consecutive_days") || "0", 10) + 1;
    localStorage.setItem("ippoo_consecutive_days", String(days));

    showReward(
      "Connexion quotidienne",
      days > 1
        ? `+100 points crédités · ${days} jours consécutifs. Continuez sur votre lancée${NBSP}!`
        : `+100 points crédités pour votre première connexion du jour.`,
      { label: "Voir mes points", onClick: () => (window.location.href = "/recompenses") }
    );
  }, [showReward]);

  const checkPromos = React.useCallback(() => {
    const today = new Date().toDateString();
    if (localStorage.getItem("ippoo_promo_flash_seen") === today) return;

    later(() => {
      showPromo(
        "Vente flash en cours",
        `Jusqu'à −70${NBSP}% sur une sélection de pièces, pendant 48${NBSP}h seulement.`,
        { label: "Voir les promos", onClick: () => (window.location.href = "/promotions") }
      );
      localStorage.setItem("ippoo_promo_flash_seen", today);
    }, 5000);
  }, [later, showPromo]);

  const checkNewGames = React.useCallback(() => {
    const today = new Date().toDateString();
    if (localStorage.getItem("ippoo_last_game_check") === today) return;

    later(() => {
      showGame(
        "Roue de la fortune",
        `3 tentatives gratuites aujourd'hui pour gagner jusqu'à 50${NBSP}000 FCFA.`,
        { label: "Jouer maintenant", onClick: () => (window.location.href = "/jeux") }
      );
      localStorage.setItem("ippoo_last_game_check", today);
    }, 8000);
  }, [later, showGame]);

  const runContextualChecks = React.useCallback(() => {
    checkDailyLogin();
    checkPromos();
    checkNewGames();
  }, [checkDailyLogin, checkPromos, checkNewGames]);

  React.useEffect(() => {
    if (isAdminRoute()) return;

    const hasVisited = localStorage.getItem("ippoo_visited");
    const hasSeenWelcome = localStorage.getItem("ippoo_welcome_modal");

    if (!hasVisited) {
      // Première visite : le modal de bienvenue passe en premier.
      // Les notifications contextuelles attendent sa fermeture (voir handleCloseWelcome).
      later(() => {
        setState({ showWelcomeModal: true, hasSeenWelcome: false });
        localStorage.setItem("ippoo_visited", "true");
      }, 1000);
    } else {
      if (!hasSeenWelcome) {
        later(() => {
          showGift(
            `Bienvenue sur IPPOO${NBSP}!`,
            "Découvrez nos offres exclusives et cumulez des récompenses à chaque visite.",
            { label: "Voir mes cadeaux", onClick: () => (window.location.href = "/recompenses") }
          );
        }, 2000);
      }
      later(runContextualChecks, 3000);
    }

    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCloseWelcome = () => {
    setState((prev) => ({ ...prev, showWelcomeModal: false }));
    localStorage.setItem("ippoo_welcome_modal", "true");

    later(() => {
      showPromo(
        `Premier achat${NBSP}: −20${NBSP}%`,
        `Profitez de 20${NBSP}% de réduction sur votre première commande.`,
        { label: "Découvrir", onClick: () => (window.location.href = "/marketplace") }
      );
    }, 1200);
    later(runContextualChecks, 2600);
  };

  return {
    showWelcomeModal: state.showWelcomeModal,
    handleCloseWelcome,
  };
}

// Modal de bienvenue (bon cadeau)
export function WelcomeModal({ show, onClose }: { show: boolean; onClose: () => void }) {
  return (
    <RewardNotification
      show={show}
      onClose={onClose}
      titre="Cadeau de bienvenue"
      description="Merci de rejoindre IPPOO FASHION. Nous vous offrons 5 000 FCFA pour débuter vos achats."
      montant={5000}
      icone={Gift}
    />
  );
}
