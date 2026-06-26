import { Megaphone, ShoppingBag, Calendar, Briefcase, Sparkles, Radio } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function PublicitesSpots() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Publicités, spots & informations" }]}
      badge="Annonces · Spots"
      title="Publicités, spots & informations"
      subtitle="Les annonces importantes de la plateforme et les campagnes de nos partenaires."
      intro="Un espace dédié aux annonces officielles, aux promotions, aux campagnes de sensibilisation et aux contenus publicitaires de nos partenaires - sous forme de texte, image, vidéo ou podcast."
      heroImage={getAfricanImage("fashion", "spots-hero")}
      accent="#F97316"
      features={[
        { icon: Sparkles, title: "Nouveaux produits", desc: "Les dernières sorties créateurs et marketplace." },
        { icon: ShoppingBag, title: "Promotions", desc: "Offres exclusives, ventes flash, codes partenaires." },
        { icon: Calendar, title: "Défilés & événements", desc: "Calendriers, retransmissions et inscriptions." },
        { icon: Megaphone, title: "Lancements collections", desc: "Annonces officielles des marques et créateurs." },
        { icon: Briefcase, title: "Recrutements", desc: "Offres d'emploi, stages, missions freelance." },
        { icon: Radio, title: "Sensibilisation", desc: "Campagnes santé, éducation, droits des femmes." },
      ]}
      sections={[
        {
          title: "Annonces du moment",
          cards: [
            { title: "Black Week IPPOO", desc: "Jusqu'à -40% sur la marketplace pendant 7 jours.", image: getAfricanImage("fashion", "spot-blackweek"), tag: "Promo", to: "/promotions" },
            { title: "Casting créateurs", desc: "La nouvelle saison de découverte de talents s'ouvre.", image: getAfricanImage("fashion", "spot-casting"), tag: "Recrutement", to: "/espace-vendeur" },
            { title: "Fashion Week Dakar", desc: "Programme complet et retransmission en direct.", image: getAfricanImage("fashion", "spot-fwd"), tag: "Événement", to: "/evenements" },
            { title: "Maison Loza × IPPOO", desc: "Capsule éditions limitées, drop vendredi 18h.", image: getAfricanImage("fashion", "spot-loza"), tag: "Drop", to: "/marketplace" },
            { title: "Octobre Rose", desc: "Tous unis pour la prévention du cancer du sein.", image: getAfricanImage("lifestyle", "spot-rose"), tag: "Sensibilisation", to: "/mouvements" },
            { title: "Podcast invité", desc: "Aminata Sow nous parle de son parcours.", image: getAfricanImage("lifestyle", "spot-podcast"), tag: "Audio", to: "/podcast" },
          ],
        },
      ]}
      ctaTitle="Devenez partenaire"
      ctaDesc="Diffusez vos campagnes auprès de notre communauté engagée à travers l'Afrique."
      ctaLabel="Espace partenaires"
      ctaTo="/partenaires"
    />
  );
}
