import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, HelpCircle, Search, ChevronDown, ChevronRight, MessageCircle, Mail, Phone, BookOpen, User, Heart, CreditCard, Shield, Flag } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const faqCategories = [
  { icon: User, title: "Compte & Profil", color: accent, questions: [
    { q: "Comment créer un compte ?", a: "Rendez-vous sur la page d'inscription, remplissez le formulaire en 4 étapes (identité, profil, préférences, photos) et validez. Un email de confirmation vous sera envoyé." },
    { q: "Comment compléter mon profil ?", a: "Accédez à 'Mon Profil' depuis le menu. Ajoutez une bio, vos centres d'intérêt, votre profession, vos valeurs et au moins 2 photos. Plus votre profil est complet, meilleures seront vos suggestions." },
    { q: "Comment faire vérifier mon profil ?", a: "Rendez-vous dans les paramètres de votre profil et cliquez sur 'Vérification'. Suivez les instructions pour soumettre une photo de vérification et un document d'identité." },
    { q: "Comment récupérer mon mot de passe ?", a: "Sur la page de connexion, cliquez sur 'Mot de passe oublié'. Entrez votre email et suivez les instructions reçues par email." },
  ]},
  { icon: Heart, title: "Matching & Rencontre", color: gold, questions: [
    { q: "Comment fonctionne le matching ?", a: "Notre algorithme analyse votre personnalité, vos valeurs, vos centres d'intérêt et votre mode de vie pour vous proposer des profils compatibles. Le pourcentage de compatibilité reflète ces affinités." },
    { q: "Qu'est-ce qu'un Super Like ?", a: "Un Super Like est un signal fort qui montre à l'autre que vous êtes particulièrement intéressé(e). Vous en recevez 1 par jour en gratuit, 5 par jour en Premium." },
    { q: "Comment améliorer mes chances de match ?", a: "Complétez votre profil à 100%, ajoutez des photos variées et de qualité, remplissez les questionnaires d'affinités et soyez actif régulièrement." },
  ]},
  { icon: CreditCard, title: "Abonnement & Paiement", color: "#7C3AED", questions: [
    { q: "Quelles sont les offres disponibles ?", a: "IPPOO propose une offre gratuite et deux formules Premium : Or (4 990 FCFA/mois) et Diamant (9 990 FCFA/mois). Chaque formule offre des fonctionnalités croissantes." },
    { q: "Comment payer ?", a: "Nous acceptons les paiements par carte bancaire, Mobile Money (Orange Money, MTN, Wave) et PayPal. Les paiements sont sécurisés et chiffrés." },
    { q: "Comment annuler mon abonnement ?", a: "Accédez à Paramètres > Abonnement. Vous pouvez annuler à tout moment. L'accès Premium reste actif jusqu'à la fin de la période payée." },
  ]},
  { icon: Shield, title: "Sécurité & Signalement", color: "#22C55E", questions: [
    { q: "Comment signaler un profil ?", a: "Sur le profil concerné, appuyez sur les trois points, puis 'Signaler'. Sélectionnez le motif et ajoutez des détails si nécessaire. Notre équipe traite chaque signalement sous 24h." },
    { q: "Comment bloquer quelqu'un ?", a: "Sur le profil ou dans la conversation, appuyez sur 'Bloquer'. La personne ne pourra plus vous voir, vous contacter ou interagir avec votre profil." },
    { q: "Mes données sont-elles protégées ?", a: "Oui. Toutes les données sont chiffrées, stockées sur des serveurs sécurisés et ne sont jamais revendues à des tiers." },
  ]},
];

