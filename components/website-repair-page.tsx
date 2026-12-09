import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Code2, Gauge, Globe2, MailWarning, RefreshCw, ShieldAlert } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WebsiteRepairForm } from "@/components/website-repair-form"

const problems = [
  { icon: ShieldAlert, title: "WordPress-sivusto ei toimi", description: "Sivusto kaatuu, näyttää virheilmoituksen tai ei avaudu lainkaan." },
  { icon: Gauge, title: "Hidas sivusto", description: "Sivusto latautuu hitaasti tai toimii huonosti eri laitteilla." },
  { icon: RefreshCw, title: "Päivitysten aiheuttamat virheet", description: "Päivityksen jälkeen sivu tai jokin sen osa lakkasi toimimasta." },
  { icon: MailWarning, title: "Lomake ei toimi", description: "Yhteydenottolomake ei lähetä viestejä tai viestit eivät saavu perille." },
  { icon: Code2, title: "Ulkoasu ja toiminnallisuus", description: "Korjaan rikkinäisiä näkymiä ja toimintoja nykyisellä sivustollasi." },
  { icon: Globe2, title: "Domain, DNS ja SSL", description: "Apua verkkotunnuksen, nimipalvelujen ja suojaussertifikaatin ongelmiin." },
]

const steps = [
  { title: "Ota yhteyttä", description: "Kerro lyhyesti verkkosivustosi ongelmasta." },
  { title: "Maksuton kartoitus", description: "Selvitän ongelman alustavasti ja arvioin sen syyn." },
  { title: "Saat hinta-arvion", description: "Kerron ehdotetun korjaustavan ja työn hinnan ennen aloittamista." },
  { title: "Päätät itse", description: "Työ aloitetaan vasta hyväksyntäsi jälkeen." },
]

export function WebsiteRepairPage() {
  return (
    <div className="rootit-page flex min-h-screen flex-col">
      <Header contactHref="#kartoitus" />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:pb-28 sm:pt-20 lg:px-8">
          <Link href="/#verkkosivut" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="size-4" aria-hidden="true" /> Takaisin palveluihin</Link>
          <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Verkkosivujen korjaus</p>
              <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.08] text-foreground sm:text-6xl lg:text-7xl">Verkkosivut rikki? <em className="hero-emphasis">Selvitetään ongelma maksutta.</em></h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">Toimiiko verkkosivustosi hitaasti, kaatuuko se päivitysten jälkeen tai onko jokin toiminto lakannut toimimasta? Selvitän ongelman syyn ja ehdotan sopivaa korjaustapaa.</p>
              <a href="#kartoitus" className="glass-primary mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold">Pyydä maksuton kartoitus <ArrowRight className="size-4" aria-hidden="true" /></a>
            </div>
            <div className="glass-surface flex w-full max-w-sm flex-col gap-4 rounded-2xl border p-7 lg:mb-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Aloitetaan tästä</p>
              <p className="text-2xl font-medium text-foreground">Ongelman kartoitus <span className="text-accent">0 €</span></p>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />Ei sido mihinkään</li>
                <li className="flex items-start gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />Maksat vain erikseen hyväksymistäsi korjaustöistä</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-border"><div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Apua ongelmatilanteisiin</p>
          <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Mitä voin auttaa <em className="hero-emphasis">korjaamaan?</em></h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">Verkkosivuston korjaus voi olla pieni yksittäinen työ tai laajempi selvitys. Autan myös, kun tarvitset WordPress-sivuston korjausta.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{problems.map(({ icon: Icon, title, description }) => <article key={title} className="glass-surface flex flex-col rounded-2xl border p-7"><div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Icon className="size-5" strokeWidth={1.6} aria-hidden="true" /></div><h3 className="mt-8 text-xl font-medium text-card-foreground">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div>
        </div></section>

        <section className="border-t border-border"><div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Selkeästi alusta loppuun</p>
          <h2 className="mt-5 text-balance text-4xl font-medium text-foreground sm:text-5xl">Miten palvelu <em className="hero-emphasis">toimii?</em></h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, index) => <li key={step.title} className="border-t border-primary/40 pt-5"><span className="text-sm font-medium text-primary">0{index + 1}</span><h3 className="mt-4 text-xl font-medium text-foreground">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p></li>)}</ol>
        </div></section>

        <section className="border-t border-border"><div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
          <div className="glass-surface flex flex-col gap-8 rounded-3xl border p-8 sm:p-12 lg:flex-row lg:gap-16">
            <div className="lg:w-1/2"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Ei yllätyksiä</p><h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Ongelman kartoitus maksaa <em className="hero-emphasis">0 €.</em></h2></div>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground lg:w-1/2"><p>Alustava kartoitus, ongelman arviointi ja korjausehdotus eivät maksa mitään eivätkä sido sinua tilaamaan korjaustyötä.</p><p>Mahdolliset varsinaiset vianetsintä- ja korjaustyöt hinnoitellaan erikseen. Saat aina hinta-arvion ja hyväksyt työn ennen sen aloittamista.</p><p>Kun nopea sivuston korjaus on tarpeen, aloitetaan tilanteen arvioinnista. Tarvittaessa myös <Link className="text-accent underline underline-offset-4" href="/palvelut/verkkosivujen-yllapito">verkkosivujen ylläpito</Link> voidaan sopia erikseen.</p></div>
          </div>
        </div></section>

        <section id="kartoitus" className="scroll-mt-28 border-t border-border"><div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:px-8">
          <div className="lg:w-2/5"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Ota yhteyttä</p><h2 className="mt-5 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">Kerro, mikä sivustolla <em className="hero-emphasis">mietityttää.</em></h2><p className="mt-5 text-base leading-relaxed text-muted-foreground">Kuvaile ongelma omin sanoin. Selvitän, miten sivuston korjaus kannattaa aloittaa.</p></div>
          <div className="glass-surface w-full rounded-3xl border p-7 sm:p-10 lg:w-3/5"><WebsiteRepairForm /></div>
        </div></section>
      </main>
      <Footer />
    </div>
  )
}
