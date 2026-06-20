import React from "react";
import { ServicePage } from "../components/ServicePage";
import { User, Palette, Ruler, Eye, Sparkles, Monitor } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

export function ConseilPersonnalise() {
  return (
    <>
      <EditableSection pageId="conseil-personnalise" slotId="hero" />
      <ServicePage
      breadcrumb="Conseil personnalisé"
      tagLabel="Services"
      tagColor="#D4523A"
      title="Votre style, "
      titleAccent="votre signature"
      subtitle="Vous êtes unique. Votre silhouette, vos envies, votre quotidien, vos ambitions, tout cela mérite un accompagnement qui vous ressemble. Chez IPPOO FASHION, nous ne vous proposons pas simplement des vêtements : nous vous aidons à découvrir et affirmer le style qui vous correspond vraiment."
      heroImage="https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBmYXNoaW9uJTIwY29uc3VsdGFudCUyMHN0eWxpbmclMjBhZHZpY2V8ZW58MXx8fHwxNzc0MzA0OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: User, title: "Pensé pour votre quotidien", desc: "Que vous prépariez un entretien d'embauche, une soirée entre amis ou une cérémonie familiale, nous vous guidons vers les pièces qui collent à votre moment, à votre énergie et à vos envies du jour." },
        { icon: Palette, title: "Bien plus que des vêtements", desc: "Votre apparence ne s'arrête pas à la robe ou au costume. On pense aussi à vos chaussures, vos bijoux, vos lunettes, votre coiffure et votre maquillage, parce que l'harmonie, ça se construit dans les détails." },
        { icon: Sparkles, title: "Vous voir avant de choisir", desc: "Imaginez-vous dans chaque tenue avant même de l'essayer. Nos outils visuels vous montrent les coupes, les volumes et les couleurs directement adaptés à votre profil. Fini les mauvaises surprises." },
        { icon: Monitor, title: "Explorez sous tous les angles", desc: "Chaque pièce peut être zoomée, tournée, comparée. Vous découvrez les finitions, les textures et les déclinaisons comme si vous étiez en boutique, mais depuis votre canapé." },
        { icon: Ruler, title: "Votre morphologie, notre repère", desc: "Renseignez vos mensurations une seule fois. Ensuite, chaque suggestion tiendra compte de vos proportions réelles. Plus de doute sur la taille, plus de retours inutiles, que des choix justes." },
        { icon: Eye, title: "On apprend à vous connaître", desc: "Plus vous partagez vos préférences, plus nos recommandations deviennent précises. C'est comme avoir une styliste personnelle qui se souvient de tout ce que vous aimez." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1751276651319-d311a9d0b8af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwY2hvb3NpbmclMjBvdXRmaXQlMjB3YXJkcm9iZSUyMG1vcm5pbmd8ZW58MXx8fHwxNzc0MzA1OTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous vous êtes déjà retrouvé(e) devant votre garde-robe, hésitant(e), sans savoir quoi porter ? Ce moment d'incertitude, nous le connaissons tous. C'est exactement pour cela que notre service de conseil personnalisé existe. Nous prenons le temps de comprendre qui vous êtes, pas seulement votre taille, mais votre rythme de vie, vos goûts, les couleurs qui illuminent votre teint, les coupes qui épousent votre silhouette. Chaque recommandation est pensée pour vous donner confiance, pas simplement pour remplir un panier.",
        },
        {
          type: "quote",
          quote: "Nous ne voulons pas vous dire quoi porter. Nous voulons vous aider à trouver ce qui vous fait vous sentir puissant(e) quand vous franchissez la porte.",
          quoteAuthor: "L'équipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1615453590051-9cc24146d6ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbG9va2luZyUyMG1pcnJvciUyMGVsZWdhbnQlMjBkcmVzcyUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzQzMDU5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Ce moment où vous vous regardez dans le miroir et où tout tombe juste, c'est ça, l'expérience que nous voulons vous offrir à chaque fois.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1702384927013-3df149c1bd44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBzdW5nbGFzc2VzJTIwc3R5bGlzaCUyMHN0cmVldCUyMGZhc2hpb258ZW58MXx8fHwxNzc0MzA1OTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Votre style ne se limite pas à un vêtement. C'est la paire de lunettes qui donne du caractère à votre regard, le bijou qui attire la lumière, le sac qui complète votre allure. Nous pensons chaque recommandation comme un ensemble cohérent, parce que vous ne vous habillez pas par morceaux, vous composez une image. Et cette image, nous voulons qu'elle vous ressemble tellement que vous n'ayez plus jamais à y réfléchir. Juste à la vivre.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1728296944282-b63727064e15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB2aXJ0dWFsJTIwbWlycm9yJTIwZGlnaXRhbCUyMGZhc2hpb258ZW58MXx8fHwxNzc0MzA0OTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous ne voulez plus simplement regarder un vêtement sur un mannequin standard et espérer qu'il vous aille. Vous voulez vous voir dedans. Notre expérience virtuelle vous permet exactement cela : projeter chaque pièce sur une silhouette proche de la vôtre, apprécier les proportions, la fluidité d'un tissu, le tombé d'une coupe. Plus vous vous reconnaissez dans ce que vous regardez, plus votre choix devient naturel, pertinent et rassurant.",
        },
        {
          type: "quote",
          quote: "Renseignez vos mensurations une fois. Nous nous en souvenons pour toujours. Chaque pièce que vous verrez ensuite sera déjà pensée pour vous.",
          quoteAuthor: "IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1714110867087-833f08192290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1lYXN1cmluZyUyMHdhaXN0JTIwdGFwZSUyMGZhc2hpb24lMjBmaXR0aW5nfGVufDF8fHx8MTc3NDMwNTk5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Connaître votre morphologie, c'est le point de départ de toute recommandation vraiment adaptée. Nous vous guidons pas à pas pour prendre vos mesures facilement, chez vous.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1628565663674-de1c8161d72c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbWVhc3VyZW1lbnQlMjB0YXBlJTIwZmFzaGlvbiUyMHRhaWxvcmluZ3xlbnwxfHx8fDE3NzQzMDQ5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Vous n'avez pas besoin d'être expert(e) en couture pour remplir votre profil morphologique. Nos tutoriels visuels et nos repères interactifs vous accompagnent à chaque étape. Une fois vos informations enregistrées, elles deviennent votre passeport mode : chaque vêtement, chaque coupe, chaque suggestion sera calibrée pour votre corps réel. Et si votre silhouette change, parce que la vie bouge, vous mettez à jour en un clic, et tout se réajuste automatiquement.",
        },
      ]}
      modules={[
        { title: "Votre Profil Morphologique", items: ["Formulaire simple de saisie de vos mensurations", "Sélection de votre type de morphologie", "Ajoutez vos photos pour des conseils encore plus précis", "Retrouvez l'historique de vos évolutions"] },
        { title: "On vous guide pas à pas", items: ["Tutoriels visuels pour prendre vos mesures chez vous", "Vidéos explicatives claires et accessibles", "Check-list dynamique pour ne rien oublier"] },
        { title: "Des recommandations intelligentes", items: ["Tri automatique des pièces faites pour vous", "Score de compatibilité avec votre silhouette", "Suggestions de coupes qui vous mettent en valeur", "La bonne taille, à chaque fois"] },
        { title: "Vos sélections sur mesure", items: ["Une page dédiée rien que pour vos recommandations", "Lookbooks adaptés à votre morphologie", "Filtres basés sur votre silhouette réelle"] },
        { title: "Essayage virtuel", items: ["Visualisez les pièces sur un avatar à votre image", "Personnalisez votre avatar selon vos proportions", "Rotation 360° pour ne rater aucun détail"] },
        { title: "On pense à vous", items: ["Rappels pour mettre à jour vos mensurations", "Alertes quand un article fait pour vous arrive", "Conseils saisonniers adaptés à votre profil"] },
      ]}
      productSeed="conseil"
      productTitle="Sélectionnés pour vous"
      productSubtitle="Ces pièces attendent quelqu'un comme vous"
      ctaIcon={User}
      ctaTitle="Prêt(e) à découvrir votre vrai style ?"
      ctaText="Explorez nos outils d'accompagnement et laissez-nous vous surprendre."
      ctaLinks={[
        { to: "/evolution-style", label: "Évolution &amp; Style", primary: true },
        { to: "/relooking", label: "Relooking" },
      ]}
    />
  </>
  );
}