import type { Metadata } from "next"
import { Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CtaBand } from "@/components/final-cta"

export const metadata: Metadata = {
  title: "Meistä",
  description:
    "Sivusi.com auttaa suomalaisia pk-yrityksiä nettisivuissa, sivujen uudistuksessa, hakukoneoptimoinnissa (SEO), tekoälynäkyvyydessä (GEO) ja ylläpidossa.",
  keywords: ["Sivusi.com", "verkkosivutoimisto", "nettisivut pk-yrityksille", "SEO ja GEO"],
  alternates: { canonical: "/meista" },
  openGraph: {
    url: "/meista",
    title: "Meistä | Sivusi.com",
    description:
      "Autamme suomalaisia pk-yrityksiä löytymään: nettisivut, uudistus, SEO, GEO ja ylläpito.",
  },
}

const SECTIONS = [
  {
    title: "Mihin keskitymme",
    body: "Sivusi.com on suomalainen palvelu, joka keskittyy yhteen asiaan: siihen, että yrityksesi sivusto toimii ja löytyy.",
    bullets: [
      "Nettisivut",
      "Sivujen uudistus",
      "SEO eli hakukoneoptimointi",
      "GEO eli näkyvyys tekoälyhauissa",
      "Ylläpito ja jatkuva kehitys",
    ],
  },
  {
    title: "Miten työskentelemme",
    body: "Työskentely on suoraviivaista ja läpinäkyvää. Sinun ei tarvitse tietää etukäteen, mitä tarvitset.",
    bullets: [
      "Aloitamme aina ilmaisella kartoituksella (0 €)",
      "Sovimme hinnan ja laajuuden etukäteen",
      "Kerromme selkeästi, mitä teemme ja miksi",
      "Emme lupaa ykkössijaa hakukoneissa emmekä takaa näkyvyyttä tekoälyvastauksissa",
    ],
  },
  {
    title: "Kenelle palvelu on tarkoitettu",
    body: "Palvelu on tarkoitettu suomalaisille pienille ja keskisuurille yrityksille, jotka haluavat toimivat nettisivut ja parempaa näkyvyyttä ilman turhaa jargoniaa.",
    bullets: [
      "Yritykset, joilla ei ole vielä nettisivuja",
      "Yritykset, joiden sivut kaipaavat uudistusta",
      "Yritykset, jotka haluavat panostaa haku- ja tekoälynäkyvyyteen",
    ],
  },
]

export default function MeistaPage() {
  return (
    <div className="sivusi-page flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden">
          <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-12 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-24">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_rgba(61,214,199,.7)]" aria-hidden="true" />
              Meistä
            </p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Autamme pk-yrityksiä <em className="hero-emphasis">löytymään.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sivusi.com suunnittelee ja uudistaa pk-yritysten nettisivut sekä kehittää niiden näkyvyyttä
              hakukoneissa ja tekoälyhauissa. Aloitamme aina ilmaisella kartoituksella.
            </p>
            <dl className="glass-surface mt-10 grid gap-4 rounded-3xl border p-7 sm:grid-cols-3 sm:p-8">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Nimi</dt>
                <dd className="mt-2 text-base text-foreground">Sivusi.com</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Y-tunnus</dt>
                <dd className="mt-2 text-base text-foreground">[Täydennetään]</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Osoite</dt>
                <dd className="mt-2 text-base text-foreground">[Täydennetään]</dd>
              </div>
            </dl>
          </div>
        </section>

        {SECTIONS.map((section) => (
          <section key={section.title} className="border-t border-border">
            <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
              <div>
                <h2 className="text-balance text-2xl font-medium leading-tight text-foreground sm:text-3xl">
                  {section.title}
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{section.body}</p>
                <ul className="mt-6 grid gap-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="glass-surface flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed text-foreground sm:text-base"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}

        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
