import Link from "next/link"
import { Brand } from "@/components/brand"
import { COMPANY_NAV, SERVICES_NAV, SITE } from "@/lib/site"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background text-paper" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Brand className="text-paper" />
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Nettisivut, sivujen uudistus, SEO, GEO ja ylläpito. Sivut, jotka tekevät työnsä.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-paper">Palvelut</span>
              {SERVICES_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-paper/60 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-paper">Sivusto</span>
              {COMPANY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-paper/60 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-paper">Yhteys</span>
              <a
                href={`mailto:${SITE.email}`}
                className="text-paper/60 transition-colors hover:text-paper"
              >
                {SITE.email}
              </a>
              <Link
                href="/#kartoitus"
                className="text-paper/60 transition-colors hover:text-paper"
              >
                Ilmainen kartoitus
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sivusi.com</p>
          <p>Ilmainen kartoitus 0 €, ei sido mihinkään.</p>
        </div>
      </div>
    </footer>
  )
}
