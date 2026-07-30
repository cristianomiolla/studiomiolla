import { RevealOnScroll } from "@/components/RevealOnScroll";

const servizi = [
  {
    title: "Consulenza Fiscale",
    items: [
      "Dichiarazione dei redditi (persone fisiche, societ\u00e0, enti)",
      "Pianificazione fiscale e ottimizzazione tributaria",
      "Assistenza in caso di accertamenti e contenzioso tributario",
      "Consulenza IVA e imposte indirette",
      "Comunicazioni e adempimenti con l\u2019Agenzia delle Entrate",
    ],
  },
  {
    title: "Consulenza del Lavoro",
    items: [
      "Elaborazione paghe e contributi",
      "Gestione rapporti di lavoro e contrattualistica",
      "Adempimenti previdenziali e assistenziali",
      "Consulenza su incentivi e agevolazioni per le assunzioni",
      "Gestione delle controversie di lavoro",
    ],
  },
  {
    title: "Assistenza Societaria",
    items: [
      "Costituzione e trasformazione di societ\u00e0",
      "Redazione e deposito bilanci",
      "Adempimenti presso il Registro delle Imprese",
      "Operazioni straordinarie (fusioni, scissioni, cessioni)",
      "Consulenza sulla governance societaria",
    ],
  },
  {
    title: "Contabilit\u00e0 e Bilancio",
    items: [
      "Tenuta della contabilit\u00e0 ordinaria e semplificata",
      "Redazione di bilanci e situazioni patrimoniali",
      "Reportistica periodica e analisi economico-finanziaria",
      "Consulenza su principi contabili nazionali",
    ],
  },
  {
    title: "Consulenza per Start-up",
    items: [
      "Scelta della forma giuridica pi\u00f9 adatta",
      "Business plan e analisi di fattibilit\u00e0",
      "Accesso a bandi, incentivi e finanziamenti agevolati",
      "Supporto nei primi adempimenti fiscali e contributivi",
    ],
  },
];

export default function ServiziPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-[6vw] md:px-[4vw] pt-32 md:pt-44 pb-16 md:pb-24">
        <div className="max-w-[1500px] mx-auto">
          <p className="fade-up text-xs uppercase tracking-widest text-muted mb-4">
            Servizi
          </p>
          <h1 className="fade-up fade-up-delay-1 text-[clamp(2rem,6vw,5rem)] font-serif font-bold leading-[0.95]">
            Quello che
            <br />
            sappiamo fare.
          </h1>
        </div>
      </section>

      {/* Lista servizi */}
      <section className="px-[6vw] md:px-[4vw] pb-24 md:pb-40">
        <div className="max-w-[1500px] mx-auto">
          {servizi.map((servizio, i) => (
            <RevealOnScroll key={servizio.title} delay={i * 100}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16 py-12 md:py-16 border-t border-border">
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs text-muted font-mono">
                    0{i + 1}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold">
                    {servizio.title}
                  </h2>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <ul className="space-y-3">
                    {servizio.items.map((item) => (
                      <li
                        key={item}
                        className="text-muted leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-accent mt-1.5 text-[8px]">&#9679;</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}
