import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { RequestReviewButton } from '@/components/request-review-button'
import { WebsiteRepairPage } from '@/components/website-repair-page'
import { SERVICES, SITE_URL, type ServiceSlug } from '@/lib/site-config'

const BASE_URL = SITE_URL

const KEYWORDS: Partial<Record<ServiceSlug, string[]>> = {
  'verkkosivut-pienyritykselle': [
    'verkkosivut pienyritykselle',
    'uudet verkkosivut',
    'verkkosivujen suunnittelu',
    'verkkosivujen toteutus',
    'kotisivut yritykselle',
    'edulliset verkkosivut',
    'verkkosivut alkaen 299 €',
  ],
  'verkkosivujen-uudistus': [
    'verkkosivujen uudistus',
    'sivuston uudistus',
    'vanhat verkkosivut nykyaikaisiksi',
    'verkkosivujen päivitys',
    'verkkosivujen uudistus alkaen 299 €',
  ],
  'verkkosivujen-yllapito': [
    'verkkosivujen ylläpito',
    'sivuston ylläpito',
    'verkkosivujen päivitykset',
    'tekninen ylläpito',
    'verkkosivujen ylläpito alkaen 29 €',
  ],
  'verkkosivujen-korjaus': [
    'verkkosivujen korjaus',
    'sivuston korjaus',
    'nopea sivuston korjaus',
    'verkkosivuston korjaus',
    'WordPress-sivuston korjaus',
    'rikki oleva verkkosivu',
  ],
}

export function generateStaticParams() {
  return Object.keys(SERVICES).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES[slug as ServiceSlug]
  if (!service) return {}
  const url = `${BASE_URL}/palvelut/${slug}`
  const keywords = KEYWORDS[slug as ServiceSlug] ?? [service.title.toLowerCase(), 'verkkosivut yritykselle', 'Sivusi.com']

  if (slug === 'verkkosivujen-korjaus') {
    const title = 'Verkkosivujen korjaus | Maksuton ongelman kartoitus – Sivusi.com'
    const description =
      'Onko verkkosivustosi rikki tai hidas? Sivusi.com selvittää ongelman maksutta ja tarjoaa selkeän korjausehdotuksen ilman sitoumuksia.'
    return {
      title: { absolute: title },
      description,
      keywords,
      alternates: { canonical: url },
      openGraph: { title, description, url, type: 'website', locale: 'fi_FI' },
      twitter: { card: 'summary_large_image', title, description },
    }
  }

  const title = `${service.title} | Sivusi.com`
  const priceText = service.price.unit
    ? `alkaen ${service.price.minPrice} € + alv / ${service.price.unit}`
    : `alkaen ${service.price.minPrice} € + alv`
  const description = `${service.description} Hinta ${priceText}.`

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'fi_FI',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = SERVICES[slug as ServiceSlug]
  if (!service) return null
  if (slug === 'verkkosivujen-korjaus') return <WebsiteRepairPage />

  const url = `${BASE_URL}/palvelut/${slug}`
  const hasMonthlyUnit = service.price.unit !== undefined

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}/#service`,
        name: service.title,
        description: service.description,
        serviceType: service.title,
        url,
        provider: {
          '@id': `${BASE_URL}/#organization`,
          '@type': 'ProfessionalService',
          name: 'Sivusi.com',
          url: BASE_URL,
        },
        areaServed: { '@type': 'Country', name: 'Finland' },
        offers: {
          '@type': 'Offer',
          url,
          availability: 'https://schema.org/InStock',
          priceCurrency: 'EUR',
          priceSpecification: hasMonthlyUnit
            ? {
                '@type': 'UnitPriceSpecification',
                price: service.price.minPrice,
                priceCurrency: 'EUR',
                unitCode: 'MON',
                unitText: service.price.unit,
                valueAddedTaxIncluded: false,
              }
            : {
                '@type': 'PriceSpecification',
                minPrice: service.price.minPrice,
                priceCurrency: 'EUR',
                valueAddedTaxIncluded: false,
              },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Etusivu', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Palvelut', item: `${BASE_URL}/#palvelut` },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />
      <main id="sisalto" className="flex-1">
        <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:pt-32 lg:px-8">
          <Link href="/#palvelut" className="link-quiet inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="size-4" aria-hidden="true" /> Kaikki palvelut
          </Link>
          <header className="mt-10 max-w-3xl">
            <p className="eyebrow">Palvelu</p>
            <h1 className="mt-6 text-balance text-5xl leading-[0.98] text-foreground sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
            <p className="mt-6 text-sm text-muted-foreground">
              <span className="text-2xl text-foreground">{service.price.minPrice} €</span> alkaen + alv
              {hasMonthlyUnit ? ` / ${service.price.unit}` : ''}
            </p>
          </header>
          <div className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <section>
              <h2 className="text-3xl leading-tight text-foreground">Mitä palveluun kuuluu?</h2>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-[0.95rem] leading-relaxed text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
            <aside className="surface h-fit rounded-2xl p-7 sm:p-8">
              <p className="eyebrow">Seuraava askel</p>
              <h2 className="mt-5 text-3xl leading-tight text-foreground">Pyydä maksuton arvio</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Kerromme suoraan, mikä ratkaisu sopii tilanteeseesi: jatkuva palvelu tai yksittäinen korjaus.</p>
              <div className="mt-7">
                <RequestReviewButton label="Pyydä ilmainen arvio" className="w-full" />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Vastaamme yleensä vuorokauden sisällä.</p>
            </aside>
          </div>
          <div className="mt-16 border-t border-border pt-8">
            <Link href="/artikkelit" className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent">
              Lue verkkosivuaiheisia artikkeleita
              <ArrowRight className="arrow-slide size-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
