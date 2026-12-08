import { MessageCircle, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Доставка по Україні',
    text: 'Нова пошта, Укрпошта та кур’єр. Безкоштовно від 800 ₴.',
  },
  {
    icon: MessageCircle,
    title: 'Консультація фармацевта',
    text: 'Відповідаємо в чаті щодня з 8:00 до 22:00 і допомагаємо з вибором.',
  },
  {
    icon: ShieldCheck,
    title: 'Оригінальна продукція',
    text: 'Працюємо напряму з виробниками та офіційними дистриб’юторами.',
  },
  {
    icon: RotateCcw,
    title: 'Просте повернення',
    text: '14 днів на повернення товару належної якості.',
  },
]

export function Benefits() {
  return (
    <section aria-labelledby="benefits-heading" className="mx-auto max-w-7xl px-4 lg:px-8">
      <h2 id="benefits-heading" className="sr-only">
        Переваги Pills
      </h2>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="flex flex-col gap-4 border-t-2 border-primary pt-6">
            <benefit.icon className="size-7 text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-lg font-bold">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{benefit.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
