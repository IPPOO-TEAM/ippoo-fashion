import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ChevronDown } from "lucide-react";

type MegaMenuItem = {
  to: string;
  label: string;
  badge?: string;
};

type MegaMenuColumn = {
  title: string;
  items: MegaMenuItem[];
};

type MegaMenuCategory = {
  id: string;
  label: string;
  columns: MegaMenuColumn[];
};

// Configuration du mega menu
export const megaMenuConfig: MegaMenuCategory[] = [
  {
    id: "shop",
    label: "Shop",
    columns: [
      {
        title: "E-Commerce",
        items: [
          { to: "/marketplace", label: "Marketplace" },
          { to: "/catalogue", label: "Catalogue" },
          { to: "/catalogue-virtuel", label: "Catalogue Virtuel" },
          { to: "/boutiques", label: "Boutiques" },
        ],
      },
      {
        title: "Friperie",
        items: [
          { to: "/friperie", label: "Friperie" },
          { to: "/friperie/haut-de-gamme", label: "Haut de Gamme" },
          { to: "/daradarafo", label: "DaraDaraFo" },
          { to: "/reprise-seconde-vie", label: "Reprise & Seconde vie" },
        ],
      },
      {
        title: "Produits",
        items: [
          { to: "/vetements", label: "Vêtements" },
          { to: "/accessoires", label: "Accessoires" },
          { to: "/chaussures", label: "Chaussures" },
          { to: "/bijoux", label: "Bijoux" },
          { to: "/lunettes", label: "Lunettes" },
          { to: "/coffrets-chapeaux", label: "Coiffes & Chapeaux" },
        ],
      },
      {
        title: "Offres & Marché",
        items: [
          { to: "/promotions", label: "Promotions", badge: "HOT" },
          { to: "/nouveautes", label: "Nouveautés" },
          { to: "/cartes-cadeaux", label: "Cartes cadeaux" },
          { to: "/jour-de-marche", label: "Jour de marché" },
        ],
      },
    ],
  },
  {
    id: "mode",
    label: "Mode",
    columns: [
      {
        title: "Tendances",
        items: [
          { to: "/nouveautes", label: "Nouveautés", badge: "NEW" },
          { to: "/tendances", label: "Tendances" },
          { to: "/style", label: "Style" },
          { to: "/luxe", label: "Luxe" },
          { to: "/mode", label: "Mode" },
        ],
      },
      {
        title: "Spécialisé",
        items: [
          { to: "/mode-jeune", label: "Mode Jeune" },
          { to: "/mode-durable", label: "Mode Durable" },
          { to: "/cahier-tendances", label: "Cahier Tendances" },
          { to: "/relooking", label: "Relooking" },
          { to: "/marques", label: "Marques" },
        ],
      },
      {
        title: "Services",
        items: [
          { to: "/conseil-personnalise", label: "Conseil personnalisé" },
          { to: "/evolution-style", label: "Évolution & Style" },
        ],
      },
    ],
  },
  {
    id: "beaute",
    label: "Beauté",
    columns: [
      {
        title: "Cosmétique & Soins",
        items: [
          { to: "/beaute", label: "Beauté" },
          { to: "/cosmetique", label: "Cosmétique" },
          { to: "/maquillage", label: "Maquillage" },
          { to: "/coiffure", label: "Coiffure" },
        ],
      },
      {
        title: "Bien-être",
        items: [
          { to: "/zen", label: "Bien-Être" },
          { to: "/forme", label: "Forme" },
          { to: "/sport", label: "Sport" },
          { to: "/sante-esthetique", label: "Santé & Esthétique" },
        ],
      },
      {
        title: "Spécialisé",
        items: [
          { to: "/seduction", label: "Érotisme & Séduction" },
          { to: "/sexe", label: "Sexe & Bien-être" },
        ],
      },
    ],
  },
  {
    id: "textile",
    label: "Textile",
    columns: [
      {
        title: "Matières",
        items: [
          { to: "/tissus", label: "Tissus" },
          { to: "/textile", label: "Textile" },
          { to: "/mercerie", label: "Mercerie" },
        ],
      },
      {
        title: "Design",
        items: [
          { to: "/motifs", label: "Motifs" },
          { to: "/imprimes", label: "Imprimés" },
          { to: "/couleurs", label: "Couleurs" },
        ],
      },
      {
        title: "Création",
        items: [
          { to: "/decoration", label: "Décoration" },
          { to: "/formation-stylisme", label: "Formation Stylisme" },
        ],
      },
    ],
  },
  {
    id: "culture",
    label: "Culture",
    columns: [
      {
        title: "Générations",
        items: [
          { to: "/generations", label: "Générations" },
          { to: "/femmes-fortes", label: "Femmes Fortes" },
          { to: "/femmes-mamans", label: "Femmes & Mamans" },
          { to: "/femmes-enceintes", label: "Femmes Enceintes" },
          { to: "/nouveau-ne", label: "Nouveau-Né" },
        ],
      },
      {
        title: "Événements",
        items: [
          { to: "/mariages", label: "Mariages" },
          { to: "/evenements", label: "Événements" },
          { to: "/evenementiel", label: "Événementiel" },
          { to: "/traditions-dot", label: "Traditions & Dot" },
        ],
      },
      {
        title: "Héritage",
        items: [
          { to: "/cultures", label: "Cultures" },
          { to: "/dimension-culturelle", label: "Dimension Culturelle" },
          { to: "/transmission", label: "Transmission" },
          { to: "/representation", label: "Représentation" },
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    columns: [
      {
        title: "Professionnels",
        items: [
          { to: "/espace-vendeur", label: "Espace Vendeur" },
          { to: "/formation-stylisme", label: "Formation" },
          { to: "/partenaires", label: "Partenaires" },
        ],
      },
      {
        title: "Accompagnement",
        items: [
          { to: "/conseil-personnalise", label: "Conseil personnalisé" },
          { to: "/mode-therapie", label: "Mode & Thérapie" },
          { to: "/entretien", label: "Entretien" },
        ],
      },
    ],
  },
  {
    id: "communaute",
    label: "Communauté",
    columns: [
      {
        title: "Voix & Témoignages",
        items: [
          { to: "/dites-votre-verite", label: "Dites-nous votre vérité", badge: "NEW" },
          { to: "/histoires-inspirees", label: "Histoires inspirées du réel" },
          { to: "/vie-future-exemples", label: "Votre vie future par des exemples" },
          { to: "/cote-jubilatoire", label: "Côté jubilatoire" },
        ],
      },
      {
        title: "Couple & Mariage",
        items: [
          { to: "/univers-mariage", label: "L'univers du mariage" },
          { to: "/relations-amour", label: "Relations & vie amoureuse" },
          { to: "/accompagnement-emotionnel", label: "Accompagnement émotionnel" },
          { to: "/mariages", label: "Mariages" },
        ],
      },
      {
        title: "Contenu & Services",
        items: [
          { to: "/lire-ecouter", label: "Lire ou écouter" },
          { to: "/publicites-spots", label: "Publicités & spots" },
          { to: "/blog", label: "Blog & actualités" },
          { to: "/assurance-protection", label: "Assurance & Protection" },
        ],
      },
    ],
  },
  {
    id: "plus",
    label: "Plus",
    columns: [
      {
        title: "Communauté",
        items: [
          { to: "/rencontre", label: "Rencontre" },
          { to: "/club-ippoo", label: "Club IPPOO" },
          { to: "/communautes", label: "Communautés" },
          { to: "/recompenses", label: "Récompenses" },
          { to: "/jeux", label: "Jeux & Concours" },
          { to: "/mouvements", label: "Mouvements" },
        ],
      },
      {
        title: "Contenu",
        items: [
          { to: "/magazines", label: "Magazines" },
          { to: "/podcast", label: "Podcast" },
          { to: "/musiques", label: "Musiques & Mode" },
          { to: "/horoscope", label: "Horoscope" },
        ],
      },
      {
        title: "Lifestyle",
        items: [
          { to: "/lifestyle", label: "Lifestyle" },
        ],
      },
    ],
  },
];

type MegaMenuProps = {
  category: MegaMenuCategory;
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  alignRight?: boolean; // Pour aligner à droite si débordement
};

export function MegaMenuDropdown({ category, isActive, onMouseEnter, onMouseLeave, alignRight = false }: MegaMenuProps) {
  return (
    <div
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Trigger */}
      <button
        className="flex items-center gap-1 px-4 py-5 uppercase tracking-[0.1em] transition-colors hover:text-[#D4523A]"
        style={{
          fontSize: "11px",
          fontWeight: 600,
          color: isActive ? "#D4523A" : "#1A1A1A",
        }}
      >
        <span dangerouslySetInnerHTML={{ __html: category.label }} />
        <ChevronDown
          size={14}
          style={{
            transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full pt-2 z-50`}
            style={{ minWidth: "700px" }}
          >
            <div
              className="bg-white shadow-2xl border border-black/5"
              style={{
                borderRadius: "0",
              }}
            >
              <div className="grid gap-8 p-8" style={{ gridTemplateColumns: `repeat(${category.columns.length}, 1fr)` }}>
                {category.columns.map((column, idx) => (
                  <div key={idx}>
                    <h3
                      className="uppercase tracking-[0.12em] mb-4 pb-2 border-b border-[#D4523A]/20"
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#D4523A",
                      }}
                      dangerouslySetInnerHTML={{ __html: column.title }}
                    />
                    <ul className="space-y-2">
                      {column.items.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="flex items-center justify-between group hover:text-[#D4523A] transition-colors"
                            style={{ fontSize: "13px" }}
                          >
                            <span dangerouslySetInnerHTML={{ __html: item.label }} />
                            {item.badge && (
                              <span
                                className="bg-[#D4523A] text-white px-2 py-0.5 uppercase tracking-wider"
                                style={{ fontSize: "8px", fontWeight: 700 }}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
