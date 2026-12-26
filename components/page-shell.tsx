import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { RequestReviewButton } from "@/components/request-review-button"
import { StructuredData } from "@/components/structured-data"
import { SITE_URL } from "@/lib/site"

type Crumb = { label: string; href?: string }

export function PageShell({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  schema,
  contactTitle,
  contactLead,
  contactCategory,
  showHeroActions = true,
  showPricingLink = true,
}: {
  eyebrow: string
  title: React.ReactNode
  lead: string
  crumbs: Crumb[]
  children?: React.ReactNode
  schema?: Record<string, unknown>[]
  contactTitle?: string
  contactLead?: string
  contactCategory?: string
  showHeroActions?: boolean
  showPricingLink?: boolean
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Etusivu", item: SITE_URL },
      ...crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        ...(crumb.href ? { item: `${SITE_URL}${crumb.href}` } : {}),
      })),
    ],
  }

  return (
    <div className="sivusi-page relative min-h-screen">
      {schema?.map((item, index) => (
        <StructuredData key={index} data={item} />
      ))}
      <StructuredData data={breadcrumbSchema} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true">
        <div className="bg-ambient size-full" />
      </div>
      <div className="relative">
        <Header />
        <main>
          <section className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <Link href="/" className="transition-colors hover:text-foreground">
                Etusivu
              </Link>
              {crumbs.map((crumb) => (
                <span key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-foreground">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
            <p className="mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_rgba(61,214,199,.7)]" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.06] text-foreground sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lead}
            </p>
            {showHeroActions && (
              <>
                <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <RequestReviewButton className="w-full sm:w-auto" />
                  {showPricingLink && (
                    <Link
                      href="/hinnat"
                      className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-border bg-secondary/30 px-5 text-sm font-medium text-foreground transition-colors hover:text-primary sm:w-auto"
                    >
                      Katso hinnat
                    </Link>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">Ei sido mihinkään.</p>
              </>
            )}
          </section>
          {children}
          <ContactSection title={contactTitle} lead={contactLead} category={contactCategory} />
        </main>
        <Footer />
      </div>
    </div>
  )
}
