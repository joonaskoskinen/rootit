import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { CheckList, PageSection } from "@/components/page-section"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Meistä",
  description:
    "Sivusi.com on suomalainen sivustopalvelu: nettisivut, uudistus, hakukoneoptimointi, tekoälyhaut ja ylläpito yrityksille koko Suomeen.",
  alternates: { canonical: "/meista" },
  openGraph: {
    title: "Meistä | Sivusi.com",
    description:
      "Nettisivut, uudistus, hakukoneoptimointi, tekoälyhaut ja ylläpito yrityksille koko Suomeen.",
    url: "/meista",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Meistä",
    url: `${SITE_URL}/meista`,
    description:
      "Sivusi.com tekee yrityksille nettisivut, uudistaa vanhat sivut ja tarjoaa hakukoneoptimoinnin, tekoälyhakujen näkyvyyden ja ylläpitopalvelut.",
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  },
]

const companyDetails = [
  { label: "Nimi", value: "Sivusi.com" },
  { label: "Palvelualue", value: "Koko Suomi" },
  { label: "Sähköposti", value: "joonas@sivusi.com" },
  { label: "Verkkosivu", value: "sivusi.com" },
]

export default function MeistaPage() {
  return (
    <PageShell
      eyebrow="Meistä"
      title="Nettisivut, joihin voit luottaa."
      lead="Sivusi.com on pieni suomalainen palvelu, joka tekee yrityksille nettisivut ja pitää niistä huolta."
      crumbs={[{ label: "Meistä" }]}
      schema={schema}
      contactTitle="Jutellaanko tarpeestasi?"
      contactLead="Kerro, mitä tarvitset. Vastaan itse yhteydenottoihin."
    >
      <PageSection eyebrow="Tekijä" title="Kuka sivuston tekee">
        <div className="max-w-2xl rounded-3xl border border-border bg-secondary/25 p-7 sm:p-8">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sivusi.comia pyörittää Joonas. Vastaan itse sivuprojekteista, yhteydenpidosta ja ylläpidosta.
            Palvelen koko Suomessa.
          </p>
          <CheckList
            className="mt-6"
            items={[
              "Kerron hinnan etukäteen.",
              "Vastaan itse yhteydenottoihin.",
              "Käytän työssäni tekoälyä, mutta tarkistan lopputuloksen itse.",
              "En lupaa sijoitusta hakukoneissa tai tekoälyvastauksissa.",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Palvelut" title="Mitä teen">
        <div className="max-w-2xl rounded-3xl border border-border bg-secondary/25 p-7 sm:p-8">
          <CheckList
            items={[
              "Uudet nettisivut yrityksille",
              "Vanhojen sivujen uudistus",
              "Hakukoneoptimointi",
              "Tekoälyhaut eli näkyvyys tekoälyn vastauksissa",
              "Verkkosivujen ylläpito",
            ]}
          />
        </div>
      </PageSection>

      <PageSection eyebrow="Yritystiedot" title="Yhteystiedot">
        <div className="max-w-2xl overflow-hidden rounded-3xl border border-border">
          <dl>
            {companyDetails.map((detail) => (
              <div
                key={detail.label}
                className="flex items-center justify-between gap-6 border-b border-border px-6 py-4 text-sm last:border-b-0 sm:px-7 sm:text-base"
              >
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="text-right font-medium text-foreground">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageSection>
    </PageShell>
  )
}
