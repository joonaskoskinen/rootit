import Link from "next/link"
import { ArrowRight, ArrowUpRight, PanelsTopLeft, RefreshCw, Search, Sparkles, Wrench } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { CTA_SHORT_LABEL } from "@/lib/site"

const SERVICES = [
  {
    icon: PanelsTopLeft,
    title: "Nettisivut",
    description: "Nopeat ja selkeät sivut, jotka ohjaavat yhteydenottoihin.",
    price: "alkaen 149 €",
    href: "/nettisivut",
  },
  {
    icon: RefreshCw,
    title: "Sivujen uudistus",
    description: "Vanhat sivut nykyaikaisiksi: ilme, rakenne ja nopeus.",
    price: "alkaen 299 €",
    href: "/sivujen-uudistus",
  },
  {
    icon: Search,
    title: "SEO",
    description: "Löydyt Googlesta, kun asiakas etsii.",
    price: "99 €/kk",
    href: "/seo",
  },
  {
    icon: Sparkles,
    title: "GEO",
    description: "Näkyvyys tekoälyn vastauksissa.",
    price: "99 €/kk",
    href: "/geo",
  },
  {
    icon: Wrench,
    title: "Ylläpito",
    description: "Hosting, päivitykset ja pienet muutokset hoidettuna.",
    price: "19 €/kk",
    href: "/yllapito",
  },
]

export function Services() {
  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Palvelut
            </p>
            <h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl lg:text-[3.5rem]">
              Kaikki mitä sivustosi <em className="hero-emphasis">tarvitsee.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Suunnittelu, toteutus ja näkyvyys — yhdestä paikasta.
          </p>
        </div>

        <ul className="mt-12 border-t border-foreground/15">
          {SERVICES.map(({ icon: Icon, title, description, price, href }) => (
            <li key={title} className="border-b border-foreground/15">
              <Link
                href={href}
                className="group grid items-center gap-2 py-6 focus-visible:outline-none md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.35fr)_auto_auto] md:gap-8 md:py-7"
              >
                <span className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
                    {title}
                  </span>
                </span>
                <span className="pl-14 text-[0.95rem] leading-relaxed text-muted-foreground md:pl-0">
                  {description}
                </span>
                <span className="pl-14 text-sm font-semibold tabular-nums text-foreground md:pl-0 md:text-right">
                  {price}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:flex"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Et tiedä, mitä tarvitset? Se selviää ilmaisessa kartoituksessa.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/hinnat"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Kaikki hinnat <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <KartoitusButton label={CTA_SHORT_LABEL} size="sm" />
          </div>
        </div>
      </div>
    </section>
  )
}
