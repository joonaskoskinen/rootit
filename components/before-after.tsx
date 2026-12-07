const steps = [
  ["Kerro tarpeestasi", "Lähetä viesti ja kerro omin sanoin, miten voin auttaa."],
  ["Sovitaan työstä", "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan."],
  ["Asia etenee", "Toteutan sovitun työn ja pidän sinut ajan tasalla."],
]

export function BeforeAfter() {
  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Näin se toimii</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Helppoa alusta loppuun.</h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Sinun ei tarvitse tietää valmiiksi, mikä on vialla.</p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {steps.map(([title, description], index) => (
            <article key={title} className="border-t border-primary/50 pt-6">
              <span className="text-sm font-medium text-primary">0{index + 1}</span>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export { BeforeAfter as BeforeAfterSection }
