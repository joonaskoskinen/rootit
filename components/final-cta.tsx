import { ArrowUpRight } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { CTA_LABEL, CTA_MICROCOPY, SITE } from "@/lib/site"

export function FinalCta() {
  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="cta-panel relative overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-16">
          <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-paper/70">
                <span className="size-2 rounded-full bg-paper" aria-hidden="true" />
                Ilmainen kartoitus
              </p>
              <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.02] text-paper sm:text-5xl lg:text-[3.6rem]">
                Aloitetaan ilmaisella <em className="hero-emphasis">kartoituksella.</em>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/75">
                {CTA_MICROCOPY} Katson sivustosi tai tarpeesi läpi ja kerron, mitä tekisin toisin.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col items-start gap-4 sm:w-auto">
              <KartoitusButton
                label={CTA_LABEL}
                variant="inverse"
                className="min-h-12 w-full sm:w-auto"
              />
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-sm text-paper/80 underline-offset-4 transition-colors hover:text-paper hover:underline"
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
  text = "Ilmainen kartoitus 0 €, ei sido mihinkään. Katson sivustosi tai tarpeesi läpi ja kerron, mitä tekisin toisin.",
}: CtaBandProps) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="cta-panel flex flex-col items-start gap-8 rounded-[2rem] p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-paper/70">
              <span className="size-2 rounded-full bg-paper" aria-hidden="true" />
              Ilmainen kartoitus
            </p>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.04] text-paper sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/75">{text}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col items-start gap-4 sm:w-auto">
            <KartoitusButton
              label={CTA_LABEL}
              variant="inverse"
              className="min-h-12 w-full sm:w-auto"
            />
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm text-paper/80 underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              {SITE.email} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
