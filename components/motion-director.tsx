"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function MotionDirector() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    gsap.registerPlugin(ScrollTrigger)
    const listeners: Array<() => void> = []
    const context = gsap.context(() => {
      const heroTimeline = gsap.timeline({ delay: 0.12, defaults: { ease: "power3.out" } })
      heroTimeline
        .from("[data-motion-hero='eyebrow']", { autoAlpha: 0, y: 12, duration: 0.45 })
        .from("[data-motion-hero='title']", { autoAlpha: 0, y: 30, duration: 0.8 }, "-=0.18")
        .from("[data-motion-hero='description']", { autoAlpha: 0, y: 18, duration: 0.65 }, "-=0.42")
        .from("[data-motion-hero='cta']", { autoAlpha: 0, y: 14, duration: 0.5 }, "-=0.32")
        .from("[data-motion-hero='visual']", { autoAlpha: 0, scale: 0.96, duration: 0.9 }, "-=0.5")

      gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>("[data-gsap-stagger]").forEach((container) => {
        const items = container.querySelectorAll<HTMLElement>("[data-gsap-item]")
        if (!items.length) return

        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 20, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: container, start: "top 86%", once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]").forEach((element) => {
        gsap.to(element, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-gsap-magnetic]").forEach((element) => {
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return
          const bounds = element.getBoundingClientRect()
          const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12
          const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12
          gsap.to(element, { x, y, duration: 0.24, ease: "power2.out" })
        }
        const reset = () => gsap.to(element, { x: 0, y: 0, duration: 0.42, ease: "elastic.out(1, 0.5)" })

        element.addEventListener("pointermove", move)
        element.addEventListener("pointerleave", reset)
        listeners.push(() => {
          element.removeEventListener("pointermove", move)
          element.removeEventListener("pointerleave", reset)
        })
      })

      gsap.utils.toArray<HTMLElement>("main article > header, main article > .prose, main article > aside").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        )
      })
    })

    return () => {
      listeners.forEach((removeListener) => removeListener())
      context.revert()
    }
  }, [pathname])

  return null
}
