import { Heart, Calendar, Users, MessageSquare, BookOpen, Wallet, Baby, Sparkles } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function UniversMariage() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Culture", to: "/cultures" }, { label: "Univers du mariage" }]}
      badge="Culture · Mariage"
      title="L'univers du mariage"
      subtitle="Accompagner les futurs mariés avant, pendant et après le grand jour."
      intro="L'une des rubriques les plus importantes d'IPPOO FASHION. Préparatifs, fiançailles, traditions, conseils des aînés, gestion du budget, vie de couple, parentalité - un parcours complet pour bâtir une union solide et célébrée."
      heroImage={getAfricanImage("lifestyle", "mariage-hero")}
      accent="#B86B5A"
      features={[
        { icon: Heart, title: "Avant le mariage", desc: "Fréquentations, fiançailles, discussions importantes, finances." },
        { icon: Calendar, title: "Préparatifs", desc: "Checklists, calendriers, prestataires, organisation pas à pas." },
        { icon: Users, title: "Influences", desc: "Comment amis, famille et réseaux pèsent sur vos décisions." },
        { icon: Sparkles, title: "Traditions ancestrales", desc: "Coutumes des communautés, sens et évolutions." },
        { icon: MessageSquare, title: "Conseils d'experts", desc: "Couples, parents, religieux et spécialistes du mariage." },
        { icon: BookOpen, title: "Les erreurs des autres", desc: "Apprendre des expériences vécues par d'autres couples." },
        { icon: Wallet, title: "Gestion du budget", desc: "Argent du couple, finances communes, projets partagés." },
        { icon: Baby, title: "Après le mariage", desc: "Communication, éducation des enfants, conflits, croissance." },
      ]}
      sections={[
        {
          title: "Avant le mariage",
          intro: "Bâtir des fondations solides avant de dire « oui ».",
          cards: [
            { title: "Les fréquentations", desc: "Discerner, comprendre, valider votre choix.", image: getAfricanImage("lifestyle", "mariage-freq"), tag: "Préparation" },
            { title: "Les fiançailles", desc: "Engagement officiel, rituels, attentes des familles.", image: getAfricanImage("lifestyle", "mariage-fiancailles"), tag: "Engagement" },
            { title: "Les préparatifs", desc: "Cérémonies, prestataires, calendrier des étapes.", image: getAfricanImage("lifestyle", "mariage-prep"), tag: "Organisation" },
            { title: "Les erreurs à éviter", desc: "Pièges fréquents identifiés par les couples.", image: getAfricanImage("lifestyle", "mariage-erreurs"), tag: "Conseils" },
            { title: "Discussions importantes", desc: "Enfants, finances, croyances, projets communs.", image: getAfricanImage("lifestyle", "mariage-discussions"), tag: "Dialogue" },
            { title: "Finances & familles", desc: "Budgets partagés et différences culturelles.", image: getAfricanImage("lifestyle", "mariage-finances"), tag: "Argent" },
          ],
        },
        {
          title: "Traditions & normes ancestrales",
          intro: "Les coutumes des différentes communautés africaines.",
          cards: [
            { title: "Mariages d'Afrique de l'Ouest", desc: "Sénégal, Mali, Côte d'Ivoire, Bénin, Togo.", image: getAfricanImage("lifestyle", "mariage-ouest"), tag: "Ouest" },
            { title: "Mariages d'Afrique centrale", desc: "Cameroun, Congo, Gabon, RDC.", image: getAfricanImage("lifestyle", "mariage-centre"), tag: "Centre" },
            { title: "Mariages d'Afrique de l'Est", desc: "Kenya, Tanzanie, Éthiopie, Rwanda.", image: getAfricanImage("lifestyle", "mariage-est"), tag: "Est" },
          ],
        },
        {
          title: "Après le mariage",
          intro: "Faire grandir le couple dans la durée.",
          cards: [
            { title: "Vie de couple", desc: "Rituels, complicité, désirs partagés au fil des saisons.", image: getAfricanImage("lifestyle", "mariage-vie"), tag: "Quotidien" },
            { title: "Communication", desc: "Outils pour mieux se parler, mieux s'écouter.", image: getAfricanImage("lifestyle", "mariage-commu"), tag: "Dialogue" },
            { title: "Éducation des enfants", desc: "Transmission, repères, école de la maison.", image: getAfricanImage("lifestyle", "mariage-enfants"), tag: "Famille" },
            { title: "Résolution des conflits", desc: "Médiation, pardon, ressources extérieures.", image: getAfricanImage("lifestyle", "mariage-conflit"), tag: "Conflits" },
          ],
        },
      ]}
      ctaTitle="Préparez votre mariage avec IPPOO"
      ctaDesc="Checklists, prestataires vérifiés, espace dédié aux futurs mariés."
      ctaLabel="Découvrir Mariages"
      ctaTo="/mariages"
    />
  );
}
