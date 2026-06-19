import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, Brain, Heart, MessageCircle, Users, Sparkles, ChevronRight, CheckCircle2, Star, Clock, Lock, Zap } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

interface Quiz {
  id: number;
  title: string;
  desc: string;
  icon: any;
  color: string;
  questions: number;
  duration: string;
  completed: boolean;
  score?: number;
}

const quizzes: Quiz[] = [
  { id: 1, title: "Personnalit&eacute; relationnelle", desc: "D&eacute;couvrez votre style d'attachement et votre mani&egrave;re d'aimer.", icon: Heart, color: accent, questions: 15, duration: "8 min", completed: true, score: 87 },
  { id: 2, title: "Compatibilit&eacute; amoureuse", desc: "Identifiez les traits qui comptent le plus dans votre vision du couple.", icon: Users, color: gold, questions: 12, duration: "6 min", completed: true, score: 92 },
  { id: 3, title: "Communication & &eacute;coute", desc: "Comprenez votre style de communication et vos besoins d'&eacute;coute.", icon: MessageCircle, color: "#3B82F6", questions: 10, duration: "5 min", completed: false },
  { id: 4, title: "Valeurs & vision de vie", desc: "Explorez vos convictions profondes et votre vision du futur.", icon: Star, color: "#7C3AED", questions: 14, duration: "7 min", completed: false },
  { id: 5, title: "Sensibilit&eacute; &eacute;motionnelle", desc: "&Eacute;valuez votre intelligence &eacute;motionnelle et votre empathie.", icon: Brain, color: "#EC4899", questions: 12, duration: "6 min", completed: false },
  { id: 6, title: "Centres d'int&eacute;r&ecirc;t partag&eacute;s", desc: "Trouvez les passions et hobbies qui cr&eacute;ent des liens.", icon: Sparkles, color: "#22C55E", questions: 8, duration: "4 min", completed: false },
];

const sampleQuestions = [
  { q: "Dans un conflit, vous pr&eacute;f&eacute;rez :", options: ["Discuter calmement sur le moment", "Prendre du recul avant d'en parler", "&Eacute;crire ce que je ressens", "Chercher un compromis imm&eacute;diat"] },
  { q: "Le week-end id&eacute;al en couple :", options: ["Sortie culturelle ou restaurant", "Aventure en plein air", "Cocooning &agrave; la maison", "Retrouvailles en famille ou entre amis"] },
  { q: "Ce qui vous touche le plus :", options: ["Les mots doux et encouragements", "Les gestes d'attention au quotidien", "Le temps de qualit&eacute; ensemble", "Les cadeaux significatifs"] },
];

