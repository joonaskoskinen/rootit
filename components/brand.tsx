import { cn } from "@/lib/utils"

type BrandProps = {
  className?: string
  gradientId?: string
}

export function Brand({ className, gradientId = "sivusiBrandGradient" }: BrandProps) {
  return (
    <svg
      viewBox="0 0 124 32"
      fill="none"
      className={cn("h-7 w-auto text-foreground", className)}
      role="img"
      aria-label="Sivusi.com"
    >
      <text
        x="0"
        y="23"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontSize="21"
        fontWeight="600"
        letterSpacing="-0.03em"
        fill="currentColor"
      >
        Sivusi
        <tspan fontWeight="700" fill={`url(#${gradientId})`}>
          .com
        </tspan>
      </text>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="oklch(0.76 0.13 178)" />
          <stop offset="100%" stopColor="oklch(0.72 0.16 300)" />
        </linearGradient>
      </defs>
    </svg>
  )
}
