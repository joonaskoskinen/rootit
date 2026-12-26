import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Yhteystiedot",
  description:
    "Ota yhteyttä Sivusi.comiin: joonas@sivusi.com tai jätä yhteydenottopyyntö. Ilmainen kartoitus 0 €, ei sido mihinkään.",
  alternates: { canonical: "/yhteystiedot" },
  openGraph: {
    title: "Yhteystiedot | Sivusi.com",
    description: "Ota yhteyttä: joonas@sivusi.com. Ilmainen kartoitus 0 €, ei sido mihinkään.",
    url: "/yhteystiedot",
    type: "website",
    locale: "fi_FI",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Yhteystiedot",
    url: `${SITE_URL}/yhteystiedot`,
    description: "Ota yhteyttä Sivusi.comiin. Ilmainen kartoitus 0 €.",
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  },
]

export default function YhteystiedotPage() {
  return (
    <PageShell
      eyebrow="Yhteystiedot"
      title={
        <>
          Kerro, mitä <em className="hero-emphasis">tarvitset.</em>
        </>
      }
      lead="Vastaan itse yhteydenottoihin mahdollisimman pian."
      crumbs={[{ label: "Yhteystiedot" }]}
      schema={schema}
      contactTitle="Ota yhteyttä."
      contactLead="Täytä lomake tai lähetä sähköpostia. Ilmainen kartoitus ei sido mihinkään."
      contactCategory="Yhteystiedot"
    />
  )
}
