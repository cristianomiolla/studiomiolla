import { RevealOnScroll } from "@/components/RevealOnScroll";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center px-[6vw] md:px-[4vw] pt-24">
        <div className="max-w-[1500px] mx-auto w-full">
          <h1 className="fade-up text-[clamp(2.5rem,8vw,7rem)] font-serif font-bold leading-[0.95] mb-8">
            Ci prendiamo
            <br />
            cura dei numeri,
            <br />
            <span className="text-muted">voi del resto.</span>
          </h1>
          <p className="fade-up fade-up-delay-2 text-lg md:text-xl text-muted max-w-xl leading-relaxed">
            Studio di consulenza fiscale e del lavoro a Bari.
            <br />
            Accompagniamo privati e imprese con competenza, chiarezza e dedizione.
          </p>
        </div>
      </section>

      {/* Chi siamo */}
      <section className="px-[6vw] md:px-[4vw] py-32 md:py-48">
        <div className="max-w-[1500px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <RevealOnScroll>
                <p className="text-xs uppercase tracking-widest text-muted mb-4">
                  Lo studio
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold">
                  Un approccio
                  <br />
                  personale.
                </h2>
              </RevealOnScroll>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <RevealOnScroll delay={150}>
                <p className="text-lg md:text-xl leading-relaxed text-muted mb-8">
                  Lo Studio Miolla nasce a Bari con l&apos;obiettivo di offrire
                  un servizio di consulenza fiscale e del lavoro su misura.
                  Crediamo che ogni cliente meriti attenzione, ascolto e soluzioni
                  pensate per le sue specifiche esigenze.
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-muted">
                  Il nostro lavoro si fonda su tre principi: competenza tecnica,
                  trasparenza nella comunicazione e una relazione di fiducia
                  costruita nel tempo. Non siamo un grande studio, e questa
                  &egrave; la nostra forza.
                </p>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Servizi preview */}
      <section className="px-[6vw] md:px-[4vw] py-32 md:py-48 border-t border-border">
        <div className="max-w-[1500px] mx-auto">
          <RevealOnScroll>
            <p className="text-xs uppercase tracking-widest text-muted mb-4">
              Cosa facciamo
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-16 md:mb-24">
              I nostri servizi.
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-12">
            {[
              {
                title: "Consulenza Fiscale",
                desc: "Dichiarazioni dei redditi, pianificazione fiscale, assistenza in materia tributaria per privati e imprese.",
              },
              {
                title: "Consulenza del Lavoro",
                desc: "Gestione del personale, elaborazione paghe e contributi, contrattualistica e adempimenti.",
              },
              {
                title: "Assistenza Societaria",
                desc: "Costituzione di societ\u00e0, bilanci, adempimenti camerali e supporto nella gestione ordinaria.",
              },
            ].map((service, i) => (
              <RevealOnScroll key={service.title} delay={i * 150}>
                <div className="group">
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-xs text-muted font-mono">
                      0{i + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif font-bold">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted leading-relaxed pl-8">
                    {service.desc}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={500}>
            <div className="mt-16 md:mt-24">
              <Link
                href="/servizi"
                className="underline-hover inline-flex items-center gap-2 text-sm uppercase tracking-widest text-foreground"
              >
                Tutti i servizi
                <span className="text-lg">&rarr;</span>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[6vw] md:px-[4vw] py-32 md:py-48">
        <div className="max-w-[1500px] mx-auto">
          <RevealOnScroll className="text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold mb-8">
              Parliamone.
            </h2>
            <p className="text-lg md:text-xl text-muted max-w-lg mx-auto mb-12 leading-relaxed">
              Che si tratti di una consulenza, di un dubbio o di un nuovo progetto,
              siamo qui per ascoltarvi.
            </p>
            <Link
              href="/contatti"
              className="inline-block border border-foreground text-foreground px-8 py-4 text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Contattaci
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
