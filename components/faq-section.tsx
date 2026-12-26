import { ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SITE } from "@/lib/site"

export const HOME_FAQS = [
  {
    q: "Mitä ilmainen kartoitus sisältää?",
    a: "Kartoituksessa käydään läpi nykyiset sivusi, hakukonenäkyvyys (SEO) sekä näkyvyys tekoälyhauissa (GEO), ja saat kehitysehdotukset. Jos sivuja ei vielä ole, käydään läpi tarpeesi. Kartoitus on 0 € eikä sido mihinkään.",
  },
  {
    q: "Paljonko nettisivut maksavat?",
    a: "Uusien nettisivujen paketit alkavat 149 € (alv 0 %) eli 187,00 € sisältäen ALV 25,5 %. Sivujen uudistus alkaa 299 € (alv 0 %) eli 375,25 €. Tarkat sisällöt ja kuukausipalvelut löydät hinnastosta.",
  },
  {
    q: "Näkyykö yritykseni varmasti Googlessa tai tekoälyn vastauksissa?",
    a: "Emme lupaa ykkössijaa hakukoneissa emmekä takaa näkyvyyttä tekoälyvastauksissa. Teemme systemaattista työtä sen eteen, että sivusi ovat teknisesti kunnossa ja sisältö vastaa asiakkaidesi kysymyksiin.",
  },
  {
    q: "Mitä GEO tarkoittaa?",
    a: "GEO (Generative Engine Optimization) tarkoittaa sivuston sisällön ja rakenteen kehittämistä niin, että tekoälyhaut voivat ymmärtää ja hyödyntää sivustosi tietoja vastauksissaan.",
  },
  {
    q: "Tarvitseeko minun ostaa ylläpito?",
    a: "Ei. Ylläpito on vapaaehtoinen kuukausipalvelu 19 €/kk (alv 0 %). Voit myös tilata yksittäisiä muutoksia tuntityönä 49 €/h (alv 0 %) etukäteen sovittuna.",
  },
  {
    q: "Kuka omistaa valmistuvan sivuston?",
    a: "Sivuston omistusoikeudesta sovitaan kirjallisessa sopimuksessa. [Täsmennetään tähän, kun sopimusehdot on vahvistettu.]",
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
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Hyvä tietää</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Usein <em className="hero-emphasis">kysyttyä.</em>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
              Vastauksia kartoituksesta, hinnoista ja palveluista.
            </p>
            <div className="glass-surface mt-8 w-full max-w-sm rounded-2xl border p-6">
              <p className="text-sm text-muted-foreground">Jäikö jokin mietityttämään?</p>
              <a
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
                href={`mailto:${SITE.email}`}
              >
                Kysy suoraan <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="glass-surface rounded-3xl border px-5 py-2 sm:px-8">
            <Accordion type="single" collapsible className="w-full">
              {HOME_FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-border last:border-b-0">
                  <AccordionTrigger className="py-6 text-left text-base font-medium text-foreground hover:text-accent hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-xl text-sm leading-relaxed text-muted-foreground">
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
