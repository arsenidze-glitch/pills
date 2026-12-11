import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeading({ id, title, description, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h2 id={id} className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
          {title}
        </h2>
        {description && <p className="max-w-2xl text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}
