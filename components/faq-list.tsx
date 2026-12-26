import { Plus } from "lucide-react"

export type FaqItem = {
  question: string
  answer: string
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="glass-surface overflow-hidden rounded-3xl border">
      {items.map((item) => (
        <details key={item.question} name="sivusi-faq" className="group border-b border-border last:border-b-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-base font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden sm:px-7">
            {item.question}
            <Plus
              className="size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-7 sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
