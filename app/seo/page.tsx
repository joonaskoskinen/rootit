import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { findPackage } from "@/lib/pricing"

const seo = findPackage("seo")

export const metadata: Metadata = {
  title: "Hakukoneoptimointi (SEO) pk-yrityksille",
  description:
    "Hakukoneoptimointi: seuranta, tekniset korjaukset, yksi sisältö kuukaudessa ja raportti. SEO-paketti 99 €/kk (alv 0 %) eli 124,25 €/kk sisältäen ALV 25,5 %.",
  keywords: ["hakukoneoptimointi", "SEO", "SEO pk-yrityksille", "hakukonenäkyvyys", "tekninen SEO"],
  alternates: { canonical: "/seo" },
  openGraph: {
    url: "/seo",
    title: "Hakukoneoptimointi (SEO) pk-yrityksille | Sivusi.com",
    description:
      "Seuranta, tekniset korjaukset, yksi sisältö kuukaudessa ja raportti. 99 €/kk (alv 0 %). Ilmainen kartoitus 0 €.",
  },
}

export default function SeoPage() {
  return (
    <ServiceDetail
      slug="seo"
      serviceType="Hakukoneoptimointi (SEO)"
      eyebrow="SEO"
      title={
        <>
          Hakukoneoptimointi, joka <em className="hero-emphasis">tehdään kunnolla.</em>
        </>
      }
      lead="Hakukoneoptimointi auttaa asiakkaita löytämään yrityksesi, kun he etsivät palveluitasi Googlessa. Hoidan teknisen SEO:n, sisällöt ja paikallisen näkyvyyden."
      highlights={[
        "Seuranta ja raportti",
        "Tekniset korjaukset",
        "1 sisältö kuukaudessa",
      ]}
      price={{
        label: `${seo.price.netText}/kk`,
        unit: "alv 0 %",
        gross: `${seo.price.grossText}/kk sis. ALV 25,5 %`,
        note: "Kuukausipalvelu. Sopimuksen kestosta ja irtisanomisesta sovitaan erikseen.",
        amount: seo.price.net,
      }}
      sections={[
        {
          title: "Mitä SEO-pakettiin kuuluu",
          body: "Paketti on tarkoitettu jatkuvaksi työksi: seurataan, korjataan ja kehitetään eteenpäin joka kuukausi.",
          bullets: [
            "Seuranta: miten sivusto näkyy hakukoneissa",
            "Tekniset korjaukset",
            "1 sisältö kuukaudessa",
            "Raportti",
          ],
        },
        {
          title: "Miten työ tehdään",
          body: "Hakukoneoptimointi ei ole yksi toimenpide vaan kokonaisuus, jossa tekninen kunto, sisältö ja yrityksen tiedot tukevat toisiaan.",
          bullets: [
            "Tekninen SEO: sivuston rakenne, otsikot, nopeus ja indeksointi",
            "Sisältö: sivut ja tekstit vastaavat asiakkaiden kysymyksiin",
            "Paikallinen näkyvyys: yrityksen tiedot ja palvelut kuntoon",
          ],
        },
        {
          title: "Rehellisesti tuloksista",
          body: "Hakukoneoptimointi on pitkäjänteistä työtä. Emme lupaa ykkössijaa hakukoneissa emmekä takaa tiettyä sijoitusta. Raportista näet, mitä on tehty ja mitä seuranta näyttää.",
        },
      ]}
      faqs={[
        {
          q: "Kuinka pitkäksi ajaksi SEO kannattaa ottaa?",
          a: "Hakukoneoptimointi on jatkuvaa työtä, ja muutokset näkyvät viiveellä. Siksi sitä on järkevintä tehdä pidempään kuin kuukauden ajan. Sopimuksen kestosta sovitaan erikseen.",
        },
        {
          q: "Tarvitsenko SEO:ta, jos minulla on jo nettisivut?",
          a: "Kyllä. SEO-paketti toimii sekä uusilla että vanhoilla sivuilla. Aloitamme teknisestä kartoituksesta.",
        },
        {
          q: "Onko SEO sama asia kuin GEO?",
          a: "Ei. SEO tähtää näkyvyyteen hakukoneissa ja GEO tekoälyhakujen vastauksissa. Paketit voi ottaa erikseen tai yhdessä.",
        },
      ]}
      related={[
        { href: "/geo", label: "GEO" },
        { href: "/hinnat", label: "Hinnat" },
        { href: "/nettisivut", label: "Nettisivut" },
        { href: "/yllapito", label: "Ylläpito" },
      ]}
    />
  )
}
