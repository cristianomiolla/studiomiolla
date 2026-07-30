import Link from "next/link";
import { RevealOnScroll } from "@/components/RevealOnScroll";

// Placeholder articles - in futuro si potranno caricare da un CMS o da file MDX
const articoli = [
  {
    slug: "scadenze-fiscali-2026",
    title: "Scadenze fiscali 2026: le date da non dimenticare",
    excerpt:
      "Una panoramica completa delle principali scadenze fiscali per l\u2019anno in corso, con consigli pratici per organizzarsi al meglio.",
    date: "15 Gennaio 2026",
    category: "Fiscale",
  },
  {
    slug: "novita-contratti-lavoro",
    title: "Le novit\u00e0 sui contratti di lavoro: cosa cambia nel 2026",
    excerpt:
      "Analisi delle recenti modifiche normative in materia di contratti di lavoro e le implicazioni per datori di lavoro e dipendenti.",
    date: "8 Gennaio 2026",
    category: "Lavoro",
  },
  {
    slug: "regime-forfettario-guida",
    title: "Regime forfettario: guida completa per professionisti",
    excerpt:
      "Tutto quello che c\u2019\u00e8 da sapere sul regime forfettario: requisiti, vantaggi, limiti e come valutare se \u00e8 la scelta giusta.",
    date: "20 Dicembre 2025",
    category: "Fiscale",
  },
  {
    slug: "welfare-aziendale",
    title: "Welfare aziendale: un\u2019opportunit\u00e0 per le PMI",
    excerpt:
      "Come le piccole e medie imprese possono implementare piani di welfare per migliorare il benessere dei dipendenti e ottenere vantaggi fiscali.",
    date: "5 Dicembre 2025",
    category: "Lavoro",
  },
];

export default function ArticoliPage() {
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

      {/* Lista articoli */}
      <section className="px-[6vw] md:px-[4vw] pb-24 md:pb-40">
        <div className="max-w-[1500px] mx-auto">
          {articoli.map((articolo, i) => (
            <RevealOnScroll key={articolo.slug} delay={i * 100}>
              <Link
                href={`/articoli/${articolo.slug}`}
                className="group block py-10 md:py-14 border-t border-border"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-16">
                  <div className="md:col-span-2 flex items-baseline gap-4">
                    <span className="text-xs text-muted">{articolo.date}</span>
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
        </div>
      </section>
    </>
  );
}
