import React from "react";
import { Link } from "react-router";
import { LucideIcon } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Pillar {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  desc: string;
  to: string;
  color: string;
  image: string;
}

interface OptimizedPillarGridProps {
  pillars: Pillar[];
  visibleCount?: number;
}

/**
 * Composant optimisé pour afficher une grille de piliers
 * Rendu progressif pour éviter les Long Tasks
 */
export const OptimizedPillarGrid = React.memo(({ pillars, visibleCount }: OptimizedPillarGridProps) => {
  const [renderedCount, setRenderedCount] = React.useState(visibleCount || 6);
  const timeoutRef = React.useRef<number>();

  React.useEffect(() => {
    // Rendre progressivement le reste des piliers
    if (renderedCount < pillars.length) {
      timeoutRef.current = window.requestIdleCallback
        ? window.requestIdleCallback(() => {
            setRenderedCount(pillars.length);
          })
        : window.setTimeout(() => {
            setRenderedCount(pillars.length);
          }, 100);
    }

    return () => {
      if (timeoutRef.current) {
        if (window.cancelIdleCallback) {
          window.cancelIdleCallback(timeoutRef.current);
        } else {
          clearTimeout(timeoutRef.current);
        }
      }
    };
  }, [renderedCount, pillars.length]);

  const visiblePillars = pillars.slice(0, renderedCount);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {visiblePillars.map((pillar, index) => (
        <PillarCard key={index} pillar={pillar} index={index} />
      ))}
    </div>
  );
});

OptimizedPillarGrid.displayName = "OptimizedPillarGrid";

/**
 * Carte de pilier mémorisée
 */
const PillarCard = React.memo(({ pillar, index }: { pillar: Pillar; index: number }) => {
  const Icon = pillar.icon;

  return (
    <Link
      to={pillar.to}
      className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={pillar.image}
          alt={pillar.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: pillar.color }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">{pillar.title}</h3>
              <p className="text-white/90 text-sm">{pillar.subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-600 text-sm line-clamp-2">{pillar.desc}</p>
      </div>
    </Link>
  );
});

PillarCard.displayName = "PillarCard";
