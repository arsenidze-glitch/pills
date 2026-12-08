import Link from 'next/link'
import { primaryButton } from '@/lib/styles'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-24 text-center">
      <p className="font-display text-sm font-bold tracking-widest text-primary uppercase">Помилка 404</p>
      <h1 className="font-display text-4xl font-extrabold text-foreground">Такої сторінки немає</h1>
      <p className="text-muted-foreground">Можливо, посилання застаріло. Перейдіть до каталогу або на головну.</p>
      <Link href="/catalog/all" className={primaryButton}>
        До каталогу
      </Link>
    </section>
  )
}
