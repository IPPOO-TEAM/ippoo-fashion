import { Compass, BookOpen, Lightbulb, Heart, TrendingUp, Users } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function VieFutureExemples() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Communauté" }, { label: "Votre vie future par des exemples" }]}
      badge="Inspiration · Choix de vie"
      title="Votre vie future par des exemples"
      subtitle="Prendre de meilleures décisions en s'inspirant d'expériences vécues."
      intro="Chaque histoire met en avant un choix décisif, ses conséquences et les enseignements à en tirer. Une bibliothèque vivante d'exemples pour éclairer vos propres carrefours."
      heroImage={getAfricanImage("lifestyle", "viefuture-hero")}
      accent="#8B5CF6"
      features={[
        { icon: Compass, title: "Cas concrets", desc: "Des situations réelles, anonymisées, racontées sans détour." },
        { icon: Lightbulb, title: "Leçons à retenir", desc: "Chaque récit se conclut par 3 enseignements clés." },
        { icon: Heart, title: "Décisions affectives", desc: "Amour, famille, vocations, ruptures de chemin." },
        { icon: TrendingUp, title: "Décisions de carrière", desc: "Entrepreneuriat, mobilité, prises de risques." },
        { icon: BookOpen, title: "Format court ou long", desc: "Lecture rapide ou plongée approfondie au choix." },
        { icon: Users, title: "Communauté", desc: "Échangez avec celles et ceux qui ont vécu un cas similaire." },
      ]}
      sections={[
        {
          title: "Exemples qui inspirent",
          cards: [
            { title: "« J'ai refusé un mariage forcé »", desc: "Marème, 24 ans, raconte le prix et la liberté retrouvée.", image: getAfricanImage("lifestyle", "ex-refus"), tag: "Liberté" },
            { title: "« J'ai choisi la personne que j'aimais »", desc: "Au-delà des conventions familiales, le choix du cœur.", image: getAfricanImage("lifestyle", "ex-amour"), tag: "Cœur" },
            { title: "« Nous avons commencé avec peu de moyens »", desc: "Un couple bâtisseur qui a tout construit ensemble.", image: getAfricanImage("lifestyle", "ex-debut"), tag: "Couple" },
            { title: "« Nous avons réussi grâce au dialogue »", desc: "Quand parler franchement sauve un mariage.", image: getAfricanImage("lifestyle", "ex-dialogue"), tag: "Dialogue" },
            { title: "« J'ai quitté mon CDI pour créer ma marque »", desc: "Le saut entrepreneurial expliqué étape par étape.", image: getAfricanImage("fashion", "ex-entrepreneur"), tag: "Carrière" },
            { title: "« J'ai pardonné une infidélité »", desc: "Le pardon, le travail sur soi, la reconstruction.", image: getAfricanImage("lifestyle", "ex-pardon"), tag: "Reconstruction" },
          ],
        },
      ]}
      ctaTitle="Témoignez à votre tour"
      ctaDesc="Votre exemple peut inspirer des centaines de personnes à oser leurs propres décisions."
      ctaLabel="Partager mon parcours"
      ctaTo="/dites-votre-verite"
    />
  );
}
