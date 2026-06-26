import React from "react";
import { useNotifications } from "../context/NotificationContext";
import { RewardNotification } from "../components/RewardNotification";
import { Gift, ShoppingBag, Sparkles, Calendar, Zap } from "lucide-react";

interface WelcomeRewardState {
  showWelcomeModal: boolean;
  hasSeenWelcome: boolean;
}

export function useWelcomeReward() {
  const { showGift, showReward, showPromo } = useNotifications();
  const [state, setState] = React.useState<WelcomeRewardState>({
    showWelcomeModal: false,
    hasSeenWelcome: false,
  });

  React.useEffect(() => {
    // Vérifier si c'est la première visite
    const hasVisited = localStorage.getItem("ippoo_visited");
    const hasSeenWelcome = localStorage.getItem("ippoo_welcome_modal");

    if (!hasVisited) {
      // Première visite absolue - montrer le modal de bienvenue
      setTimeout(() => {
        setState({ showWelcomeModal: true, hasSeenWelcome: false });
        localStorage.setItem("ippoo_visited", "true");
      }, 1000);
    } else if (!hasSeenWelcome) {
      // A déjà visité mais n'a pas vu le modal - notification simple
      setTimeout(() => {
        showGift(
          "Bienvenue sur IPPOO !",
          "Découvrez nos offres exclusives et gagnez des récompenses",
          {
            label: "Voir mes cadeaux",
            onClick: () => {
              window.location.href = "/recompenses";
            },
          }
        );
      }, 2000);
    }

    // Notifications contextuelles après le chargement
    setTimeout(() => {
      checkDailyLogin();
      checkPromos();
      checkNewGames();
    }, 3000);
  }, []);

  const checkDailyLogin = () => {
    const today = new Date().toDateString();
    const lastLogin = localStorage.getItem("ippoo_last_login");

    if (lastLogin !== today) {
      localStorage.setItem("ippoo_last_login", today);

      // Incrémenter les jours consécutifs
      const consecutiveDays = parseInt(localStorage.getItem("ippoo_consecutive_days") || "0");
      localStorage.setItem("ippoo_consecutive_days", (consecutiveDays + 1).toString());

      showReward(
        "Connexion Quotidienne",
        `+100 points ! Vous êtes connecté depuis ${consecutiveDays + 1} jour${consecutiveDays + 1 > 1 ? "s" : ""} consécutifs`,
        {
          label: "Voir mes points",
          onClick: () => {
            window.location.href = "/recompenses";
          },
        }
      );
    }
  };

  const checkPromos = () => {
    // Vérifier les promos actives
    const hasSeenPromo = localStorage.getItem("ippoo_promo_flash_seen");
    const today = new Date().toDateString();

    if (hasSeenPromo !== today) {
      setTimeout(() => {
        showPromo(
          "Vente Flash Active !",
          "Jusqu'à -70% sur une sélection de produits pendant 48h",
          {
            label: "Voir les promos",
            onClick: () => {
              window.location.href = "/promotions";
            },
          }
        );
        localStorage.setItem("ippoo_promo_flash_seen", today);
      }, 5000);
    }
  };

  const checkNewGames = () => {
    const lastGameCheck = localStorage.getItem("ippoo_last_game_check");
    const today = new Date().toDateString();

    if (lastGameCheck !== today) {
      setTimeout(() => {
        showGift(
          "Roue de la Fortune !",
          "Vous avez 3 tentatives gratuites aujourd'hui. Tentez de gagner jusqu'à 50 000 FCFA !",
          {
            label: "Jouer maintenant",
            onClick: () => {
              window.location.href = "/jeux";
            },
          }
        );
        localStorage.setItem("ippoo_last_game_check", today);
      }, 8000);
    }
  };

  const handleCloseWelcome = () => {
    setState((prev) => ({ ...prev, showWelcomeModal: false }));
    localStorage.setItem("ippoo_welcome_modal", "true");

    // Montrer d'autres notifications après fermeture
    setTimeout(() => {
      showReward(
        "Premier Achat -20% !",
        "Profitez de 20% de réduction sur votre première commande",
        {
          label: "Découvrir",
          onClick: () => {
            window.location.href = "/marketplace";
          },
        }
      );
    }, 2000);
  };

  return {
    showWelcomeModal: state.showWelcomeModal,
    handleCloseWelcome,
  };
}

// Composant de modal de bienvenue
export function WelcomeModal({ show, onClose }: { show: boolean; onClose: () => void }) {
  return (
    <RewardNotification
      show={show}
      onClose={onClose}
      titre="Cadeau de Bienvenue"
      description="Merci de rejoindre IPPOO FASHION ! Nous vous offrons 5 000 FCFA pour débuter vos achats"
      montant={5000}
      icone={Gift}
      couleur="from-purple-500 to-pink-500"
    />
  );
}
