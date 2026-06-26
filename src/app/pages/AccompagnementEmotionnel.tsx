import { Heart, Headphones, BookOpen, Activity, Phone, ShieldCheck } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function AccompagnementEmotionnel() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Bien-être" }, { label: "Accompagnement émotionnel" }]}
      badge="Bien-être · Soutien"
      title="Accompagnement émotionnel"
      subtitle="La mode et les relations influencent notre bien-être. Nous vous accompagnons avec bienveillance."
      intro="Déception amoureuse, divorce, rupture, rejet, harcèlement, manque de confiance, solitude, pression familiale… IPPOO FASHION propose conseils, contenus et exercices pour avancer. Notre plateforme ne remplace pas un psychologue, mais oriente vers des professionnels et associations lorsque c'est nécessaire."
      heroImage={getAfricanImage("beauty", "accompagnement-hero")}
      accent="#10B981"
      features={[
        { icon: Heart, title: "Conseils personnalisés", desc: "Des contenus adaptés à votre situation et à votre rythme." },
        { icon: Headphones, title: "Podcasts de motivation", desc: "Voix bienveillantes, méditations guidées, paroles d'experts." },
        { icon: BookOpen, title: "Articles thérapeutiques", desc: "Comprendre vos émotions et nourrir votre estime de soi." },
        { icon: Activity, title: "Exercices pratiques", desc: "Routines simples pour cultiver le bien-être au quotidien." },
        { icon: Phone, title: "Répertoire de professionnels", desc: "Psychologues, coachs, médiateurs vérifiés par nos équipes." },
        { icon: ShieldCheck, title: "Espace confidentiel", desc: "Vos échanges et démarches restent privés et sécurisés." },
      ]}
      sections={[
        {
          title: "Trouver de l'aide selon votre situation",
          cards: [
            { title: "Déception amoureuse", desc: "Comprendre, traverser, se reconstruire après un chagrin.", image: getAfricanImage("beauty", "acc-amour"), tag: "Cœur" },
            { title: "Divorce & rupture", desc: "Accompagnement juridique, émotionnel, parental.", image: getAfricanImage("lifestyle", "acc-rupture"), tag: "Transition" },
            { title: "Harcèlement", desc: "Identifier, protéger, porter plainte, se relever.", image: getAfricanImage("lifestyle", "acc-harcel"), tag: "Protection" },
            { title: "Manque de confiance", desc: "Estime de soi, image corporelle, affirmation.", image: getAfricanImage("beauty", "acc-confiance"), tag: "Estime" },
            { title: "Solitude", desc: "Reconnecter avec soi, créer des liens authentiques.", image: getAfricanImage("lifestyle", "acc-solitude"), tag: "Lien" },
            { title: "Pression familiale", desc: "Choix de couple, mariage, parentalité, fidélité aux traditions.", image: getAfricanImage("lifestyle", "acc-famille"), tag: "Famille" },
          ],
        },
      ]}
      ctaTitle="Vous n'êtes pas seul·e"
      ctaDesc="Nos équipes peuvent vous orienter vers un·e professionnel·le adapté·e dans les 24h."
      ctaLabel="Être recontacté·e"
      ctaTo="/conseil-personnalise"
    />
  );
}
