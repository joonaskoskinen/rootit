"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { CTA_LABEL } from "@/lib/site"

export const KARTOITUS_EVENT = "openConsultationForm"

export function openKartoitusForm() {
  const mockup = document.getElementById("consultation-mockup")
  if (!mockup) {
    window.location.href = "/#kartoitus"
    return
  }
  mockup.scrollIntoView({ behavior: "smooth", block: "center" })
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent(KARTOITUS_EVENT))
  }, 450)
}

type KartoitusButtonProps = {
  label?: string
  variant?: "primary" | "outline" | "inverse"
  size?: "sm" | "default"
  className?: string
  withArrow?: boolean
  onClick?: () => void
}

export function KartoitusButton({
  label = CTA_LABEL,
  variant = "primary",
  size = "default",
  className,
  withArrow = true,
  onClick,
}: KartoitusButtonProps) {
  return (
    <Link
      href="/#kartoitus"
      onClick={(event) => {
        onClick?.()
        // On the homepage the phone form is already on the page, so open it in place
        // instead of navigating.
        if (document.getElementById("consultation-mockup")) {
          event.preventDefault()
          openKartoitusForm()
        }
      }}
      className={cn(
        "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "sm" ? "min-h-9 px-4 py-2 text-sm" : "min-h-11 px-6 py-3 text-sm",
        variant === "primary" && "glass-primary",
        variant === "outline" && "border border-foreground/15 bg-card text-foreground hover:border-foreground/40",
        variant === "inverse" && "bg-primary text-primary-foreground hover:bg-accent",
        className,
      )}
    >
      {label}
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  )
}
