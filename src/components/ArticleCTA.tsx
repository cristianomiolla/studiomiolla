import Link from "next/link";

export function ArticleCTA() {
  return (
    <div className="mt-16 p-8 md:p-12 border border-border bg-[#fafaf8]">
      <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
        Hai bisogno di assistenza?
      </h3>
      <p className="text-muted leading-relaxed mb-8 max-w-lg">
        Se hai dubbi o necessiti di una consulenza personalizzata su questo
        argomento, il nostro studio e' a tua disposizione.
      </p>
      <Link
        href="/contatti"
        className="inline-block border border-foreground text-foreground px-8 py-4 text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300"
      >
        Contattaci
      </Link>
    </div>
  );
}
