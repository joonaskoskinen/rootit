"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

const DO_IT_YOURSELF = [
  "sinulla on aikaa kokeilla ja korjata",
  "tekniikka, kuten domain ja julkaisu, ei pelota",
  "haluat oppia ja pitää kulut pieninä",
]

const ORDER_FROM_US = [
  "haluat käyttää aikasi omaan työhösi",
  "et halua opetella promptaamista",
  "haluat, että joku tarkistaa mobiilinäkymän, lomakkeen, nopeuden ja hakukoneasetukset",
  "haluat tietää, keneen ottaa yhteyttä, kun jokin lakkaa toimimasta",
]

export function AiOrSelfSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id="tee-itse" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="glass-surface relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-14">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Tee itse vai tilaa
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12">
            <h2 className="text-balance text-3xl font-medium leading-[1.12] text-foreground sm:text-4xl lg:text-5xl">
              Miksi en tekisi sivuja itse <em className="hero-emphasis">tekoälyllä?</em>
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Voit tehdä. Tekoälyllä saa nykyään valmiit sivut alusta loppuun, jos on aikaa opetella ja hioa.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="tee-itse-vastaus"
            onClick={() => setIsOpen((value) => !value)}
            className="glass-surface mt-7 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {isOpen ? "Piilota vastaus" : "Näytä vastaus"}
            <ChevronDown
              className={cn("size-4 text-primary transition-transform duration-300", isOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>

          <div
            id="tee-itse-vastaus"
            aria-hidden={!isOpen}
            inert={!isOpen}
            className={cn(
              "grid transition-[grid-template-rows] duration-500 ease-out",
              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-2 md:gap-10">
                <div>
                  <h3 className="text-lg font-medium text-foreground">Tee itse, jos</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {DO_IT_YOURSELF.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/60" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-primary/25 bg-primary/[0.06] p-6">
                  <h3 className="text-lg font-medium text-foreground">Tilaa meiltä, jos</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {ORDER_FROM_US.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xl text-base leading-relaxed text-foreground">
                  Käytämme tekoälyä itsekin. Maksat siitä, että tiedämme mitä pyytää, mitä korjata ja milloin sivu on valmis.
                </p>
                <div className="flex shrink-0 flex-col items-start gap-2">
                  <RequestReviewButton label="Ilmainen kartoitus 0 €" className="w-full sm:w-auto" />
                  <p className="text-xs text-muted-foreground">Ei sido mihinkään.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
