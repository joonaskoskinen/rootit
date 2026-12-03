import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { RequestReviewButton } from "@/components/request-review-button"
import { WebsiteShowcase } from "@/components/website-showcase"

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
        <div className="mt-24 sm:mt-32"><WebsiteShowcase /></div>
        <div id="hinnoittelu" className="mt-24 scroll-mt-20 sm:mt-32">
          <SectionHeading eyebrow="Hinnoittelu" title="Selkeä hinta, ennen kuin aloitetaan." description="Alla ovat ehdotetut aloitushinnat. Työn sisältö ja laajuus sovitaan ennen aloittamista." />
          <div className="mt-10 grid overflow-hidden rounded-xl border border-border bg-secondary/20 md:grid-cols-2">
            <article className="flex flex-col items-start border-b border-border p-7 sm:p-9 md:border-b-0 md:border-r">
              <p className="text-sm font-medium text-primary">Yksittäinen etätuki</p>
              <p className="mt-5 text-4xl font-medium tracking-tight text-foreground">15 € <span className="text-base font-normal tracking-normal text-muted-foreground">/ 15 min + alv</span></p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">Pieniin, selkeästi rajattuihin etätukitehtäviin. Kerron arvioidun hinnan ennen maksullisen työn aloittamista.</p>
              <RequestReviewButton label="Pyydä IT-apua" className="mt-7" />
            </article>
            <article className="flex flex-col items-start p-7 sm:p-9">
              <p className="text-sm font-medium text-primary">Jatkuva perustason tuki</p>
              <p className="mt-5 text-4xl font-medium tracking-tight text-foreground">Alkaen 29 € <span className="text-base font-normal tracking-normal text-muted-foreground">/ kk + alv</span></p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">Yhteydenottokanava ja perustason ohjaus. Sovimme tuen sisällöstä ja mahdollisesta kuukausisopimuksesta erikseen. Palvelu ei sisällä rajatonta tukea.</p>
            </article>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Ei tarpeettomia pitkäaikaisia sopimuksia. Ei työtä sovitun laajuuden yli ilman hyväksyntääsi.</p>
        </div>
      </div>
    </section>
  )
}
