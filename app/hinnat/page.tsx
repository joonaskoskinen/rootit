import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CtaBand } from "@/components/final-cta"
import { KartoitusButton } from "@/components/kartoitus-button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  HOURLY_RATE,
  MONTHLY_PACKAGES,
  ONE_TIME_PACKAGES,
  VAT_LABEL,
} from "@/lib/pricing"
import { CTA_LABEL, SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Hinnat – nettisivut, uudistus, SEO, GEO ja ylläpito",
  description:
    "Sivusi.comin hinnat: nettisivut alkaen 149 €, sivujen uudistus alkaen 299 €, SEO 99 €/kk, GEO 99 €/kk, ylläpito 19 €/kk (alv 0 %). Hinnat myös ALV 25,5 % sisältäen.",
  keywords: ["nettisivujen hinta", "verkkosivujen hinnat", "SEO hinta", "ylläpito hinta", "sivujen uudistus hinta"],
  alternates: { canonical: "/hinnat" },
  openGraph: {
    url: "/hinnat",
    title: "Hinnat – nettisivut, uudistus, SEO, GEO ja ylläpito | Sivusi.com",
    description:
      "Selkeät hinnat ilman yllätyksiä: nettisivut alkaen 149 €, uudistus alkaen 299 €, SEO ja GEO 99 €/kk, ylläpito 19 €/kk (alv 0 %).",
  },
}

const PRICING_FAQS = [
  {
    q: "Miksi hinnat näytetään kahdella summalla?",
    a: "Hinnat näytetään sekä ilman arvonlisäveroa (alv 0 %) että sisältäen ALV 25,5 %, jotta näet todellisen kokonaishinnan.",
  },
  {
    q: "Sisältyvätkö domain ja hosting hintoihin?",
    a: "Sivujen kertahintoihin eivät sisälly domain ja muut ulkopuoliset kulut. Ylläpitopaketissa hosting sisältyy.",
  },
  {
    q: "Voinko tilata vain yhden muutoksen?",
    a: `Kyllä. Yksittäiset työt laskutetaan tuntityönä ${HOURLY_RATE.netText}/h (alv 0 %) eli ${HOURLY_RATE.grossText}/h sisältäen ALV 25,5 %, aina etukäteen sovittuna.`,
  },
  {
    q: "Onko kartoitus maksullinen?",
    a: "Ei. Ilmainen kartoitus on 0 € eikä sido mihinkään. Käymme läpi nykyiset sivut, SEO:n ja GEO-näkyvyyden sekä kehitysehdotukset.",
  },
  {
    q: "Mitä hinnat eivät sisällä?",
    a: "Hintoihin eivät sisälly domain, muut ulkopuoliset kulut eivätkä sovitun laajuuden ylittävät lisätyöt. Ne sovitaan aina erikseen.",
  },
]

const TERMS = [
  {
    title: "Domain ja ulkopuoliset kulut",
    text: "Sivujen kertahintoihin eivät sisälly domain eivätkä muut ulkopuoliset kulut. Ylläpitopaketissa hosting sisältyy.",
  },
  {
    title: "Hinnat ja ALV",
    text: `Kaikki hinnat näytetään ilman arvonlisäveroa ja sisältäen ALV ${VAT_LABEL}. Lopullinen hinta vahvistetaan aina etukäteen.`,
  },
  {
    title: "Muutokset ja lisätyöt",
    text: `Sovitun laajuuden ylittävät työt laskutetaan tuntityönä ${HOURLY_RATE.netText}/h (alv 0 %), aina etukäteen sovittuna.`,
  },
  {
    title: "Sopimuksen ehdot",
    text: "Sopimuksen kesto, irtisanominen ja sivuston omistusoikeus kirjataan aina kirjalliseen sopimukseen ennen työn aloitusta.",
  },
]

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PRICING_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

const offerCatalogStructuredData = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Sivusi.com hinnat",
  url: `${SITE.url}/hinnat`,
  itemListElement: [
    ...ONE_TIME_PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: pkg.summary,
      price: pkg.price.net,
      priceCurrency: "EUR",
      url: `${SITE.url}/hinnat`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pkg.price.net,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
      },
    })),
    ...MONTHLY_PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: pkg.summary,
      price: pkg.price.net,
      priceCurrency: "EUR",
      url: `${SITE.url}/hinnat`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pkg.price.net,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        unitText: "kk",
      },
    })),
  ],
}

