import Link from "next/link"
import { Brand } from "@/components/brand"
import { COMPANY_NAV, SERVICES_NAV, SITE } from "@/lib/site"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Brand gradientId="footerLogoGradient" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Nettisivut, sivujen uudistus, SEO, GEO ja ylläpito suomalaisille pk-yrityksille.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{SITE.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-foreground">Palvelut</span>
              {SERVICES_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-foreground">Sivusto</span>
              {COMPANY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-foreground">Yhteys</span>
              <a
                href={`mailto:${SITE.email}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.url}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                sivusi.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sivusi.com</p>
          <p>Ilmainen kartoitus 0 €, ei sido mihinkään.</p>
        </div>
      </div>
    </footer>
  )
}
