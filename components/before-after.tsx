import { MessageSquareText, ClipboardCheck, Wrench } from "lucide-react"

const steps = [
  { icon: MessageSquareText, title: "Kerro tarpeestasi", description: "Lähetä viesti ja kerro omin sanoin, miten voin auttaa." },
  { icon: ClipboardCheck, title: "Sovitaan työstä", description: "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan." },
  { icon: Wrench, title: "Asia etenee", description: "Toteutan sovitun työn ja pidän sinut ajan tasalla." },
]

const auditItems = [
  "Nopeus",
  "Mobiilinäkymä",
  "Lomake",
  "Otsikot ja kuvaukset",
  "Hakukoneasetukset",
  "Näkyvyys tekoälyhauissa",
]

export function BeforeAfter() {
  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Näin se toimii</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Näin saat apua.</h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Sinun ei tarvitse tietää valmiiksi, mikä on vialla.</p>
        </div>
        <div className="mt-12 grid overflow-hidden rounded-3xl border border-border md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex flex-col border-b border-border p-7 last:border-b-0 sm:p-8 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="flex size-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary"><Icon className="size-5" strokeWidth={1.6} aria-hidden="true" /></div>
              <h3 className="mt-8 text-xl font-medium text-foreground">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-6 rounded-3xl border border-border bg-secondary/20 p-7 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12">
          <div>
            <h3 className="text-lg font-medium text-foreground">Mitä ilmainen kartoitus sisältää</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {auditItems.map((item) => (
                <li key={item} className="rounded-full border border-border bg-background/40 px-3.5 py-1.5 text-sm text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Käyn listan läpi ja kerron, mitä kannattaa korjata ensin ja mitä se maksaisi. Saat lyhyen
            yhteenvedon sähköpostiisi. Vastaan arkisin 24 tunnin sisällä.
          </p>
        </div>
      </div>
    </section>
  )
}
