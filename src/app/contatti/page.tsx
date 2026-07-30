import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function ContattiPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-[6vw] md:px-[4vw] pt-32 md:pt-44 pb-16 md:pb-24">
        <div className="max-w-[1500px] mx-auto">
          <p className="fade-up text-xs uppercase tracking-widest text-muted mb-4">
            Contatti
          </p>
          <h1 className="fade-up fade-up-delay-1 text-[clamp(2rem,6vw,5rem)] font-serif font-bold leading-[0.95]">
            Restiamo
            <br />
            in contatto.
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="px-[6vw] md:px-[4vw] pb-24 md:pb-40">
        <div className="max-w-[1500px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            {/* Info */}
            <div className="md:col-span-5">
              <RevealOnScroll>
                <p className="text-lg md:text-xl text-muted leading-relaxed mb-12">
                  Per fissare un appuntamento, richiedere un preventivo o
                  semplicemente per un confronto, non esitate a contattarci.
                  Saremo lieti di ascoltarvi.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={150}>
                <div className="space-y-10">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted mb-3">
                      Indirizzo
                    </p>
                    <p className="text-lg leading-relaxed">
                      Via Example, 00
                      <br />
                      70100 Bari (BA)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted mb-3">
                      Email
                    </p>
                    <a
                      href="mailto:info@studiomiolla.it"
                      className="underline-hover text-lg"
                    >
                      info@studiomiolla.it
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted mb-3">
                      Telefono
                    </p>
                    <a
                      href="tel:+390801234567"
                      className="underline-hover text-lg"
                    >
                      +39 080 123 4567
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted mb-3">
                      Orari
                    </p>
                    <p className="text-lg leading-relaxed">
                      Luned&igrave; &ndash; Venerd&igrave;
                      <br />
                      09:00 &ndash; 13:00 / 15:00 &ndash; 18:30
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            {/* Form */}
            <div className="md:col-span-6 md:col-start-7">
              <RevealOnScroll delay={200}>
                <form className="space-y-8">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-widest text-muted mb-3"
                    >
                      Nome e Cognome
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full bg-transparent border-b border-border py-3 text-lg focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-widest text-muted mb-3"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full bg-transparent border-b border-border py-3 text-lg focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs uppercase tracking-widest text-muted mb-3"
                    >
                      Telefono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full bg-transparent border-b border-border py-3 text-lg focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs uppercase tracking-widest text-muted mb-3"
                    >
                      Messaggio
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full bg-transparent border-b border-border py-3 text-lg focus:outline-none focus:border-foreground transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-block border border-foreground text-foreground px-8 py-4 text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300"
                  >
                    Invia messaggio
                  </button>
                </form>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
