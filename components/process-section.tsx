import { ClipboardCheck, FileCheck2, LifeBuoy, Wrench } from "lucide-react"

const steps = [
  {
    icon: ClipboardCheck,
    title: "Ilmainen kartoitus",
    description:
      "Käydään läpi nykyiset sivut, SEO:n ja GEO-näkyvyyden sekä kehitysehdotukset. Jos sivuja ei vielä ole, käydään läpi tarpeesi.",
  },
  {
    icon: FileCheck2,
    title: "Selkeä ehdotus",
    description: "Saat ehdotuksen sopivasta paketista ja hinnan etukäteen. Päätät itse, jatketaanko.",
  },
  {
    icon: Wrench,
    title: "Toteutus",
    description: "Toteutan sivut tai uudistuksen sovitulla laajuudella. Korjauskierrosten määrä lukee paketissa.",
  },
  {
    icon: LifeBuoy,
    title: "Ylläpito ja kehitys",
    description: "Halutessasi huolehdin hostingista, päivityksistä, SEO:sta, GEO:sta ja jatkuvasta kehityksestä.",
  },
]

export function ProcessSection() {
  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Näin se toimii</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Ilmainen kartoitus <em className="hero-emphasis">ensimmäisenä.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Kartoitus on 0 € eikä sido mihinkään. Sinun ei tarvitse tietää etukäteen, mitä tarvitset.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, description }) => (
            <article key={title} className="glass-surface flex flex-col rounded-2xl border p-7 sm:p-8">
              <div className="flex size-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-8 text-xl font-medium text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
