import Link from "next/link"
import { PackageGrid, ExtrasList } from "@/components/pricing-cards"
import { RequestReviewButton } from "@/components/request-review-button"

export function PricingSection() {
  return (
    <section id="paketit" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Paketit</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Selkeät <em className="hero-emphasis">hinnat.</em>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            Valitse valmis paketti tai kerro tarpeestasi.
          </p>
        </div>

        <PackageGrid className="mt-12" />

        <div className="glass-surface mt-5 grid gap-6 rounded-3xl border p-7 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <ExtrasList />
          <div className="flex flex-col items-start gap-2">
            <RequestReviewButton label="Ilmainen kartoitus 0 €" className="w-full sm:w-auto" />
            <p className="text-xs text-muted-foreground">Ei sido mihinkään.</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">Hinnat alv 0 %.</p>
          <Link
            href="/hinnat"
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Tarkempi hinnasto
          </Link>
        </div>
      </div>
    </section>
  )
}
