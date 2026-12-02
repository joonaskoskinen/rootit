import { SectionHeading } from "@/components/section-heading"

const STEPS = [["Kerro tarpeestasi", "Lähetä viesti ja kerro omin sanoin, miten voin auttaa."], ["Sovitaan työstä", "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan."], ["Toteutan sovitun työn", "Pidän sinut ajan tasalla ja kerron, kun työ on valmis."]]

export function BeforeAfter() {
  return (
    <section id="miten-toimii" className="scroll-mt-20 border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="editorial-reveal"><SectionHeading eyebrow="Näin se toimii" title="Yhteydenotosta ratkaisuun" description="Kerro tarpeestasi, niin katsotaan miten voin auttaa." /></div>
        <div className="editorial-reveal mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map(([title, description]) => <article key={title} className="step-line border-t border-border pt-6"><h3 className="text-xl font-semibold text-foreground">{title}</h3><p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}
        </div>
      </div>
    </section>
  )
}

export { BeforeAfter as BeforeAfterSection }
