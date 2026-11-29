import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticlesContent } from "@/components/articles-content"

export const metadata: Metadata = {
  title: "Artikkelit | Rootit - Käytännön neuvoja verkkosivuihin",
  description: "Ajankohtaisia vinkkejä ja oppaita verkkosivun toimivuuteen: WordPress-ongelmat, latausnopeus, domain, DNS, tietoturva ja se, miksi sivu ei tuo yhteydenottoja.",
  keywords: [
    "verkkosivujen vinkit",
    "WordPress ongelmat",
    "sivusto hidas",
    "domain ongelmat",
    "DNS asetukset",
    "verkkosivujen korjaus",
    "verkkosivujen tietoturva",
    "kotisivu ei tuo asiakkaita",
    "verkkosivun konversio",
  ],
  openGraph: {
    title: "Artikkelit | Rootit",
    description: "Käytännön neuvoja verkkosivun toimivuuteen. WordPress, latausnopeus, domain, tietoturva ja konversio.",
    type: "website",
    locale: "fi_FI",
  },
  alternates: {
    canonical: "https://rootit.fi/artikkelit",
  },
}

export default function ArticlesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <ArticlesContent />
      </main>
      
      <Footer />
    </div>
  )
}
