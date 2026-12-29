import { Gauge, ShieldCheck, Smartphone } from "lucide-react"

const HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: "Suunniteltu puhelimelle",
    text: "Sivua on helppo lukea ja käyttää pienelläkin näytöllä.",
  },
  {
    icon: Gauge,
    title: "Latautuu nopeasti",
    text: "Jos sivu avautuu parin sekunnin sijaan yhdeksässä, asiakas on voinut jo siirtyä kilpailijalle.",
  },
  {
    icon: ShieldCheck,
    title: "Herättää luottamusta",
    text: "Viimeistelty sivu antaa yrityksestäsi ammattimaisen ensivaikutelman.",
  },
]

export function Differentiation() {
  return (
    <section id="ero" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Käsin tehty</p>
            <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Ei taas yhtä <span className="headline-italic">samannäköistä</span> sivua
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Valmispohjilla ja pelkillä tekoälykehotteilla syntyy helposti sivuja, jotka näyttävät samalta kuin kaikki muutkin. Mekin käytämme tekoälyä, mutta työkaluna. Ilme, rakenne ja viimeistely suunnitellaan käsin juuri sinun yrityksellesi.
            </p>
          </div>

          <ul className="border-t border-border">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 border-b border-border py-7">
                <Icon className="mt-1 size-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-medium text-foreground sm:text-2xl">{title}</h3>
                  <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
