import { Shield, Heart, Home, Gem, Plane, Scale } from "lucide-react";
import { RubriqueLayout } from "../components/RubriqueLayout";
import { getAfricanImage } from "../utils/africanImages";

export function AssuranceProtection() {
  return (
    <RubriqueLayout
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Services" }, { label: "Assurance & Protection" }]}
      badge="Services · Protection"
      title="Assurance & Protection"
      subtitle="Protéger vos projets, votre patrimoine et vos proches."
      intro="IPPOO FASHION vous sensibilise à la protection de vos projets et de votre patrimoine. Des guides simples expliquent pourquoi chaque type d'assurance peut être utile selon votre situation - sans jargon, sans pression."
      heroImage={getAfricanImage("fashion", "assurance-hero")}
      accent="#0066FF"
      features={[
        { icon: Heart, title: "Assurance mariage", desc: "Couvrir les imprévus liés au grand jour." },
        { icon: Gem, title: "Assurance bijoux", desc: "Protéger les pièces précieuses et de famille." },
        { icon: Home, title: "Assurance habitation", desc: "Sécuriser votre foyer et vos biens." },
        { icon: Shield, title: "Assurance santé", desc: "Couverture médicale pour vous et vos proches." },
        { icon: Plane, title: "Assurance voyage", desc: "Pour des déplacements sereins, partout dans le monde." },
        { icon: Scale, title: "Protection juridique", desc: "Conseils et soutien en cas de litige." },
      ]}
      sections={[
        {
          title: "Guides simples pour bien choisir",
          intro: "Comprendre l'essentiel sans le jargon des assureurs.",
          cards: [
            { title: "Faut-il assurer son mariage ?", desc: "Annulation, météo, prestataires défaillants : ce qui est couvert.", image: getAfricanImage("lifestyle", "ass-mariage"), tag: "Mariage" },
            { title: "Protéger ses bijoux de famille", desc: "Évaluation, conservation, assurance dédiée.", image: getAfricanImage("fashion", "ass-bijoux"), tag: "Bijoux" },
            { title: "Sécuriser son atelier ou sa boutique", desc: "Multirisque pro pour créateurs et commerçants.", image: getAfricanImage("fashion", "ass-atelier"), tag: "Pro" },
            { title: "Voyager couvert·e", desc: "Comparer les formules et lire les petites lignes.", image: getAfricanImage("fashion", "ass-voyage"), tag: "Voyage" },
            { title: "Santé : essentiel à connaître", desc: "Mutuelles, prises en charge, exclusions.", image: getAfricanImage("beauty", "ass-sante"), tag: "Santé" },
            { title: "Protection juridique du quotidien", desc: "Conflit de voisinage, litige commercial, droit du travail.", image: getAfricanImage("lifestyle", "ass-juridique"), tag: "Droit" },
          ],
        },
      ]}
      ctaTitle="Trouvez l'assurance qui vous convient"
      ctaDesc="Comparez les offres de nos partenaires panafricains certifiés."
      ctaLabel="Voir nos partenaires"
      ctaTo="/partenaires"
    />
  );
}
