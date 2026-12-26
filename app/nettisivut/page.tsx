import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { PackageGrid } from "@/components/pricing-cards"
import { CheckList, PageSection } from "@/components/page-section"
import { FaqList } from "@/components/faq-list"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Uudet nettisivut yrityksille",
  description:
    "Uudet nettisivut yritykselle: selkeä rakenne, mobiiliversio, toimiva lomake ja perus-SEO. Paketit alkaen 149 €. Ilmainen kartoitus 0 €.",
  alternates: { canonical: "/nettisivut" },
  openGraph: {
    title: "Uudet nettisivut yrityksille | Sivusi.com",
    description:
      "Selkeät nettisivut, jotka toimivat puhelimessa ja tuovat yhteydenottoja. Paketit 149 €, 399 € ja 899 €.",
    url: "/nettisivut",
    type: "website",
    locale: "fi_FI",
  },
}

const faq = [
  {
    question: "Mitä nettisivujen tekeminen sisältää?",
    answer:
      "Suunnittelun, toteutuksen, mobiiliversion, lomakkeen ja julkaisun. Kerron aina etukäteen, mitä paketti sisältää.",
  },
  {
    question: "Tarvitsenko itse domainin?",
    answer: "Voit käyttää olemassa olevaa domainia tai hankkia uuden. Autan tarvittaessa sen käyttöönotossa.",
  },
  {
    question: "Voinko tilata sivut, vaikka minulla ei ole valmista tekstiä?",
    answer: "Kyllä. Käymme tarpeesi läpi ja rakennamme sisällön yhdessä.",
  },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Uudet nettisivut",
    serviceType: "Verkkosivujen suunnittelu ja toteutus",
    description: "Uudet nettisivut yrityksille: selkeä rakenne, mobiiliversio, lomake ja perus-SEO.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Finland" },
    offers: [
      { "@type": "Offer", name: "Startti", price: "149", priceCurrency: "EUR" },
      { "@type": "Offer", name: "Yritys", price: "399", priceCurrency: "EUR" },
      { "@type": "Offer", name: "Laaja", price: "899", priceCurrency: "EUR" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
]

export default function NettisivutPage() {
  return (
    <PageShell
      eyebrow="Palvelu"
      title={
        <>
          Uudet nettisivut <em className="hero-emphasis">yrityksille.</em>
        </>
      }
      lead="Teen sivuston, joka kertoo mitä teet ja tekee yhteydenotosta helppoa."
      crumbs={[{ label: "Nettisivut" }]}
      schema={schema}
      contactCategory="Uudet nettisivut"
      contactTitle="Aloitetaanko sivuprojekti?"
      contactLead="Kerro yrityksestäsi ja tavoitteestasi. Käyn tarpeesi läpi ja kerron, mitä suosittelen ja mitä se maksaa."
    >
      <PageSection eyebrow="Sisältö" title="Mitä saat">
        <div className="glass-surface max-w-2xl rounded-3xl border p-7 sm:p-8">
          <CheckList
            items={[
              "Selkeä rakenne ja mobiiliversio",
              "Toimiva yhteydenottolomake",
              "Perus-SEO: otsikot, kuvaukset ja sivukartta",
              "Nopea lataus ja siisti ulkoasu",
              "Domain, julkaisu ja opastus käyttöön",
            ]}
          />
        </div>
      </PageSection>

      <PageSection
        eyebrow="Paketit"
        title="Valitse sopiva laajuus"
        lead="Voit myös pyytää tarjouksen oman tarpeen mukaan."
      >
        <PackageGrid />
        <p className="mt-4 text-xs text-muted-foreground">Hinnat alv 0 %.</p>
      </PageSection>

      <PageSection eyebrow="UKK" title="Usein kysytyt">
        <div className="max-w-3xl">
          <FaqList items={faq} />
        </div>
      </PageSection>
    </PageShell>
  )
}
