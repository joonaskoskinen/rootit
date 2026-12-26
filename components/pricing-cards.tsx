import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { EXTRAS, PACKAGES } from "@/lib/site"

export function PackageGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-3", className)}>
      {PACKAGES.map((pkg) => (
        <article
          key={pkg.name}
          className={cn(
            "relative flex flex-col rounded-3xl border p-7 sm:p-8",
            pkg.highlighted
              ? "border-primary/60 bg-primary/[0.07] ring-1 ring-primary/25"
              : "border-border bg-secondary/20",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-medium text-foreground">{pkg.name}</h3>
            {pkg.badge && (
              <span className="rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                {pkg.badge}
              </span>
            )}
          </div>
          <p className="mt-6 text-4xl font-medium tracking-tight text-foreground">{pkg.price}</p>
          <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-foreground sm:text-base">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export function ExtrasList({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base", className)}>
      {EXTRAS.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
