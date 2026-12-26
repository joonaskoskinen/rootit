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
        "glass-surface sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-2rem)] max-w-[1280px] rounded-[19px] border transition-colors duration-300",
        isScrolled && "shadow-xl",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="Sivusi.com etusivu">
          <Brand gradientId="headerLogoGradient" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Päänavigaatio">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                pathname === item.href ? "text-foreground" : "text-muted-foreground",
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
            className="hidden !px-4 !py-2 lg:inline-flex"
          />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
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
                  pathname === item.href ? "text-foreground" : "text-muted-foreground",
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
