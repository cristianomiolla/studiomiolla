import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { formatDate } from "./format";
import type { ArticleMeta, Article } from "./format";

export type { ArticleMeta, Article };
export { formatDate };

const articlesDirectory = path.join(process.cwd(), "content/articoli");

export function getAllArticles(): ArticleMeta[] {
  const files = fs.readdirSync(articlesDirectory);

  const articles = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const fullPath = path.join(articlesDirectory, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title,
        excerpt: data.excerpt,
        date: data.date,
        category: data.category,
        tags: data.tags || [],
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return articles;
}

export function getArticleBySlug(slug: string): Article | null {
  const fullPath = path.join(articlesDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    category: data.category,
    tags: data.tags || [],
    content,
  };
}

export function getRelatedArticles(
  currentSlug: string,
  category: string,
  tags: string[],
  limit = 3
): ArticleMeta[] {
  const all = getAllArticles().filter((a) => a.slug !== currentSlug);

  const scored = all.map((article) => {
    let score = 0;
    if (article.category === category) score += 3;
    const commonTags = article.tags.filter((t) => tags.includes(t));
    score += commonTags.length;
    return { article, score };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.article);
}

export function getCategories(): string[] {
  const articles = getAllArticles();
  const categories = [...new Set(articles.map((a) => a.category))];
  return categories.sort();
}

