import { Sparkles, Heart, Gift, Cake, Sun, Crown } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function CoteJubilatoire() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Côté jubilatoire" }]}
      badge="Inspiration · Joie"
      title="Côté jubilatoire"
      subtitle="Les moments heureux, les célébrations et les histoires qui donnent le sourire."
      intro="Une rubrique consacrée aux bonheurs simples et aux instants magiques : les plus belles unions, les plus belles tenues, les anniversaires inoubliables, les réussites personnelles et les vidéos qui mettent en joie."
      heroImage={getAfricanImage("lifestyle", "joie-hero")}
      accent="#E8A830"
      features={[
        { icon: Crown, title: "Plus beaux mariages", desc: "Cérémonies, robes, traditions, décors d'exception." },
        { icon: Heart, title: "Plus belles demandes", desc: "Mises en scène, surprises, déclarations bouleversantes." },
        { icon: Sparkles, title: "Plus belles tenues", desc: "Pièces remarquables des soirées, défilés et événements." },
        { icon: Gift, title: "Meilleures surprises", desc: "Quand l'amour, l'amitié ou la famille font éclater de joie." },
        { icon: Cake, title: "Anniversaires", desc: "Les fêtes les plus créatives et émouvantes." },
        { icon: Sun, title: "Réussites personnelles", desc: "Victoires intimes, professionnelles, sportives, créatives." },
      ]}
      sections={[
        {
          title: "Aujourd'hui dans la communauté",
          cards: [
            { title: "Le mariage royal de Lagos", desc: "3 jours, 7 tenues, 1 amour : retour en images sur l'événement.", image: getAfricanImage("lifestyle", "joie-mariage"), tag: "Mariage" },
            { title: "Demande sur la plage de Saly", desc: "Quand un orchestre surprend la future mariée au coucher du soleil.", image: getAfricanImage("lifestyle", "joie-demande"), tag: "Demande" },
            { title: "La robe de Bintou", desc: "Bazin teint à la main, 200h de broderie, larmes garanties.", image: getAfricanImage("fashion", "joie-robe"), tag: "Tenue" },
            { title: "Anniversaire surprise", desc: "Toute la famille mobilisée pour les 60 ans de Maman.", image: getAfricanImage("lifestyle", "joie-anniv"), tag: "Famille" },
            { title: "Diplôme arraché", desc: "Maman et étudiante, elle finit major de promotion.", image: getAfricanImage("lifestyle", "joie-diplome"), tag: "Réussite" },
            { title: "La vidéo qui fait sourire", desc: "Quand des inconnus dansent ensemble dans le métro de Dakar.", image: getAfricanImage("lifestyle", "joie-video"), tag: "Vidéo" },
          ],
        },
      ]}
      ctaTitle="Partagez votre bonheur"
      ctaDesc="Vos plus beaux moments peuvent illuminer la journée de toute la communauté."
      ctaLabel="Envoyer un moment de joie"
      ctaTo="/dites-votre-verite"
    />
  );
}
