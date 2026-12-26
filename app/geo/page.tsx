import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { CheckList, Note, PageSection } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "GEO – näkyvyys tekoälyhaun vastauksissa",
  description:
    "GEO valmentaa sivuston tekoälyhakuja varten: selkeät yritystiedot, otsikot, rakenne ja schema.org-merkinnät. 99 €/kk. Ilmainen kartoitus 0 €.",
  alternates: { canonical: "/geo" },
  openGraph: {
    title: "GEO – näkyvyys tekoälyhaun vastauksissa | Sivusi.com",
    description: "Sivuston tiedot selkeästi myös tekoälyhakuja varten. 99 €/kk.",
    url: "/geo",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "GEO",
    serviceType: "Generatiivisen hakukoneen optimointi",
    description:
      "Sivuston valmistelu tekoälyhakuja varten: selkeät yritystiedot, rakenne, schema.org-merkinnät ja sivukartta.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      name: "GEO",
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

export default function GeoPage() {
  return (
    <PageShell
      eyebrow="Palvelu"
      title={
        <>
          GEO – näkyvyys <em className="hero-emphasis">tekoälyhaun vastauksissa.</em>
        </>
      }
      lead="GEO tarkoittaa sivuston valmistelua sitä varten, että tekoälyhaut ymmärtävät yrityksesi tiedot oikein."
      crumbs={[{ label: "GEO" }]}
      schema={schema}
      contactCategory="GEO"
      contactTitle="Haluatko sivustosi tekoälyhakuja varten kuntoon?"
      contactLead="Kerro sivustosi osoite ja toimiala. Katson, miten tiedot nyt näkyvät ja mitä kannattaa parantaa."
    >
      <PageSection eyebrow="Sisältö" title="Mitä GEO sisältää">
        <div className="glass-surface max-w-2xl rounded-3xl border p-7 sm:p-8">
          <CheckList
            items={[
              "Yrityksen perustiedot selkeästi sivustolle",
              "Palvelut, alue ja yhteystiedot helposti poimittavassa muodossa",
              "schema.org-merkinnät",
              "Kysymys–vastaus-muotoiset sisällöt",
              "robots.txt ja sivukartta ajan tasalle",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Rehellisesti" title="Mitä GEO ei takaa">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Note>
            <p>
              Emme voi taata sijoitusta tekoälyn vastauksiin. Voimme varmistaa, että sivustolta löytyy oikeat
              tiedot oikeassa muodossa ja että tekoälyhaut pääsevät niihin käsiksi.
            </p>
          </Note>
          <Note>
            <p className="text-3xl font-medium tracking-tight text-foreground">99 €/kk</p>
            <p className="mt-3">SEO 99 €/kk. Molemmat yhdessä 149 €/kk.</p>
            <Link
              href="/seo"
              className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Tutustu SEO-palveluun
            </Link>
          </Note>
        </div>
      </PageSection>
    </PageShell>
  )
}
