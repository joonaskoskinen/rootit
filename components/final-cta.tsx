import { RequestReviewButton } from "@/components/request-review-button"

export function FinalCta() {
  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col items-start gap-8 rounded-2xl border border-border bg-card p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Otetaan yhteyttä</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">Kerro, mikä <span className="hero-emphasis">mietityttää.</span></h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Katsotaan yhdessä, miten voin auttaa. Yhteydenotto ei sido sinua tilaamaan palvelua.</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-4">
            <RequestReviewButton label="Lähetä tukipyyntö" className="min-h-12" />
            <a href="mailto:joonas@rootit.fi" className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground">joonas@rootit.fi</a>
          </div>
        </div>
      </div>
    </section>
  )
}
