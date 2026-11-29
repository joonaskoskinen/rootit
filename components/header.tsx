"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { RequestReviewButton, openReviewForm } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

function Wordmark() {
  return (
    <svg viewBox="0 0 120 32" fill="none" className="h-7 w-auto text-foreground" role="img" aria-label="rootIT">
      {/* Root/node icon — connected nodes suggesting foundations */}
      <circle cx="10" cy="16" r="4" fill="currentColor" opacity="0.9" />
      <circle cx="22" cy="8" r="3" fill="currentColor" opacity="0.7" />
      <circle cx="22" cy="24" r="3" fill="currentColor" opacity="0.7" />
      <path d="M13 14 L19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 18 L19 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 11 L22 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <text
        x="32"
        y="22"
        fontFamily="var(--font-sans), system-ui"
        fontSize="18"
        fontWeight="600"
        fill="currentColor"
        letterSpacing="-0.02em"
      >
        root<tspan fontWeight="700" fill="url(#logoGradient)">IT</tspan>
      </text>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="oklch(0.57 0.2 262)" />
          <stop offset="100%" stopColor="oklch(0.68 0.15 226)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

const NAV = [
  { href: "/#palvelut", label: "IT-tuki" },
  { href: "/#hinnoittelu", label: "Hinnoittelu" },
  { href: "/#miten-toimii", label: "Näin toimii" },
  { href: "/#ukk", label: "UKK" },
  { href: "/artikkelit", label: "Artikkelit" },
]

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={cn("sticky top-0 z-50 px-3 pt-3 sm:px-5", isHome ? "rootit-home-header bg-[#0b0f19]" : "")}>
      <div
        className={cn(
          "glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-3 transition-all duration-300 sm:px-6",
          isHome ? "rootit-home-nav" : "",
          isScrolled ? "shadow-[0_18px_55px_rgba(35,60,108,0.12)]" : "",
        )}
      >
        <Link href="/" className="flex items-center" aria-label="Rootit etusivu">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Päänavigaatio">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <RequestReviewButton
            withArrow={false}
            className="hidden !rounded-full !bg-primary !px-4 !py-2 !text-primary-foreground hover:!bg-primary/90 md:inline-flex"
          />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 bg-white/75 text-foreground shadow-sm transition-colors hover:bg-secondary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={cn("glass-nav mx-3 mt-2 rounded-3xl p-2 md:hidden", isHome ? "rootit-home-nav" : "")}>
          <nav
            id="mobile-navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 p-2"
            aria-label="Mobiilinavigaatio"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                openReviewForm()
              }}
              className="mt-2 rounded-2xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20"
            >
              Pyydä IT-apua
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
