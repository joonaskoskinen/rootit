"use client"

import { useState } from "react"
import { ClipboardCheck, MessageSquareText, Plus, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  {
    icon: MessageSquareText,
    title: "Kerro tarpeestasi",
    description: "Lähetä viesti ja kerro omin sanoin, millaiset sivut tarvitset tai mikä nykyisissä mättää.",
    detail: "Viestin voi lähettää lomakkeella tai sähköpostilla. Vastaan yleensä vuorokauden sisällä.",
  },
  {
    icon: ClipboardCheck,
    title: "Saat suunnitelman ja hinnan",
    description: "Ehdotan rakennetta ja ulkoasua sekä kerron, mitä työ maksaa.",
    detail: "Saat hinta-arvion ennen aloitusta. Töitä ei aloiteta ilman hyväksyntääsi.",
  },
  {
    icon: Rocket,
    title: "Toteutan ja julkaisen",
    description: "Rakennan sivut, viimeistelen ne puhelimelle ja julkaisen käyttöön.",
    detail: "Julkaisun jälkeen voit pyytää muutoksia tai sopia ylläpidosta erikseen.",
  },
]

export function BeforeAfter() {
  const [openStep, setOpenStep] = useState(0)

  return (
    <section id="miten-toimii" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">03 — Näin se toimii</p>
            <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Näin saat <span className="headline-italic">uudet sivut.</span>
            </h2>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground">
              Sinun ei tarvitse tietää valmiiksi, millaiset sivut tarvitset. Avaa vaiheet alta.
            </p>
          </div>

          <div className="border-t border-border">
            {steps.map(({ icon: Icon, title, description, detail }, index) => {
              const isOpen = openStep === index
              return (
                <div key={title} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenStep(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`step-panel-${index}`}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span className={cn("mt-1 font-serif text-xl italic transition-colors duration-300", isOpen ? "text-accent" : "text-muted-foreground/70")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-3 text-xl font-medium text-foreground sm:text-2xl">
                        <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.6} aria-hidden="true" />
                        {title}
                      </span>
                      <span className="mt-2 block text-[0.95rem] leading-relaxed text-muted-foreground">{description}</span>
                    </span>
                    <Plus
                      className={cn(
                        "mt-1.5 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:text-foreground",
                        isOpen && "rotate-45 text-foreground",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`step-panel-${index}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lg pb-6 pl-10 text-sm leading-relaxed text-muted-foreground sm:pl-11">
                        {detail}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export { BeforeAfter as BeforeAfterSection }
