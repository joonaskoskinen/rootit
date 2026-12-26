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
  variant?: "primary" | "outline"
  className?: string
  withArrow?: boolean
  onClick?: () => void
}

export function KartoitusButton({
  label = CTA_LABEL,
  variant = "primary",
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
        "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary"
          ? "glass-primary"
          : "border border-border text-foreground hover:bg-secondary",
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
