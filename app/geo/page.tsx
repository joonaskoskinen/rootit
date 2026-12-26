import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { CheckList, Note, PageSection } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Tekoälyhaut: näkyvyys tekoälyn vastauksissa",
  description:
    "Tekoälyhaut (GEO): sivuston tiedot selkeästi tekoälyn vastauksiin. Yritystiedot, rakenne, schema.org-merkinnät ja sivukartta kuntoon. 99 €/kk. Ilmainen kartoitus.",
  alternates: { canonical: "/geo" },
  openGraph: {
    title: "Tekoälyhaut: näkyvyys tekoälyn vastauksissa | Sivusi.com",
    description: "Sivuston tiedot selkeästi myös tekoälyn vastauksiin. 99 €/kk.",
    url: "/geo",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Tekoälyhaut (GEO)",
    serviceType: "Generatiivisen hakukoneen optimointi",
    description:
      "Sivuston valmistelu tekoälyhakuja varten: selkeät yritystiedot, rakenne, schema.org-merkinnät ja sivukartta.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      name: "Tekoälyhaut",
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
      title="Näkyvyys tekoälyn vastauksissa."
      lead="Tekoälyhaut, kuten ChatGPT ja Googlen tekoälyavustin, hakevat tietoja myös sivustoilta. Valmistelen sivusi niin, että yrityksesi tiedot löytyvät oikein."
      crumbs={[{ label: "Tekoälyhaut" }]}
      schema={schema}
      contactCategory="Tekoälyhaut"
      contactTitle="Haluatko sivustosi tekoälyhakuihin kuntoon?"
      contactLead="Kerro sivustosi osoite ja toimiala. Katson, miten tiedot nyt näkyvät ja mitä kannattaa parantaa."
    >
      <PageSection eyebrow="Sisältö" title="Mitä sivulle tehdään">
        <div className="max-w-2xl rounded-3xl border border-border bg-secondary/25 p-7 sm:p-8">
          <CheckList
            items={[
              "Yrityksen perustiedot selkeästi sivustolle",
              "Palvelut, alue ja yhteystiedot helposti poimittavassa muodossa",
              "Hakukoneiden ja tekoälyn lukemat merkinnät (schema.org)",
              "Kysymys–vastaus-muotoiset sisällöt",
              "robots.txt ja sivukartta ajan tasalle",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Rehellisesti" title="Mitä tekoälyhaut eivät takaa">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Note>
            <p>
              Emme voi taata sijoitusta tekoälyn vastauksiin. Voimme varmistaa, että sivustolta löytyvät
              oikeat tiedot oikeassa muodossa ja että tekoälyhaut pääsevät niihin käsiksi.
            </p>
          </Note>
          <Note>
            <p className="text-3xl font-medium tracking-tight text-foreground">99 €/kk</p>
            <p className="mt-3">Hakukoneoptimointi 99 €/kk. Molemmat yhdessä 149 €/kk.</p>
            <Link
              href="/seo"
              className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Tutustu hakukoneoptimointiin
            </Link>
          </Note>
        </div>
      </PageSection>
    </PageShell>
  )
}
