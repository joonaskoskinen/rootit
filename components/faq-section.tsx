import { FaqList } from "@/components/faq-list"
import { StructuredData } from "@/components/structured-data"
import { FAQ_ITEMS } from "@/lib/site"

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
}

export function FaqSection() {
  return (
    <section id="ukk" className="scroll-mt-24 border-t border-border">
      <StructuredData data={faqSchema} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">UKK</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Usein <em className="hero-emphasis">kysytyt.</em>
            </h2>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground">
              Lyhyet vastaukset yleisimpiin kysymyksiin.
            </p>
          </div>
          <FaqList items={FAQ_ITEMS} />
        </div>
      </div>
    </section>
  )
}
