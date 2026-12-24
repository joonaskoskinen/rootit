import Link from "next/link"
import { ArrowRight, Globe, Laptop, Mail } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"

const services = [
  {
    icon: Laptop,
    title: "Arjen IT-tuki",
    description: "Apua tietokoneen, ohjelmien ja laitteiden ongelmiin, juuri silloin kun sitä tarvitset.",
    details: ["Windows", "Ohjelmat", "Laitteet"],
  },
  {
    icon: Mail,
    title: "Microsoft 365",
    description: "Sähköposti, Outlook, Teams ja käyttäjätunnukset toimimaan sujuvasti.",
    details: ["Outlook", "Teams", "OneDrive"],
  },
  {
    icon: Globe,
    title: "Verkkosivut",
    description: "Selkeät verkkosivut, jotka kertovat yrityksestäsi ja palvelevat asiakkaitasi.",
    details: ["Uudet sivut", "Uudistukset"],
    id: "verkkosivut",
  },
]

export function Services() {
  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Palvelut</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">Missä voin <em className="hero-emphasis">auttaa?</em></h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Apua tietokoneisiin, Microsoft 365:een ja yrityksesi verkkosivuihin.</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map(({ icon: Icon, title, description, details, id }) => (
            <article key={title} id={id} className="glass-surface service-card group flex min-h-72 scroll-mt-24 flex-col rounded-2xl border p-7 sm:p-8">
              <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Icon className="size-5" strokeWidth={1.6} aria-hidden="true" /></div>
              <h3 className="mt-10 text-2xl font-medium text-card-foreground">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">{details.map((detail) => <span key={detail} className="rounded-full border border-border bg-background/30 px-3 py-1 text-xs text-muted-foreground">{detail}</span>)}</div>
              {id === "verkkosivut" && <Link href="/palvelut/verkkosivujen-korjaus" className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-accent underline-offset-4 hover:underline">Verkkosivujen korjaus <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" /></Link>}
            </article>
          ))}
        </div>

        <div id="hinnoittelu" className="glass-surface mt-16 scroll-mt-24 overflow-hidden rounded-3xl border p-7 sm:p-10 lg:mt-24 lg:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:justify-between lg:gap-14">
            <div className="flex max-w-md flex-col items-start">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Hinnoittelu</p>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">Mitä apu <em className="hero-emphasis">maksaa?</em></h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">Kerron hinnan tai hinta-arvion ennen työn aloittamista. Voit pyytää apua myös yksittäiseen ongelmaan ilman kuukausisopimusta.</p>
              <RequestReviewButton label="Kysy lisää" variant="outline" className="mt-6 lg:mt-auto" />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:w-1/2">
              <div className="flex flex-1 flex-col rounded-2xl border border-border bg-background/40 p-5 sm:p-6">
                <p className="text-sm text-muted-foreground">Yksittäinen etätuki</p>
                <div className="mt-auto flex items-baseline gap-2 pt-6">
                  <p className="text-4xl font-medium tracking-tight text-foreground">15 €</p>
                  <p className="text-sm text-muted-foreground">/ 15 min + alv</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col rounded-2xl border border-primary/30 bg-primary/10 p-5 sm:p-6">
                <p className="text-sm text-muted-foreground">Jatkuva perustason tuki</p>
                <div className="mt-auto flex items-baseline gap-2 pt-6">
                  <p className="text-4xl font-medium tracking-tight text-accent">29 €</p>
                  <p className="text-sm text-muted-foreground">/ kk + alv alkaen</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">Jatkuvan tuen sisällöstä sovitaan erikseen, eikä se sisällä rajatonta tukea.</p>
        </div>
      </div>
    </section>
  )
}
