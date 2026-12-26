import { cn } from "@/lib/utils"

const S_PATH =
  "M43.5 24.5c-1.6-2.8-4.8-4.4-8.6-4.4-5.2 0-9 3-9 7 0 4 3.2 5.8 8.6 7 5.6 1.4 9 3.4 9 7.6 0 4.4-4 7.4-9.4 7.4-4.4 0-7.8-1.6-9.8-4.8"

export function LogoMark({ className, id = "logo-mark" }: { className?: string; id?: string }) {
  const tileGradient = `${id}-tile`

  return (
    <svg
      viewBox="7 7 50 50"
      className={cn("size-7 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={tileGradient} x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#3dd6c7" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="15" fill={`url(#${tileGradient})`} />
      <rect
        x="9"
        y="9"
        width="46"
        height="46"
        rx="14"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <path
        d={S_PATH}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="6.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Logo({ className, id = "logo" }: { className?: string; id?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <LogoMark id={`${id}-mark`} />
      <span className="font-brand text-base leading-none font-medium tracking-tight">
        sivusi<span className="font-normal text-muted-foreground">.com</span>
      </span>
    </span>
  )
}
