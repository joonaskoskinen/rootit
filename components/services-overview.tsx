import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SERVICES } from "@/lib/site"

export function ServicesOverview() {
  return (
    <section id="palvelut" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Palvelut</p>
            <h2 className="mt-5 max-w-xl text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Nettisivut ja kaikki <em className="hero-emphasis">ympärille.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Uudet sivut, vanhojen uudistus ja jatkuva näkyvyys.
          </p>
        </div>

        <div className="glass-surface mt-12 overflow-hidden rounded-3xl border">
          {SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group grid gap-2 border-b border-border p-6 transition-colors last:border-b-0 hover:bg-secondary/40 sm:p-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_auto] md:items-center md:gap-8"
            >
              <h3 className="text-xl font-medium text-foreground sm:text-2xl">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{service.description}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary md:justify-self-end">
                Lue lisää
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
