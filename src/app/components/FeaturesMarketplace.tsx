import React from "react";
import { Link } from "react-router";
import {
  Search, ShoppingCart, Users, Globe, MessageSquare, Lightbulb,
  Headphones, Truck, CreditCard, Heart, Shield, BarChart3,
  Megaphone, Zap, Gift, UserCheck, MapPin, Smartphone, ArrowRight,
  CheckCircle, ChevronDown, Sparkles, Package, HandCoins, Eye,
  Calendar, Star, Percent, Bell,
} from "lucide-react";

const featCategories = [
  {
    id: "acheteur",
    label: "Expérience Acheteur",
    color: "#D4523A",
    sections: [
      {
        icon: Search, title: "Navigation &amp; découverte", color: "#0066FF",
        features: [
          "Parcours par catégories et sous-catégories",
          "Recherche intelligente avec suggestions en temps réel",
          "Filtres avancés : prix, taille, état, style, localisation",
          "Recommandations personnalisées selon votre profil",
          "Produits similaires et tendances du moment",
        ],
      },
      {
        icon: ShoppingCart, title: "Achat &amp; commande", color: "#10B981",
        features: [
          "Ajout au panier avec sauvegarde automatique",
          "Achat direct (Buy Now) en un clic",
          "Commande personnalisée à un vendeur spécifique",
          "Appels à commande publics : plusieurs vendeurs proposent",
          "Négociation et discussion avant achat",
          "Suivi de commande en temps réel",
        ],
      },
      {
        icon: Users, title: "Achat groupé", color: "#D4568A",
        features: [
          "Création d'un achat groupé par tout utilisateur",
          "Invitation de participants (amis, communauté)",
          "Objectif de quantité ou de prix réduit",
          "Réduction automatique selon le nombre de participants",
          "Paiement individuel ou collectif",
          "Suivi de groupe et notifications",
        ],
      },
      {
        icon: Globe, title: "Achats internationaux (diaspora)", color: "#C9A84C",
        features: [
          "Commande depuis l'étranger (Europe, USA, etc.)",
          "Paiement international (cartes, solutions en ligne)",
          "Livraison vers l'Afrique (famille, proches) ou l'international",
          "Conversion automatique des devises",
          "Option &laquo; acheter pour quelqu'un &raquo;",
        ],
      },
      {
        icon: MessageSquare, title: "Communication &amp; interaction", color: "#9333EA",
        features: [
          "Messagerie acheteur &harr; vendeur intégrée",
          "Demande d'informations produit détaillées",
          "Négociation de prix en direct",
          "Partage de photos et détails supplémentaires",
        ],
      },
      {
        icon: Lightbulb, title: "Guidage &amp; assistance intelligente", color: "#F97316",
        features: [
          "Recommandations basées sur le profil et préférences",
          "Assistant de style : aide au choix tenue / look",
          "Suggestions selon événement (mariage, sport, quotidien)",
          "Parcours guidé : &laquo; Je cherche une tenue pour… &raquo;",
        ],
      },
      {
        icon: Headphones, title: "Assistance &amp; accompagnement", color: "#B86B5A",
        features: [
          "Chat support en ligne",
          "Personal shopper dédié",
          "Aide en boutique / point relais",
          "Accompagnement choix et essayage",
          "Prise de rendez-vous",
        ],
      },
    ],
  },
  {
    id: "logistique",
    label: "Logistique &amp; Paiement",
    color: "#0FCC8A",
    sections: [
      {
        icon: Truck, title: "Livraison &amp; logistique", color: "#0066FF",
        features: [
          "Choix du mode de livraison",
          "Livraison locale et internationale",
          "Suivi en temps réel avec notifications",
          "Livraison groupée : coûts optimisés pour achats groupés",
        ],
      },
      {
        icon: CreditCard, title: "Paiement", color: "#10B981",
        features: [
          "Mobile Money (Orange Money, MTN, Wave…)",
          "Carte bancaire (Visa, Mastercard)",
          "Paiement international sécurisé",
          "Paiement à la livraison (optionnel)",
          "Paiement fractionné (si applicable)",
        ],
      },
      {
        icon: Heart, title: "Expérience utilisateur", color: "#D4568A",
        features: [
          "Favoris (wishlist) illimités",
          "Historique complet des achats",
          "Alertes : baisse de prix, disponibilité",
          "Notifications personnalisées",
        ],
      },
      {
        icon: Shield, title: "Confiance &amp; qualité", color: "#C9A84C",
        features: [
          "Avis et notes produits vérifiés",
          "Notation et badges vendeurs",
          "Vérification des vendeurs",
          "Gestion transparente des litiges",
        ],
      },
    ],
  },
  {
    id: "vendeur",
    label: "Côté Vendeur",
    color: "#E8A830",
    sections: [
      {
        icon: BarChart3, title: "Gestion &amp; outils vendeur", color: "#0066FF",
        features: [
          "Publication de produits simplifiée",
          "Réponse aux appels à commande",
          "Gestion complète des commandes",
          "Communication directe avec les clients",
          "Tableau de bord et statistiques de ventes",
        ],
      },
      {
        icon: Megaphone, title: "Marketing &amp; engagement", color: "#D4568A",
        features: [
          "Promotions et réductions personnalisées",
          "Offres spéciales : achat groupé, packs",
          "Mise en avant produits et vendeurs",
          "Campagnes ciblées par segment client",
          "Programme de fidélité intégré",
        ],
      },
    ],
  },
];

