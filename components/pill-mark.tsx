type PillMarkProps = {
  className?: string
}

export function PillMark({ className }: PillMarkProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <g transform="rotate(-45 20 20)">
        <rect x="4" y="13" width="32" height="14" rx="7" className="fill-primary" />
        <path d="M20 13H29A7 7 0 0 1 29 27H20Z" className="fill-accent" />
      </g>
    </svg>
  )
}
