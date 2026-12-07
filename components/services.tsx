import { Globe, Laptop, Mail } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"

const services = [
  {
    icon: Laptop,
    title: "Arjen IT-tuki",
    description: "Apua tietokoneen, ohjelmien ja laitteiden ongelmiin, juuri silloin kun sitä tarvitset.",
    detail: "Windows · ohjelmat · laitteet",
  },
  {
    icon: Mail,
    title: "Microsoft 365",
    description: "Sähköposti, Outlook, Teams ja käyttäjätunnukset toimimaan sujuvasti.",
    detail: "Outlook · Teams · OneDrive",
  },
  {
    icon: Globe,
    title: "Verkkosivut",
    description: "Selkeät verkkosivut, jotka kertovat yrityksestäsi ja palvelevat asiakkaitasi.",
    detail: "Uudet sivut · uudistukset",
    id: "verkkosivut",
  },
]

export function Services() {
  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Selkeää apua arkeen</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">Tekniikan pitäisi helpottaa, <span className="hero-emphasis">ei hidastaa.</span></h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Pienestä pulasta isompaan tarpeeseen. Saat henkilökohtaista apua ilman turhaa monimutkaisuutta.</p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {services.map(({ icon: Icon, title, description, detail, id }) => (
            <article key={title} id={id} className="flex min-h-64 scroll-mt-24 flex-col bg-card p-7 sm:p-8">
              <Icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-10 text-2xl font-semibold text-card-foreground">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
              <p className="mt-auto pt-8 text-sm text-primary">{detail}</p>
            </article>
          ))}
        </div>

        <div id="hinnoittelu" className="mt-16 scroll-mt-24 rounded-2xl bg-primary p-7 text-primary-foreground sm:p-10 lg:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em]">Reilusti ja selkeästi</p>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight sm:text-4xl">Apua ilman yllätyksiä.</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-primary-foreground/80">Kerron hinnan tai hinta-arvion ennen työn aloittamista. Voit pyytää apua myös yksittäiseen ongelmaan ilman kuukausisopimusta.</p>
            </div>
            <div className="flex flex-col gap-6 border-t border-primary-foreground/25 pt-6 sm:flex-row sm:gap-12 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div><p className="text-sm font-medium">Yksittäinen etätuki</p><p className="mt-2 text-3xl font-semibold">15 € <span className="text-sm font-normal">/ 15 min + alv</span></p></div>
              <div><p className="text-sm font-medium">Jatkuva perustason tuki</p><p className="mt-2 text-3xl font-semibold">29 € <span className="text-sm font-normal">/ kk + alv alkaen</span></p></div>
            </div>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-primary-foreground/80">Jatkuvan tuen sisällöstä sovitaan erikseen, eikä se sisällä rajatonta tukea.</p>
          <RequestReviewButton label="Kysy lisää" variant="outline" className="mt-6 !border-primary-foreground/40 !text-primary-foreground hover:!bg-primary-foreground/10" />
        </div>
      </div>
    </section>
  )
}
