import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Heart, User, Mail, Lock, MapPin, Calendar, Camera, ChevronRight, Eye, EyeOff, CheckCircle2, ArrowRight } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const steps = [
  { id: 1, title: "Identit&eacute;", desc: "Informations de base" },
  { id: 2, title: "Profil", desc: "Pr&eacute;sentez-vous" },
  { id: 3, title: "Pr&eacute;f&eacute;rences", desc: "Vos attentes" },
  { id: 4, title: "Photos", desc: "Montrez-vous" },
];

const interests = [
  "Mode", "Cuisine", "Voyages", "Musique", "Art", "Lecture", "Sport", "Cin&eacute;ma",
  "Danse", "Yoga", "Photographie", "Nature", "Tech", "Business", "Spiritualit&eacute;",
  "Th&eacute;&acirc;tre", "D&eacute;veloppement personnel", "Design", "Gastronomie", "Po&eacute;sie"
];

const lifestyleOptions = [
  { label: "Relation s&eacute;rieuse", selected: true },
  { label: "D&eacute;couvrir", selected: false },
  { label: "Amiti&eacute;", selected: false },
  { label: "Coup de c&oelig;ur", selected: false },
];

export function RencontreInscription() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [showPassword, setShowPassword] = React.useState(false);
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>(["Mode", "Voyages"]);
  const [selectedGoal, setSelectedGoal] = React.useState("Relation s&eacute;rieuse");
  const [form, setForm] = React.useState({
    firstName: "", lastName: "", email: "", password: "", birthDate: "",
    gender: "", city: "", country: "", bio: "", profession: "",
  });

  const toggleInterest = (i: string) => {
    setSelectedInterests(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const nextStep = () => { if (currentStep < 4) setCurrentStep(currentStep + 1); };
  const prevStep = () => { if (currentStep > 1) setCurrentStep(currentStep - 1); };

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => currentStep > 1 ? prevStep() : navigate(-1)}>
          <ArrowLeft size={20} color="#1A1A1A" />
        </button>
        <div className="flex-1">
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Inscription</h2>
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: `&Eacute;tape ${currentStep} sur 4` }} />
        </div>
        <div className="flex items-center gap-1">
          <Heart size={14} color={accent} fill={accent} />
          <span style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>IPPOO</span>
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Progress */}
      <div className="px-4 py-4">
        <div className="flex gap-2">
          {steps.map((s) => (
            <div key={s.id} className="flex-1">
              <div className="rounded-full overflow-hidden mb-1.5" style={{ height: "4px", backgroundColor: "#F0EBE4" }}>
                <motion.div
                  animate={{ width: s.id <= currentStep ? "100%" : "0%" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: s.id <= currentStep ? accent : "#F0EBE4" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span style={{ fontSize: "8px", color: s.id <= currentStep ? accent : "#C4BEB4", fontWeight: s.id === currentStep ? 700 : 400 }} dangerouslySetInnerHTML={{ __html: s.title }} />
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Identity */}
      {currentStep === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4">
          <h3 className="mb-1" style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Cr&eacute;ez votre compte" }} />
          <p className="mb-5" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Commencez par renseigner vos informations essentielles. Ces donn&eacute;es restent confidentielles." }} />

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;nom" }} />
                <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <User size={14} color="#C4BEB4" />
                  <input type="text" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} placeholder="Aminata" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Nom</label>
                <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <User size={14} color="#C4BEB4" />
                  <input type="text" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} placeholder="Diallo" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
                </div>
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Email</label>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <Mail size={14} color="#C4BEB4" />
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="aminata@exemple.com" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Mot de passe</label>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <Lock size={14} color="#C4BEB4" />
                <input type={showPassword ? "text" : "password"} value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="8 caract&egrave;res minimum" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
                <button onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={14} color="#C4BEB4" /> : <Eye size={14} color="#C4BEB4" />}
                </button>
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }} dangerouslySetInnerHTML={{ __html: "Date de naissance" }} />
              <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <Calendar size={14} color="#C4BEB4" />
                <input type="date" value={form.birthDate} onChange={e => setForm({...form, birthDate: e.target.value})} className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px", color: form.birthDate ? "#1A1A1A" : "#C4BEB4" }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Genre</label>
              <div className="flex gap-2">
                {["Femme", "Homme", "Autre"].map(g => (
                  <button key={g} onClick={() => setForm({...form, gender: g})} className="flex-1 rounded-xl py-2.5 text-center transition-all" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: form.gender === g ? accent : "#FFF", color: form.gender === g ? "#FFF" : "#6B6355", border: `1px solid ${form.gender === g ? accent : "#E8E2D8"}` }}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Ville</label>
                <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <MapPin size={14} color="#C4BEB4" />
                  <input type="text" value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder="Abidjan" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Pays</label>
                <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <input type="text" value={form.country} onChange={e => setForm({...form, country: e.target.value})} placeholder="C&ocirc;te d'Ivoire" className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 2: Profile */}
      {currentStep === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4">
          <h3 className="mb-1" style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;sentez-vous" }} />
          <p className="mb-5" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Votre profil est votre identit&eacute; relationnelle. Plus il est riche, meilleures seront vos suggestions." }} />

          <div className="space-y-4">
            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }}>Profession</label>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                <input type="text" value={form.profession} onChange={e => setForm({...form, profession: e.target.value})} placeholder="Ex: Styliste, Architecte, M&eacute;decin..." className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "4px", display: "block" }} dangerouslySetInnerHTML={{ __html: "Bio &mdash; Pr&eacute;sentation personnelle" }} />
              <textarea
                value={form.bio} onChange={e => setForm({...form, bio: e.target.value})}
                placeholder="Parlez de vous, de vos passions, de votre vision de la vie et de ce que vous recherchez..."
                className="w-full rounded-xl px-3 py-2.5 outline-none resize-none"
                style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF", fontSize: "12px", minHeight: "100px", lineHeight: 1.6 }}
              />
              <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{form.bio.length}/500</span>
            </div>

            <div>
              <label style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600, marginBottom: "8px", display: "block" }} dangerouslySetInnerHTML={{ __html: "Centres d'int&eacute;r&ecirc;t (s&eacute;lectionnez au moins 3)" }} />
              <div className="flex flex-wrap gap-2">
                {interests.map(i => (
                  <button key={i} onClick={() => toggleInterest(i)} className="rounded-full px-3 py-1.5 transition-all" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: selectedInterests.includes(i) ? `${accent}12` : "#FFF", color: selectedInterests.includes(i) ? accent : "#6B6355", border: `1px solid ${selectedInterests.includes(i) ? accent : "#E8E2D8"}` }} dangerouslySetInnerHTML={{ __html: i }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 3: Preferences */}
      {currentStep === 3 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4">
          <h3 className="mb-1" style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Vos pr&eacute;f&eacute;rences relationnelles" }} />
          <p className="mb-5" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Ces informations nous aident &agrave; vous proposer des profils qui correspondent &agrave; vos attentes." }} />

          <div className="space-y-4">
            <div>
              <label className="mb-2 block" style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Je recherche" }} />
              <div className="space-y-2">
                {lifestyleOptions.map(opt => (
                  <button key={opt.label} onClick={() => setSelectedGoal(opt.label)} className="w-full rounded-xl px-4 py-3 text-left flex items-center justify-between transition-all" style={{ backgroundColor: selectedGoal === opt.label ? `${accent}06` : "#FFF", border: `1px solid ${selectedGoal === opt.label ? accent : "#E8E2D8"}` }}>
                    <span style={{ fontSize: "12px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: opt.label }} />
                    {selectedGoal === opt.label && <CheckCircle2 size={16} color={accent} />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block" style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Tranche d'&acirc;ge recherch&eacute;e" }} />
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <input type="number" placeholder="22" className="w-full outline-none bg-transparent text-center" style={{ fontSize: "12px" }} />
                </div>
                <span style={{ fontSize: "12px", color: "#9B9285" }}>&agrave;</span>
                <div className="flex-1 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
                  <input type="number" placeholder="38" className="w-full outline-none bg-transparent text-center" style={{ fontSize: "12px" }} />
                </div>
                <span style={{ fontSize: "12px", color: "#9B9285" }}>ans</span>
              </div>
            </div>

            <div>
              <label className="mb-2 block" style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Localisation pr&eacute;f&eacute;r&eacute;e" }} />
              <div className="flex gap-2 flex-wrap">
                {["Ma ville", "Mon pays", "Afrique de l'Ouest", "Toute l'Afrique", "International"].map(l => (
                  <button key={l} className="rounded-full px-3 py-1.5" style={{ fontSize: "11px", backgroundColor: "#FFF", color: "#6B6355", border: "1px solid #E8E2D8" }} dangerouslySetInnerHTML={{ __html: l }} />
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block" style={{ fontSize: "11px", color: "#6B6355", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "Valeurs importantes pour vous" }} />
              <div className="flex flex-wrap gap-2">
                {["Famille", "Foi", "Ambition", "Libert&eacute;", "Respect", "Loyaut&eacute;", "Humour", "Culture", "Ind&eacute;pendance", "G&eacute;n&eacute;rosit&eacute;"].map(v => (
                  <button key={v} className="rounded-full px-3 py-1.5" style={{ fontSize: "10px", backgroundColor: "#FFF", color: "#6B6355", border: "1px solid #E8E2D8" }} dangerouslySetInnerHTML={{ __html: v }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 4: Photos */}
      {currentStep === 4 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4">
          <h3 className="mb-1" style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Ajoutez vos photos" }} />
          <p className="mb-5" style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Ajoutez au moins 2 photos. Privil&eacute;giez des photos lumineuses, bien cadr&eacute;es et valorisantes." }} />

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[0,1,2,3,4,5].map(i => (
              <div key={i} className="rounded-2xl flex items-center justify-center cursor-pointer transition-all hover:scale-105" style={{ aspectRatio: "3/4", backgroundColor: "#FAF8F5", border: `2px dashed ${i === 0 ? accent : "#E8E2D8"}` }}>
                <div className="text-center">
                  <Camera size={24} color={i === 0 ? accent : "#D4D0CA"} className="mx-auto mb-1" />
                  <span style={{ fontSize: "9px", color: i === 0 ? accent : "#C4BEB4" }}>{i === 0 ? "Principale" : `Photo ${i + 1}`}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tips */}
          <div className="rounded-2xl p-4 mb-5" style={{ backgroundColor: `${gold}06`, border: `1px solid ${gold}20` }}>
            <h4 className="mb-2" style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: "&#x1F4A1; Conseils pour de bonnes photos" }} />
            <div className="space-y-1.5">
              {[
                "Utilisez la lumi&egrave;re naturelle",
                "Montrez votre visage clairement",
                "Souriez naturellement",
                "Variez les cadrages (portrait, mi-corps, activit&eacute;)",
                "&Eacute;vitez les filtres excessifs",
              ].map((tip, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 size={10} color={gold} />
                  <span style={{ fontSize: "10px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: tip }} />
                </div>
              ))}
            </div>
          </div>

          {/* Complete */}
          <div className="text-center">
            <button onClick={() => navigate("/rencontre")} className="rounded-full px-8 py-3 text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, fontSize: "13px", fontWeight: 700 }}>
              <span dangerouslySetInnerHTML={{ __html: "Finaliser mon inscription &#x2764;&#xFE0F;" }} />
            </button>
            <p className="mt-2" style={{ fontSize: "9px", color: "#C4BEB4" }} dangerouslySetInnerHTML={{ __html: "En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialit&eacute;." }} />
          </div>
        </motion.div>
      )}

      {/* Nav buttons (steps 1-3) */}
      {currentStep < 4 && (
        <div className="px-4 mt-6">
          <button onClick={nextStep} className="w-full rounded-full py-3 text-white flex items-center justify-center gap-2" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 700 }}>
            Continuer <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Login link */}
      <div className="px-4 mt-4 text-center">
        <p style={{ fontSize: "11px", color: "#9B9285" }}>
          <span dangerouslySetInnerHTML={{ __html: "D&eacute;j&agrave; membre ? " }} />
          <button onClick={() => navigate("/rencontre/connexion")} style={{ color: accent, fontWeight: 600 }}>Se connecter</button>
        </p>
      </div>
    </div>
  );
}
