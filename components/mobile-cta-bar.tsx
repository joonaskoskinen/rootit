"use client"

import { useEffect, useState } from "react"
import { RequestReviewButton } from "@/components/request-review-button"
import { cn } from "@/lib/utils"

export function MobileCtaBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const distanceToBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight)
      setVisible(window.scrollY > 520 && distanceToBottom > 560)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 transition-all duration-300 sm:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <div className="glass-surface safe-area-bottom flex items-center justify-between gap-3 rounded-2xl border p-2 pl-4">
        <p className="text-xs leading-snug text-muted-foreground">
          Kartoitus ei sido mihinkään.
        </p>
        <RequestReviewButton
          withArrow={false}
          className="shrink-0 !px-4 !py-2.5"
        />
      </div>
    </div>
  )
}
