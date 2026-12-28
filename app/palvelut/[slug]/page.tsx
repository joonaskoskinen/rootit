import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { RequestReviewButton } from '@/components/request-review-button'
import { WebsiteRepairPage } from '@/components/website-repair-page'

const BASE_URL = 'https://sivusi.com'

const services = {
  'verkkosivut-pienyritykselle': {
    title: 'Verkkosivut yritykselle',
    description: 'Selkeät, modernit ja mobiiliystävälliset verkkosivut yrityksille, yhdistyksille ja asiantuntijoille.',
    intro: 'Yrityksesi tarvitsee verkkosivut, jotka kertovat nopeasti mitä tarjoat ja miten sinuun saa yhteyden. Rakennan sivuston, joka näyttää hyvältä, toimii puhelimella ja on helppo pitää ajan tasalla.',
    points: ['Selkeä rakenne ja tekstit', 'Mobiiliystävällinen toteutus', 'Yhteydenottoon ohjaavat sivut', 'Tekninen ylläpito saatavilla'],
  },
  'verkkosivujen-uudistus': {
    title: 'Verkkosivujen uudistus',
    description: 'Vanhentuneiden verkkosivujen uudistus nykyaikaisiksi: uusi ilme, selkeämpi rakenne ja sujuvampi käyttö.',
    intro: 'Vanhat sivut voivat antaa yrityksestäsi väärän kuvan. Uudistan nykyiset verkkosivusi nykyaikaisiksi ja selkeämmiksi, jotta kävijä ymmärtää heti mitä tarjoat ja löytää tiensä yhteydenottoon.',
    points: ['Uusi ilme ja selkeämpi rakenne', 'Mobiiliystävällinen ja nopea toteutus', 'Nykyisen sisällön hyödyntäminen', 'Tekninen käyttöönotto ja julkaisu'],
  },
  'verkkosivujen-yllapito': {
    title: 'Verkkosivujen ylläpito',
    description: 'Verkkosivujen tekninen ylläpito ja pienet muutokset alk. 29 € + alv / kk.',
    intro: 'Sinun ei tarvitse käyttää aikaa päivityksiin, korjauksiin tai pieniin sisältömuutoksiin. Huolehdin sovitusti verkkosivustosi toimivuudesta ja pidän sisällön ajan tasalla.',
    points: ['Alk. 29 € + alv / kk', 'Tekninen ylläpito', 'Pienet sisältömuutokset', 'Joustava palvelu ilman suurta aloitusmaksua'],
  },
  'verkkosivujen-korjaus': {
    title: 'Verkkosivujen korjaus',
    description: 'Yksittäiset verkkosivujen korjaukset ilman kuukausimaksua. Korjaa toimimaton, vanha tai sekava sivu.',
    intro: 'Tarvitsetko vain yhden asian kuntoon? Korjaan esimerkiksi mobiilinäkymän, yhteydenottolomakkeen, etusivun rakenteen tai vanhentuneen sisällön ilman kuukausimaksua.',
    points: ['Yksittäinen sovittu työ', 'Ei kuukausimaksua', 'Selkeä hinta etukäteen', 'Sopii myös nykyisen sivuston korjaukseen'],
  },
} as const

type ServiceSlug = keyof typeof services

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = services[slug as ServiceSlug]
  if (!service) return {}
  if (slug === 'verkkosivujen-korjaus') {
    const title = 'Verkkosivujen korjaus | Maksuton ongelman kartoitus – Sivusi.com'
    const description = 'Onko verkkosivustosi rikki tai hidas? Sivusi.com selvittää ongelman maksutta ja tarjoaa selkeän korjausehdotuksen ilman sitoumuksia.'
    return {
      title: { absolute: title },
      description,
      keywords: ['verkkosivujen korjaus', 'sivuston korjaus', 'nopea sivuston korjaus', 'verkkosivuston korjaus', 'WordPress-sivuston korjaus', 'verkkosivujen ylläpito'],
      alternates: { canonical: `${BASE_URL}/palvelut/${slug}` },
      openGraph: { title, description, url: `${BASE_URL}/palvelut/${slug}`, type: 'website', locale: 'fi_FI' },
      twitter: { card: 'summary_large_image', title, description },
    }
  }
  return {
    title: { absolute: `${service.title} | Sivusi.com` },
    description: service.description,
    keywords: [service.title.toLowerCase(), 'verkkosivut yritykselle', 'Sivusi.com'],
    alternates: { canonical: `${BASE_URL}/palvelut/${slug}` },
    openGraph: {
      title: `${service.title} | Sivusi.com`,
      description: service.description,
      url: `${BASE_URL}/palvelut/${slug}`,
      type: 'website',
      locale: 'fi_FI',
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services[slug as ServiceSlug]
  if (!service) return null
  if (slug === 'verkkosivujen-korjaus') return <WebsiteRepairPage />

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: { '@type': 'ProfessionalService', name: 'Sivusi.com', url: BASE_URL },
    areaServed: { '@type': 'Country', name: 'Finland' },
    url: `${BASE_URL}/palvelut/${slug}`,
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
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Kerron suoraan, mikä ratkaisu sopii tilanteeseesi: jatkuva palvelu tai yksittäinen korjaus.</p>
              <div className="mt-7">
                <RequestReviewButton label="Pyydä ilmainen arvio" className="w-full" />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Vastaan yleensä vuorokauden sisällä.</p>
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
