"use client"

import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function openReviewForm(problem?: string, category?: string) {
  const mockup = document.getElementById("consultation-mockup")
  const detail = problem || category ? { problem, category } : undefined
  const openForm = () => window.dispatchEvent(new CustomEvent("openConsultationForm", { detail }))

  if (mockup) {
    mockup.scrollIntoView({ behavior: "smooth", block: "center" })
    setTimeout(openForm, 500)
    return
  }

  const inlineForm = document.getElementById("kartoitus-lomake")
  if (inlineForm) {
    inlineForm.scrollIntoView({ behavior: "smooth", block: "center" })
    setTimeout(openForm, 450)
    return
  }

  window.location.href = "/#consultation-mockup"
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
  label = "Ilmainen kartoitus 0 €",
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
        "group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary"
          ? "glass-primary"
          : "border border-border bg-transparent text-foreground hover:bg-secondary",
        className,
      )}
    >
      {label}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </button>
  )
}
