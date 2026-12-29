import { ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FAQS } from "@/lib/site-config"

const faqStructuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }

export function FaqSection() {
  return (
    <section id="ukk" className="scroll-mt-24 border-t border-border">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Hyvä tietää</p>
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
