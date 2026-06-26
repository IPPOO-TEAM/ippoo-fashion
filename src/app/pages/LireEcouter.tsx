import { Headphones, BookOpen, Mic, Radio, Newspaper, Sparkles } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function LireEcouter() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Lire ou écouter" }]}
      badge="Format · Lecture & Audio"
      title="Lire ou écouter"
      subtitle="Tout le contenu de la plateforme est disponible en lecture ou en version audio."
      intro="Pour s'adapter à votre quotidien - au volant, en travaillant, en marchant ou simplement lové dans un fauteuil - choisissez le format qui vous convient le mieux. Chaque article, chaque témoignage, chaque conseil existe en deux versions."
      heroImage={getAfricanImage("lifestyle", "lireecouter-hero")}
      accent="#E8A830"
      features={[
        { icon: BookOpen, title: "Lecture confortable", desc: "Typographies pensées pour la lisibilité, mode sombre, taille ajustable." },
        { icon: Headphones, title: "Écoute mains libres", desc: "Lecteur audio persistant, vitesse de lecture variable." },
        { icon: Sparkles, title: "Voix naturelles", desc: "Synthèse vocale française & locale de qualité studio." },
        { icon: Mic, title: "Témoignages", desc: "Voix réelles ou anonymisées, témoignages bruts ou produits." },
        { icon: Radio, title: "Podcasts", desc: "Émissions thématiques, interviews, débats d'auditeurs." },
        { icon: Newspaper, title: "Actualités", desc: "Brèves quotidiennes en audio pour rester informé en 5 minutes." },
      ]}
      sections={[
        {
          title: "Vos contenus disponibles dans les deux formats",
          cards: [
            { title: "Témoignages", desc: "Récits réels racontés ou lus.", image: getAfricanImage("lifestyle", "lireecouter-temoign"), tag: "Communauté", to: "/dites-votre-verite" },
            { title: "Histoires", desc: "Récits fictifs sérialisés.", image: getAfricanImage("lifestyle", "lireecouter-histoires"), tag: "Récits", to: "/histoires-inspirees" },
            { title: "Conseils", desc: "Guides pratiques mode, beauté, couple.", image: getAfricanImage("beauty", "lireecouter-conseils"), tag: "Conseils", to: "/blog" },
            { title: "Interviews", desc: "Créateurs, leaders, voix qui inspirent.", image: getAfricanImage("fashion", "lireecouter-interview"), tag: "Voix", to: "/podcast" },
            { title: "Podcasts", desc: "Émissions IPPOO disponibles à la demande.", image: getAfricanImage("lifestyle", "lireecouter-podcast"), tag: "Audio", to: "/podcast" },
            { title: "Actualités", desc: "Brèves quotidiennes, mode et lifestyle.", image: getAfricanImage("fashion", "lireecouter-actu"), tag: "News", to: "/blog" },
          ],
        },
      ]}
      ctaTitle="Activer le mode écoute"
      ctaDesc="Continuez vos lectures avec le casque sur les oreilles - l'écoute reprend où vous l'avez laissée."
      ctaLabel="Découvrir nos podcasts"
      ctaTo="/podcast"
    />
  );
}
