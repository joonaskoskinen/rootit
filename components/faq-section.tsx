import { ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SITE } from "@/lib/site"

export const HOME_FAQS = [
  {
    q: "Mitä ilmainen kartoitus sisältää?",
    a: "Käyn läpi nykyiset sivusi, hakukonenäkyvyytesi ja tekoälynäkyvyytesi sekä kerron, mitä kannattaa tehdä. Kartoitus on 0 € eikä sido mihinkään.",
  },
  {
    q: "Paljonko nettisivut maksavat?",
    a: "Uudet sivut alkavat 149 € (alv 0 %) ja sivujen uudistus 299 € (alv 0 %). Tarkat paketit ja kuukausihinnat löydät hinnastosta.",
  },
  {
    q: "Miksen tekisi sivuja itse tekoälyllä?",
    a: "Voit — ja pienin sivu syntyykin helposti. Ero on siinä, että valmis sivu on vasta alku: nopeus, hakukoneoptimointi, tekoälynäkyvyys ja ylläpito vaativat asiantuntemusta. Teen sen puolestasi ja vastaan lopputuloksesta.",
  },
  {
    q: "Mitä GEO tarkoittaa?",
    a: "GEO tarkoittaa sivuston sisällön ja rakenteen kehittämistä niin, että tekoälyhaut voivat ymmärtää ja hyödyntää sivustosi tietoja vastauksissaan.",
  },
  {
    q: "Onko ylläpito pakollinen?",
    a: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu 19 €/kk (alv 0 %). Yksittäiset muutokset voit tilata myös tuntityönä 49 €/h (alv 0 %).",
  },
]

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

export function FaqSection() {
  return (
    <section id="ukk" className="scroll-mt-24 border-t border-border">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Hyvä tietää
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl">
              Usein <em className="hero-emphasis">kysyttyä.</em>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
              Jäikö jokin mietityttämään?
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Kysy suoraan <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="glass-surface rounded-2xl border px-5 sm:px-8">
            <Accordion type="single" collapsible className="w-full">
              {HOME_FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-border last:border-b-0">
                  <AccordionTrigger className="py-6 text-left text-base font-semibold text-foreground hover:text-primary hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-xl pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
