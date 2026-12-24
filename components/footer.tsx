import Link from "next/link"

const FOOTER_LINKS = [
  { href: "/#palvelut", label: "IT-tuki" },
  { href: "/#verkkosivut", label: "Verkkosivut" },
  { href: "/#hinnoittelu", label: "Hinnoittelu" },
  { href: "/#miten-toimii", label: "Näin toimii" },
  { href: "/#ukk", label: "Usein kysyttyä" },
  { href: "/artikkelit", label: "Artikkelit" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr] md:gap-12">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex rounded-lg py-1" aria-label="rootIT – etusivu">
              <svg viewBox="0 0 120 32" fill="none" className="h-7 w-auto text-foreground" aria-hidden="true">
                <circle cx="10" cy="16" r="4" fill="currentColor" opacity="0.9" />
                <circle cx="22" cy="8" r="3" fill="currentColor" opacity="0.7" />
                <circle cx="22" cy="24" r="3" fill="currentColor" opacity="0.7" />
                <path d="M13 14 L19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M13 18 L19 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M22 11 L22 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                <text
                  x="32"
                  y="22"
                  fontFamily="var(--font-dm-sans), system-ui"
                  fontSize="18"
                  fontWeight="600"
                  fill="currentColor"
                  letterSpacing="-0.02em"
                >
                  root<tspan fontWeight="700" fill="url(#footerLogoGradient)">IT</tspan>
                </text>
                <defs>
                  <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="oklch(0.76 0.13 178)" />
                    <stop offset="100%" stopColor="oklch(0.72 0.16 300)" />
                  </linearGradient>
                </defs>
              </svg>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              IT-apua pienyrityksille tietokoneiden, sähköpostin, Microsoft 365:n ja ohjelmien kanssa.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Palvelen koko Suomessa etänä.</p>
          </div>

          <nav className="flex flex-col items-start gap-1 text-sm" aria-label="Alatunnisteen navigaatio">
            <span className="mb-2 font-medium text-foreground">Sivut</span>
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-1 text-sm">
            <span className="mb-2 font-medium text-foreground">Yhteys</span>
            <a
              href="mailto:joonas@rootit.fi"
              className="inline-flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary"
            >
              joonas@rootit.fi
            </a>
            <a
              href="https://rootit.fi"
              className="inline-flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary"
            >
              rootit.fi
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} rootIT</p>
          <div className="flex gap-5">
            <Link
              href="/tietosuoja"
              className="inline-flex min-h-8 items-center transition-colors hover:text-foreground"
            >
              Tietosuojaseloste
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
