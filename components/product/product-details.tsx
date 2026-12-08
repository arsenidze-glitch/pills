import type { Product } from '@/lib/products'

function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="leading-relaxed text-muted-foreground">{children}</p>
    </div>
  )
}

export function ProductDetails({ product }: { product: Product }) {
  return (
    <section aria-label="Опис і характеристики" className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="flex flex-col gap-8">
        <DetailBlock title="Опис">{product.description}</DetailBlock>
        <DetailBlock title="Спосіб застосування">{product.usage}</DetailBlock>
        <DetailBlock title="Протипоказання та застереження">{product.contraindications}</DetailBlock>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold">Характеристики</h2>
        <dl className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex items-start justify-between gap-6 px-5 py-3.5 text-sm">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="text-right font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
