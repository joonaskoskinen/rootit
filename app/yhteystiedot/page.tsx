import type { Metadata } from "next"
import { ArrowUpRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CtaBand } from "@/components/final-cta"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Yhteystiedot",
  description:
    "Ota yhteyttä Sivusi.comiin: pyydä ilmainen kartoitus 0 € tai lähetä sähköpostia info@sivusi.com. Vastaamme mahdollisimman pian.",
  keywords: ["yhteystiedot", "ota yhteyttä", "ilmainen kartoitus", "Sivusi.com yhteystiedot"],
  alternates: { canonical: "/yhteystiedot" },
  openGraph: {
    url: "/yhteystiedot",
    title: "Yhteystiedot | Sivusi.com",
    description: "Pyydä ilmainen kartoitus 0 € tai lähetä sähköpostia info@sivusi.com.",
  },
}

export default function YhteystiedotPage() {
  return (
    <div className="sivusi-page flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden">
          <div className="hero-background pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-12 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-24">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_rgba(61,214,199,.7)]" aria-hidden="true" />
              Yhteystiedot
            </p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Ota <em className="hero-emphasis">yhteyttä.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Nopein tapa aloittaa on ilmainen kartoitus. Voit myös lähettää sähköpostia ja kerron, miten
              voin auttaa.
            </p>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:py-20 md:grid-cols-2 lg:px-8">
            <article className="glass-surface rounded-3xl border p-7 sm:p-8">
              <h2 className="text-xl font-medium text-foreground">Sähköposti</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Kirjoita viesti ja kerro lyhyesti, millaista sivustoa tarvitset tai mitä haluaisit parantaa.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-5 inline-flex items-center gap-2 text-base font-medium text-accent underline-offset-4 hover:underline"
              >
                {SITE.email} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>

            <article className="glass-surface rounded-3xl border p-7 sm:p-8">
              <h2 className="text-xl font-medium text-foreground">Ilmainen kartoitus</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Kartoitus on 0 € eikä sido mihinkään. Käymme läpi nykyiset sivut, SEO:n ja GEO-näkyvyyden
                sekä kehitysehdotukset. Jos sivuja ei vielä ole, käydään läpi tarpeesi.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {["Vastaan mahdollisimman pian", "Ehdotus ja hinta etukäteen", "Päätät itse, jatketaanko"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="glass-surface rounded-3xl border p-7 sm:p-8 md:col-span-2">
              <h2 className="text-xl font-medium text-foreground">Yritystiedot</h2>
              <dl className="mt-5 grid gap-5 sm:grid-cols-3">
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
            </article>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
