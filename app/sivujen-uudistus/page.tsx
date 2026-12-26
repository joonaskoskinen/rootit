import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { findPackage } from "@/lib/pricing"

const uudistus = findPackage("uudistus")

export const metadata: Metadata = {
  title: "Vanhojen nettisivujen uudistus",
  description:
    "Uudistamme yrityksesi vanhat nettisivut: ilme, rakenne, nopeus ja mobiilikäyttö kuntoon. Alkaen 299 € (alv 0 %) eli 375,25 € sisältäen ALV 25,5 %.",
  keywords: ["sivujen uudistus", "nettisivujen uudistus", "verkkosivujen päivitys", "vanhojen nettisivujen uudistus"],
  alternates: { canonical: "/sivujen-uudistus" },
  openGraph: {
    url: "/sivujen-uudistus",
    title: "Vanhojen nettisivujen uudistus | Sivusi.com",
    description:
      "Ilme, rakenne, nopeus ja mobiilikäyttö kuntoon. Uudistus alkaen 299 € (alv 0 %). Ilmainen kartoitus 0 €.",
  },
}

export default function SivujenUudistusPage() {
  return (
    <ServiceDetail
      slug="sivujen-uudistus"
      serviceType="Nettisivujen uudistus"
      eyebrow="Sivujen uudistus"
      title={
        <>
          Vanhoista sivuista <em className="hero-emphasis">nykyaikaiset.</em>
        </>
      }
      lead="Vanhat sivut voivat tehdä hyvää yrityskuvaa huonommaksi. Uudistan sivustosi ilmeen, rakenteen, nopeuden ja mobiilikäytön nykyaikaiselle tasolle."
      highlights={[
        "Enintään 5 sivua",
        "Alkaen 299 € (alv 0 %)",
        "Ilmainen kartoitus ennen päätöstä",
      ]}
      price={{
        label: `Alkaen ${uudistus.price.netText}`,
        unit: "alv 0 %",
        gross: `${uudistus.price.grossText} sis. ALV 25,5 %`,
        note: "Uudistus kattaa enintään 5 sivua. Laajemmat kokonaisuudet sovitaan erikseen.",
        amount: uudistus.price.net,
      }}
      sections={[
        {
          title: "Mitä uudistetaan",
          body: "Uudistuksessa käydään läpi sivusto kokonaisuutena ja korjataan ne kohdat, jotka estävät asiakkaita ottamasta yhteyttä.",
          bullets: [
            "Ilme: nykyaikainen ja yhtenäinen ulkoasu",
            "Rakenne: selkeät sivut ja polut yhteydenottoon",
            "Nopeus: sivut latautuvat jouhevammin",
            "Mobiilikäyttö: sivut toimivat puhelimella",
          ],
        },
        {
          title: "Laajuus ja hinta",
          body: "Uudistus kattaa enintään 5 sivua ja alkaa 299 € (alv 0 %). Lopullinen hinta vahvistetaan kartoituksen jälkeen ennen työn aloittamista.",
          bullets: [
            "Enintään 5 sivua",
            "Alkaen 299 € (alv 0 %) eli 375,25 € sis. ALV 25,5 %",
            "Laajemmat kokonaisuudet ja lisätyöt sovitaan erikseen",
          ],
        },
        {
          title: "Milloin uudistus kannattaa",
          body: "Uudistus on ajankohtainen, jos sivusto ei enää palvele yritystäsi tai asiakkaitasi.",
          bullets: [
            "Sivut näyttävät vanhentuneilta",
            "Sivut toimivat huonosti puhelimella",
            "Lataus kestää liian kauan",
            "Rakenne ei ohjaa yhteydenottoihin",
          ],
        },
      ]}
      faqs={[
        {
          q: "Voitteko säilyttää nykyiset sisällöt?",
          a: "Kyllä. Käymme läpi nykyiset sisällöt, säilytämme sen mikä toimii ja päivitämme sen, mikä ei.",
        },
        {
          q: "Mitä uudistus maksaa?",
          a: "Uudistus alkaa 299 € (alv 0 %) eli 375,25 € sisältäen ALV 25,5 %, enintään 5 sivua. Lopullinen hinta vahvistetaan kartoituksen jälkeen.",
        },
        {
          q: "Tarvitsenko uuden domainin?",
          a: "Yleensä et. Nykyinen domain voidaan säilyttää. Domainiin ja muihin ulkopuolisiin kuluihin liittyvät asiat käydään läpi kartoituksessa.",
        },
      ]}
      related={[
        { href: "/nettisivut", label: "Uudet nettisivut" },
        { href: "/hinnat", label: "Hinnat" },
        { href: "/yllapito", label: "Ylläpito" },
        { href: "/seo", label: "SEO" },
      ]}
    />
  )
}
