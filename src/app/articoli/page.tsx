import type { Metadata } from "next";
import { getAllArticles, getCategories, formatDate } from "@/lib/articles";
import { ArticleList } from "@/components/ArticleList";

export const metadata: Metadata = {
  title: "Articoli | Studio Miolla",
  description:
    "Approfondimenti e aggiornamenti su fiscalita, lavoro e consulenza aziendale dallo Studio Miolla di Bari.",
};

export default function ArticoliPage() {
  const articles = getAllArticles();
  const categories = getCategories();

  return (
    <>
      {/* Hero */}
      <section className="px-[6vw] md:px-[4vw] pt-32 md:pt-44 pb-16 md:pb-24">
        <div className="max-w-[1500px] mx-auto">
          <p className="fade-up text-xs uppercase tracking-widest text-muted mb-4">
            Articoli
          </p>
          <h1 className="fade-up fade-up-delay-1 text-[clamp(2rem,6vw,5rem)] font-serif font-bold leading-[0.95]">
            Approfondimenti
            <br />
            e aggiornamenti.
          </h1>
        </div>
      </section>

      {/* Lista articoli con filtri */}
      <section className="px-[6vw] md:px-[4vw] pb-24 md:pb-40">
        <div className="max-w-[1500px] mx-auto">
          <ArticleList articles={articles} categories={categories} />
        </div>
      </section>
    </>
  );
}
