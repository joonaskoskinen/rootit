import { SectionHeading } from "@/components/section-heading"

const STEPS = [["01", "Kerro ongelmasta", "Lähetä viesti ja kuvaile ongelma omin sanoin."], ["02", "Sovitaan työstä", "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan."], ["03", "Selvitän ongelman", "Autan mahdollisuuksien mukaan etänä ja kerron, mitä tehtiin."]]

export function BeforeAfter() {
  return (
    <section id="miten-toimii" className="scroll-mt-20 border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="editorial-reveal"><SectionHeading eyebrow="Näin se toimii" title="Yhteydenotosta ratkaisuun" description="Kerro ongelmasta, niin katsotaan miten voin auttaa." /></div>
        <div className="editorial-reveal mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map(([number, title, description]) => <article key={number} className="step-line border-t border-border pt-6"><span className="font-mono text-sm text-primary">{number} / 03</span><h3 className="mt-7 text-xl font-semibold text-foreground">{title}</h3><p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}
        </div>
      </div>
    </section>
  )
}

export { BeforeAfter as BeforeAfterSection }