export function RencontreAide() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [openCat, setOpenCat] = React.useState<number | null>(0);
  const [openQ, setOpenQ] = React.useState<string | null>(null);

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Aide & Support</h2>
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Questions fréquentes et assistance" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Search */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ border: "1px solid #E8E2D8", backgroundColor: "#FFF" }}>
          <Search size={16} color="#C4BEB4" />
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Rechercher une question..." className="flex-1 outline-none bg-transparent" style={{ fontSize: "12px" }} />
        </div>
      </div>

      {/* Quick links */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: BookOpen, label: "Guide de démarrage", color: accent },
            { icon: Flag, label: "Signaler", color: "#EF4444" },
            { icon: MessageCircle, label: "Contacter le support", color: "#3B82F6" },
          ].map((link, i) => (
            <button key={i} className="rounded-xl p-3 text-center" style={{ backgroundColor: `${link.color}08`, border: `1px solid ${link.color}15` }}>
              <link.icon size={18} color={link.color} className="mx-auto mb-1" />
              <span style={{ fontSize: "9px", color: link.color, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: link.label }} />
            </button>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="px-4 pb-5">
        <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Foire aux questions" }} />
        <div className="space-y-3">
          {faqCategories.map((cat, ci) => (
            <div key={ci} className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFF", border: "1px solid #E8E2D8" }}>
              <button onClick={() => setOpenCat(openCat === ci ? null : ci)} className="w-full flex items-center gap-3 px-4 py-3.5">
                <div className="rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${cat.color}10` }}>
                  <cat.icon size={16} color={cat.color} />
                </div>
                <span className="flex-1 text-left" style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: cat.title }} />
                <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{cat.questions.length}</span>
                <ChevronDown size={14} color="#C4BEB4" className="transition-transform" style={{ transform: openCat === ci ? "rotate(180deg)" : "none" }} />
              </button>
              {openCat === ci && (
                <div className="px-4 pb-3 space-y-1">
                  {cat.questions.filter(q => !searchQuery || q.q.toLowerCase().includes(searchQuery.toLowerCase()) || q.a.toLowerCase().includes(searchQuery.toLowerCase())).map((faq, qi) => {
                    const key = `${ci}-${qi}`;
                    return (
                      <div key={qi} className="rounded-xl overflow-hidden" style={{ backgroundColor: openQ === key ? "#FAF8F5" : "transparent" }}>
                        <button onClick={() => setOpenQ(openQ === key ? null : key)} className="w-full flex items-center gap-2 px-3 py-2.5 text-left">
                          <HelpCircle size={12} color={openQ === key ? cat.color : "#C4BEB4"} className="flex-shrink-0" />
                          <span className="flex-1" style={{ fontSize: "11px", color: "#1A1A1A", fontWeight: openQ === key ? 600 : 400 }} dangerouslySetInnerHTML={{ __html: faq.q }} />
                          <ChevronDown size={12} color="#C4BEB4" style={{ transform: openQ === key ? "rotate(180deg)" : "none" }} />
                        </button>
                        {openQ === key && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-3 pb-3">
                            <p style={{ fontSize: "11px", color: "#6B6355", lineHeight: 1.6, paddingLeft: "20px" }} dangerouslySetInnerHTML={{ __html: faq.a }} />
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="px-4">
        <div className="rounded-2xl p-5 text-center" style={{ background: `linear-gradient(135deg, ${accent}06, ${gold}06)`, border: `1px solid ${accent}12` }}>
          <MessageCircle size={28} color={accent} className="mx-auto mb-2" />
          <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600, marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: "Besoin d'aide supplémentaire ?" }} />
          <p style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5, marginBottom: "12px" }} dangerouslySetInnerHTML={{ __html: "Notre équipe de support est disponible du lundi au samedi, de 8h à 20h." }} />
          <div className="flex gap-2 justify-center">
            <button className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ backgroundColor: accent, fontSize: "11px", fontWeight: 600, color: "#FFF" }}>
              <MessageCircle size={12} />
              Chat en ligne
            </button>
            <button className="rounded-full px-4 py-2 flex items-center gap-1.5" style={{ fontSize: "11px", fontWeight: 600, color: accent, border: `1px solid ${accent}` }}>
              <Mail size={12} />
              Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
