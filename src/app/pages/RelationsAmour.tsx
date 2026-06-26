import { Heart, Users, Smile, MessageCircle, AlertTriangle, ShieldCheck } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function RelationsAmour() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Couple & relations" }, { label: "Relations & vie amoureuse" }]}
      badge="Couple · Relations"
      title="Relations & vie amoureuse"
      subtitle="Toutes les formes de relations, sans tabou, dans le respect."
      intro="De l'amitié à la vie de couple, du flirt à la fidélité, de la séduction à la réconciliation - IPPOO FASHION informe, prévient les comportements à risque et promeut des relations saines, respectueuses et épanouissantes."
      heroImage={getAfricanImage("lifestyle", "relations-hero")}
      accent="#D4568A"
      features={[
        { icon: Heart, title: "Amour & couple", desc: "Construire et entretenir une relation à long terme." },
        { icon: Users, title: "Amitié & vie sociale", desc: "Le rôle des liens amicaux dans le bien-être." },
        { icon: Smile, title: "Séduction & flirt", desc: "L'art du début, dans la légèreté et le respect." },
        { icon: AlertTriangle, title: "Relations toxiques", desc: "Reconnaître les signaux, fixer des limites, partir." },
        { icon: MessageCircle, title: "Dialogue", desc: "Communication non violente, écoute active." },
        { icon: ShieldCheck, title: "Sexualité responsable", desc: "Consentement, protection, plaisir et santé." },
      ]}
      sections={[
        {
          title: "Sous-catégories",
          intro: "Choisissez le sujet qui vous parle aujourd'hui.",
          cards: [
            { title: "Coup d'un soir", desc: "Désir, consentement, protection.", image: getAfricanImage("lifestyle", "rel-coup"), tag: "Liberté" },
            { title: "Amitié", desc: "Liens forts qui durent et nourrissent.", image: getAfricanImage("lifestyle", "rel-amitie"), tag: "Lien" },
            { title: "Flirt", desc: "L'art subtil du début.", image: getAfricanImage("lifestyle", "rel-flirt"), tag: "Début" },
            { title: "Séduction", desc: "Sentir, choisir, affirmer son désir.", image: getAfricanImage("beauty", "rel-seduction"), tag: "Séduction" },
            { title: "Relation à distance", desc: "Distance géographique, proximité du cœur.", image: getAfricanImage("lifestyle", "rel-distance"), tag: "Distance" },
            { title: "Relation toxique", desc: "Reconnaître et sortir des dynamiques nuisibles.", image: getAfricanImage("lifestyle", "rel-toxique"), tag: "Alerte" },
            { title: "Fidélité", desc: "Construire la confiance au fil du temps.", image: getAfricanImage("lifestyle", "rel-fidelite"), tag: "Confiance" },
            { title: "Infidélité", desc: "Causes, conséquences, options.", image: getAfricanImage("lifestyle", "rel-infidelite"), tag: "Épreuve" },
            { title: "Rupture", desc: "Mettre fin avec respect, traverser la douleur.", image: getAfricanImage("lifestyle", "rel-rupture"), tag: "Fin" },
            { title: "Réconciliation", desc: "Quand et comment redonner une chance.", image: getAfricanImage("lifestyle", "rel-reconcil"), tag: "Pardon" },
            { title: "Vie de couple", desc: "Routine, surprise, sexualité, partage.", image: getAfricanImage("lifestyle", "rel-couple"), tag: "Quotidien" },
            { title: "Respect mutuel", desc: "Le socle invisible de toute relation saine.", image: getAfricanImage("lifestyle", "rel-respect"), tag: "Socle" },
          ],
        },
      ]}
      ctaTitle="Une question intime ?"
      ctaDesc="Échangez anonymement avec nos conseillers et conseillères formé·e·s."
      ctaLabel="Poser ma question"
      ctaTo="/conseil-personnalise"
    />
  );
}
