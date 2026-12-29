"use client"

import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function openReviewForm(problem?: string, category?: string) {
  const mockup = document.getElementById("consultation-mockup")
  if (mockup) {
    const detail = problem || category ? { problem, category } : undefined
    mockup.scrollIntoView({ behavior: "smooth", block: "center" })
    setTimeout(() => window.dispatchEvent(new CustomEvent("openConsultationForm", { detail })), 500)
    return
  }
  window.dispatchEvent(new CustomEvent("openContactDialog", { detail: { problem, category } }))
}

type Props = {
  label?: string
  problem?: string
  category?: string
  variant?: "primary" | "outline"
  className?: string
  withArrow?: boolean
}

export function RequestReviewButton({
  label = "Pyydä tarjous",
  problem,
  category,
  variant = "primary",
  className,
  withArrow = true,
}: Props) {
  return (
    <button
      type="button"
      onClick={() => openReviewForm(problem, category)}
      className={cn(
        "btn group",
        variant === "primary" ? "btn-primary" : "btn-outline",
        className,
      )}
    >
      {label}
      {withArrow && (
        <ArrowRight className="arrow-slide size-4" aria-hidden="true" />
      )}
    </button>
  )
}
