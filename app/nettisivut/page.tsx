import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { findPackage } from "@/lib/pricing"

const startti = findPackage("startti")

export const metadata: Metadata = {
  title: "Uusien nettisivujen suunnittelu ja toteutus",
  description:
    "Suunnittelen ja toteutan yrityksellesi selkeät, mobiiliystävälliset nettisivut. Perus-SEO ja yhteydenottolomake mukana. Hinnat alkaen 149 € (alv 0 %) eli 187,00 € sis. ALV 25,5 %.",
  keywords: ["nettisivut yritykselle", "nettisivujen suunnittelu", "verkkosivujen toteutus", "edulliset nettisivut", "nettisivut pk-yritykselle"],
  alternates: { canonical: "/nettisivut" },
  openGraph: {
    url: "/nettisivut",
    title: "Uusien nettisivujen suunnittelu ja toteutus | Sivusi.com",
    description:
      "Selkeät, mobiiliystävälliset nettisivut yrityksellesi. Hinnat alkaen 149 € (alv 0 %). Ilmainen kartoitus 0 €.",
  },
}

export default function NettisivutPage() {
  return (
    <ServiceDetail
      slug="nettisivut"
      serviceType="Nettisivujen suunnittelu ja toteutus"
      eyebrow="Nettisivut"
      title={
        <>
          Uudet nettisivut, jotka <em className="hero-emphasis">tekevät työnsä.</em>
        </>
      }
      lead="Suunnittelen ja toteutan yrityksesi nettisivut, jotka kertovat nopeasti, mitä tarjoat ja miten sinuun saa yhteyden. Sivusto toimii puhelimella ja on rakennettu alusta asti hakukoneita ja tekoälyhakuja varten."
      highlights={[
        "Ilmainen kartoitus ennen päätöstä",
        "Hinnat alkaen 149 € (alv 0 %)",
        "Ei sido mihinkään",
      ]}
      price={{
        label: `Alkaen ${startti.price.netText}`,
        unit: "alv 0 %",
        gross: `${startti.price.grossText} sis. ALV 25,5 %`,
        note: "Startti-paketti: yksisivuinen sivusto. Lopullinen hinta vahvistetaan etukäteen.",
        amount: startti.price.net,
      }}
      sections={[
        {
          title: "Mitä sivustoosi kuuluu",
          body: "Rakennan sivut tarpeidesi mukaan. Jokaisessa paketissa on mukana olennainen, ja laajuutta voi kasvattaa.",
          bullets: [
            "Selkeä rakenne ja tekstit",
            "Mobiiliversio",
            "Yhteydenottolomake",
            "Perus-SEO",
          ],
        },
        {
          title: "Paketit ja hinnat",
          body: "Valitse laajuus tarpeen mukaan. Hinnat näytetään ilman arvonlisäveroa ja ALV 25,5 % sisältäen.",
          bullets: [
            "Startti 149 € (187,00 € sis. ALV) – yksisivuinen sivusto, 1 korjauskierros",
            "Yritys 399 € (500,75 € sis. ALV) – enintään 5 sivua, perus-SEO ja GEO-pohja, 2 korjauskierrosta",
            "Laaja 899 € (1 128,25 € sis. ALV) – enintään 12 sivua, sisällönhallinta, perus-SEO ja GEO-pohja, 2 korjauskierrosta",
          ],
        },
        {
          title: "Näin projekti etenee",
          body: "Aloitetaan ilmaisella kartoituksella. Saat ehdotuksen ja hinnan ennen kuin mitään tehdään.",
          bullets: [
            "Ilmainen kartoitus: tarpeet, tavoitteet ja nykyinen tilanne läpi",
            "Ehdotus ja hinta etukäteen",
            "Toteutus ja sovitut korjauskierrokset",
            "Julkaisu ja halutessasi ylläpito",
          ],
        },
      ]}
      faqs={[
        {
          q: "Kuinka kauan nettisivujen teko kestää?",
          a: "Aikataulu sovitaan kartoituksen yhteydessä. Kerron arvion ennen työn aloittamista.",
        },
        {
          q: "Voinko päivittää sivuja itse?",
          a: "Laaja-paketissa on mukana sisällönhallinta, joten voit päivittää sisältöjä itse. Muissa paketeissa muutoksia voi tilata ylläpidon kautta.",
        },
        {
          q: "Onko minulla pakko ostaa ylläpito?",
          a: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu 19 €/kk (alv 0 %) eli 23,85 €/kk sisältäen ALV 25,5 %.",
        },
      ]}
      related={[
        { href: "/sivujen-uudistus", label: "Sivujen uudistus" },
        { href: "/hinnat", label: "Hinnat ja pakettien vertailu" },
        { href: "/seo", label: "SEO" },
        { href: "/geo", label: "GEO" },
      ]}
    />
  )
}
