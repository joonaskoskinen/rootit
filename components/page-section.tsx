import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function PageSection({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow?: string
  title?: string
  lead?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
        {(eyebrow || title || lead) && (
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
            )}
            {title && (
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                {title}
              </h2>
            )}
            {lead && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead}</p>}
          </div>
        )}
        {children && <div className={cn(title || lead ? "mt-9" : undefined, className)}>{children}</div>}
      </div>
    </section>
  )
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-secondary/25 p-6 text-sm leading-relaxed text-muted-foreground sm:p-7 sm:text-base">
      {children}
    </div>
  )
}
