import { ArrowUpRight } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { CTA_LABEL, CTA_MICROCOPY, SITE } from "@/lib/site"

export function FinalCta() {
  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="glass-surface relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-16">
          <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                Ilmainen kartoitus
              </p>
              <h2 className="mt-6 text-balance text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
                Aloitetaan ilmaisella <em className="hero-emphasis">kartoituksella.</em>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                {CTA_MICROCOPY} Käymme läpi nykyiset sivut, SEO:n ja GEO-näkyvyyden sekä
                kehitysehdotukset. Jos sivuja ei vielä ole, käydään läpi tarpeesi.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col items-start gap-4 sm:w-auto">
              <KartoitusButton label={CTA_LABEL} className="min-h-12 w-full sm:w-auto" />
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {SITE.email} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

type CtaBandProps = {
  title?: React.ReactNode
  text?: string
}

export function CtaBand({
  title = (
    <>
      Aloitetaan ilmaisella <em className="hero-emphasis">kartoituksella.</em>
    </>
  ),
  text = "Ilmainen kartoitus 0 €, ei sido mihinkään. Käymme läpi nykyiset sivut, SEO:n ja GEO-näkyvyyden sekä kehitysehdotukset.",
}: CtaBandProps) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="glass-surface flex flex-col items-start gap-8 rounded-3xl border p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              Ilmainen kartoitus
            </p>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">{text}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col items-start gap-4 sm:w-auto">
            <KartoitusButton label={CTA_LABEL} className="min-h-12 w-full sm:w-auto" />
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {SITE.email} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
