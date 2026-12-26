import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { HOURLY_RATE, findPackage } from "@/lib/pricing"

const yllapito = findPackage("yllapito")

export const metadata: Metadata = {
  title: "Nettisivujen ylläpito ja jatkuva kehitys",
  description:
    "Nettisivujen ylläpito: hosting, varmuuskopiot, päivitykset ja 30 min muutoksia kuukaudessa. 19 €/kk (alv 0 %) eli 23,85 €/kk sisältäen ALV 25,5 %.",
  keywords: ["nettisivujen ylläpito", "sivuston ylläpito", "hosting", "verkkosivujen päivitykset"],
  alternates: { canonical: "/yllapito" },
  openGraph: {
    url: "/yllapito",
    title: "Nettisivujen ylläpito ja jatkuva kehitys | Sivusi.com",
    description:
      "Hosting, varmuuskopiot, päivitykset ja 30 min muutoksia kuukaudessa. 19 €/kk (alv 0 %). Ilmainen kartoitus 0 €.",
  },
}

export default function YllapitoPage() {
  return (
    <ServiceDetail
      slug="yllapito"
      serviceType="Nettisivujen ylläpito"
      eyebrow="Ylläpito"
      title={
        <>
          Sivusto pysyy kunnossa, <em className="hero-emphasis">sinä keskityt yritykseesi.</em>
        </>
      }
      lead="Pidän huolen siitä, että sivustosi pysyy kunnossa ja ajan tasalla. Ylläpitopakettiin sisältyvät hosting, varmuuskopiot, päivitykset ja kuukausittaiset pienet muutokset."
      highlights={[
        "Hosting ja varmuuskopiot",
        "Päivitykset",
        "30 min muutoksia kuukaudessa",
      ]}
      price={{
        label: `${yllapito.price.netText}/kk`,
        unit: "alv 0 %",
        gross: `${yllapito.price.grossText}/kk sis. ALV 25,5 %`,
        note: "Vapaaehtoinen kuukausipalvelu. Sopimuksen kestosta ja irtisanomisesta sovitaan erikseen.",
        amount: yllapito.price.net,
      }}
      sections={[
        {
          title: "Mitä ylläpitoon kuuluu",
          body: "Ylläpitopaketti hoitaa sivuston teknisen ylläpidon ja antaa sinulle pienen kuukausittaisen muutosbudjetin.",
          bullets: [
            "Hosting",
            "Varmuuskopiot",
            "Päivitykset",
            "30 min muutoksia kuukaudessa",
          ],
        },
        {
          title: "Ylläpito ja jatkuva kehitys",
          body: `Kun sivustolla on jatkuvasti jotain pientä parannettavaa, hoidan muutokset ylläpitopaketin kautta. Isommat työt sovitaan erikseen tuntityönä ${HOURLY_RATE.netText}/h (alv 0 %) eli ${HOURLY_RATE.grossText}/h sisältäen ALV 25,5 %.`,
          bullets: [
            "Pienet sisältö- ja kuvamuutokset kuukauden aikana",
            "Päivitykset ja varmuuskopiot ilman, että sinun tarvitsee muistaa niitä",
            "Isommat työt etukäteen sovittuna tuntityönä",
          ],
        },
        {
          title: "Ulkopuoliset kulut",
          body: "Domain ja muut mahdolliset ulkopuoliset kulut veloitetaan erikseen. [Täsmennetään: domainin ja muiden ulkopuolisten kulujen hinnoittelu.]",
        },
      ]}
      faqs={[
        {
          q: "Pitääkö ylläpito ottaa?",
          a: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu. Ilman ylläpitoa sivuston päivityksistä ja varmuuskopioista vastaa asiakas itse.",
        },
        {
          q: "Voiko ylläpidon irtisanoa?",
          a: "Sopimuksen kestosta ja irtisanomisesta sovitaan sopimuksessa. [Täsmennetään: sopimuskausi ja irtisanomisaika.]",
        },
        {
          q: "Sisältyykö domain ylläpitoon?",
          a: "Ei lähtökohtaisesti. Domain ja muut ulkopuoliset kulut veloitetaan erikseen. [Täsmennetään.]",
        },
      ]}
      related={[
        { href: "/hinnat", label: "Hinnat" },
        { href: "/nettisivut", label: "Nettisivut" },
        { href: "/seo", label: "SEO" },
        { href: "/geo", label: "GEO" },
      ]}
    />
  )
}
