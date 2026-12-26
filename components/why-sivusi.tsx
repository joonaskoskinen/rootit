import { Check, Minus } from "lucide-react"
import { KartoitusButton } from "@/components/kartoitus-button"
import { CTA_SHORT_LABEL } from "@/lib/site"

const COMPARISON = [
  {
    label: "Ulkoasu",
    diy: "Näyttää hyvältä ensimmäisessä luonnoksessa, mutta viimeistely jää usein kesken.",
    pro: "Suunniteltu näyttämään hyvältä ja ohjaamaan yhteydenottoihin.",
  },
  {
    label: "Sisältö",
    diy: "Keksit tekstit, promptaat ja korjaat virheet itse.",
    pro: "Tekstit ja rakenne, jotka puhuttelevat asiakasta.",
  },
  {
    label: "Löydettävyys",
    diy: "Hakukone- ja tekoälynäkyvyys eivät synny pelkällä sivulla.",
    pro: "SEO ja GEO rakennetaan alusta asti sisään.",
  },
  {
    label: "Oma aikasi",
    diy: "Tunteja opettelua, kokeiluja ja säätöä.",
    pro: "Yksi ilmainen kartoitus — sinä keskityt yritykseesi.",
  },
  {
    label: "Kun jotain pitää muuttaa",
    diy: "Selvität itse, mikä hajosi ja mistä sitä korjataan.",
    pro: "Sanot, mitä muutetaan. Minä hoidan loput.",
  },
]

export function WhySivusi() {
  return (
    <section id="miksi" className="scroll-mt-24 border-y border-border bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-paper/55">
              <span className="size-2 rounded-full bg-primary-bright" aria-hidden="true" />
              Suora vastaus
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-5xl">
              Mikset tekisi sivuja itse{" "}
              <span className="text-primary-bright">tekoälyllä?</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/65">
              Voitkin — ja kannattaa kokeilla. Jos tavoite on saada nopeasti jotain verkkoon,
              AI-työkalu riittää. Jos tavoite on saada asiakkaita, valmis sivu on vasta lähtöviiva.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/65">
              Ero on siinä, mitä tapahtuu sen jälkeen: löytyykö sivu, vakuuttaako se ja kuka korjaa,
              kun jotain pitää muuttaa.
            </p>
            <div className="mt-8">
              <KartoitusButton
                label={CTA_SHORT_LABEL}
                variant="inverse"
                className="min-h-12"
              />
            </div>
          </div>

          <div>
            <div className="hidden grid-cols-[0.8fr_1fr_1fr] gap-6 border-b border-paper/15 pb-3 text-xs font-semibold uppercase tracking-[0.14em] md:grid">
              <span className="text-paper/45">Vertailu</span>
              <span className="text-paper/45">Itse AI:lla</span>
              <span className="text-primary-bright">Sivusi</span>
            </div>
            <ul className="divide-y divide-paper/10 border-b border-paper/15">
              {COMPARISON.map((row) => (
                <li key={row.label} className="grid gap-4 py-5 md:grid-cols-[0.8fr_1fr_1fr] md:gap-6">
                  <span className="font-display text-sm font-semibold text-paper">
                    {row.label}
                  </span>
                  <div>
                    <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-paper/40 md:hidden">
                      Itse AI:lla
                    </span>
                    <span className="flex items-start gap-2.5 text-sm leading-relaxed text-paper/55">
                      <Minus className="mt-0.5 size-4 shrink-0 text-paper/35" aria-hidden="true" />
                      {row.diy}
                    </span>
                  </div>
                  <div>
                    <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-primary-bright md:hidden">
                      Sivusi
                    </span>
                    <span className="flex items-start gap-2.5 text-sm leading-relaxed text-paper">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary-bright" aria-hidden="true" />
                      {row.pro}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-paper/55">
              Tekoäly on hyvä työkalu. Sivusi on tekijä, joka käyttää sitä puolestasi — ja vastaa
              lopputuloksesta.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
