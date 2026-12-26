import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { CheckList, Note, PageSection } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Hakukoneoptimointi (SEO) yrityksille",
  description:
    "SEO eli hakukoneoptimointi: tekninen pohja, otsikot, metatiedot, schema.org-merkinnät, sivukartta ja robots.txt kuntoon. 99 €/kk.",
  alternates: { canonical: "/seo" },
  openGraph: {
    title: "Hakukoneoptimointi (SEO) yrityksille | Sivusi.com",
    description: "Rakennan sivustollesi teknisen pohjan, jota hakukoneiden on helppo lukea. 99 €/kk.",
    url: "/seo",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "SEO eli hakukoneoptimointi",
    serviceType: "Hakukoneoptimointi",
    description: "Tekninen SEO: otsikot, metatiedot, schema.org-merkinnät, sivukartta ja robots.txt.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      name: "SEO",
      price: "99",
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "99",
        priceCurrency: "EUR",
        unitText: "kk",
      },
    },
  },
]

export default function SeoPage() {
  return (
    <PageShell
      eyebrow="Palvelu"
      title={
        <>
          SEO eli <em className="hero-emphasis">hakukoneoptimointi.</em>
        </>
      }
      lead="Rakennan sivustollesi pohjan, jota hakukoneiden on helppo lukea."
      crumbs={[{ label: "SEO" }]}
      schema={schema}
      contactCategory="SEO"
      contactTitle="Katsotaanko sivustosi SEO?"
      contactLead="Kerro sivustosi osoite. Käyn teknisen pohjan läpi ja kerron, mitä kannattaa korjata ensin."
    >
      <PageSection eyebrow="Sisältö" title="Mitä SEO sisältää">
        <div className="glass-surface max-w-2xl rounded-3xl border p-7 sm:p-8">
          <CheckList
            items={[
              "Title- ja meta-kuvaukset joka sivulle",
              "Looginen otsikkorakenne",
              "schema.org-merkinnät",
              "sitemap.xml ja robots.txt",
              "Nopeus ja mobiilinäkymä",
              "Ehdotukset sisällön parantamiseksi",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Rehellisesti" title="Mitä SEO ei takaa">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Note>
            <p>
              Hakukonesijoitukset riippuvat monesta asiasta: kilpailusta, sisällöstä ja hakukoneen omista
              päätöksistä. Ykkössijaa ei voi luvata. Sen sijaan varmistan, että sivuston tekninen pohja on
              kunnossa ja että hakukoneelle annetaan oikeat tiedot.
            </p>
          </Note>
          <Note>
            <p className="text-3xl font-medium tracking-tight text-foreground">99 €/kk</p>
            <p className="mt-3">GEO 99 €/kk. Molemmat yhdessä 149 €/kk.</p>
            <Link
              href="/geo"
              className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Tutustu GEO-palveluun
            </Link>
          </Note>
        </div>
      </PageSection>
    </PageShell>
  )
}
