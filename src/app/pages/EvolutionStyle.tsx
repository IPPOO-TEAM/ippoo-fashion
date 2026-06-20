import React from "react";
import { ServicePage } from "../components/ServicePage";
import { TrendingUp, Target, Shirt, Heart, Sparkles, BarChart3 } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

export function EvolutionStyle() {
  return (
    <>
      <EditableSection pageId="evolution-style" slotId="hero" />
      <ServicePage
      breadcrumb="Évolution &amp; Style"
      tagLabel="Identité"
      tagColor="#0891B2"
      title="Vous changez. "
      titleAccent="Votre style aussi."
      subtitle="Il y a des moments dans la vie où on ne se reconnaît plus dans sa garde-robe. Un nouveau poste, une maternité, un déménagement, un simple déclic intérieur… Votre apparence évolue avec vous, et nous sommes là pour accompagner cette transformation."
      heroImage="https://images.unsplash.com/photo-1757140448528-332c4fa2a8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb25maWRlbnQlMjB0cmFuc2Zvcm1hdGlvbiUyMHBlcnNvbmFsJTIwZ3Jvd3RofGVufDF8fHx8MTc3NDMwNDk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: Target, title: "Définissez vos objectifs", desc: "Où en êtes-vous ? Où voulez-vous aller ? R&eacutepondez à quelques questions et nous construisons avec vous une feuille de route stylistique qui tient compte de vos envies et de votre réalité." },
        { icon: Shirt, title: "Votre corps, votre allié", desc: "Que vous soyez en pleine transformation physique ou simplement en quête d'harmonie, nous analysons votre morphologie actuelle et vous proposons les coupes qui vous subliment aujourd'hui, pas hier." },
        { icon: TrendingUp, title: "Périodes de transition", desc: "Après un accouchement, une prise ou perte de poids, un changement de cap professionnel… Nous avons des recommandations pensées pour ces moments où votre corps et votre image bougent." },
        { icon: Heart, title: "Mode, sport &amp; alimentation", desc: "Votre énergie se voit. Nous intégrons des capsules bien-être, des mini-guides nutrition et des astuces forme pour que votre confiance rayonne à travers votre style." },
        { icon: Sparkles, title: "Projetez-vous", desc: "Créez votre vision board. Sélectionnez les styles qui vous inspirent et laissez notre algorithme vous proposer les pièces qui vous rapprocheront de cette version de vous-même." },
        { icon: BarChart3, title: "Suivez votre parcours", desc: "Retrouvez l'historique de vos looks, vos évolutions, vos achats et vos préférences dans un tableau de bord clair. Regardez le chemin parcouru, c'est motivant." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1767605520993-3351a27aae40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJkcm9iZSUyMGNsb3NldCUyMG9yZ2FuaXplZCUyMGNsb3RoZXMlMjBwZXJzb25hbCUyMHN0eWxlfGVufDF8fHx8MTc3NDMwNDk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous ouvrez votre penderie et rien ne vous parle. Ce n'est pas que vos vêtements sont moches, c'est que vous avez changé. Vos goûts ont évolué, votre silhouette a bougé, votre énergie n'est plus la même. Et c'est normal. Chez IPPOO FASHION, nous croyons que votre garde-robe doit évoluer avec vous, pas vous freiner. Nous vous aidons à identifier ce qui fonctionne encore et ce qu'il faut renouveler pour que chaque matin, vous vous sentiez aligné(e) avec qui vous êtes vraiment.",
        },
        {
          type: "quote",
          quote: "Votre style n'est pas figé. Il respire, il grandit, il se réinvente. Laissez-le avancer avec vous, c'est là qu'il devient puissant.",
          quoteAuthor: "L'équipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1756699495345-6877309eb20b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZml0bmVzcyUyMGFjdGl2ZSUyMHdlYXIlMjB0cmFuc2Zvcm1hdGlvbiUyMGJvZHl8ZW58MXx8fHwxNzc0MzA2MDE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Votre transformation physique mérite d'être accompagnée. Des vêtements qui valorisent votre corps tel qu'il est aujourd'hui, et tel qu'il sera demain.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1615656850442-e6fa34e3cf8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGZhc2hpb24lMjBwb3J0cmFpdCUyMGNvbmZpZGVudCUyMHN1aXQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDMwNjAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Parfois, vous savez exactement le type de présence que vous voulez avoir, cette allure affirmée, ce regard sûr, cette démarche qui dit quelque chose avant même que vous ne parliez. Mais vous ne savez pas toujours comment traduire cette intention en tenue. C'est là que nous intervenons. Nous vous proposons des associations de couleurs, de coupes et de matières qui correspondent à l'image que vous voulez projeter, que ce soit de l'autorité, de la douceur, du charisme ou de la sérénité.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1772965243005-b64da960038c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWwlMjB3YWxraW5nJTIwQWZyaWNhbiUyMGRlc2lnbmVyJTIwc2hvd3xlbnwxfHx8fDE3NzQzMDYwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Nous pensons aussi la mode comme un outil de motivation. Quand vous traversez une période de changement, un régime, une reprise du sport, un nouveau départ, les vêtements que vous portez peuvent devenir vos alliés. Ils peuvent refléter la direction dans laquelle vous avancez, pas seulement le point où vous êtes. C'est pour ça que nos recommandations s'adaptent à vos objectifs, pas seulement à vos mesures actuelles.",
        },
        {
          type: "quote",
          quote: "On ne s'habille pas pour où l'on était. On s'habille pour où l'on va. C'est la différence entre suivre la mode et vivre son style.",
          quoteAuthor: "IPPOO FASHION",
        },
      ]}
      modules={[
        { title: "Votre Évolution Personnelle", items: ["Définissez vos objectifs de style", "R&eacutepondez à un questionnaire d'orientation", "Visualisez votre timeline d'évolution", "Recevez des suggestions qui s'adaptent à vous"] },
        { title: "Coaching &amp; Accompagnement", items: ["Un chat d'accompagnement pour vos questions", "Coaching style personnalisé", "Notifications inspirantes au bon moment"] },
        { title: "Confiance &amp; Expression", items: ["Choisissez le ressenti que vous voulez projeter", "Explorez vos cartes émotionnelles du style", "Recevez des suggestions basées sur votre identité"] },
        { title: "Votre Expérience Mode Vivante", items: ["Styles évolutifs selon la saison", "Tenues pensées pour les étapes de votre vie", "Lookbooks automatisés à votre image", "Vision multi-contextes : travail, soirée, week-end"] },
      ]}
      productSeed="evolution"
      productTitle="Pièces pour votre nouvelle étape"
      productSubtitle="Choisies pour accompagner votre transformation"
      ctaIcon={TrendingUp}
      ctaTitle="Votre meilleure version commence par un style qui vous porte."
      ctaText="Explorez nos outils de conseil et de personnalisation."
      ctaLinks={[
        { to: "/conseil-personnalise", label: "Conseil personnalisé", primary: true },
        { to: "/sante-esthetique", label: "Santé &amp; Esthétique" },
      ]}
    />
  </>
  );
}