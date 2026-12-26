const STEPS = [
  {
    number: "01",
    title: "Ilmainen kartoitus",
    description: "Kerrot tilanteestasi. Käyn sivusi tai tarpeesi läpi ja kerron, mitä kannattaa tehdä.",
  },
  {
    number: "02",
    title: "Ehdotus ja hinta",
    description: "Saat selkeän ehdotuksen ja hinnan etukäteen. Päätät itse, jatketaanko.",
  },
  {
    number: "03",
    title: "Toteutus",
    description: "Rakennan tai uudistan sivuston sovitulla laajuudella.",
  },
  {
    number: "04",
    title: "Ylläpito ja kehitys",
    description: "Halutessasi hoidan päivitykset, SEO:n ja GEO:n — sinä keskityt yritykseesi.",
  },
]

export function ProcessSection() {
  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Näin se toimii
            </p>
            <h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl">
              Neljä askelta <em className="hero-emphasis">valmiiseen sivustoon.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Kartoitus on 0 € eikä sido mihinkään.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="border-t border-foreground/20 pt-5">
              <span className="font-display text-sm font-semibold tabular-nums text-primary">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
