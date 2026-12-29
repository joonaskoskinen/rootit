import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Code2, Gauge, Globe2, MailWarning, RefreshCw, ShieldAlert } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WebsiteRepairForm } from "@/components/website-repair-form"
import { SITE_URL } from "@/lib/site-config"

const REPAIR_URL = `${SITE_URL}/palvelut/verkkosivujen-korjaus`

const repairSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${REPAIR_URL}#service`,
      name: "Verkkosivujen korjaus",
      description:
        "Verkkosivujen korjaus ja vianetsintä: rikki mennyt, hidas tai vanhentunut sivusto kuntoon. Ongelman kartoitus maksutta.",
      serviceType: "Verkkosivujen korjaus",
      url: REPAIR_URL,
      provider: {
        "@id": `${SITE_URL}/#organization`,
        "@type": "ProfessionalService",
        name: "Sivusi.com",
        url: SITE_URL,
      },
      areaServed: { "@type": "Country", name: "Finland" },
      offers: {
        "@type": "Offer",
        url: REPAIR_URL,
        availability: "https://schema.org/InStock",
        description: "Ongelman kartoitus maksutta. Korjaustyöt hinnoitellaan erikseen ennen aloitusta.",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: "0",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${REPAIR_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Etusivu", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Palvelut", item: `${SITE_URL}/#palvelut` },
        { "@type": "ListItem", position: 3, name: "Verkkosivujen korjaus", item: REPAIR_URL },
      ],
    },
  ],
}

const problems = [
  { icon: ShieldAlert, title: "WordPress-sivusto ei toimi", description: "Sivusto kaatuu, näyttää virheilmoituksen tai ei avaudu lainkaan." },
  { icon: Gauge, title: "Hidas sivusto", description: "Sivusto latautuu hitaasti tai toimii huonosti eri laitteilla." },
  { icon: RefreshCw, title: "Päivitysten aiheuttamat virheet", description: "Päivityksen jälkeen sivu tai jokin sen osa lakkasi toimimasta." },
  { icon: MailWarning, title: "Lomake ei toimi", description: "Yhteydenottolomake ei lähetä viestejä tai viestit eivät saavu perille." },
  { icon: Code2, title: "Ulkoasu ja toiminnallisuus", description: "Korjaamme rikkinäisiä näkymiä ja toimintoja nykyisellä sivustollasi." },
  { icon: Globe2, title: "Domain, DNS ja SSL", description: "Apua verkkotunnuksen, nimipalvelujen ja suojaussertifikaatin ongelmiin." },
]

const steps = [
  { title: "Ota yhteyttä", description: "Kerro lyhyesti verkkosivustosi ongelmasta." },
  { title: "Maksuton kartoitus", description: "Selvitämme ongelman alustavasti ja arvioimme sen syyn." },
  { title: "Saat hinta-arvion", description: "Kerromme ehdotetun korjaustavan ja työn hinnan ennen aloittamista." },
  { title: "Päätät itse", description: "Työ aloitetaan vasta hyväksyntäsi jälkeen." },
]

export function WebsiteRepairPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(repairSchema) }} />
      <Header contactHref="#kartoitus" />
      <main id="sisalto" className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:pb-28 sm:pt-32 lg:px-8">
          <Link href="/#verkkosivut" className="link-quiet inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="size-4" aria-hidden="true" /> Takaisin palveluihin
          </Link>
          <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-3xl">
              <p className="eyebrow">Verkkosivujen korjaus</p>
              <h1 className="mt-6 text-balance text-5xl leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
                Verkkosivut rikki? <span className="headline-italic">Selvitetään ongelma maksutta.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Toimiiko verkkosivustosi hitaasti, kaatuuko se päivitysten jälkeen tai onko jokin toiminto lakannut toimimasta? Selvitämme ongelman syyn ja ehdotamme sopivaa korjaustapaa.
              </p>
              <a href="#kartoitus" className="btn btn-primary group mt-8">
                Pyydä maksuton kartoitus
                <ArrowRight className="arrow-slide size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="surface flex w-full max-w-sm flex-col gap-4 rounded-2xl p-7 lg:mb-2">
              <p className="eyebrow">Aloitetaan tästä</p>
              <p className="text-2xl font-medium text-foreground">
                Ongelman kartoitus <span className="text-accent">0 €</span>
              </p>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  Ei sido mihinkään
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  Maksat vain erikseen hyväksymistäsi korjaustöistä
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <p className="eyebrow">Apua ongelmatilanteisiin</p>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Mitä voimme auttaa <span className="headline-italic">korjaamaan?</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Verkkosivuston korjaus voi olla pieni yksittäinen työ tai laajempi selvitys. Autamme myös, kun tarvitset WordPress-sivuston korjausta.
            </p>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {problems.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-foreground/25"
                >
                  <div className="flex items-start justify-end">
                    <Icon className="size-5 text-primary transition-transform duration-300 group-hover:-rotate-6" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-xl font-medium text-card-foreground">{title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <p className="eyebrow">Selkeästi alusta loppuun</p>
            <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
              Miten palvelu <span className="headline-italic">toimii?</span>
            </h2>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <li key={step.title} className="border-t border-border pt-5">
                  <h3 className="text-xl font-medium text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="eyebrow">Ei yllätyksiä</p>
                <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
                  Ongelman kartoitus maksaa <span className="headline-italic">0 €.</span>
                </h2>
              </div>
              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>Alustava kartoitus, ongelman arviointi ja korjausehdotus eivät maksa mitään eivätkä sido sinua tilaamaan korjaustyötä.</p>
                <p>Mahdolliset varsinaiset vianetsintä- ja korjaustyöt hinnoitellaan erikseen. Saat aina hinta-arvion ja hyväksyt työn ennen sen aloittamista.</p>
                <p>
                  Kun nopea sivuston korjaus on tarpeen, aloitetaan tilanteen arvioinnista. Tarvittaessa myös{" "}
                  <Link className="text-accent underline underline-offset-4" href="/palvelut/verkkosivujen-yllapito">
                    verkkosivujen ylläpito
                  </Link>{" "}
                  voidaan sopia erikseen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="kartoitus" className="scroll-mt-28 border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:px-8">
            <div className="lg:w-2/5">
              <p className="eyebrow">Ota yhteyttä</p>
              <h2 className="mt-6 text-balance text-4xl leading-[1.02] text-foreground sm:text-5xl">
                Kerro, mikä sivustolla <span className="headline-italic">mietityttää.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Kuvaile ongelma omin sanoin. Selvitämme, miten sivuston korjaus kannattaa aloittaa.
              </p>
            </div>
            <div className="surface w-full rounded-2xl p-7 sm:p-10 lg:w-3/5">
              <WebsiteRepairForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
