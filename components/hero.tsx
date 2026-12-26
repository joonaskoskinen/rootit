import Link from "next/link"
import { KartoitusButton } from "@/components/kartoitus-button"
import { PhoneMockup } from "@/components/phone-mockup"
import { CTA_LABEL, CTA_MICROCOPY } from "@/lib/site"

const VALUE_PROPS = [
  { term: "Kaikki yhdestä paikasta", description: "Nettisivut, uudistus, SEO, GEO ja ylläpito." },
  { term: "Hinnat julkisina", description: "Tiedät hinnan ennen kuin sanot kyllä." },
  { term: "Ilmainen kartoitus", description: "0 €, eikä sido mihinkään." },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 z-0 opacity-70" aria-hidden="true" />
      <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-16 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="hero-intro">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Nettisivut · SEO · GEO
          </p>
          <h1 className="mt-6 max-w-2xl text-balance text-[2.85rem] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.5rem]">
            Nettisivut, jotka <em className="hero-emphasis headline-reveal">tuovat asiakkaita.</em>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Suunnittelen ja rakennan sivustosi alusta loppuun — ja huolehdin, että se löytyy
            Googlesta ja tekoälyn vastauksista.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <KartoitusButton label={CTA_LABEL} className="min-h-12 w-full sm:w-auto" />
            <Link
              href="/hinnat"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/15 bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40"
            >
              Katso hinnat
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{CTA_MICROCOPY}</p>
        </div>

        <div id="kartoitus" className="flex scroll-mt-28 justify-center lg:justify-end">
          <div
            id="consultation-mockup"
            className="relative w-full max-w-[270px] sm:max-w-[320px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-primary sm:rounded-[2.75rem]"
            />
            <div className="relative">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-border bg-background/60">
        <dl className="mx-auto grid max-w-6xl gap-y-6 px-5 py-7 sm:grid-cols-3 sm:gap-y-0 sm:py-6 lg:px-8">
          {VALUE_PROPS.map((item, index) => (
            <div
              key={item.term}
              className={
                index === 0
                  ? "sm:pr-6"
                  : "sm:border-l sm:border-border sm:px-6 sm:last:pr-0"
              }
            >
              <dt className="font-display text-base font-semibold tracking-[-0.01em] text-foreground">
                {item.term}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Hero
