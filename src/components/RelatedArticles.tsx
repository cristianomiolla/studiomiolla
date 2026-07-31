import Link from "next/link";
import type { ArticleMeta } from "@/lib/format";
import { formatDate } from "@/lib/format";

interface RelatedArticlesProps {
  articles: ArticleMeta[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <div className="mt-20 pt-16 border-t border-border">
      <p className="text-xs uppercase tracking-widest text-muted mb-4">
        Articoli correlati
      </p>
      <h3 className="text-2xl md:text-3xl font-serif font-bold mb-12">
        Potrebbe interessarti anche
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articoli/${article.slug}`}
            className="group block"
          >
            <span className="text-xs text-muted">
              {formatDate(article.date)}
            </span>
            <h4 className="text-lg font-serif font-bold mt-2 mb-3 group-hover:text-muted transition-colors duration-300">
              {article.title}
            </h4>
            <p className="text-sm text-muted leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
            <span className="inline-block mt-4 text-xs uppercase tracking-widest text-accent">
              {article.category}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
