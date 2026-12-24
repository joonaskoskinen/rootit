import { ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQS = [{ q: "Kenelle IT-tuki sopii?", a: "Pienyrityksille ja yrittäjille, jotka tarvitsevat apua arjen IT-ongelmissa." }, { q: "Miten hinnoittelu toimii?", a: "Hinta riippuu työstä. Pienet tukipyynnöt voidaan hinnoitella lyhyissä aikajaksoissa, ja suuremmista töistä sovitaan etukäteen. Kerron hinnan tai hinta-arvion ennen maksullisen työn aloittamista." }, { q: "Pitääkö minun tehdä kuukausisopimus?", a: "Ei tarvitse. Voit pyytää apua yksittäiseen ongelmaan. Jatkuvasta palvelusta sovitaan erikseen." }, { q: "Voitko auttaa etänä?", a: "Kyllä, monet tavalliset IT-ongelmat voidaan selvittää etänä. Kerron, jos ongelma vaatii muuta ratkaisua." }, { q: "Voinko pyytää apua pieneen ongelmaan?", a: "Kyllä. Voit ottaa yhteyttä myös yksittäisestä pienestä ongelmasta." }]

const faqStructuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }

export function FaqSection() {
  return (
    <section id="ukk" className="scroll-mt-24 border-t border-border">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Hyvä tietää</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Usein <em className="hero-emphasis">kysyttyä.</em></h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">Vastauksia palvelusta ja hinnoittelusta.</p>
            <div className="glass-surface mt-8 w-full max-w-sm rounded-2xl border p-6">
              <p className="text-sm text-muted-foreground">Jäikö jokin mietityttämään?</p>
              <a className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-accent underline-offset-4 hover:underline" href="mailto:joonas@rootit.fi">Kysy suoraan <ArrowUpRight className="size-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="glass-surface rounded-3xl border px-5 py-2 sm:px-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, i) => <AccordionItem key={item.q} value={`item-${i}`} className="border-border last:border-b-0"><AccordionTrigger className="py-6 text-left text-base font-medium text-foreground hover:text-accent hover:no-underline">{item.q}</AccordionTrigger><AccordionContent className="max-w-xl text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent></AccordionItem>)}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
