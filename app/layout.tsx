import type { Metadata, Viewport } from 'next'
import { DM_Sans, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import { ContactDialog } from '@/components/contact-dialog'
import { CONTACT_EMAIL, PRICING, SITE_NAME, SITE_URL } from '@/lib/site-config'
import './globals.css'

const BASE_URL = SITE_URL
const SITE_TITLE = 'Verkkosivut ja verkkosivujen uudistus | Sivusi.com'
const SITE_DESCRIPTION =
  'Sivusi.com suunnittelee ja toteuttaa verkkosivut sekä uudistaa vanhentuneet sivustot nykyaikaisiksi. Verkkosivut alkaen 299 € + alv. Selkeä hinnoittelu ja suora yhteys tekijään.'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | Sivusi.com',
  },
  description: SITE_DESCRIPTION,
  generator: 'JK',
  applicationName: SITE_NAME,
  keywords: [
    'verkkosivut pienyrityksille',
    'verkkosivujen uudistus',
    'uudet verkkosivut',
    'verkkosivujen suunnittelu',
    'verkkosivujen toteutus',
    'verkkosivujen ylläpito',
    'verkkosivujen korjaus',
    'kotisivut yritykselle',
    'edulliset verkkosivut',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fi_FI',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/sivusi-icon.png', type: 'image/png', sizes: '256x256' }],
    apple: '/sivusi-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#101012',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${BASE_URL}/#organization`,
      name: SITE_NAME,
      description:
        'Sivusi.com suunnittelee ja toteuttaa verkkosivut ja uudistaa vanhentuneet verkkosivut nykyaikaisiksi pienyrityksille ja yrittäjille.',
      url: BASE_URL,
      email: `mailto:${CONTACT_EMAIL}`,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/sivusi-icon.png` },
      image: `${BASE_URL}/sivusi-logo.png`,
      areaServed: { '@type': 'Country', name: 'Finland' },
      address: { '@type': 'PostalAddress', addressCountry: 'FI' },
      priceRange: `Alkaen ${PRICING.websites.from} €`,
      currenciesAccepted: 'EUR',
      serviceType: [
        'Verkkosivujen suunnittelu ja toteutus',
        'Verkkosivujen uudistus',
        'Verkkosivujen ylläpito',
        'Verkkosivujen korjaus',
      ],
      knowsLanguage: ['fi'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: CONTACT_EMAIL,
        availableLanguage: ['Finnish'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Verkkosivujen suunnittelu, uudistus ja ylläpito',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: PRICING.websites.label,
              description: 'Uudet verkkosivut ja vanhojen sivustojen uudistus.',
            },
            url: `${BASE_URL}/palvelut/verkkosivut-pienyritykselle`,
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: String(PRICING.websites.from),
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: PRICING.maintenance.label,
              description: 'Verkkosivujen tekninen ylläpito ja pienet muutokset.',
            },
            url: `${BASE_URL}/palvelut/verkkosivujen-yllapito`,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(PRICING.maintenance.from),
              priceCurrency: 'EUR',
              unitCode: 'MON',
              unitText: PRICING.maintenance.unit,
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: PRICING.fixes.label,
              description: 'Yksittäiset verkkosivujen korjaukset ilman kuukausimaksua.',
            },
            url: `${BASE_URL}/palvelut/verkkosivujen-korjaus`,
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: String(PRICING.fixes.from),
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: SITE_NAME,
      description: 'Verkkosivut ja verkkosivujen uudistus pienyrityksille.',
      publisher: { '@id': `${BASE_URL}/#organization` },
      inLanguage: 'fi',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fi" className="scroll-smooth bg-background" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${dmSans.variable} ${instrumentSerif.variable} font-sans`}>
        <LanguageProvider>
          {children}
          <ContactDialog />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
