import React from "react";
import { ServicePage } from "../components/ServicePage";
import { Globe, Palette, BookOpen, Users, Sparkles, Layers } from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

export function DimensionCulturelle() {
  return (
    <>
      <EditableSection pageId="dimension-culturelle" slotId="hero" />
      <ServicePage
      breadcrumb="Dimension culturelle &amp; identitaire"
      tagLabel="Culture"
      tagColor="#D4523A"
      title="Votre style parle de vous. "
      titleAccent="Faites-le parler fort."
      subtitle="À travers ce que vous portez, vous dites au monde d'où vous venez, ce qui vous inspire, à quoi vous croyez et qui vous choisissez d'être. Chez IPPOO FASHION, nous ne réduisons pas la mode à de la tendance. Nous la voyons comme un langage, votre langage."
      heroImage="https://images.unsplash.com/photo-1770283554256-51153d2c6f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBib2xkJTIwamV3ZWxyeSUyMGdvbGQlMjBuZWNrbGFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMwNjAwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: Globe, title: "Trouvez votre univers", desc: "Vous êtes inspiré(e) par le streetwear africain ? Par les coupes traditionnelles revisitées ? Par l'élégance diasporique ? Sélectionnez vos univers et recevez des suggestions qui résonnent avec qui vous êtes." },
        { icon: Palette, title: "Le style comme expression", desc: "Chaque couleur, chaque motif, chaque tissu que vous choisissez raconte quelque chose. Nous vous aidons à construire un vocabulaire vestimentaire cohérent, qui dit ce que vous voulez dire, sans un mot." },
        { icon: BookOpen, title: "Inspirez-vous", desc: "Lookbooks par univers culturel, sélections éditoriales, moodboards personnalisés… Plongez dans des sources d'inspiration qui nourrissent votre créativité et vous donnent envie d'oser." },
        { icon: Users, title: "Soutenez vos créateurs", desc: "Les créateurs africains sont au cœur de notre plateforme. En choisissant leurs pièces, vous soutenez un artisanat vivant, des talents émergents et une économie créative qui transforme le continent." },
        { icon: Layers, title: "Mélangez, osez, créez", desc: "Le wax avec un jean. Le bogolan avec une veste structurée. L'or traditionnel avec un look minimaliste. Nos suggestions de mix &amp; match vous aident à créer des combinaisons uniques qui n'appartiennent qu'à vous." },
        { icon: Sparkles, title: "Partagez votre style", desc: "Montrez vos looks, découvrez ceux de la communauté, inspirez et soyez inspiré(e). La mode africaine contemporaine se construit ensemble, et votre voix compte." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1743404025748-31f5d74a8702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGV4dGlsZSUyMHdlYXZpbmclMjBsb29tJTIwYXJ0aXNhbiUyMHRyYWRpdGlvbnxlbnwxfHx8fDE3NzQzMDYwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Pensez à la dernière fois où quelqu'un vous a demandé &laquo; tu viens d'où ? &raquo; en regardant votre tenue. Ce n'était pas une question sur la géographie, c'était une reconnaissance de votre identité. Le vêtement est un signal, un drapeau discret que vous portez chaque jour. Et quand ce signal est cohérent avec qui vous êtes vraiment, les gens le ressentent. Ils voient quelqu'un d'authentique, d'ancré, de fier. C'est ce pouvoir-là que nous voulons vous aider à cultiver.",
        },
        {
          type: "quote",
          quote: "Votre style n'a pas besoin de crier. Quand il est aligné avec votre identité, il impose le respect tout en douceur.",
          quoteAuthor: "L'équipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1772965243005-b64da960038c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWwlMjB3YWxraW5nJTIwQWZyaWNhbiUyMGRlc2lnbmVyJTIwc2hvd3xlbnwxfHx8fDE3NzQzMDYwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "La mode africaine contemporaine ne copie personne. Elle invente, elle mélange, elle ose, et le monde entier regarde.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1615656850442-e6fa34e3cf8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGZhc2hpb24lMjBwb3J0cmFpdCUyMGNvbmZpZGVudCUyMHN1aXQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDMwNjAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Que vous soyez à Lagos, à Marseille, à Montréal ou à Kinshasa, votre rapport à la mode est nourri par vos références culturelles, vos souvenirs, vos inspirations et votre vécu. Peut-être que vous aimez le minimalisme japonais mais que vous voulez le fusionner avec des touches wax. Ou que vous portez un costume européen la semaine mais que le week-end, vous voulez affirmer votre africéanité. Ces mélanges ne sont pas des contradictions, ce sont vos richesses. Et nous les célébrons.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBkb3dyeSUyMGNlcmVtb255JTIwY29sb3JmdWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc0MzA0OTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "En structurant nos propositions par univers culturels, nous offrons aussi un avantage immense aux créateurs, stylistes et artisans de notre plateforme. Quand un créateur de Cotonou comprend mieux les préférences de la diaspora parisienne, ou qu'un artisan de Bamako voit quels motifs résonnent chez la génération Z d'Abidjan, il peut affiner son art, toucher son public et vivre de sa passion. C'est un cercle vertueux : vous affirmez votre style, et en le faisant, vous soutenez ceux qui le rendent possible.",
        },
        {
          type: "quote",
          quote: "La mode africaine n'est pas une niche. C'est un mouvement. Et vous en faites partie dès que vous choisissez de porter ce qui vous ressemble.",
          quoteAuthor: "IPPOO FASHION",
        },
      ]}
      modules={[
        { title: "Vos Univers Culturels", items: ["Sélectionnez les esthétiques qui vous parlent", "Créez votre profil d'affinité stylistique", "Recevez des suggestions qui résonnent", "Filtres par culture, région et époque"] },
        { title: "Créateurs &amp; Artisans", items: ["Découvrez les créateurs africains émergents", "Suggestions adaptées à votre univers", "Outils de collaboration directe", "Histoires et parcours de création"] },
        { title: "Communauté IPPOO", items: ["Partagez vos looks et recevez des retours", "Découvrez les styles de la diaspora", "Recommandations croisées entre membres", "Valorisez les tendances émergentes"] },
      ]}
      productSeed="culturel"
      productTitle="Pièces qui racontent une histoire"
      productSubtitle="Mode africaine contemporaine, pour vous"
      ctaIcon={Globe}
      ctaTitle="Votre culture est votre superpouvoir. Portez-la."
      ctaText="Découvrez nos rubriques culturelles et nos créateurs."
      ctaLinks={[
        { to: "/cultures", label: "Cultures", primary: true },
        { to: "/traditions-dot", label: "Traditions &amp; Dot" },
      ]}
    />
  </>
  );
}