import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { VAT_NOTE } from "@/lib/site"

const ITEMS = [
  "Ohjelmiston ja lisäosien päivitykset",
  "Säännölliset varmuuskopiot",
  "Tietoturvan seuranta",
  "Pienet sisältömuutokset",
]

export function MaintenanceSection() {
  return (
    <section id="yllapito" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Ylläpito</p>
          <h2 className="mt-5 max-w-xl text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            Sivusto pysyy kunnossa.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Vapaaehtoinen kuukausipalvelu, jossa huolehdin siitä, että sivusi toimivat ja pysyvät ajan
            tasalla.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-border bg-secondary/20 p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Hinta</p>
          <p className="mt-4 text-4xl font-medium tracking-tight text-foreground">19 €/kk</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{VAT_NOTE}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Voit myös pyytää apua yksittäiseen asiaan.
          </p>
          <Link
            href="/yllapito"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Tutustu ylläpitoon
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
