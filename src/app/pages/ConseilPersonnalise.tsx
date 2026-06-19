import React from "react";
import { ServicePage } from "../components/ServicePage";
import { User, Palette, Ruler, Eye, Sparkles, Monitor } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

export function ConseilPersonnalise() {
  return (
    <>
      <EditableSection pageId="conseil-personnalise" slotId="hero" />
      <ServicePage
      breadcrumb="Conseil personnalis&eacute;"
      tagLabel="Services"
      tagColor="#D4523A"
      title="Votre style, "
      titleAccent="votre signature"
      subtitle="Vous &ecirc;tes unique. Votre silhouette, vos envies, votre quotidien, vos ambitions, tout cela m&eacute;rite un accompagnement qui vous ressemble. Chez IPPOO FASHION, nous ne vous proposons pas simplement des v&ecirc;tements : nous vous aidons &agrave; d&eacute;couvrir et affirmer le style qui vous correspond vraiment."
      heroImage="https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBmYXNoaW9uJTIwY29uc3VsdGFudCUyMHN0eWxpbmclMjBhZHZpY2V8ZW58MXx8fHwxNzc0MzA0OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: User, title: "Pens&eacute; pour votre quotidien", desc: "Que vous pr&eacute;pariez un entretien d'embauche, une soir&eacute;e entre amis ou une c&eacute;r&eacute;monie familiale, nous vous guidons vers les pi&egrave;ces qui collent &agrave; votre moment, &agrave; votre &eacute;nergie et &agrave; vos envies du jour." },
        { icon: Palette, title: "Bien plus que des v&ecirc;tements", desc: "Votre apparence ne s'arr&ecirc;te pas &agrave; la robe ou au costume. On pense aussi &agrave; vos chaussures, vos bijoux, vos lunettes, votre coiffure et votre maquillage, parce que l'harmonie, &ccedil;a se construit dans les d&eacute;tails." },
        { icon: Sparkles, title: "Vous voir avant de choisir", desc: "Imaginez-vous dans chaque tenue avant m&ecirc;me de l'essayer. Nos outils visuels vous montrent les coupes, les volumes et les couleurs directement adapt&eacute;s &agrave; votre profil. Fini les mauvaises surprises." },
        { icon: Monitor, title: "Explorez sous tous les angles", desc: "Chaque pi&egrave;ce peut &ecirc;tre zoom&eacute;e, tourn&eacute;e, compar&eacute;e. Vous d&eacute;couvrez les finitions, les textures et les d&eacute;clinaisons comme si vous &eacute;tiez en boutique, mais depuis votre canap&eacute;." },
        { icon: Ruler, title: "Votre morphologie, notre rep&egrave;re", desc: "Renseignez vos mensurations une seule fois. Ensuite, chaque suggestion tiendra compte de vos proportions r&eacute;elles. Plus de doute sur la taille, plus de retours inutiles, que des choix justes." },
        { icon: Eye, title: "On apprend &agrave; vous conna&icirc;tre", desc: "Plus vous partagez vos pr&eacute;f&eacute;rences, plus nos recommandations deviennent pr&eacute;cises. C'est comme avoir une styliste personnelle qui se souvient de tout ce que vous aimez." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1751276651319-d311a9d0b8af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwY2hvb3NpbmclMjBvdXRmaXQlMjB3YXJkcm9iZSUyMG1vcm5pbmd8ZW58MXx8fHwxNzc0MzA1OTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous vous &ecirc;tes d&eacute;j&agrave; retrouv&eacute;(e) devant votre garde-robe, h&eacute;sitant(e), sans savoir quoi porter ? Ce moment d'incertitude, nous le connaissons tous. C'est exactement pour cela que notre service de conseil personnalis&eacute; existe. Nous prenons le temps de comprendre qui vous &ecirc;tes, pas seulement votre taille, mais votre rythme de vie, vos go&ucirc;ts, les couleurs qui illuminent votre teint, les coupes qui &eacute;pousent votre silhouette. Chaque recommandation est pens&eacute;e pour vous donner confiance, pas simplement pour remplir un panier.",
        },
        {
          type: "quote",
          quote: "Nous ne voulons pas vous dire quoi porter. Nous voulons vous aider &agrave; trouver ce qui vous fait vous sentir puissant(e) quand vous franchissez la porte.",
          quoteAuthor: "L'&eacute;quipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1615453590051-9cc24146d6ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbG9va2luZyUyMG1pcnJvciUyMGVsZWdhbnQlMjBkcmVzcyUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzQzMDU5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Ce moment o&ugrave; vous vous regardez dans le miroir et o&ugrave; tout tombe juste, c'est &ccedil;a, l'exp&eacute;rience que nous voulons vous offrir &agrave; chaque fois.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBzdW5nbGFzc2VzJTIwc3R5bGlzaCUyMHN0cmVldCUyMGZhc2hpb258ZW58MXx8fHwxNzc0MzA1OTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Votre style ne se limite pas &agrave; un v&ecirc;tement. C'est la paire de lunettes qui donne du caract&egrave;re &agrave; votre regard, le bijou qui attire la lumi&egrave;re, le sac qui compl&egrave;te votre allure. Nous pensons chaque recommandation comme un ensemble coh&eacute;rent, parce que vous ne vous habillez pas par morceaux, vous composez une image. Et cette image, nous voulons qu'elle vous ressemble tellement que vous n'ayez plus jamais &agrave; y r&eacute;fl&eacute;chir. Juste &agrave; la vivre.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1728296944282-b63727064e15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB2aXJ0dWFsJTIwbWlycm9yJTIwZGlnaXRhbCUyMGZhc2hpb258ZW58MXx8fHwxNzc0MzA0OTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous ne voulez plus simplement regarder un v&ecirc;tement sur un mannequin standard et esp&eacute;rer qu'il vous aille. Vous voulez vous voir dedans. Notre exp&eacute;rience virtuelle vous permet exactement cela : projeter chaque pi&egrave;ce sur une silhouette proche de la v&ocirc;tre, appr&eacute;cier les proportions, la fluidit&eacute; d'un tissu, le tomb&eacute; d'une coupe. Plus vous vous reconnaissez dans ce que vous regardez, plus votre choix devient naturel, pertinent et rassurant.",
        },
        {
          type: "quote",
          quote: "Renseignez vos mensurations une fois. Nous nous en souvenons pour toujours. Chaque pi&egrave;ce que vous verrez ensuite sera d&eacute;j&agrave; pens&eacute;e pour vous.",
          quoteAuthor: "IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1714110867087-833f08192290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1lYXN1cmluZyUyMHdhaXN0JTIwdGFwZSUyMGZhc2hpb24lMjBmaXR0aW5nfGVufDF8fHx8MTc3NDMwNTk5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Conna&icirc;tre votre morphologie, c'est le point de d&eacute;part de toute recommandation vraiment adapt&eacute;e. Nous vous guidons pas &agrave; pas pour prendre vos mesures facilement, chez vous.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1628565663674-de1c8161d72c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbWVhc3VyZW1lbnQlMjB0YXBlJTIwZmFzaGlvbiUyMHRhaWxvcmluZ3xlbnwxfHx8fDE3NzQzMDQ5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous n'avez pas besoin d'&ecirc;tre expert(e) en couture pour remplir votre profil morphologique. Nos tutoriels visuels et nos rep&egrave;res interactifs vous accompagnent &agrave; chaque &eacute;tape. Une fois vos informations enregistr&eacute;es, elles deviennent votre passeport mode : chaque v&ecirc;tement, chaque coupe, chaque suggestion sera calibr&eacute;e pour votre corps r&eacute;el. Et si votre silhouette change, parce que la vie bouge, vous mettez &agrave; jour en un clic, et tout se r&eacute;ajuste automatiquement.",
        },
      ]}
      modules={[
        { title: "Votre Profil Morphologique", items: ["Formulaire simple de saisie de vos mensurations", "S&eacute;lection de votre type de morphologie", "Ajoutez vos photos pour des conseils encore plus pr&eacute;cis", "Retrouvez l'historique de vos &eacute;volutions"] },
        { title: "On vous guide pas &agrave; pas", items: ["Tutoriels visuels pour prendre vos mesures chez vous", "Vid&eacute;os explicatives claires et accessibles", "Check-list dynamique pour ne rien oublier"] },
        { title: "Des recommandations intelligentes", items: ["Tri automatique des pi&egrave;ces faites pour vous", "Score de compatibilit&eacute; avec votre silhouette", "Suggestions de coupes qui vous mettent en valeur", "La bonne taille, &agrave; chaque fois"] },
        { title: "Vos s&eacute;lections sur mesure", items: ["Une page d&eacute;di&eacute;e rien que pour vos recommandations", "Lookbooks adapt&eacute;s &agrave; votre morphologie", "Filtres bas&eacute;s sur votre silhouette r&eacute;elle"] },
        { title: "Essayage virtuel", items: ["Visualisez les pi&egrave;ces sur un avatar &agrave; votre image", "Personnalisez votre avatar selon vos proportions", "Rotation 360&deg; pour ne rater aucun d&eacute;tail"] },
        { title: "On pense &agrave; vous", items: ["Rappels pour mettre &agrave; jour vos mensurations", "Alertes quand un article fait pour vous arrive", "Conseils saisonniers adapt&eacute;s &agrave; votre profil"] },
      ]}
      productSeed="conseil"
      productTitle="S&eacute;lectionn&eacute;s pour vous"
      productSubtitle="Ces pi&egrave;ces attendent quelqu'un comme vous"
      ctaIcon={User}
      ctaTitle="Pr&ecirc;t(e) &agrave; d&eacute;couvrir votre vrai style ?"
      ctaText="Explorez nos outils d'accompagnement et laissez-nous vous surprendre."
      ctaLinks={[
        { to: "/evolution-style", label: "&Eacute;volution &amp; Style", primary: true },
        { to: "/relooking", label: "Relooking" },
      ]}
    />
  </>
  );
}