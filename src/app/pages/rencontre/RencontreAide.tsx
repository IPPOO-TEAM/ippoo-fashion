import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ArrowLeft, HelpCircle, Search, ChevronDown, ChevronRight, MessageCircle, Mail, Phone, BookOpen, User, Heart, CreditCard, Shield, Flag } from "lucide-react";
import { accent, gold, kenteStripe } from "./rencontreData";

const faqCategories = [
  { icon: User, title: "Compte & Profil", color: accent, questions: [
    { q: "Comment cr&eacute;er un compte ?", a: "Rendez-vous sur la page d'inscription, remplissez le formulaire en 4 &eacute;tapes (identit&eacute;, profil, pr&eacute;f&eacute;rences, photos) et validez. Un email de confirmation vous sera envoy&eacute;." },
    { q: "Comment compl&eacute;ter mon profil ?", a: "Acc&eacute;dez &agrave; 'Mon Profil' depuis le menu. Ajoutez une bio, vos centres d'int&eacute;r&ecirc;t, votre profession, vos valeurs et au moins 2 photos. Plus votre profil est complet, meilleures seront vos suggestions." },
    { q: "Comment faire v&eacute;rifier mon profil ?", a: "Rendez-vous dans les param&egrave;tres de votre profil et cliquez sur 'V&eacute;rification'. Suivez les instructions pour soumettre une photo de v&eacute;rification et un document d'identit&eacute;." },
    { q: "Comment r&eacute;cup&eacute;rer mon mot de passe ?", a: "Sur la page de connexion, cliquez sur 'Mot de passe oubli&eacute;'. Entrez votre email et suivez les instructions re&ccedil;ues par email." },
  ]},
  { icon: Heart, title: "Matching & Rencontre", color: gold, questions: [
    { q: "Comment fonctionne le matching ?", a: "Notre algorithme analyse votre personnalit&eacute;, vos valeurs, vos centres d'int&eacute;r&ecirc;t et votre mode de vie pour vous proposer des profils compatibles. Le pourcentage de compatibilit&eacute; refl&egrave;te ces affinit&eacute;s." },
    { q: "Qu'est-ce qu'un Super Like ?", a: "Un Super Like est un signal fort qui montre &agrave; l'autre que vous &ecirc;tes particuli&egrave;rement int&eacute;ress&eacute;(e). Vous en recevez 1 par jour en gratuit, 5 par jour en Premium." },
    { q: "Comment am&eacute;liorer mes chances de match ?", a: "Compl&eacute;tez votre profil &agrave; 100%, ajoutez des photos vari&eacute;es et de qualit&eacute;, remplissez les questionnaires d'affinit&eacute;s et soyez actif r&eacute;guli&egrave;rement." },
  ]},
  { icon: CreditCard, title: "Abonnement & Paiement", color: "#7C3AED", questions: [
    { q: "Quelles sont les offres disponibles ?", a: "IPPOO propose une offre gratuite et deux formules Premium : Or (4 990 FCFA/mois) et Diamant (9 990 FCFA/mois). Chaque formule offre des fonctionnalit&eacute;s croissantes." },
    { q: "Comment payer ?", a: "Nous acceptons les paiements par carte bancaire, Mobile Money (Orange Money, MTN, Wave) et PayPal. Les paiements sont s&eacute;curis&eacute;s et chiffr&eacute;s." },
    { q: "Comment annuler mon abonnement ?", a: "Acc&eacute;dez &agrave; Param&egrave;tres > Abonnement. Vous pouvez annuler &agrave; tout moment. L'acc&egrave;s Premium reste actif jusqu'&agrave; la fin de la p&eacute;riode pay&eacute;e." },
  ]},
  { icon: Shield, title: "S&eacute;curit&eacute; & Signalement", color: "#22C55E", questions: [
    { q: "Comment signaler un profil ?", a: "Sur le profil concern&eacute;, appuyez sur les trois points, puis 'Signaler'. S&eacute;lectionnez le motif et ajoutez des d&eacute;tails si n&eacute;cessaire. Notre &eacute;quipe traite chaque signalement sous 24h." },
    { q: "Comment bloquer quelqu'un ?", a: "Sur le profil ou dans la conversation, appuyez sur 'Bloquer'. La personne ne pourra plus vous voir, vous contacter ou interagir avec votre profil." },
    { q: "Mes donn&eacute;es sont-elles prot&eacute;g&eacute;es ?", a: "Oui. Toutes les donn&eacute;es sont chiffr&eacute;es, stock&eacute;es sur des serveurs s&eacute;curis&eacute;s et ne sont jamais revendues &agrave; des tiers." },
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
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Questions fr&eacute;quentes et assistance" }} />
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
            { icon: BookOpen, label: "Guide de d&eacute;marrage", color: accent },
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
          <h3 style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600, marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: "Besoin d'aide suppl&eacute;mentaire ?" }} />
          <p style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5, marginBottom: "12px" }} dangerouslySetInnerHTML={{ __html: "Notre &eacute;quipe de support est disponible du lundi au samedi, de 8h &agrave; 20h." }} />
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
