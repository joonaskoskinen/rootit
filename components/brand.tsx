import { cn } from "@/lib/utils"

type BrandProps = {
  className?: string
  markClassName?: string
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-8 w-8 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="var(--primary)" />
      <path
        d="M21.9 10.9C20.9 8.7 18.7 7.7 16 7.7C12.8 7.7 10.5 9.3 10.5 11.9C10.5 14.7 13.2 15.6 16 16.1C18.9 16.6 21.7 17.5 21.7 20.3C21.7 23 19.2 24.6 16 24.6C12.9 24.6 10.6 23.3 9.7 21.3"
        stroke="#071513"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Brand({ className, markClassName }: BrandProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5 text-foreground", className)}
      role="img"
      aria-label="Sivusi.com"
    >
      <BrandMark className={markClassName} />
      <span
        className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.05em]"
        aria-hidden="true"
      >
        sivusi<span className="text-primary">.</span>
      </span>
    </span>
  )
}
