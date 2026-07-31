import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-[1500px] mx-auto px-[6vw] md:px-[4vw] py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <p className="text-base md:text-xl font-serif font-bold tracking-[0.2em] uppercase text-foreground mb-4">
              Studio <span className="text-muted mx-0.5">·</span> Miolla
            </p>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Consulenza fiscale e del lavoro.
              <br />
              Al fianco di privati e imprese, con competenza e attenzione.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs uppercase tracking-widest text-muted mb-4">
              Navigazione
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/" className="underline-hover text-sm text-foreground w-fit">
                Studio
              </Link>
              <Link href="/servizi" className="underline-hover text-sm text-foreground w-fit">
                Servizi
              </Link>
              <Link href="/articoli" className="underline-hover text-sm text-foreground w-fit">
                Articoli
              </Link>
              <Link href="/contatti" className="underline-hover text-sm text-foreground w-fit">
                Contatti
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs uppercase tracking-widest text-muted mb-4">
              Contatti
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <p>Bari, Italia</p>
              <a
                href="mailto:info@studiomiolla.it"
                className="underline-hover text-foreground w-fit"
              >
                info@studiomiolla.it
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Studio Miolla. Tutti i diritti riservati.
          </p>
          <p className="text-xs text-muted">
            P.IVA 00000000000
          </p>
        </div>
      </div>
    </footer>
  );
}
