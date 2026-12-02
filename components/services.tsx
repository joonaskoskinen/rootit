import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { RequestReviewButton } from "@/components/request-review-button"

const SUPPORT = ["Tietokoneen ja Windowsin ongelmat", "Outlookin, sähköpostin ja Teamsin käyttö", "Tulostimet ja muut oheislaitteet", "Neuvonta yritysohjelmien käytössä"]
const M365 = ["Käyttäjätunnukset ja käyttöoikeudet", "Outlook, Teams ja OneDrive", "Uuden työntekijän perustason käyttöönotto", "Käyttäjien ja asetusten selvittäminen sovitussa laajuudessa"]

function ServiceCard({ title, description, items }: { title: string; description: string; items: string[] }) {
  return <article className="border-t border-border pt-7"><h3 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h3><p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{description}</p><ul className="mt-6 flex flex-col gap-3">{items.map((item) => <li key={item} className="flex items-start gap-3 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul></article>
}

export function Services() {
  return (
    <section id="palvelut" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="editorial-reveal"><SectionHeading eyebrow="IT-tuki" title="Missä voin auttaa?" description="Apua tietokoneisiin, ohjelmiin ja Microsoft 365:een." /></div>
        <div className="editorial-reveal mt-12 grid gap-10 md:grid-cols-2 md:gap-16"><ServiceCard title="Arjen IT-tuki" description="Selvitän etänä esimerkiksi sähköpostin, tietokoneen ja ohjelmien ongelmia." items={SUPPORT} /><ServiceCard title="Microsoft 365" description="Autan Microsoft 365:n käytössä ja tavallisissa hallintatehtävissä." items={M365} /></div>
        <div className="editorial-reveal mt-14 border-l-2 border-primary/60 pl-6 sm:pl-8"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Ilman omaa IT-henkilöä</p><h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Apua silloin, kun sitä tarvitset</h3><p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Voit pyytää apua yhteenkin ongelmaan. Jos tarvitset apua laajaan infrastruktuuriprojektiin tai erikoistuneeseen tietoturvatyöhön, sovimme siitä erikseen tai ohjaan sinut toiselle asiantuntijalle.</p></div>
        <div id="verkkosivut" className="editorial-reveal mt-20 scroll-mt-24 rounded-2xl border border-primary/30 bg-secondary/30 p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Verkkosivut pienyrityksille</p>
              <h3 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Verkkosivut, jotka kertovat yrityksestäsi</h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Tarvitsetko yrityksellesi uudet verkkosivut tai haluatko uudistaa nykyiset? Toteutan verkkosivuja pienyritysten tarpeisiin. Sovimme sisällöstä, laajuudesta ja hinnasta yhdessä ennen työn aloittamista.</p>
            </div>
            <RequestReviewButton label="Kysy verkkosivuista" problem="Olen kiinnostunut yritykseni verkkosivuista." category="Verkkosivut" />
          </div>
        </div>
        <div id="hinnoittelu" className="mt-20 scroll-mt-20">
          <div className="editorial-reveal"><SectionHeading eyebrow="Hinnoittelu" title="Mitä apu maksaa?" description="Alla ovat ehdotetut aloitushinnat. Työn sisältö ja laajuus sovitaan ennen aloittamista." /></div>
          <div className="editorial-reveal mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <div className="border-t border-primary/60 pt-7"><p className="text-sm font-medium text-primary">Kun tarvitset apua</p><p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">15 € <span className="text-base font-normal tracking-normal text-muted-foreground">/ 15 min + alv</span></p><p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">Pieniin, selkeästi rajattuihin etätukitehtäviin. Kerron arvioidun hinnan ennen maksullisen työn aloittamista.</p><RequestReviewButton label="Pyydä IT-apua" className="mt-6" /></div>
            <div className="border-t border-border pt-7"><p className="text-sm font-medium text-primary">Jatkuva perustason tuki</p><p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">Alkaen 29 € <span className="text-base font-normal tracking-normal text-muted-foreground">/ kk + alv</span></p><p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">Yhteydenottokanava ja perustason ohjaus. Sovimme tuen sisällöstä ja mahdollisesta kuukausisopimuksesta erikseen. Palvelu ei sisällä rajatonta tukea.</p></div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Ei tarpeettomia pitkäaikaisia sopimuksia. Ei työtä sovitun laajuuden yli ilman hyväksyntääsi.</p>
        </div>
      </div>
    </section>
  )
}
