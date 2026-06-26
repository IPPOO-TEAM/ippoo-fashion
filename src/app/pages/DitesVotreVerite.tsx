import { Mic, Video, FileText, EyeOff, MessageCircle, Flag, Tag, Sparkles } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function DitesVotreVerite() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Communauté", to: "/club-ippoo" }, { label: "Dites-nous votre vérité" }]}
      badge="Communauté · Témoignages"
      title="Dites-nous votre vérité"
      subtitle="Un espace libre pour raconter une expérience vécue, une difficulté, une réussite ou une leçon de vie."
      intro="Chaque personne peut partager librement une expérience liée à la mode, au couple, au mariage, à la famille ou à la société. Les témoignages peuvent être publiés sous votre vrai nom ou de manière totalement anonyme, afin que chacun puisse s'exprimer sans crainte."
      heroImage={getAfricanImage("lifestyle", "verite-hero")}
      accent="#D4523A"
      features={[
        { icon: FileText, title: "Témoignages écrits", desc: "Rédigez librement votre histoire et publiez-la." },
        { icon: Mic, title: "Témoignages audio", desc: "Enregistrez votre voix pour un témoignage plus intime." },
        { icon: Video, title: "Témoignages vidéo", desc: "Partagez votre récit en vidéo pour plus d'émotion." },
        { icon: EyeOff, title: "Publication anonyme", desc: "Choisissez de témoigner sans révéler votre identité." },
        { icon: MessageCircle, title: "Commentaires & réactions", desc: "Un dialogue bienveillant entre membres de la communauté." },
        { icon: Flag, title: "Signalement", desc: "Modération active et signalement des contenus inappropriés." },
        { icon: Tag, title: "Classement par thème", desc: "Mariage, amour, famille, mode, travail..." },
        { icon: Sparkles, title: "Sélection inspirante", desc: "Les témoignages les plus marquants mis en avant." },
      ]}
      sections={[
        {
          title: "Thèmes de témoignages",
          intro: "Choisissez un univers et explorez les voix de la communauté.",
          cards: [
            { title: "Mariage", desc: "Engagements, traditions, défis du quotidien partagés sans tabou.", image: getAfricanImage("lifestyle", "verite-mariage"), tag: "Couple", to: "/dites-votre-verite" },
            { title: "Amour & relations", desc: "Rencontres, ruptures, fidélité, vie à deux.", image: getAfricanImage("lifestyle", "verite-amour"), tag: "Relations", to: "/dites-votre-verite" },
            { title: "Famille", desc: "Liens, conflits, transmission, héritages culturels.", image: getAfricanImage("lifestyle", "verite-famille"), tag: "Famille", to: "/dites-votre-verite" },
            { title: "Mode & style", desc: "Confiance en soi, regards des autres, parcours de style.", image: getAfricanImage("fashion", "verite-mode"), tag: "Mode", to: "/dites-votre-verite" },
            { title: "Travail & projets", desc: "Entrepreneuriat, vocations, échecs et résiliences.", image: getAfricanImage("lifestyle", "verite-travail"), tag: "Travail", to: "/dites-votre-verite" },
            { title: "Société", desc: "Pressions, normes, libération, choix engagés.", image: getAfricanImage("lifestyle", "verite-societe"), tag: "Société", to: "/dites-votre-verite" },
          ],
        },
      ]}
      ctaTitle="Votre vérité compte"
      ctaDesc="Partagez votre histoire et inspirez des milliers de lecteurs à travers l'Afrique."
      ctaLabel="Publier mon témoignage"
      ctaTo="/login"
    />
  );
}
