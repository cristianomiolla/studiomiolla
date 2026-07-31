import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
  formatDate,
} from "@/lib/articles";
import { ArticleCTA } from "@/components/ArticleCTA";
import { ShareButtons } from "@/components/ShareButtons";
import { RelatedArticles } from "@/components/RelatedArticles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) return {};

  return {
    title: `${article.title} | Studio Miolla`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: ["Studio Miolla"],
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const relatedArticles = getRelatedArticles(
    article.slug,
    article.category,
    article.tags
  );

  return (
    <>
      {/* Header */}
      <section className="px-[6vw] md:px-[4vw] pt-32 md:pt-44 pb-12 md:pb-16">
        <div className="max-w-[800px] mx-auto">
          <Link
            href="/articoli"
            className="underline-hover inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted mb-8"
          >
            <span>&larr;</span>
            Tutti gli articoli
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs uppercase tracking-widest text-accent">
              {article.category}
            </span>
            <span className="text-xs text-muted">
              {formatDate(article.date)}
            </span>
          </div>

          <h1 className="fade-up text-[clamp(1.8rem,5vw,3.5rem)] font-serif font-bold leading-[1.1] mb-6">
            {article.title}
          </h1>

          <p className="fade-up fade-up-delay-1 text-lg md:text-xl text-muted leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-[6vw] md:px-[4vw] pb-16 md:pb-24">
        <div className="max-w-[800px] mx-auto">
          <article className="prose">
            <MDXRemote source={article.content} />
          </article>

          <ShareButtons title={article.title} slug={article.slug} />

          <ArticleCTA />

          <RelatedArticles articles={relatedArticles} />
        </div>
      </section>

      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            author: {
              "@type": "Organization",
              name: "Studio Miolla",
            },
            publisher: {
              "@type": "Organization",
              name: "Studio Miolla",
            },
          }),
        }}
      />
    </>
  );
}
