import type { Product } from '@/lib/types'

export function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="flex flex-col gap-10">
        {product.description.map((section, index) => (
          <section key={section.heading} aria-labelledby={`description-${index}`} className="flex flex-col gap-4">
            <h2 id={`description-${index}`} className="font-display text-2xl font-bold text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground marker:text-primary">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <aside aria-labelledby="specs-title" className="rounded-3xl border border-border bg-card p-6">
        <h2 id="specs-title" className="font-display text-xl font-bold text-foreground">
          Характеристики
        </h2>
        <dl className="mt-4 divide-y divide-border text-sm">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="text-right font-medium text-foreground">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  )
}
