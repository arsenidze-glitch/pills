const focusRing = 'focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none'

export const primaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50 ${focusRing}`

export const secondaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary ${focusRing}`

export const compactPrimaryButton = `inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50 ${focusRing}`
