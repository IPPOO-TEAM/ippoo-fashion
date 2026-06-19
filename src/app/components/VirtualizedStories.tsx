import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Story {
  id: number;
  label: string;
  image: string;
  color: string;
  to: string;
}

interface VirtualizedStoriesProps {
  stories: Story[];
}

/**
 * Composant Stories optimisé avec rendu progressif
 * Rend les stories par chunks de 12 pour éviter les Long Tasks
 */
export const VirtualizedStories = React.memo(({ stories }: VirtualizedStoriesProps) => {
  const [visibleCount, setVisibleCount] = React.useState(12);
  const timeoutRef = React.useRef<number>();

  React.useEffect(() => {
    // Rendre progressivement les stories restantes sans bloquer le thread
    if (visibleCount < stories.length) {
      timeoutRef.current = window.requestIdleCallback
        ? window.requestIdleCallback(() => {
            setVisibleCount(prev => Math.min(prev + 12, stories.length));
          }, { timeout: 2000 })
        : window.setTimeout(() => {
            setVisibleCount(prev => Math.min(prev + 12, stories.length));
          }, 100);
    }

    return () => {
      if (timeoutRef.current) {
        if (typeof window.requestIdleCallback === 'function') {
          window.cancelIdleCallback(timeoutRef.current);
        } else {
          window.clearTimeout(timeoutRef.current);
        }
      }
    };
  }, [visibleCount, stories.length]);

  const visibleStories = stories.slice(0, visibleCount);

  return (
    <div className="flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide justify-start lg:[&>*:first-child]:ml-auto lg:[&>*:last-child]:mr-auto">
      {visibleStories.map((s) => (
        <StoryItem key={s.id} story={s} />
      ))}
    </div>
  );
});

VirtualizedStories.displayName = "VirtualizedStories";

/**
 * Story item memoized pour éviter les re-renders
 */
const StoryItem = React.memo(({ story }: { story: Story }) => (
  <Link to={story.to} className="flex flex-col items-center gap-2 shrink-0 group">
    <div
      className="w-16 h-16 lg:w-[72px] lg:h-[72px] rounded-full p-[2.5px] group-hover:scale-105 transition-transform duration-300"
      style={{ background: `linear-gradient(135deg, ${story.color}, ${story.color}88)` }}
    >
      <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
        <ImageWithFallback
          src={story.image}
          alt={story.label}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
      </div>
    </div>
    <span
      className="text-[#6B6355] uppercase tracking-wider group-hover:text-[#D4523A] transition-colors"
      style={{ fontSize: "9px", fontWeight: 700 }}
      dangerouslySetInnerHTML={{ __html: story.label }}
    />
  </Link>
));

StoryItem.displayName = "StoryItem";