function PackageCard({ pkg }: { pkg: (typeof ONE_TIME_PACKAGES)[number] }) {
  return (
    <article
      className={cn(
        "glass-surface flex flex-col rounded-3xl border p-7",
        pkg.popular && "border-primary/30",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-medium text-card-foreground">{pkg.name}</h3>
        {pkg.popular && (
          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            Suosituin
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pkg.summary}</p>

      <div className="mt-6 border-t border-border pt-5">
        <p className={cn("text-4xl font-medium tracking-tight", pkg.popular ? "text-accent" : "text-foreground")}>
          {pkg.from && <span className="text-base text-muted-foreground">alkaen </span>}
          {pkg.price.netText}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">alv 0 %</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {pkg.price.grossText} sis. ALV {VAT_LABEL}
        </p>
      </div>

      <ul className="mt-6 flex flex-col gap-2.5">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      {pkg.popular && (
        <KartoitusButton className="mt-7 w-full" label={CTA_LABEL} />
      )}
    </article>
  )
}

export default function HinnatPage() {
  return (
    <div className="sivusi-page flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogStructuredData) }}
      />
      <Header />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden">
          <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-12 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-24">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Hinnat
            </p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
              Selkeät hinnat, <em className="hero-emphasis">ei yllätyksiä.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Kaikki hinnat näytetään sekä ilman arvonlisäveroa että sisältäen ALV {VAT_LABEL}. Lopullinen
              hinta vahvistetaan aina etukäteen ennen työn aloittamista.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <KartoitusButton label={CTA_LABEL} className="min-h-12 w-full sm:w-auto" />
              <Link
                href="#vertailu"
                className="glass-surface inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                Vertaile paketteja <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Ilmainen kartoitus 0 €, ei sido mihinkään.</p>
          </div>
        </section>

        <section id="kertahinnat" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Kertahinnat</p>
                <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                  Nettisivut ja uudistus
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Kertahinnat sisältävät sovitun laajuuden ja korjauskierrokset. Laajemmista kokonaisuuksista
                sovitaan erikseen.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {ONE_TIME_PACKAGES.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>

        <section id="kuukausihinnat" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Kuukausihinnat</p>
                <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                  Ylläpito, SEO ja GEO
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Kuukausipalvelut ovat vapaaehtoisia ja ne voi ottaa erikseen tai yhdistää. Kaikki hinnat
                ilmoitetaan arvonlisäverottomana ja ALV {VAT_LABEL} sisältäen.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {MONTHLY_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="glass-surface flex flex-col rounded-3xl border p-7">
                  <h3 className="text-xl font-medium text-card-foreground">{pkg.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pkg.summary}</p>
                  <div className="mt-6 border-t border-border pt-5">
                    <p className="text-4xl font-medium tracking-tight text-foreground">
                      {pkg.price.netText}
                      <span className="text-base text-muted-foreground">/kk</span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">alv 0 %</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {pkg.price.grossText}/kk sis. ALV {VAT_LABEL}
                    </p>
                  </div>
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="vertailu" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Vertailu</p>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                Mitä paketteihin kuuluu?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Vertaile sivustopakettien sisältöjä. Sivujen uudistus ja kuukausipalvelut sovitaan erikseen.
              </p>
            </div>

            <div className="glass-surface mt-8 overflow-x-auto rounded-3xl border">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <caption className="sr-only">
                  Sivustopakettien Startti, Yritys ja Laaja sisältöjen vertailu
                </caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:px-7">
                      Ominaisuus
                    </th>
                    {COMPARISON_COLUMNS.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="border-b border-border last:border-b-0">
                      <th scope="row" className="px-5 py-4 text-left font-normal text-muted-foreground sm:px-7">
                        {row.label}
                      </th>
                      {row.values.map((value, i) => (
                        <td key={`${row.label}-${i}`} className="px-4 py-4 text-center text-foreground sm:px-6">
                          {typeof value === "boolean" ? (
                            value ? (
                              <>
                                <Check className="mx-auto size-4 text-primary" aria-hidden="true" />
                                <span className="sr-only">Sisältyy</span>
                              </>
                            ) : (
                              <>
                                <Minus className="mx-auto size-4 text-muted-foreground/60" aria-hidden="true" />
                                <span className="sr-only">Ei sisälly</span>
                              </>
                            )
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>
                <span className="font-medium text-foreground">Sivujen uudistus:</span> enintään 5 sivua, alkaen
                299 € (alv 0 %) eli 375,25 € sis. ALV {VAT_LABEL}. Muut sisällöt sovitaan erikseen.
              </p>
              <Link
                href="/nettisivut"
                className="inline-flex shrink-0 items-center gap-2 font-medium text-accent underline-offset-4 hover:underline"
              >
                Lue lisää nettisivuista <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-md">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Lisätyöt</p>
                <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                  Tuntityö, kun tarve yllättää
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Yksittäiset muutokset ja sovitun laajuuden ylittävät työt laskutetaan tuntityönä. Aina
                  etukäteen sovittuna.
                </p>
              </div>
              <div className="glass-surface flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-2xl border px-7 py-6">
                <p className="text-4xl font-medium tracking-tight text-foreground">{HOURLY_RATE.netText}/h</p>
                <p className="text-sm text-muted-foreground">alv 0 %</p>
                <p className="w-full text-sm text-muted-foreground">
                  {HOURLY_RATE.grossText}/h sis. ALV {VAT_LABEL}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="ehdot" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Ehdot</p>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                Mitä hintoihin kuuluu ja mitä ei
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Käymme nämä asiat läpi kartoituksessa ja kirjaamme ne sopimukseen.
              </p>
            </div>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {TERMS.map((term) => (
                <div key={term.title} className="glass-surface rounded-2xl border p-6 sm:p-7">
                  <dt className="text-base font-medium text-foreground">{term.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{term.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="ukk" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Hyvä tietää</p>
              <h2 className="mt-5 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                Usein <em className="hero-emphasis">kysyttyä.</em>
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                Jäikö jokin mietityttämään?{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
                >
                  Kysy suoraan <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="glass-surface rounded-3xl border px-5 py-2 sm:px-8">
              <Accordion type="single" collapsible className="w-full">
                {PRICING_FAQS.map((item, i) => (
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
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
