"use client";

import { useState } from "react";
import Link from "next/link";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import type { ArticleMeta } from "@/lib/format";
import { formatDate } from "@/lib/format";

interface ArticleListProps {
  articles: ArticleMeta[];
  categories: string[];
}

export function ArticleList({ articles, categories }: ArticleListProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? articles.filter((a) => a.category === activeCategory)
    : articles;

  return (
    <>
      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-4 mb-12 md:mb-16">
        <button
          onClick={() => setActiveCategory(null)}
          className={`text-xs uppercase tracking-widest transition-colors duration-300 ${
            activeCategory === null
              ? "text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          Tutti
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs uppercase tracking-widest transition-colors duration-300 ${
              activeCategory === cat
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article list */}
      {filtered.map((articolo, i) => (
        <RevealOnScroll key={articolo.slug} delay={i * 100}>
          <Link
            href={`/articoli/${articolo.slug}`}
            className="group block py-10 md:py-14 border-t border-border"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-16">
              <div className="md:col-span-2 flex items-baseline gap-4">
                <span className="text-xs text-muted">
                  {formatDate(articolo.date)}
                </span>
              </div>
              <div className="md:col-span-6">
                <h2 className="text-xl md:text-2xl font-serif font-bold mb-3 group-hover:text-muted transition-colors duration-300">
                  {articolo.title}
                </h2>
                <p className="text-muted leading-relaxed">
                  {articolo.excerpt}
                </p>
              </div>
              <div className="md:col-span-2 md:col-start-11 flex items-start md:justify-end">
                <span className="text-xs uppercase tracking-widest text-accent">
                  {articolo.category}
                </span>
              </div>
            </div>
          </Link>
        </RevealOnScroll>
      ))}

      {filtered.length === 0 && (
        <p className="text-muted py-16 text-center">
          Nessun articolo in questa categoria.
        </p>
      )}
    </>
  );
}
