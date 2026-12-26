import { ArrowUpRight } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { CONTACT_EMAIL } from "@/lib/site"

export function ContactSection({
  title = "Tarvitsetko apua?",
  lead = "Kerro, mitä tarvitset. Yhteydenotto ei sido sinua tilaamaan palvelua.",
  category,
}: {
  title?: string
  lead?: string
  category?: string
}) {
  return (
    <section id="yhteys" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary/20 p-8 sm:p-12 lg:p-14">
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                Yhteystiedot
              </p>
              <h2 className="mt-6 text-balance text-3xl font-medium leading-[1.1] text-foreground sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{lead}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {CONTACT_EMAIL} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ContactForm category={category} />
          </div>
        </div>
      </div>
    </section>
  )
}
