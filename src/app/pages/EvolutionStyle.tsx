import React from "react";
import { ServicePage } from "../components/ServicePage";
import { TrendingUp, Target, Shirt, Heart, Sparkles, BarChart3 } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

export function EvolutionStyle() {
  return (
    <>
      <EditableSection pageId="evolution-style" slotId="hero" />
      <ServicePage
      breadcrumb="&Eacute;volution &amp; Style"
      tagLabel="Identit&eacute;"
      tagColor="#0891B2"
      title="Vous changez. "
      titleAccent="Votre style aussi."
      subtitle="Il y a des moments dans la vie o&ugrave; on ne se reconna&icirc;t plus dans sa garde-robe. Un nouveau poste, une maternit&eacute;, un d&eacute;m&eacute;nagement, un simple d&eacute;clic int&eacute;rieur&hellip; Votre apparence &eacute;volue avec vous, et nous sommes l&agrave; pour accompagner cette transformation."
      heroImage="https://images.unsplash.com/photo-1757140448528-332c4fa2a8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb25maWRlbnQlMjB0cmFuc2Zvcm1hdGlvbiUyMHBlcnNvbmFsJTIwZ3Jvd3RofGVufDF8fHx8MTc3NDMwNDk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: Target, title: "D&eacute;finissez vos objectifs", desc: "O&ugrave; en &ecirc;tes-vous ? O&ugrave; voulez-vous aller ? R&eacutepondez &agrave; quelques questions et nous construisons avec vous une feuille de route stylistique qui tient compte de vos envies et de votre r&eacute;alit&eacute;." },
        { icon: Shirt, title: "Votre corps, votre alli&eacute;", desc: "Que vous soyez en pleine transformation physique ou simplement en qu&ecirc;te d'harmonie, nous analysons votre morphologie actuelle et vous proposons les coupes qui vous subliment aujourd'hui, pas hier." },
        { icon: TrendingUp, title: "P&eacute;riodes de transition", desc: "Apr&egrave;s un accouchement, une prise ou perte de poids, un changement de cap professionnel&hellip; Nous avons des recommandations pens&eacute;es pour ces moments o&ugrave; votre corps et votre image bougent." },
        { icon: Heart, title: "Mode, sport &amp; alimentation", desc: "Votre &eacute;nergie se voit. Nous int&eacute;grons des capsules bien-&ecirc;tre, des mini-guides nutrition et des astuces forme pour que votre confiance rayonne &agrave; travers votre style." },
        { icon: Sparkles, title: "Projetez-vous", desc: "Cr&eacute;ez votre vision board. S&eacute;lectionnez les styles qui vous inspirent et laissez notre algorithme vous proposer les pi&egrave;ces qui vous rapprocheront de cette version de vous-m&ecirc;me." },
        { icon: BarChart3, title: "Suivez votre parcours", desc: "Retrouvez l'historique de vos looks, vos &eacute;volutions, vos achats et vos pr&eacute;f&eacute;rences dans un tableau de bord clair. Regardez le chemin parcouru, c'est motivant." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1767605520993-3351a27aae40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJkcm9iZSUyMGNsb3NldCUyMG9yZ2FuaXplZCUyMGNsb3RoZXMlMjBwZXJzb25hbCUyMHN0eWxlfGVufDF8fHx8MTc3NDMwNDk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous ouvrez votre penderie et rien ne vous parle. Ce n'est pas que vos v&ecirc;tements sont moches, c'est que vous avez chang&eacute;. Vos go&ucirc;ts ont &eacute;volu&eacute;, votre silhouette a boug&eacute;, votre &eacute;nergie n'est plus la m&ecirc;me. Et c'est normal. Chez IPPOO FASHION, nous croyons que votre garde-robe doit &eacute;voluer avec vous, pas vous freiner. Nous vous aidons &agrave; identifier ce qui fonctionne encore et ce qu'il faut renouveler pour que chaque matin, vous vous sentiez align&eacute;(e) avec qui vous &ecirc;tes vraiment.",
        },
        {
          type: "quote",
          quote: "Votre style n'est pas fig&eacute;. Il respire, il grandit, il se r&eacute;invente. Laissez-le avancer avec vous, c'est l&agrave; qu'il devient puissant.",
          quoteAuthor: "L'&eacute;quipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1756699495345-6877309eb20b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZml0bmVzcyUyMGFjdGl2ZSUyMHdlYXIlMjB0cmFuc2Zvcm1hdGlvbiUyMGJvZHl8ZW58MXx8fHwxNzc0MzA2MDE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Votre transformation physique m&eacute;rite d'&ecirc;tre accompagn&eacute;e. Des v&ecirc;tements qui valorisent votre corps tel qu'il est aujourd'hui, et tel qu'il sera demain.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1615656850442-e6fa34e3cf8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGZhc2hpb24lMjBwb3J0cmFpdCUyMGNvbmZpZGVudCUyMHN1aXQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDMwNjAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Parfois, vous savez exactement le type de pr&eacute;sence que vous voulez avoir, cette allure affirm&eacute;e, ce regard s&ucirc;r, cette d&eacute;marche qui dit quelque chose avant m&ecirc;me que vous ne parliez. Mais vous ne savez pas toujours comment traduire cette intention en tenue. C'est l&agrave; que nous intervenons. Nous vous proposons des associations de couleurs, de coupes et de mati&egrave;res qui correspondent &agrave; l'image que vous voulez projeter, que ce soit de l'autorit&eacute;, de la douceur, du charisme ou de la s&eacute;r&eacute;nit&eacute;.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1772965243005-b64da960038c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWwlMjB3YWxraW5nJTIwQWZyaWNhbiUyMGRlc2lnbmVyJTIwc2hvd3xlbnwxfHx8fDE3NzQzMDYwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Nous pensons aussi la mode comme un outil de motivation. Quand vous traversez une p&eacute;riode de changement, un r&eacute;gime, une reprise du sport, un nouveau d&eacute;part, les v&ecirc;tements que vous portez peuvent devenir vos alli&eacute;s. Ils peuvent refl&eacute;ter la direction dans laquelle vous avancez, pas seulement le point o&ugrave; vous &ecirc;tes. C'est pour &ccedil;a que nos recommandations s'adaptent &agrave; vos objectifs, pas seulement &agrave; vos mesures actuelles.",
        },
        {
          type: "quote",
          quote: "On ne s'habille pas pour o&ugrave; l'on &eacute;tait. On s'habille pour o&ugrave; l'on va. C'est la diff&eacute;rence entre suivre la mode et vivre son style.",
          quoteAuthor: "IPPOO FASHION",
        },
      ]}
      modules={[
        { title: "Votre &Eacute;volution Personnelle", items: ["D&eacute;finissez vos objectifs de style", "R&eacutepondez &agrave; un questionnaire d'orientation", "Visualisez votre timeline d'&eacute;volution", "Recevez des suggestions qui s'adaptent &agrave; vous"] },
        { title: "Coaching &amp; Accompagnement", items: ["Un chat d'accompagnement pour vos questions", "Coaching style personnalis&eacute;", "Notifications inspirantes au bon moment"] },
        { title: "Confiance &amp; Expression", items: ["Choisissez le ressenti que vous voulez projeter", "Explorez vos cartes &eacute;motionnelles du style", "Recevez des suggestions bas&eacute;es sur votre identit&eacute;"] },
        { title: "Votre Exp&eacute;rience Mode Vivante", items: ["Styles &eacute;volutifs selon la saison", "Tenues pens&eacute;es pour les &eacute;tapes de votre vie", "Lookbooks automatis&eacute;s &agrave; votre image", "Vision multi-contextes : travail, soir&eacute;e, week-end"] },
      ]}
      productSeed="evolution"
      productTitle="Pi&egrave;ces pour votre nouvelle &eacute;tape"
      productSubtitle="Choisies pour accompagner votre transformation"
      ctaIcon={TrendingUp}
      ctaTitle="Votre meilleure version commence par un style qui vous porte."
      ctaText="Explorez nos outils de conseil et de personnalisation."
      ctaLinks={[
        { to: "/conseil-personnalise", label: "Conseil personnalis&eacute;", primary: true },
        { to: "/sante-esthetique", label: "Sant&eacute; &amp; Esth&eacute;tique" },
      ]}
    />
  </>
  );
}