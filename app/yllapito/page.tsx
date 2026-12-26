import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { CheckList, Note, PageSection } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Verkkosivujen ylläpito yrityksille",
  description:
    "Verkkosivujen ylläpito: päivitykset, varmuuskopiot, tietoturva ja pienet muutokset. 19 €/kk. Ilmainen kartoitus 0 €.",
  alternates: { canonical: "/yllapito" },
  openGraph: {
    title: "Verkkosivujen ylläpito yrityksille | Sivusi.com",
    description: "Huolehdin päivityksistä, varmuuskopioista ja pienistä muutoksista. 19 €/kk.",
    url: "/yllapito",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Verkkosivujen ylläpito",
    serviceType: "Verkkosivujen ylläpito",
    description: "Verkkosivujen ylläpito: päivitykset, varmuuskopiot, tietoturva ja pienet muutokset.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      name: "Ylläpito",
      price: "19",
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "19",
        priceCurrency: "EUR",
        unitText: "kk",
      },
    },
  },
]

export default function YllapitoPage() {
  return (
    <PageShell
      eyebrow="Palvelu"
      title={
        <>
          Verkkosivujen <em className="hero-emphasis">ylläpito.</em>
        </>
      }
      lead="Huolehdin sivustostasi, jotta sinun ei tarvitse miettiä päivityksiä tai rikkoutuneita lomakkeita."
      crumbs={[{ label: "Ylläpito" }]}
      schema={schema}
      contactCategory="Ylläpito"
      contactTitle="Tarvitsetko apua sivuston ylläpitoon?"
      contactLead="Kerro, millainen sivusto sinulla on ja mitä haluat, että siitä huolehditaan."
    >
      <PageSection eyebrow="Sisältö" title="Mitä ylläpitoon sisältyy">
        <div className="glass-surface max-w-2xl rounded-3xl border p-7 sm:p-8">
          <CheckList
            items={[
              "Ohjelmiston ja lisäosien päivitykset",
              "Säännölliset varmuuskopiot",
              "Tietoturvan seuranta",
              "Pienet sisältömuutokset",
              "Tuki sähköpostilla",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Hinta" title="Yksi selkeä kuukausihinta">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Note>
            <p>
              Ylläpito sopii, jos haluat, että joku muu huolehtii sivuston kunnosta. Se ei ole pakollinen, ja
              voit pyytää apua myös yksittäiseen asiaan.
            </p>
          </Note>
          <Note>
            <p className="text-3xl font-medium tracking-tight text-foreground">19 €/kk</p>
            <p className="mt-3">Hinnat alv 0 %.</p>
            <Link
              href="/hinnat"
              className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Katso koko hinnasto
            </Link>
          </Note>
        </div>
      </PageSection>
    </PageShell>
  )
}
