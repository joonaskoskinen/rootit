import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticlesContent } from "@/components/articles-content"

export const metadata: Metadata = {
  title: "Artikkelit – Käytännön neuvoja verkkosivuihin",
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
    title: "Artikkelit | Sivusi.com",
    description: "Käytännön neuvoja verkkosivun toimivuuteen. WordPress, latausnopeus, domain, tietoturva ja konversio.",
    type: "website",
    locale: "fi_FI",
  },
  alternates: {
    canonical: "https://sivusi.com/artikkelit",
  },
}

export default function ArticlesPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <Header />
      <main id="sisalto">
        <ArticlesContent />
      </main>
      <Footer />
    </div>
  )
}
