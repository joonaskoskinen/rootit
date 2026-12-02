"use client"

import { useState } from "react"
import { Check, ArrowRight, Laptop, Mail, Users, Printer } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { openReviewForm } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const PROBLEMS = [["Tietokone tai Windows ei toimi", "Esimerkiksi hidas kone tai päivitysongelma.", Laptop], ["Sähköposti tai Outlook ei toimi", "Apua viesteihin ja sähköpostin asetuksiin.", Mail], ["Kirjautuminen ei onnistu", "Apua tunnuksiin, salasanoihin ja käyttöoikeuksiin.", Users], ["Tulostin tai ohjelma ei toimi", "Apua tulostimiin, laitteisiin ja ohjelmiin.", Printer]] as const

export function Problems() {
  const [selected, setSelected] = useState<number[]>([])
  const toggle = (index: number) => setSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  const ask = () => openReviewForm(selected.map((index) => PROBLEMS[index][0]).join(", "))

  return (
    <section id="ongelmat" className="scroll-mt-20 border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="editorial-reveal"><SectionHeading eyebrow="Tuttuja tilanteita?" title="Apua arjen IT-ongelmiin" description="Valitse, missä tarvitset apua, tai kerro ongelmasta omin sanoin." /></div>
        <div className="editorial-reveal mt-10 grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
          {PROBLEMS.map(([title, desc, Icon], index) => {
            const isSelected = selected.includes(index)
            return (
              <button key={title} type="button" aria-pressed={isSelected} onClick={() => toggle(index)} className={cn("problem-row group flex w-full items-start gap-4 border-b border-border py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-7", isSelected && "is-selected")}>
                <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 flex-1"><span className="block font-semibold text-foreground">{title}</span><span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{desc}</span></span>
                <span className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors", isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/50 text-transparent group-hover:border-primary")} aria-hidden="true"><Check className="size-3.5" /></span>
              </button>
            )
          })}
        </div>
        <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground" aria-live="polite"><span className="font-semibold text-foreground">{selected.length}/4</span> kohtaa valittu</p>
          <button type="button" onClick={ask} className="glass-primary inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{selected.length ? "Pyydä IT-apua näihin" : "Valitse tilanne"}<ArrowRight className="size-4" aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  )
}

export { Problems as ProblemSection }
