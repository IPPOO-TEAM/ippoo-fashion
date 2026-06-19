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
      subtitle="&Agrave; travers ce que vous portez, vous dites au monde d'o&ugrave; vous venez, ce qui vous inspire, &agrave; quoi vous croyez et qui vous choisissez d'&ecirc;tre. Chez IPPOO FASHION, nous ne r&eacute;duisons pas la mode &agrave; de la tendance. Nous la voyons comme un langage, votre langage."
      heroImage="https://images.unsplash.com/photo-1770283554256-51153d2c6f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBib2xkJTIwamV3ZWxyeSUyMGdvbGQlMjBuZWNrbGFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMwNjAwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      features={[
        { icon: Globe, title: "Trouvez votre univers", desc: "Vous &ecirc;tes inspir&eacute;(e) par le streetwear africain ? Par les coupes traditionnelles revisit&eacute;es ? Par l'&eacute;l&eacute;gance diasporique ? S&eacute;lectionnez vos univers et recevez des suggestions qui r&eacute;sonnent avec qui vous &ecirc;tes." },
        { icon: Palette, title: "Le style comme expression", desc: "Chaque couleur, chaque motif, chaque tissu que vous choisissez raconte quelque chose. Nous vous aidons &agrave; construire un vocabulaire vestimentaire coh&eacute;rent, qui dit ce que vous voulez dire, sans un mot." },
        { icon: BookOpen, title: "Inspirez-vous", desc: "Lookbooks par univers culturel, s&eacute;lections &eacute;ditoriales, moodboards personnalis&eacute;s&hellip; Plongez dans des sources d'inspiration qui nourrissent votre cr&eacute;ativit&eacute; et vous donnent envie d'oser." },
        { icon: Users, title: "Soutenez vos cr&eacute;ateurs", desc: "Les cr&eacute;ateurs africains sont au c&oelig;ur de notre plateforme. En choisissant leurs pi&egrave;ces, vous soutenez un artisanat vivant, des talents &eacute;mergents et une &eacute;conomie cr&eacute;ative qui transforme le continent." },
        { icon: Layers, title: "M&eacute;langez, osez, cr&eacute;ez", desc: "Le wax avec un jean. Le bogolan avec une veste structur&eacute;e. L'or traditionnel avec un look minimaliste. Nos suggestions de mix &amp; match vous aident &agrave; cr&eacute;er des combinaisons uniques qui n'appartiennent qu'&agrave; vous." },
        { icon: Sparkles, title: "Partagez votre style", desc: "Montrez vos looks, d&eacute;couvrez ceux de la communaut&eacute;, inspirez et soyez inspir&eacute;(e). La mode africaine contemporaine se construit ensemble, et votre voix compte." },
      ]}
      blocks={[
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1743404025748-31f5d74a8702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGV4dGlsZSUyMHdlYXZpbmclMjBsb29tJTIwYXJ0aXNhbiUyMHRyYWRpdGlvbnxlbnwxfHx8fDE3NzQzMDYwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Pensez &agrave; la derni&egrave;re fois o&ugrave; quelqu'un vous a demand&eacute; &laquo; tu viens d'o&ugrave; ? &raquo; en regardant votre tenue. Ce n'&eacute;tait pas une question sur la g&eacute;ographie, c'&eacute;tait une reconnaissance de votre identit&eacute;. Le v&ecirc;tement est un signal, un drapeau discret que vous portez chaque jour. Et quand ce signal est coh&eacute;rent avec qui vous &ecirc;tes vraiment, les gens le ressentent. Ils voient quelqu'un d'authentique, d'ancr&eacute;, de fier. C'est ce pouvoir-l&agrave; que nous voulons vous aider &agrave; cultiver.",
        },
        {
          type: "quote",
          quote: "Votre style n'a pas besoin de crier. Quand il est align&eacute; avec votre identit&eacute;, il impose le respect tout en douceur.",
          quoteAuthor: "L'&eacute;quipe IPPOO FASHION",
        },
        {
          type: "full-image",
          image: "https://images.unsplash.com/photo-1772965243005-b64da960038c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWwlMjB3YWxraW5nJTIwQWZyaWNhbiUyMGRlc2lnbmVyJTIwc2hvd3xlbnwxfHx8fDE3NzQzMDYwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "La mode africaine contemporaine ne copie personne. Elle invente, elle m&eacute;lange, elle ose, et le monde entier regarde.",
        },
        {
          type: "text-image",
          image: "https://images.unsplash.com/photo-1615656850442-e6fa34e3cf8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGZhc2hpb24lMjBwb3J0cmFpdCUyMGNvbmZpZGVudCUyMHN1aXQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDMwNjAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "Que vous soyez &agrave; Lagos, &agrave; Marseille, &agrave; Montr&eacute;al ou &agrave; Kinshasa, votre rapport &agrave; la mode est nourri par vos r&eacute;f&eacute;rences culturelles, vos souvenirs, vos inspirations et votre v&eacute;cu. Peut-&ecirc;tre que vous aimez le minimalisme japonais mais que vous voulez le fusionner avec des touches wax. Ou que vous portez un costume europ&eacute;en la semaine mais que le week-end, vous voulez affirmer votre afric&eacute;anit&eacute;. Ces m&eacute;langes ne sont pas des contradictions, ce sont vos richesses. Et nous les c&eacute;l&eacute;brons.",
        },
        {
          type: "image-text",
          image: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBkb3dyeSUyMGNlcmVtb255JTIwY29sb3JmdWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc0MzA0OTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          text: "En structurant nos propositions par univers culturels, nous offrons aussi un avantage immense aux cr&eacute;ateurs, stylistes et artisans de notre plateforme. Quand un cr&eacute;ateur de Cotonou comprend mieux les pr&eacute;f&eacute;rences de la diaspora parisienne, ou qu'un artisan de Bamako voit quels motifs r&eacute;sonnent chez la g&eacute;n&eacute;ration Z d'Abidjan, il peut affiner son art, toucher son public et vivre de sa passion. C'est un cercle vertueux : vous affirmez votre style, et en le faisant, vous soutenez ceux qui le rendent possible.",
        },
        {
          type: "quote",
          quote: "La mode africaine n'est pas une niche. C'est un mouvement. Et vous en faites partie d&egrave;s que vous choisissez de porter ce qui vous ressemble.",
          quoteAuthor: "IPPOO FASHION",
        },
      ]}
      modules={[
        { title: "Vos Univers Culturels", items: ["S&eacute;lectionnez les esth&eacute;tiques qui vous parlent", "Cr&eacute;ez votre profil d'affinit&eacute; stylistique", "Recevez des suggestions qui r&eacute;sonnent", "Filtres par culture, r&eacute;gion et &eacute;poque"] },
        { title: "Cr&eacute;ateurs &amp; Artisans", items: ["D&eacute;couvrez les cr&eacute;ateurs africains &eacute;mergents", "Suggestions adapt&eacute;es &agrave; votre univers", "Outils de collaboration directe", "Histoires et parcours de cr&eacute;ation"] },
        { title: "Communaut&eacute; IPPOO", items: ["Partagez vos looks et recevez des retours", "D&eacute;couvrez les styles de la diaspora", "Recommandations crois&eacute;es entre membres", "Valorisez les tendances &eacute;mergentes"] },
      ]}
      productSeed="culturel"
      productTitle="Pi&egrave;ces qui racontent une histoire"
      productSubtitle="Mode africaine contemporaine, pour vous"
      ctaIcon={Globe}
      ctaTitle="Votre culture est votre superpouvoir. Portez-la."
      ctaText="D&eacute;couvrez nos rubriques culturelles et nos cr&eacute;ateurs."
      ctaLinks={[
        { to: "/cultures", label: "Cultures", primary: true },
        { to: "/traditions-dot", label: "Traditions &amp; Dot" },
      ]}
    />
  </>
  );
}