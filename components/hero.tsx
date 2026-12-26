import Link from "next/link"
import { Check } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { PhoneMockup } from "@/components/phone-mockup"
import { CTA_LABEL, CTA_MICROCOPY } from "@/lib/site"

const BULLETS = [
  "Uudet nettisivut ja sivujen uudistus",
  "Perus-SEO ja GEO-pohja jo sivustoissa",
  "SEO, GEO ja ylläpito jatkuvana palveluna",
]

export function Hero() {
  return (
    <section className="relative isolate w-full min-w-0 overflow-x-hidden overflow-y-visible">
      <video
        className="pointer-events-none absolute inset-0 z-0 size-full object-cover opacity-[0.1] [mask-image:linear-gradient(to_bottom,black_0%,black_62%,transparent_100%)]"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:pb-20 sm:pt-14 md:grid-cols-[minmax(0,1fr)_290px] md:gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="hero-intro order-1 lg:order-1">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_rgba(61,214,199,.7)]" aria-hidden="true" />
            Sivusi.com · nettisivut, SEO ja GEO pk-yrityksille
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-5xl font-medium leading-[1.02] text-foreground sm:text-6xl md:text-5xl lg:text-7xl">
            Nettisivut, jotka <em className="hero-emphasis headline-reveal">tekevät työnsä.</em>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Suunnittelen ja uudistan pk-yritysten nettisivut sekä kehitän näkyvyyttä hakukoneissa (SEO)
            ja tekoälyn vastauksissa (GEO). Aloitetaan ilmaisella kartoituksella.
          </p>
          <ul className="mt-7 flex flex-col gap-2.5">
            {BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-base text-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <KartoitusButton label={CTA_LABEL} className="min-h-12 w-full sm:w-auto" />
            <Link
              href="/hinnat"
              className="glass-surface inline-flex min-h-12 items-center justify-center rounded-lg border px-5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Katso hinnat
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{CTA_MICROCOPY}</p>
        </div>
        <div
          id="kartoitus"
          className="order-2 flex scroll-mt-28 justify-center pt-2 md:justify-end md:pt-0"
        >
          <div id="consultation-mockup" className="w-full max-w-[min(290px,calc(100vw-2rem))] sm:max-w-[290px] lg:max-w-[330px]">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
