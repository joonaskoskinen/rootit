import type { Metadata, Viewport } from 'next'
import { Caveat, DM_Sans, Instrument_Serif, Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const BASE_URL = 'https://sivusi.com'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-konuta', display: 'swap' })
const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-konuta-serif', display: 'swap' })

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-handwriting',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Nettisivut yrityksille | Sivusi.com',
    template: '%s | Sivusi.com',
  },
  description:
    'Sivusi.com tekee yrityksille uudet nettisivut, uudistaa vanhat sivut ja tarjoaa hakukoneoptimoinnin, tekoälyhakujen näkyvyyden ja ylläpitopalvelut.',
  generator: 'JK',
  applicationName: 'Sivusi.com',
  keywords: [
    'nettisivut yrityksille',
    'verkkosivujen uudistus',
    'verkkosivut yritykselle',
    'hakukoneoptimointi',
    'hakukoneoptimointi (SEO)',
    'tekoälyhaut',
    'tekoälyhaut (GEO)',
    'verkkosivujen ylläpito',
    'Sivusi.com',
  ],
  authors: [{ name: 'Sivusi.com' }],
  creator: 'Sivusi.com',
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fi_FI',
    url: '/',
    siteName: 'Sivusi.com',
    title: 'Nettisivut yrityksille | Sivusi.com',
    description:
      'Sivusi.com tekee yrityksille uudet nettisivut, uudistaa vanhat sivut ja tarjoaa hakukoneoptimoinnin, tekoälyhakujen näkyvyyden ja ylläpitopalvelut.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nettisivut yrityksille | Sivusi.com',
    description:
      'Sivusi.com tekee yrityksille uudet nettisivut, uudistaa vanhat sivut ja tarjoaa hakukoneoptimoinnin, tekoälyhakujen näkyvyyden ja ylläpitopalvelut.',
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
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#080d0f',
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
      name: 'Sivusi.com',
      description:
        'Sivusi.com tekee yrityksille uudet nettisivut, uudistaa vanhat sivut ja tarjoaa hakukoneoptimoinnin, tekoälyhakujen näkyvyyden ja ylläpitopalvelut.',
      url: BASE_URL,
      email: 'mailto:joonas@sivusi.com',
      areaServed: { '@type': 'Country', name: 'Finland' },
      priceRange: '€€',
      serviceType: [
        'Uudet nettisivut',
        'Verkkosivujen uudistus',
        'Hakukoneoptimointi (SEO)',
        'Tekoälyhaut (GEO)',
        'Verkkosivujen ylläpito',
      ],
      knowsLanguage: ['fi'],
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Sivusi.com',
      description: 'Nettisivut, uudistus, hakukoneoptimointi, tekoälyhaut ja ylläpito yrityksille.',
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
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${caveat.variable} ${dmSans.variable} ${instrumentSerif.variable} font-sans`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
