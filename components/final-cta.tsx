import { ArrowUpRight } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"

export function FinalCta() {
  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="glass-surface relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(61,214,199,0.12),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Yhteystiedot</p>
              <h2 className="mt-6 text-balance text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">Tarvitsetko <em className="hero-emphasis">apua?</em></h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Kerro, mitä tarvitset. Yhteydenotto ei sido sinua tilaamaan palvelua.</p>
            </div>
            <div className="flex w-full shrink-0 flex-col items-start gap-3 sm:w-auto">
              <RequestReviewButton label="Lähetä tukipyyntö" className="w-full sm:w-auto" />
              <a href="mailto:joonas@rootit.fi" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline">joonas@rootit.fi <ArrowUpRight className="size-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
