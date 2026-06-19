import React from "react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { X, Gift, Star, Sparkles } from "lucide-react";

interface RewardNotificationProps {
  show: boolean;
  onClose: () => void;
  titre: string;
  description: string;
  montant?: number;
  points?: number;
  pourcentage?: number;
  icone?: any;
  couleur?: string;
}

export function RewardNotification({
  show,
  onClose,
  titre,
  description,
  montant,
  points,
  pourcentage,
  icone: CustomIcon,
  couleur = "from-purple-500 to-pink-500",
}: RewardNotificationProps) {
  const [confetti, setConfetti] = React.useState(false);

  React.useEffect(() => {
    if (show) {
      setConfetti(true);
      setTimeout(() => setConfetti(false), 3000);
    }
  }, [show]);

  const Icon = CustomIcon || Gift;

  const ConfettiAnimation = () => {
    const confettiElements = Array.from({ length: 50 }, (_, i) => i);

    return (
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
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
    <>
      {/* Confetti */}
      <AnimatePresence>
        {confetti && <ConfettiAnimation />}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={onClose}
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
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className={`w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br ${couleur} flex items-center justify-center shadow-2xl`}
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
                  <Icon className="w-16 h-16 text-white" />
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
                dangerouslySetInnerHTML={{ __html: description }}
              />

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className={`bg-gradient-to-r ${couleur} text-white rounded-2xl p-6 mb-6 text-center`}
              >
                <div className="text-5xl font-bold mb-2">
                  {montant && `${montant.toLocaleString("fr-FR")} FCFA`}
                  {points && `+${points} Points`}
                  {pourcentage && `-${pourcentage}%`}
                </div>
                <div className="text-sm text-white/90">{titre}</div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className={`w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r ${couleur} text-white shadow-lg`}
              >
                R&eacute;clamer mon gain
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
