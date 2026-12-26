import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CtaBand } from "@/components/final-cta"
import { KartoitusButton } from "@/components/kartoitus-button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CTA_LABEL, SITE } from "@/lib/site"

export type ServiceSection = {
  title: string
  body: string
  bullets?: string[]
}

export type ServiceFaq = {
  q: string
  a: string
}

export type ServicePrice = {
  label: string
  unit: string
  gross: string
  note: string
  amount: number
}

export type ServiceDetailProps = {
  slug: string
  eyebrow: string
  title: React.ReactNode
  lead: string
  highlights: string[]
  price: ServicePrice
  serviceType: string
  sections: ServiceSection[]
  faqs?: ServiceFaq[]
  related: { href: string; label: string }[]
}

export function ServiceDetail({
  slug,
  eyebrow,
  title,
  lead,
  highlights,
  price,
  serviceType,
  sections,
  faqs = [],
  related,
}: ServiceDetailProps) {
  const pageUrl = `${SITE.url}/${slug}`

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceType,
    serviceType,
    description: lead,
    url: pageUrl,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      price: price.amount,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: price.amount,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
      },
    },
  }

  const faqStructuredData =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null

  return (
    <div className="sivusi-page flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }}
      />
      {faqStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        />
      )}
      <Header />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden">
          <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-24">
            <div className="hero-intro">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_rgba(61,214,199,.7)]" aria-hidden="true" />
                {eyebrow}
              </p>
              <h1 className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {lead}
              </p>
              <ul className="mt-7 flex flex-col gap-2.5">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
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
              <p className="mt-3 text-sm text-muted-foreground">Ilmainen kartoitus 0 €, ei sido mihinkään.</p>
            </div>

            <aside className="glass-surface h-fit rounded-3xl border p-7 lg:sticky lg:top-28 sm:p-8" aria-label="Hinnoittelu">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Hinta</p>
              <p className="mt-4 text-3xl font-medium leading-tight tracking-tight text-foreground">
                {price.label}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{price.unit}</p>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                {price.gross}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{price.note}</p>
            </aside>
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.title} className="border-t border-border">
            <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
              <div>
                <h2 className="text-balance text-2xl font-medium leading-tight text-foreground sm:text-3xl">
                  {section.title}
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{section.body}</p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-6 grid gap-3">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="glass-surface flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed text-foreground sm:text-base"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        ))}

        {faqs.length > 0 && (
          <section className="border-t border-border">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Hyvä tietää</p>
                <h2 className="mt-5 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                  Usein <em className="hero-emphasis">kysyttyä.</em>
                </h2>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                  Jäikö jokin mietityttämään?{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
                  >
                    Kysy suoraan <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </p>
              </div>
              <div className="glass-surface rounded-3xl border px-5 py-2 sm:px-8">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((item, i) => (
                    <AccordionItem key={item.q} value={`item-${i}`} className="border-border last:border-b-0">
                      <AccordionTrigger className="py-6 text-left text-base font-medium text-foreground hover:text-accent hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-foreground">Muut palvelut</p>
              <div className="flex flex-wrap gap-2">
                {related.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="glass-surface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-foreground transition-colors hover:text-primary"
                  >
                    {item.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