export function FeaturesMarketplace() {
  const [activeTab, setActiveTab] = React.useState("acheteur");
  const activeCat = featCategories.find(c => c.id === activeTab) || featCategories[0];

  return (
    <>
      {/* Section Fonctionnalités */}
      <section className="bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="text-center mb-10">
            <span className="text-[#D4523A] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Plateforme</span>
            <h2 className="m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 34px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Fonctionnalités IPPOO Marketplace" }} />
            </h2>
            <p className="text-[#6B6355] max-w-xl mx-auto m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              <span dangerouslySetInnerHTML={{ __html: "Une expérience d'achat complète conçue pour la mode africaine : de la découverte au paiement, de l'achat groupé à la livraison internationale." }} />
            </p>
          </div>

          {/* Onglets */}
          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {featCategories.map((c) => (
              <button key={c.id} onClick={() => setActiveTab(c.id)}
                className={`px-5 py-2.5 border transition-all ${activeTab === c.id ? "text-white border-transparent" : "text-[#6B6355] border-black/10 bg-white hover:border-black/25"}`}
                style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.04em", ...(activeTab === c.id ? { backgroundColor: c.color } : {}) }}
                dangerouslySetInnerHTML={{ __html: c.label }}
              />
            ))}
          </div>

          {/* Grille de fonctionnalités */}
          <div key={activeTab}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeCat.sections.map((s, i) => (
                <div key={i}
                  className="bg-white border border-black/6 p-5 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center shrink-0" style={{ backgroundColor: s.color + "12" }}>
                      <s.icon size={20} style={{ color: s.color }} />
                    </div>
                    <h4 className="m-0 text-[#1A1A1A] group-hover:text-[#D4523A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: s.title }} />
                  </div>
                  <ul className="m-0 pl-0 space-y-2 list-none">
                    {s.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                        <CheckCircle size={13} className="shrink-0 mt-0.5" style={{ color: s.color }} />
                        <span dangerouslySetInnerHTML={{ __html: f }} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Stratégies Marketing */}
      <section className="bg-white border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-[2px] bg-[#E63F78]" />
            <div>
              <span className="text-[#E63F78] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Marketing</span>
              <h2 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Stratégies d'engagement &amp; croissance" }} />
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { icon: Percent, title: "Promotions flash", desc: "Réductions limitées dans le temps pour créer l'urgence et booster les conversions.", color: "#EF4444" },
              { icon: Gift, title: "Packs &amp; offres groupées", desc: "Bundles produits avec réduction automatique. Plus on achète ensemble, plus on économise.", color: "#10B981" },
              { icon: Star, title: "Mise en avant premium", desc: "Produits et vendeurs sponsorisés en haut des résultats et sur la page d'accueil.", color: "#C9A84C" },
              { icon: Megaphone, title: "Campagnes ciblées", desc: "Ciblage par localisation, style, budget et historique d'achat pour maximiser la pertinence.", color: "#0066FF" },
              { icon: Bell, title: "Alertes personnalisées", desc: "Notifications push pour les baisses de prix, nouveautés et retours en stock.", color: "#9333EA" },
              { icon: UserCheck, title: "Programme fidélité", desc: "Points IPPOO cumulés à chaque achat, convertibles en réductions sur la plateforme.", color: "#D4568A" },
              { icon: Eye, title: "Social commerce", desc: "Partage de looks et favoris sur les réseaux. Chaque partage génère du trafic organique.", color: "#F97316" },
              { icon: Calendar, title: "Événements saisonniers", desc: "Campagnes Taïba, Ramadan, Noël, rentrée : contenus et offres adaptés au calendrier africain.", color: "#B86B5A" },
            ].map((s, i) => (
              <div key={i}
                className="border border-black/6 p-5 hover:shadow-md transition-all group bg-[#FAFAF8]">
                <div className="w-10 h-10 flex items-center justify-center mb-4" style={{ backgroundColor: s.color + "12" }}>
                  <s.icon size={20} style={{ color: s.color }} />
                </div>
                <h4 className="m-0 mb-2 text-[#1A1A1A] group-hover:text-[#D4523A] transition-colors" style={{ fontSize: "14px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: s.title }} />
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: s.desc }} />
              </div>
            ))}
          </div>

          {/* Résumé chiffré */}
          <div className="bg-[#1A1A1A] p-6 lg:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { value: "50+", label: "Fonctionnalités", icon: Zap },
                { value: "13", label: "Modules", icon: Package },
                { value: "5", label: "Moyens de paiement", icon: CreditCard },
                { value: "24/7", label: "Assistance", icon: Headphones },
              ].map((s, i) => (
                <div key={i}>
                  <s.icon size={20} className="text-[#E8A830] mx-auto mb-2" />
                  <div className="text-[#E8A830]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", lineHeight: 1 }}>{s.value}</div>
                  <div className="text-white/40 mt-1 uppercase tracking-wider" style={{ fontSize: "9px" }} dangerouslySetInnerHTML={{ __html: s.label }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}