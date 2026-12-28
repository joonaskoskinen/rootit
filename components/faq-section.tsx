import { ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQS = [
  { q: "Millaiset verkkosivut toteutat?", a: "Suunnittelen ja rakennan selkeät, nopeat ja mobiiliystävälliset verkkosivut pienyrityksille, yrittäjille ja yhdistyksille. Sivujen tarkoitus on kertoa nopeasti, mitä tarjoat, ja ohjata kävijä yhteydenottoon." },
  { q: "Voitko uudistaa nykyiset verkkosivuni?", a: "Kyllä. Uudistan vanhentuneet sivut nykyaikaisiksi: uusi ilme, selkeämpi rakenne ja sujuvampi käyttö puhelimella. Tarvittaessa siirrän sisällön kokonaan uuteen, kevyempään alustaan." },
  { q: "Miten hinnoittelu toimii?", a: "Kerron hinnan tai hinta-arvion ennen työn aloittamista. Verkkosivujen uudistus ja uudet sivut alkavat 499 eurosta + alv, ja pienistä korjauksista sovitaan erikseen. Ei piilokuluja." },
  { q: "Kuinka kauan uudistus kestää?", a: "Aikataulu sovitaan aina erikseen sisällön ja laajuuden mukaan. Ennen aloitusta tiedät, milloin sivut ovat käytössä." },
  { q: "Pitääkö minun sitoutua kuukausisopimukseen?", a: "Ei tarvitse. Voit tilata sivut tai uudistuksen kertatyönä. Jos haluat, hoidan myös päivitykset ja pienet muutokset kuukausimaksulla." },
  { q: "Autatko domainin ja hostingin kanssa?", a: "Kyllä. Autan verkkotunnuksen, nimipalveluiden ja hostingin valinnassa sekä huolehdin julkaisusta puolestasi. Voit myös pyytää apua rikkinäisen sivuston korjaamiseen." },
]

const faqStructuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }

export function FaqSection() {
  return (
    <section id="ukk" className="scroll-mt-24 border-t border-border">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">04 — Hyvä tietää</p>
            <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Usein <span className="headline-italic">kysyttyä.</span>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
              Vastauksia palvelusta ja hinnoittelusta.
            </p>
            <a
              className="link-quiet mt-7 inline-flex items-center gap-2 text-sm font-medium"
              href="mailto:joonas@sivusi.com"
            >
              Jäikö jokin mietityttämään? Kysy suoraan
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <Accordion type="single" collapsible className="w-full border-t border-border">
              {FAQS.map((item, index) => (
                <AccordionItem key={item.q} value={`item-${index}`} className="border-b border-border">
                  <AccordionTrigger className="py-6 text-left text-base font-medium text-foreground transition-colors hover:text-accent hover:no-underline sm:text-lg [&>svg]:text-accent">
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
