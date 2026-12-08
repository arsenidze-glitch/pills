import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { infoPages } from '@/lib/info'

type InfoPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: InfoPageProps): Promise<Metadata> {
  const { slug } = await params
  const page = infoPages[slug]
  if (!page) return {}

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/info/${slug}` },
  }
}

export default async function InfoPage({ params }: InfoPageProps) {
  const { slug } = await params
  const page = infoPages[slug]
  if (!page) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: page.title }]} />

      <header className="mt-6 flex flex-col gap-3">
        <h1 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">{page.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{page.description}</p>
      </header>

      <div className="mt-10 flex flex-col gap-10">
        {page.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`info-section-${index}`} className="flex flex-col gap-4">
            <h2 id={`info-section-${index}`} className="font-display text-2xl font-bold text-foreground">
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
    </div>
  )
}
