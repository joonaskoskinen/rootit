import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const STEPS = [["1", "Kerro ongelmasta", "Lähetä viesti ja kuvaile ongelma omin sanoin."], ["2", "Sovitaan työstä", "Kerron, miten voin auttaa ja mitä työ maksaa tai mitä sen arvioidaan maksavan."], ["3", "Selvitän ongelman", "Autan mahdollisuuksien mukaan etänä ja kerron, mitä tehtiin."]]

export function BeforeAfter() {
  return <section id="miten-toimii" className="border-t border-border bg-secondary/30 scroll-mt-20"><div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8"><SectionHeading eyebrow="Näin se toimii" title="Yhteydenotosta ratkaisuun" description="Kerro ongelmasta, niin katsotaan miten voin auttaa." /><div className="mt-12 grid gap-4 md:grid-cols-3">{STEPS.map(([number, title, description]) => <article key={number} className="rounded-xl border border-border bg-card p-7"><span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{number}</span><h3 className="mt-6 text-lg font-semibold text-foreground">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p><Check className="mt-6 size-4 text-primary" aria-hidden="true" /></article>)}</div></div></section>
}

export { BeforeAfter as BeforeAfterSection }
