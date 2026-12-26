import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { PackageGrid } from "@/components/pricing-cards"
import { Note, PageSection } from "@/components/page-section"
import { SITE_URL, VAT_NOTE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Hinnat",
  description:
    "Sivusi.comin hinnasto: nettisivupaketit 149 €, 399 € ja 899 €, sivujen uudistus alk. 299 €, ylläpito 19 €/kk, hakukoneoptimointi 99 €/kk ja tekoälyhaut 99 €/kk.",
  alternates: { canonical: "/hinnat" },
  openGraph: {
    title: "Hinnat | Sivusi.com",
    description:
      "Nettisivupaketit 149 €, 399 € ja 899 €. Uudistus alk. 299 €. Ylläpito 19 €/kk. Hakukoneoptimointi 99 €/kk, tekoälyhaut 99 €/kk.",
    url: "/hinnat",
    type: "website",
    locale: "fi_FI",
  },
}

const priceRows = [
  { label: "Sivujen uudistus", price: "alk. 299 €", href: "/uudistus" },
  { label: "Ylläpito", price: "19 €/kk", href: "/yllapito" },
  { label: "Hakukoneoptimointi", price: "99 €/kk", href: "/seo" },
  { label: "Tekoälyhaut", price: "99 €/kk", href: "/geo" },
  { label: "Hakukoneoptimointi ja tekoälyhaut yhdessä", price: "149 €/kk", href: "/seo" },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Sivusi.comin hinnasto",
    url: `${SITE_URL}/hinnat`,
    itemListElement: [
      {
        "@type": "Offer",
        name: "Startti",
        price: "149",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Uudet nettisivut – Startti" },
      },
      {
        "@type": "Offer",
        name: "Yritys",
        price: "399",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Uudet nettisivut – Yritys" },
      },
      {
        "@type": "Offer",
        name: "Laaja",
        price: "899",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Uudet nettisivut – Laaja" },
      },
      {
        "@type": "Offer",
        name: "Sivujen uudistus",
        price: "299",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Verkkosivujen uudistus" },
      },
      {
        "@type": "Offer",
        name: "Ylläpito",
        price: "19",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Verkkosivujen ylläpito" },
      },
      {
        "@type": "Offer",
        name: "Hakukoneoptimointi",
        price: "99",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Hakukoneoptimointi (SEO)" },
      },
      {
        "@type": "Offer",
        name: "Tekoälyhaut",
        price: "99",
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: "Tekoälyhaut (GEO)" },
      },
    ],
  },
]

export default function HinnatPage() {
  return (
    <PageShell
      eyebrow="Hinnat"
      title="Selkeät hinnat."
      lead="Kaikki palvelut ja hinnat yhtenä listana. Kerron aina hinnan etukäteen ennen kuin aloitan."
      crumbs={[{ label: "Hinnat" }]}
      schema={schema}
      showPricingLink={false}
      contactTitle="Mietitkö, mikä sopii sinulle?"
      contactLead="Kerro tarpeestasi. Suosittelen sopivaa pakettia ja kerron hinnan etukäteen."
    >
      <PageSection eyebrow="Nettisivut" title="Paketit">
        <PackageGrid />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {VAT_NOTE} Domain ja mahdolliset muut ulkopuoliset palvelut veloitetaan erikseen.
        </p>
      </PageSection>

      <PageSection eyebrow="Muut palvelut" title="Uudistus, ylläpito ja näkyvyys">
        <div className="max-w-2xl overflow-hidden rounded-3xl border border-border">
          {priceRows.map((row) => (
            <a
              key={row.label}
              href={row.href}
              className="flex items-center justify-between gap-6 border-b border-border px-6 py-4 text-sm transition-colors last:border-b-0 hover:bg-secondary/40 sm:px-7 sm:text-base"
            >
              <span className="text-foreground">{row.label}</span>
              <span className="shrink-0 font-medium text-primary">{row.price}</span>
            </a>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="Hinnoittelu" title="Miten hinta muodostuu">
        <div className="grid gap-5 md:grid-cols-3">
          <Note>
            Kerron hinnan etukäteen ennen kuin aloitan. Jos työ vaatii jotain, mitä ei ole sovittu, kysyn
            ensin.
          </Note>
          <Note>Ilmainen kartoitus ei sido mihinkään.</Note>
          <Note>{VAT_NOTE}</Note>
        </div>
      </PageSection>
    </PageShell>
  )
}
