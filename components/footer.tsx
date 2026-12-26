import Link from "next/link"
import { Logo } from "@/components/logo"
import { SERVICES } from "@/lib/site"

const SITE_LINKS = [
  { href: "/hinnat", label: "Hinnat" },
  { href: "/meista", label: "Meistä" },
  { href: "/yhteystiedot", label: "Yhteystiedot" },
  { href: "/artikkelit", label: "Artikkelit" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.7fr)_minmax(0,0.7fr)]">
          <div className="max-w-sm">
            <Logo id="footer-logo" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Nettisivut, vanhojen sivujen uudistus, hakukoneoptimointi, tekoälyhaut ja ylläpito yrityksille.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Palvelen koko Suomessa.</p>
          </div>

          <nav className="flex flex-col gap-3 text-sm" aria-label="Palvelut">
            <span className="font-medium text-foreground">Palvelut</span>
            {SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {service.title}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3 text-sm" aria-label="Sivusto">
            <span className="font-medium text-foreground">Sivusto</span>
            {SITE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            <span className="font-medium text-foreground">Yhteys</span>
            <a
              href="mailto:joonas@sivusi.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              joonas@sivusi.com
            </a>
            <a
              href="https://sivusi.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              sivusi.com
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sivusi.com</p>
          <div className="flex gap-5">
            <Link href="/tietosuoja" className="transition-colors hover:text-foreground">
              Tietosuojaseloste
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
