import type { Metadata, Viewport } from "next"
import { Caveat, DM_Sans, Instrument_Serif, Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SITE } from "@/lib/site"
import "./globals.css"

const BASE_URL = SITE.url

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-konuta", display: "swap" })
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-konuta-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap",
})

const defaultTitle = "Nettisivut, SEO ja GEO pk-yrityksille | Sivusi.com"

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: "%s | Sivusi.com",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "nettisivut pk-yrityksille",
    "nettisivujen suunnittelu",
    "sivujen uudistus",
    "hakukoneoptimointi",
    "SEO",
    "GEO",
    "generative engine optimization",
    "tekoälynäkyvyys",
    "nettisivujen ylläpito",
    "ilmainen kartoitus",
  ],
  authors: [{ name: SITE.name, url: BASE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: "/",
    siteName: SITE.name,
    title: defaultTitle,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
}

export const viewport: Viewport = {
  themeColor: "#080d0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: SITE.name,
      alternateName: SITE.shortName,
      description: SITE.description,
      url: BASE_URL,
      email: SITE.email,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/icon.svg`,
      },
      areaServed: { "@type": "Country", name: "Finland" },
      knowsLanguage: ["fi"],
      knowsAbout: [
        "Nettisivujen suunnittelu",
        "Nettisivujen uudistus",
        "Hakukoneoptimointi (SEO)",
        "Generative Engine Optimization (GEO)",
        "Nettisivujen ylläpito",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: SITE.name,
      description: SITE.description,
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "fi",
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
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${caveat.variable} ${dmSans.variable} ${instrumentSerif.variable} font-sans`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
