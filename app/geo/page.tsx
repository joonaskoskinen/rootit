import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { findPackage } from "@/lib/pricing"

const geo = findPackage("geo")

export const metadata: Metadata = {
  title: "GEO – näkyvyys tekoälyhauissa",
  description:
    "GEO (Generative Engine Optimization) kehittää sivustosi sisältöjä, jotta tekoälyhaut voivat hyödyntää niitä. Tekoälynäkyvyyden seuranta, sisältöjen kehitys ja raportti 99 €/kk (alv 0 %).",
  keywords: [
    "GEO",
    "generative engine optimization",
    "tekoälynäkyvyys",
    "näkyvyys tekoälyhauissa",
    "AI-haku",
  ],
  alternates: { canonical: "/geo" },
  openGraph: {
    url: "/geo",
    title: "GEO – näkyvyys tekoälyhauissa | Sivusi.com",
    description:
      "Tekoälynäkyvyyden seuranta, sisältöjen kehitys ja raportti. 99 €/kk (alv 0 %). Ilmainen kartoitus 0 €.",
  },
}

export default function GeoPage() {
  return (
    <ServiceDetail
      slug="geo"
      serviceType="GEO – Generative Engine Optimization"
      eyebrow="GEO"
      title={
        <>
          Näkyvyys myös <em className="hero-emphasis">tekoälyn vastauksissa.</em>
        </>
      }
      lead="Yhä useampi hakee vastauksia tekoälyltä. GEO eli Generative Engine Optimization tarkoittaa sivuston sisällön ja rakenteen kehittämistä niin, että tekoälyhaut ymmärtävät ja voivat hyödyntää sivustosi tietoja vastauksissaan."
      highlights={[
        "Tekoälynäkyvyyden seuranta",
        "Sisältöjen kehitys",
        "Raportti",
      ]}
      price={{
        label: `${geo.price.netText}/kk`,
        unit: "alv 0 %",
        gross: `${geo.price.grossText}/kk sis. ALV 25,5 %`,
        note: "Kuukausipalvelu. Sopimuksen kestosta ja irtisanomisesta sovitaan erikseen.",
        amount: geo.price.net,
      }}
      sections={[
        {
          title: "Mitä GEO-pakettiin kuuluu",
          body: "GEO-paketti on jatkuvaa työtä sen eteen, että tekoäly palvelut löytävät sivustosi tiedot ja käyttävät niitä vastauksissa.",
          bullets: [
            "Tekoälynäkyvyyden seuranta",
            "Sisältöjen kehitys",
            "Raportti",
          ],
        },
        {
          title: "Näin se tehdään käytännössä",
          body: "Tekoälyhaut etsivät vastauksia ja arvioivat, mihin lähteisiin kannattaa nojata. Siksi sivuston pitää olla sekä teknisesti selkeä että sisällöllisesti suora.",
          bullets: [
            "Selkeät sisällöt, jotka vastaavat suoriin kysymyksiin",
            "Ymmärrettävä rakenne ja otsikot",
            "Rakenteinen tieto (Schema.org), joka auttaa koneita tulkitsemaan sisällön",
            "Sivuston tekninen siivous: robots-asetukset ja sivukartta kuntoon",
          ],
        },
        {
          title: "Mitä GEO ei lupaa",
          body: "Tekoälypalvelut päättävät itse, mitä ne nostavat vastauksiinsa. Emme voi taata näkyvyyttä emmekä lupaa tiettyjä sijoituksia. Voimme kuitenkin rakentaa sivustosi niin, että sisältösi on helppo ymmärtää ja poimia.",
        },
      ]}
      faqs={[
        {
          q: "Mitä eroa SEO:lla ja GEO:lla on?",
          a: "SEO pyrkii näkyvyyteen hakukoneissa ja GEO tekoälyhakujen vastauksissa, esimerkiksi ChatGPT:ssä tai Googlen AI-vastauksissa. Molemmat nojaavat laadukkaaseen sisältöön ja sivuston tekniseen kuntoon.",
        },
        {
          q: "Voinko ottaa SEO:n ja GEO:n yhdessä?",
          a: "Kyllä. Yhdistelmäpaketti maksaa 149 €/kk (alv 0 %) eli 187,00 €/kk sisältäen ALV 25,5 %.",
        },
        {
          q: "Mistä tiedän, toimiiko GEO?",
          a: "Seurannan ja raportin avulla näet, miten yrityksesi tietoja esiintyy tekoälyhauissa. Raportti käydään läpi kanssasi.",
        },
      ]}
      related={[
        { href: "/seo", label: "SEO" },
        { href: "/hinnat", label: "Hinnat" },
        { href: "/nettisivut", label: "Nettisivut" },
        { href: "/yllapito", label: "Ylläpito" },
      ]}
    />
  )
}
