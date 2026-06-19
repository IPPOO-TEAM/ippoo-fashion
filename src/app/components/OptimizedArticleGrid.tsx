import React from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Clock, TrendingUp, Heart, Bookmark } from "lucide-react";

interface Article {
  id?: number;
  title: string;
  excerpt?: string;
  image: string;
  category?: string;
  readTime?: string;
  date?: string;
  tags?: string[];
  to?: string;
}

interface OptimizedArticleGridProps {
  articles: Article[];
  variant?: "default" | "compact" | "featured";
  className?: string;
}

/**
 * Composant optimisé pour afficher une grille d'articles
 * Utilise React.memo pour éviter les re-rendus inutiles
 */
export const OptimizedArticleGrid = React.memo(({
  articles,
  variant = "default",
  className = ""
}: OptimizedArticleGridProps) => {
  return (
    <div className={`grid gap-6 ${
      variant === "compact" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" :
      variant === "featured" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" :
      "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    } ${className}`}>
      {articles.map((article, index) => (
        <ArticleCard key={article.id || index} article={article} variant={variant} />
      ))}
    </div>
  );
});

OptimizedArticleGrid.displayName = "OptimizedArticleGrid";

/**
 * Carte d'article mémorisée
 */
const ArticleCard = React.memo(({ article, variant }: { article: Article; variant: string }) => {
  return (
    <Link
      to={article.to || "#"}
      className="group block overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {article.category && (
          <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {article.category}
          </div>
        )}
      </div>

      <div className={variant === "compact" ? "p-3" : "p-4"}>
        <h3 className={`font-semibold text-gray-900 line-clamp-2 group-hover:text-[#D4523A] transition-colors ${
          variant === "compact" ? "text-sm mb-1" : "text-base mb-2"
        }`}>
          {article.title}
        </h3>

        {article.excerpt && variant !== "compact" && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {article.excerpt}
          </p>
        )}

        <div className="flex items-center gap-3 text-xs text-gray-500">
          {article.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
          )}
          {article.date && (
            <span>{article.date}</span>
          )}
        </div>

        {article.tags && article.tags.length > 0 && variant !== "compact" && (
          <div className="flex flex-wrap gap-1 mt-3">
            {article.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
});

ArticleCard.displayName = "ArticleCard";
