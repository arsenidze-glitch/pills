import { ShieldCheck, Stethoscope, Truck, Zap } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Доставка по Україні',
    text: 'Нова пошта, Укрпошта або самовивіз з аптеки. Безкоштовно від 800 ₴.',
  },
  {
    icon: ShieldCheck,
    title: 'Оригінальна продукція',
    text: 'Працюємо з перевіреними виробниками та перевіряємо склад кожного товару.',
  },
  {
    icon: Stethoscope,
    title: 'Порада фармацевта',
    text: 'Допоможемо з вибором засобу і підкажемо, коли варто звернутися до лікаря.',
  },
  {
    icon: Zap,
    title: 'Оформлення в один крок',
    text: 'Контакти, доставка й оплата на одній сторінці без зайвих переходів.',
  },
]

export function Benefits() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex flex-col gap-3 rounded-2xl bg-secondary/60 p-6">
          <span className="flex size-11 items-center justify-center rounded-xl bg-card text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  )
}
