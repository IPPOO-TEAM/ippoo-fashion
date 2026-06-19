import React from "react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  Trophy,
  Gift,
  Zap,
  Star,
  Sparkles,
  Award,
  Target,
  Ticket,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

interface WheelSegment {
  label: string;
  color: string;
  prize: string;
  angle: number;
}

export function Jeux() {
  const [isSpinning, setIsSpinning] = React.useState(false);
  const [rotation, setRotation] = React.useState(0);
  const [won, setWon] = React.useState<string | null>(null);
  const [spinsLeft, setSpinsLeft] = React.useState(3);
  const [showResult, setShowResult] = React.useState(false);
  const [confetti, setConfetti] = React.useState(false);

  const segments: WheelSegment[] = [
    { label: "5% OFF", color: "#EF4444", prize: "5% de r&eacute;duction", angle: 0 },
    { label: "CADEAU", color: "#F59E0B", prize: "Un cadeau surprise", angle: 45 },
    { label: "10% OFF", color: "#10B981", prize: "10% de r&eacute;duction", angle: 90 },
    { label: "TICKET", color: "#3B82F6", prize: "Un ticket cadeau 5000 FCFA", angle: 135 },
    { label: "20% OFF", color: "#8B5CF6", prize: "20% de r&eacute;duction", angle: 180 },
    { label: "JACKPOT", color: "#D4523A", prize: "JACKPOT: 50 000 FCFA", angle: 225 },
    { label: "15% OFF", color: "#EC4899", prize: "15% de r&eacute;duction", angle: 270 },
    { label: "BONUS", color: "#14B8A6", prize: "Points bonus x2", angle: 315 },
  ];

  const spinWheel = () => {
    if (isSpinning || spinsLeft <= 0) return;

    setIsSpinning(true);
    setShowResult(false);

    // Random segment
    const randomIndex = Math.floor(Math.random() * segments.length);
    const targetAngle = segments[randomIndex].angle;

    // 5 tours complets + angle cible
    const spins = 360 * 5;
    const finalRotation = spins + (360 - targetAngle);

    setRotation(rotation + finalRotation);
    setSpinsLeft(spinsLeft - 1);

    setTimeout(() => {
      setIsSpinning(false);
      setWon(segments[randomIndex].prize);
      setShowResult(true);
      setConfetti(true);
      setTimeout(() => setConfetti(false), 3000);
    }, 4000);
  };

  const concours = [
    {
      id: 1,
      titre: "Concours Photo #MyIPPOOStyle",
      description: "Partagez votre meilleur look IPPOO sur Instagram avec #MyIPPOOStyle",
      prix: "1 bon d'achat de 100 000 FCFA",
      participants: 1247,
      dateFin: "30 Mai 2026",
      image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
      statut: "En cours",
    },
    {
      id: 2,
      titre: "Quiz Mode Africaine",
      description: "Testez vos connaissances sur la mode africaine et gagnez des cadeaux",
      prix: "3 ensembles complets &agrave; gagner",
      participants: 856,
      dateFin: "25 Mai 2026",
      image: "https://images.unsplash.com/photo-1591258370814-01609b341790?w=600&q=80",
      statut: "En cours",
    },
    {
      id: 3,
      titre: "D&eacute;fil&eacute; Virtuel",
      description: "Cr&eacute;ez votre d&eacute;fil&eacute; avec nos produits et gagnez",
      prix: "Relooking complet offert",
      participants: 423,
      dateFin: "15 Juin 2026",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
      statut: "Nouveau",
    },
  ];

  const ConfettiAnimation = () => {
    const confettiElements = Array.from({ length: 50 }, (_, i) => i);

    return (
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <EditableSection pageId="jeux" slotId="hero" />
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
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 text-white py-20 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")"
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Jeux &amp; Concours
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Tentez votre chance et gagnez des cadeaux exceptionnels
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Roue de la Fortune */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full mb-4">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">Roue de la Fortune</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tournez &amp; Gagnez !
            </h2>
            <p className="text-xl text-gray-600">
              Vous avez <span className="font-bold text-[#D4523A]">{spinsLeft}</span> {spinsLeft > 1 ? "tentatives" : "tentative"} restante{spinsLeft > 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            {/* Roue */}
            <div className="relative">
              {/* Indicateur */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[40px] border-t-red-500 drop-shadow-lg"></div>
              </div>

              {/* Roue principale */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <motion.div
                  animate={{ rotate: rotation }}
                  transition={{
                    duration: 4,
                    ease: "easeOut",
                  }}
                  className="w-full h-full rounded-full relative overflow-hidden shadow-2xl"
                  style={{
                    background: `conic-gradient(
                      ${segments.map((s, i) => `${s.color} ${i * 45}deg ${(i + 1) * 45}deg`).join(", ")}
                    )`
                  }}
                >
                  {/* Segments avec texte */}
                  {segments.map((segment, index) => (
                    <div
                      key={index}
                      className="absolute top-1/2 left-1/2 origin-top-left"
                      style={{
                        transform: `rotate(${segment.angle + 22.5}deg)`,
                        width: "50%",
                        height: "2px",
                      }}
                    >
                      <div className="absolute top-0 left-12 text-white font-bold text-sm whitespace-nowrap transform -rotate-90">
                        {segment.label}
                      </div>
                    </div>
                  ))}

                  {/* Centre de la roue */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-gray-200">
                    <Gift className="w-10 h-10 text-[#D4523A]" />
                  </div>
                </motion.div>
              </div>

              {/* Bouton Spin */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
                <motion.button
                  onClick={spinWheel}
                  disabled={isSpinning || spinsLeft <= 0}
                  whileHover={{ scale: isSpinning || spinsLeft <= 0 ? 1 : 1.1 }}
                  whileTap={{ scale: isSpinning || spinsLeft <= 0 ? 1 : 0.95 }}
                  className={`px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all ${
                    isSpinning || spinsLeft <= 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white hover:shadow-3xl"
                  }`}
                >
                  {isSpinning ? "EN COURS..." : spinsLeft <= 0 ? "PLUS DE TOURS" : "TOURNER"}
                </motion.button>
              </div>
            </div>

            {/* Résultat */}
            <AnimatePresence>
              {showResult && won && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-white p-8 rounded-3xl shadow-2xl max-w-md"
                >
                  <Trophy className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-4 text-center">
                    F&Eacute;LICITATIONS !
                  </h3>
                  <p className="text-xl text-center mb-6" dangerouslySetInnerHTML={{ __html: `Vous avez gagné : <br/><strong>${won}</strong>` }} />
                  <button className="w-full bg-white text-orange-500 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                    R&eacute;clamer mon gain
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Instructions */}
            {!showResult && (
              <div className="max-w-md space-y-4">
                <div className="bg-purple-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-lg text-purple-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Comment jouer ?
                  </h3>
                  <ol className="space-y-2 text-purple-800">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Cliquez sur le bouton "TOURNER"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>La roue tourne et s'arr&ecirc;te al&eacute;atoirement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>R&eacute;clamez votre r&eacute;compense !</span>
                    </li>
                  </ol>
                </div>

                <div className="bg-orange-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-lg text-orange-900 mb-2 flex items-center gap-2">
                    <Gift className="w-5 h-5" />
                    Gains possibles
                  </h3>
                  <ul className="space-y-1 text-sm text-orange-800">
                    <li>• R&eacute;ductions jusqu'&agrave; 20%</li>
                    <li>• Tickets cadeaux</li>
                    <li>• Cadeaux surprises</li>
                    <li>• JACKPOT: 50 000 FCFA</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* Concours en cours */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Concours en Cours
          </h2>
          <p className="text-xl text-gray-600">
            Participez et tentez de remporter des prix exceptionnels
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {concours.map((c, index) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Badge statut */}
              <div className="relative">
                <img
                  src={c.image}
                  alt={c.titre}
                  className="w-full h-48 object-cover"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                  c.statut === "Nouveau" ? "bg-green-500 text-white" : "bg-blue-500 text-white"
                }`}>
                  {c.statut}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {c.titre}
                </h3>
                <p className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: c.description }} />

                {/* Prix */}
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-xl mb-4">
                  <div className="flex items-center gap-2 text-yellow-800">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold text-sm" dangerouslySetInnerHTML={{ __html: c.prix }} />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{c.participants} participants</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Fin: {c.dateFin}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all">
                  Participer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
