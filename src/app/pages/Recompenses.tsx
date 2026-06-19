import React from "react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  Gift,
  Star,
  TrendingUp,
  CheckCircle,
  Calendar,
  ShoppingBag,
  UserPlus,
  Zap,
  Award,
  Sparkles,
  X,
  Crown,
  Target,
  Coins,
  Trophy,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

type RewardType = "welcome" | "first_purchase" | "daily" | "referral" | "milestone";

interface Reward {
  id: number;
  type: RewardType;
  titre: string;
  description: string;
  montant?: number;
  points?: number;
  pourcentage?: number;
  icone: any;
  couleur: string;
  debloque: boolean;
  condition?: string;
}

interface Mission {
  id: number;
  titre: string;
  description: string;
  progression: number;
  total: number;
  recompense: number;
  icone: any;
  termine: boolean;
}

export function Recompenses() {
  const [showModal, setShowModal] = React.useState(false);
  const [rewardActuelle, setRewardActuelle] = React.useState<Reward | null>(null);
  const [pointsUtilisateur, setPointsUtilisateur] = React.useState(2450);
  const [confetti, setConfetti] = React.useState(false);

  const recompenses: Reward[] = [
    {
      id: 1,
      type: "welcome",
      titre: "Bonus de Bienvenue",
      description: "Cadeau offert pour votre inscription",
      montant: 5000,
      icone: Gift,
      couleur: "from-purple-500 to-pink-500",
      debloque: true,
    },
    {
      id: 2,
      type: "first_purchase",
      titre: "Premier Achat",
      description: "R&eacute;duction sur votre premi&egrave;re commande",
      pourcentage: 20,
      icone: ShoppingBag,
      couleur: "from-green-500 to-teal-500",
      debloque: true,
    },
    {
      id: 3,
      type: "daily",
      titre: "Connexion Quotidienne",
      description: "Points bonus pour votre connexion du jour",
      points: 100,
      icone: Calendar,
      couleur: "from-blue-500 to-cyan-500",
      debloque: true,
    },
    {
      id: 4,
      type: "referral",
      titre: "Parrainage",
      description: "Gagnez pour chaque ami parrain&eacute;",
      montant: 3000,
      icone: UserPlus,
      couleur: "from-orange-500 to-red-500",
      debloque: false,
      condition: "Invitez vos amis",
    },
    {
      id: 5,
      type: "milestone",
      titre: "Client VIP",
      description: "D&eacute;bloqu&eacute; apr&egrave;s 10 achats",
      pourcentage: 30,
      icone: Crown,
      couleur: "from-yellow-500 to-orange-500",
      debloque: false,
      condition: "Effectuez 10 achats",
    },
    {
      id: 6,
      type: "daily",
      titre: "Roue Quotidienne",
      description: "Tournez la roue pour gagner",
      points: 500,
      icone: Zap,
      couleur: "from-indigo-500 to-purple-500",
      debloque: true,
    },
  ];

  const missions: Mission[] = [
    {
      id: 1,
      titre: "Compl&eacute;tez votre profil",
      description: "Ajoutez photo, adresse et num&eacute;ro",
      progression: 3,
      total: 3,
      recompense: 200,
      icone: CheckCircle,
      termine: true,
    },
    {
      id: 2,
      titre: "Effectuez 3 achats",
      description: "Achetez 3 articles cette semaine",
      progression: 2,
      total: 3,
      recompense: 500,
      icone: ShoppingBag,
      termine: false,
    },
    {
      id: 3,
      titre: "Partagez sur les r&eacute;seaux",
      description: "Partagez IPPOO avec vos amis",
      progression: 0,
      total: 1,
      recompense: 150,
      icone: UserPlus,
      termine: false,
    },
    {
      id: 4,
      titre: "7 jours cons&eacute;cutifs",
      description: "Connectez-vous 7 jours d'affil&eacute;e",
      progression: 4,
      total: 7,
      recompense: 1000,
      icone: Calendar,
      termine: false,
    },
  ];

  const handleClaimReward = (reward: Reward) => {
    if (!reward.debloque) return;

    setRewardActuelle(reward);
    setShowModal(true);
    setConfetti(true);

    // Ajouter les points
    if (reward.points) {
      setTimeout(() => {
        setPointsUtilisateur(prev => prev + reward.points!);
      }, 1000);
    }

    // Arrêter les confettis
    setTimeout(() => setConfetti(false), 3000);
  };

  const ConfettiAnimation = () => {
    const confettiElements = Array.from({ length: 50 }, (_, i) => i);

    return (
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <EditableSection pageId="recompenses" slotId="hero" />
        {confettiElements.map((i) => (
          <motion.div
            key={i}
            initial={{
              x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
              y: -20,
              rotate: 0,
              opacity: 1,
            }}
            animate={{
              y: typeof window !== "undefined" ? window.innerHeight + 100 : 1000,
              rotate: Math.random() * 720,
              opacity: 0,
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              ease: "linear",
              delay: Math.random() * 0.5,
            }}
            className={`absolute w-3 h-3 rounded-full ${
              ["bg-red-500", "bg-yellow-500", "bg-green-500", "bg-blue-500", "bg-purple-500", "bg-pink-500"][
                Math.floor(Math.random() * 6)
              ]
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Confetti Animation */}
      <AnimatePresence>
        {confetti && <ConfettiAnimation />}
      </AnimatePresence>

      {/* Modal de récompense */}
      <AnimatePresence>
        {showModal && rewardActuelle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className={`w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br ${rewardActuelle.couleur} flex items-center justify-center shadow-2xl`}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  {React.createElement(rewardActuelle.icone, {
                    className: "w-16 h-16 text-white",
                  })}
                </motion.div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-gray-900 text-center mb-3"
              >
                F&eacute;licitations !
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 text-center mb-6"
              >
                {rewardActuelle.description}
              </motion.p>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className={`bg-gradient-to-r ${rewardActuelle.couleur} text-white rounded-2xl p-6 mb-6 text-center`}
              >
                <div className="text-5xl font-bold mb-2">
                  {rewardActuelle.montant && `${rewardActuelle.montant.toLocaleString("fr-FR")} FCFA`}
                  {rewardActuelle.points && `+${rewardActuelle.points} Points`}
                  {rewardActuelle.pourcentage && `-${rewardActuelle.pourcentage}%`}
                </div>
                <div className="text-sm text-white/90">
                  {rewardActuelle.titre}
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowModal(false)}
                className={`w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r ${rewardActuelle.couleur} text-white shadow-lg`}
              >
                R&eacute;clamer mon gain
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 text-white py-20 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute inset-0"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")",
              backgroundSize: "100px 100px",
            }}
          ></motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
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
              className="inline-block mb-6"
            >
              <Trophy className="w-20 h-20" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Vos R&eacute;compenses
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Gagnez des points et des cadeaux &agrave; chaque action
            </p>

            {/* Compteur de points */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="inline-block bg-white/20 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/30"
            >
              <div className="flex items-center gap-4">
                <Coins className="w-12 h-12 text-yellow-300" />
                <div className="text-left">
                  <div className="text-sm text-white/80 mb-1">Vos points</div>
                  <motion.div
                    key={pointsUtilisateur}
                    initial={{ scale: 1.5, color: "#fbbf24" }}
                    animate={{ scale: 1, color: "#ffffff" }}
                    className="text-5xl font-bold"
                  >
                    {pointsUtilisateur.toLocaleString("fr-FR")}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Récompenses disponibles */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          R&eacute;compenses Disponibles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recompenses.map((reward, index) => {
            const Icon = reward.icone;
            return (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative bg-white rounded-2xl overflow-hidden shadow-lg ${
                  !reward.debloque ? "opacity-60" : ""
                }`}
              >
                {/* Badge débloqué */}
                {reward.debloque && (
                  <div className="absolute top-4 right-4 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    D&eacute;bloqu&eacute;
                  </div>
                )}

                {/* Header avec gradient */}
                <div className={`bg-gradient-to-br ${reward.couleur} p-6 text-white relative overflow-hidden`}>
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"
                  />
                  <Icon className="w-12 h-12 mb-3 relative z-10" />
                  <h3 className="text-xl font-bold mb-1 relative z-10">{reward.titre}</h3>
                  <p className="text-sm text-white/90 relative z-10">{reward.description}</p>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className={`text-4xl font-bold bg-gradient-to-r ${reward.couleur} bg-clip-text text-transparent`}>
                      {reward.montant && `${reward.montant.toLocaleString("fr-FR")} FCFA`}
                      {reward.points && `+${reward.points} Points`}
                      {reward.pourcentage && `-${reward.pourcentage}%`}
                    </div>
                  </div>

                  {reward.debloque ? (
                    <motion.button
                      onClick={() => handleClaimReward(reward)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r ${reward.couleur} text-white shadow-lg`}
                    >
                      R&eacute;clamer
                    </motion.button>
                  ) : (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 text-gray-500 mb-2">
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">{reward.condition}</span>
                      </div>
                      <button
                        disabled
                        className="w-full py-3 rounded-xl font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
                      >
                        Verrouill&eacute;
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Missions quotidiennes */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-8 h-8 text-purple-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              Missions Quotidiennes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missions.map((mission, index) => {
              const Icon = mission.icone;
              const progression = (mission.progression / mission.total) * 100;

              return (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gray-50 rounded-2xl p-6 ${
                    mission.termine ? "border-2 border-green-500" : ""
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${
                      mission.termine ? "bg-green-500" : "bg-purple-500"
                    } flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{mission.titre}</h3>
                      <p className="text-sm text-gray-600">{mission.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-600">
                        +{mission.recompense}
                      </div>
                      <div className="text-xs text-gray-500">points</div>
                    </div>
                  </div>

                  {/* Barre de progression */}
                  <div className="mb-3">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progression</span>
                      <span className="font-semibold">
                        {mission.progression}/{mission.total}
                      </span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progression}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-full ${
                          mission.termine
                            ? "bg-gradient-to-r from-green-500 to-teal-500"
                            : "bg-gradient-to-r from-purple-500 to-pink-500"
                        }`}
                      />
                    </div>
                  </div>

                  {mission.termine && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center gap-2 text-green-600 font-semibold"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Mission termin&eacute;e !</span>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programme de parrainage */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full"
          />

          <div className="relative z-10 max-w-2xl">
            <UserPlus className="w-16 h-16 mb-4" />
            <h2 className="text-4xl font-bold mb-4">
              Programme de Parrainage
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Invitez vos amis et gagnez jusqu'&agrave; <span className="font-bold">50 000 FCFA</span> par mois
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">3 000 FCFA</div>
                <div className="text-sm text-white/90">Par ami parrain&eacute;</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">20%</div>
                <div className="text-sm text-white/90">Sur chaque achat de vos filleuls</div>
              </div>
            </div>

            <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Inviter mes amis
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
