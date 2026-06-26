import { BookOpen, Headphones, Layers, MessageSquare, BarChart3 } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function HistoiresReelles() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Récits" }, { label: "Histoires inspirées du réel" }]}
      badge="Récits · Inspirés du réel"
      title="Histoires inspirées du réel"
      subtitle="Des récits fictifs construits à partir de situations que beaucoup vivent au quotidien."
      intro="Pour sensibiliser, faire réfléchir et permettre aux lecteurs de tirer des enseignements sans exposer directement les personnes concernées. Chaque histoire propose des choix, des conséquences et un débat ouvert."
      heroImage={getAfricanImage("lifestyle", "histoires-hero")}
      accent="#B86B5A"
      features={[
        { icon: BookOpen, title: "Lecture", desc: "Lisez les histoires à votre rythme, hors ligne ou en ligne." },
        { icon: Headphones, title: "Écoute", desc: "Chaque histoire est aussi disponible en version audio." },
        { icon: Layers, title: "Plusieurs épisodes", desc: "Suivez des récits longs construits en saisons et épisodes." },
        { icon: MessageSquare, title: "Débat final", desc: "Discutez avec la communauté à la fin de chaque récit." },
        { icon: BarChart3, title: "Sondages interactifs", desc: "« Que feriez-vous à sa place ? » Votez et comparez." },
      ]}
      sections={[
        {
          title: "Histoires à découvrir",
          intro: "Quatre récits qui font écho à des réalités d'aujourd'hui.",
          cards: [
            { title: "Avant les noces", desc: "Une jeune femme victime de pressions avant son mariage.", image: getAfricanImage("lifestyle", "histoire-noces"), tag: "Mariage", to: "/histoires-inspirees" },
            { title: "Les fiançailles secrètes", desc: "Un homme qui cache ses difficultés financières avant les fiançailles.", image: getAfricanImage("lifestyle", "histoire-fiancailles"), tag: "Couple", to: "/histoires-inspirees" },
            { title: "Derrière l'écran", desc: "Une influenceuse confrontée aux réalités derrière les réseaux sociaux.", image: getAfricanImage("fashion", "histoire-influence"), tag: "Société", to: "/histoires-inspirees" },
            { title: "Quand la tradition divise", desc: "Une famille divisée à cause des traditions ancestrales.", image: getAfricanImage("lifestyle", "histoire-tradition"), tag: "Famille", to: "/histoires-inspirees" },
          ],
        },
      ]}
      ctaTitle="Une histoire à proposer ?"
      ctaDesc="Notre rédaction transforme vos suggestions en récits anonymisés pour faire avancer le débat."
      ctaLabel="Proposer une idée"
      ctaTo="/dites-votre-verite"
    />
  );
}