export function RencontreQuestionnaires() {
  const navigate = useNavigate();
  const [activeQuiz, setActiveQuiz] = React.useState<number | null>(null);
  const [currentQ, setCurrentQ] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);

  const completedCount = quizzes.filter(q => q.completed).length;
  const avgScore = quizzes.filter(q => q.score).reduce((a, q) => a + (q.score || 0), 0) / (completedCount || 1);

  // Quiz view
  if (activeQuiz !== null) {
    const quiz = quizzes.find(q => q.id === activeQuiz);
    if (!quiz) return null;
    const question = sampleQuestions[currentQ % sampleQuestions.length];

    return (
      <div className="max-w-[600px] mx-auto pb-8">
        <div className="px-4 pt-4 pb-3 flex items-center gap-3">
          <button onClick={() => { setActiveQuiz(null); setCurrentQ(0); }}><ArrowLeft size={20} color="#1A1A1A" /></button>
          <div className="flex-1">
            <h2 style={{ fontSize: "16px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: quiz.title }} />
            <p style={{ fontSize: "10px", color: "#9B9285" }}>Question {currentQ + 1} sur {quiz.questions}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="px-4 pb-4">
          <div className="rounded-full overflow-hidden" style={{ height: "4px", backgroundColor: "#F0EBE4" }}>
            <motion.div animate={{ width: `${((currentQ + 1) / quiz.questions) * 100}%` }} className="h-full rounded-full" style={{ backgroundColor: quiz.color }} />
          </div>
        </div>

        {/* Question */}
        <div className="px-4">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="mb-5" style={{ fontSize: "17px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: question.q }} />
            <div className="space-y-3">
              {question.options.map((opt, i) => (
                <button key={i} onClick={() => setSelectedAnswer(i)} className="w-full rounded-xl px-4 py-3.5 text-left transition-all flex items-center gap-3" style={{ backgroundColor: selectedAnswer === i ? `${quiz.color}08` : "#FFF", border: `1.5px solid ${selectedAnswer === i ? quiz.color : "#E8E2D8"}` }}>
                  <div className="rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: selectedAnswer === i ? quiz.color : "#F0EBE4" }}>
                    {selectedAnswer === i ? <CheckCircle2 size={14} color="#FFF" /> : <span style={{ fontSize: "10px", color: "#9B9285" }}>{String.fromCharCode(65 + i)}</span>}
                  </div>
                  <span style={{ fontSize: "12px", color: selectedAnswer === i ? "#1A1A1A" : "#6B6355", fontWeight: selectedAnswer === i ? 600 : 400 }} dangerouslySetInnerHTML={{ __html: opt }} />
                </button>
              ))}
            </div>
          </motion.div>

          <button
            onClick={() => {
              if (currentQ < quiz.questions - 1) { setCurrentQ(currentQ + 1); setSelectedAnswer(null); }
              else { setActiveQuiz(null); setCurrentQ(0); }
            }}
            disabled={selectedAnswer === null}
            className="w-full rounded-full py-3 text-white mt-6 transition-opacity"
            style={{ backgroundColor: selectedAnswer !== null ? quiz.color : "#D4D0CA", fontSize: "13px", fontWeight: 700 }}
          >
            {currentQ < quiz.questions - 1 ? "Question suivante" : "Terminer le test"}
          </button>
        </div>
      </div>
    );
  }

  // Main view
  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Tests & Affinit&eacute;s" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Mieux se conna&icirc;tre pour mieux se trouver" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Score overview */}
      <div className="px-4 py-5">
        <div className="rounded-2xl p-5 text-center" style={{ background: `linear-gradient(135deg, ${accent}08, ${gold}08)`, border: `1px solid ${accent}15` }}>
          <div className="relative mx-auto mb-3" style={{ width: "90px", height: "90px" }}>
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#F0EBE4" strokeWidth="7" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - completedCount / quizzes.length) }}
                transition={{ duration: 1 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span style={{ fontSize: "20px", fontWeight: 700, color: accent, fontFamily: "'Playfair Display', serif" }}>{completedCount}/{quizzes.length}</span>
              <span style={{ fontSize: "8px", color: "#9B9285" }}>tests</span>
            </div>
          </div>
          <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Votre profil relationnel" }} />
          <p style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5, marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: `Score moyen : <strong style="color:${accent}">${Math.round(avgScore)}%</strong>. Compl&eacute;tez tous les tests pour am&eacute;liorer la qualit&eacute; de vos matchs.` }} />
        </div>
      </div>

      {/* Quiz list */}
      <div className="px-4 space-y-3">
        {quizzes.map((quiz, i) => (
          <motion.div key={quiz.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => setActiveQuiz(quiz.id)}
            className="rounded-2xl p-4 cursor-pointer transition-all hover:shadow-sm" style={{ backgroundColor: "#FFF", border: `1px solid ${quiz.completed ? `${quiz.color}30` : "#E8E2D8"}` }}>
            <div className="flex items-start gap-3">
              <div className="rounded-xl w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${quiz.color}10` }}>
                <quiz.icon size={20} color={quiz.color} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: quiz.title }} />
                  {quiz.completed && <CheckCircle2 size={14} color="#22C55E" />}
                </div>
                <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: quiz.desc }} />
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <Zap size={10} color="#C4BEB4" />
                    <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{quiz.questions} questions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={10} color="#C4BEB4" />
                    <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{quiz.duration}</span>
                  </div>
                  {quiz.score && (
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: "9px", fontWeight: 600, backgroundColor: `${quiz.color}10`, color: quiz.color }}>{quiz.score}%</span>
                  )}
                </div>
              </div>
              <ChevronRight size={16} color="#C4BEB4" className="flex-shrink-0 mt-1" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info */}
      <div className="px-4 mt-5">
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
          <Brain size={20} color={gold} className="mb-2" />
          <h4 style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Pourquoi ces tests ?" }} />
          <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6, marginTop: "4px" }} dangerouslySetInnerHTML={{ __html: "Nos questionnaires de personnalit&eacute; et de compatibilit&eacute; permettent d'enrichir votre profil relationnel et d'am&eacute;liorer la qualit&eacute; des mises en relation. Ils vous aident aussi &agrave; mieux comprendre vos propres attentes et &agrave; identifier plus t&ocirc;t les points de convergence avec d'autres membres." }} />
        </div>
      </div>
    </div>
  );
}
