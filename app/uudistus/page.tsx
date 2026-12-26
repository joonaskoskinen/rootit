import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { CheckList, PageSection, Note } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Verkkosivujen uudistus yrityksille",
  description:
    "Verkkosivujen uudistus: vanha sivusto nykyaikaiseen muotoon. Selkeämpi rakenne, mobiili, nopeus ja SEO. Alk. 299 €. Ilmainen kartoitus 0 €.",
  alternates: { canonical: "/uudistus" },
  openGraph: {
    title: "Verkkosivujen uudistus yrityksille | Sivusi.com",
    description:
      "Vanha sivusto nykyaikaiseen muotoon ilman, että osoite tai tuttu sisältö katoaa. Alk. 299 €.",
    url: "/uudistus",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Verkkosivujen uudistus",
    serviceType: "Verkkosivujen uudistus",
    description: "Vanhojen verkkosivujen uudistus: uusi rakenne, ulkoasu, mobiili, nopeus ja SEO.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: {
      "@type": "Offer",
      name: "Sivujen uudistus",
      price: "299",
      priceCurrency: "EUR",
      description: "Sivujen uudistus alk. 299 €.",
    },
  },
]

export default function UudistusPage() {
  return (
    <PageShell
      eyebrow="Palvelu"
      title={
        <>
          Vanhojen sivujen <em className="hero-emphasis">uudistus.</em>
        </>
      }
      lead="Vanha sivusto päivitetään nykyaikaiseen muotoon ilman, että osoite tai tuttu sisältö katoaa."
      crumbs={[{ label: "Uudistus" }]}
      schema={schema}
      contactCategory="Vanhojen sivujen uudistus"
      contactTitle="Kannattaako sivusto uudistaa?"
      contactLead="Lähetä nykyisen sivustosi osoite. Katson sen läpi ja kerron, mitä kannattaa tehdä ja mitä se maksaa."
    >
      <PageSection eyebrow="Tarve" title="Milloin uudistus kannattaa">
        <div className="glass-surface max-w-2xl rounded-3xl border p-7 sm:p-8">
          <CheckList
            items={[
              "Sivusto näyttää vanhentuneelta",
              "Sivusto ei toimi kunnolla puhelimessa",
              "Tietoja on vaikea löytää",
              "Päivitykset ja varmuuskopiot mietityttävät",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Työ" title="Mitä uudistuksessa tehdään">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="glass-surface rounded-3xl border p-7 sm:p-8">
            <CheckList
              items={[
                "Käyn nykyisen sisällön läpi kanssasi",
                "Rakennan uuden rakenteen ja ulkoasun",
                "Ohjaan vanhat osoitteet uusille sivuille",
                "Varmistan mobiilin, nopeuden ja perus-SEO:n",
                "Julkaisen uuden sivuston ja opastan käyttöön",
              ]}
            />
          </div>
          <Note>
            <p className="text-3xl font-medium tracking-tight text-foreground">alk. 299 €</p>
            <p className="mt-3">
              Lopullinen hinta riippuu sivujen määrästä ja sisällöstä. Kerron sen etukäteen ennen kuin aloitan.
            </p>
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
