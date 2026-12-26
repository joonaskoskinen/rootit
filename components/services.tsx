import Link from "next/link"
import { ArrowRight, PanelsTopLeft, RefreshCw, Search, Sparkles, Wrench } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { MONTHLY_PACKAGES, ONE_TIME_PACKAGES, VAT_LABEL } from "@/lib/pricing"
import { CTA_LABEL } from "@/lib/site"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: PanelsTopLeft,
    title: "Nettisivut",
    description: "Selkeät ja nopeat nettisivut, jotka kertovat mitä tarjoat ja ohjaavat yhteydenottoihin.",
    details: ["Startti 149 €", "Yritys 399 €", "Laaja 899 €"],
    href: "/nettisivut",
  },
  {
    icon: RefreshCw,
    title: "Sivujen uudistus",
    description: "Vanhojen sivujen ilme, rakenne, nopeus ja mobiilikäyttö nykyaikaiselle tasolle.",
    details: ["Alkaen 299 €", "Enintään 5 sivua"],
    href: "/sivujen-uudistus",
  },
  {
    icon: Search,
    title: "SEO",
    description: "Hakukoneoptimointi auttaa asiakkaita löytämään yrityksesi Googlessa.",
    details: ["Seuranta", "Tekniset korjaukset", "Sisällöt"],
    href: "/seo",
  },
  {
    icon: Sparkles,
    title: "GEO",
    description: "Näkyvyys tekoälyhauissa: sisältöjen ja rakenteen kehittäminen tekoälyn hyödynnettäväksi.",
    details: ["Tekoälynäkyvyyden seuranta", "Sisältöjen kehitys"],
    href: "/geo",
  },
  {
    icon: Wrench,
    title: "Ylläpito",
    description: "Hosting, varmuuskopiot, päivitykset ja pienet muutokset joka kuukausi.",
    details: ["19 €/kk", "30 min muutoksia / kk"],
    href: "/yllapito",
  },
]

export function Services() {
  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              Palvelut
            </p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              Kaikki mitä sivustosi <em className="hero-emphasis">tarvitsee.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Suunnittelusta ja uudistuksesta hakukone- ja tekoälynäkyvyyteen sekä jatkuvaan ylläpitoon.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map(({ icon: Icon, title, description, details, href }, index) => (
            <Link
              key={title}
              href={href}
              className={cn(
                "glass-surface service-card group flex min-h-72 flex-col rounded-2xl border p-7 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8",
                index < 3 ? "lg:col-span-2" : "lg:col-span-3",
              )}
            >
              <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-10 text-2xl font-medium text-card-foreground">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {details.map((detail) => (
                  <span
                    key={detail}
                    className="rounded-full border border-border bg-background/30 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {detail}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-accent group-hover:underline">
                Lue lisää <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div id="hinnoittelu" className="glass-surface mt-16 scroll-mt-24 overflow-hidden rounded-3xl border p-7 sm:p-10 lg:mt-24 lg:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="max-w-md lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Hinnat</p>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                Selkeät hinnat, <em className="hero-emphasis">ei yllätyksiä.</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Kaikki hinnat ilmoitetaan ilman arvonlisäveroa ja sisältäen ALV 25,5 %. Lopullinen hinta
                vahvistetaan aina etukäteen.
              </p>
              <KartoitusButton label={CTA_LABEL} className="mt-6" />
            </div>

            <div className="flex-1 lg:max-w-xl">
              <div className="grid gap-3 sm:grid-cols-2">
                {ONE_TIME_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={cn(
                      "flex flex-col rounded-2xl border p-5 sm:p-6",
                      pkg.popular
                        ? "border-primary/25 bg-primary/10"
                        : "border-border bg-background/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">{pkg.name}</p>
                      {pkg.popular && (
                        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          Suosituin
                        </span>
                      )}
                    </div>
                    <p className={cn("mt-4 text-3xl font-medium tracking-tight", pkg.popular ? "text-accent" : "text-foreground")}>
                      {pkg.from && <span className="text-base text-muted-foreground">alkaen </span>}
                      {pkg.price.netText}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">alv 0 %</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {pkg.price.grossText} sis. ALV {VAT_LABEL}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-background/40 p-5 sm:p-6">
                <p className="text-sm font-medium text-foreground">Kuukausipalvelut</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {MONTHLY_PACKAGES.map((pkg) => (
                    <li key={pkg.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                      <span className="text-foreground">{pkg.name}</span>
                      <span className="text-muted-foreground">
                        {pkg.price.netText}/kk <span className="text-xs">(alv 0 %)</span> ·{" "}
                        {pkg.price.grossText}/kk <span className="text-xs">sis. ALV {VAT_LABEL}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/hinnat"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Kaikki hinnat ja pakettien sisällöt <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
