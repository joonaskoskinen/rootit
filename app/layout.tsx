import type { Metadata, Viewport } from 'next'
import { DM_Sans, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import { ContactDialog } from '@/components/contact-dialog'
import './globals.css'

const BASE_URL = 'https://sivusi.com'
const SITE_NAME = 'Sivusi.com'
const SITE_TITLE = 'Verkkosivut ja verkkosivujen uudistus | Sivusi.com'
const SITE_DESCRIPTION =
  'Sivusi.com suunnittelee ja toteuttaa verkkosivut sekä uudistaa vanhentuneet sivustot nykyaikaisiksi. Selkeä hinnoittelu ja suora yhteys tekijään.'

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
      email: 'mailto:joonas@sivusi.com',
      areaServed: { '@type': 'Country', name: 'Finland' },
      priceRange: '€€',
      serviceType: [
        'Verkkosivujen suunnittelu ja toteutus',
        'Verkkosivujen uudistus',
        'Verkkosivujen ylläpito',
        'Verkkosivujen korjaus',
      ],
      knowsLanguage: ['fi'],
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
