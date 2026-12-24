import { MessageSquareText, ClipboardCheck, Wrench } from "lucide-react"

const steps = [
  { icon: MessageSquareText, title: "Kerro tarpeestasi", description: "Lähetä viesti ja kerro omin sanoin, miten voin auttaa." },
  { icon: ClipboardCheck, title: "Sovitaan työstä", description: "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan." },
  { icon: Wrench, title: "Asia etenee", description: "Toteutan sovitun työn ja pidän sinut ajan tasalla." },
]

export function BeforeAfter() {
  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Näin se toimii</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Näin saat <em className="hero-emphasis">apua.</em></h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Sinun ei tarvitse tietää valmiiksi, mikä on vialla.</p>
        </div>
        <ol className="glass-surface mt-12 grid overflow-hidden rounded-3xl border md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="step-line flex flex-col border-b border-border p-7 last:border-b-0 sm:p-8 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary"><Icon className="size-5" strokeWidth={1.6} aria-hidden="true" /></div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Vaihe {index + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-medium text-foreground">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export { BeforeAfter as BeforeAfterSection }
