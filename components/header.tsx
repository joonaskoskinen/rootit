"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Brand } from "@/components/brand"
import { KartoitusButton } from "@/components/kartoitus-button"
import { CTA_LABEL, CTA_SHORT_LABEL, MAIN_NAV } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300",
        isScrolled ? "border-border bg-background/95" : "border-transparent bg-background/70",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:h-[72px] lg:px-8">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Brand />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Päänavigaatio">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                pathname === item.href ? "font-medium text-foreground" : "text-muted-foreground",
              )}
            >
              {item.short ?? item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <KartoitusButton
            label={CTA_SHORT_LABEL}
            withArrow={false}
            size="sm"
            className="hidden lg:inline-flex"
          />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/40 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4"
            aria-label="Mobiilinavigaatio"
          >
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-3 text-base transition-colors hover:bg-secondary",
                  pathname === item.href ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/yhteystiedot"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-base text-muted-foreground transition-colors hover:bg-secondary"
            >
              Yhteystiedot
            </Link>
            <KartoitusButton
              label={CTA_LABEL}
              className="mt-2 w-full"
              onClick={() => setMenuOpen(false)}
            />
          </nav>
        </div>
      )}
    </header>
  )
}
