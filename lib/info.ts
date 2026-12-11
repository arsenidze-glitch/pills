import { siteConfig } from '@/lib/site'
import type { DescriptionSection } from '@/lib/types'

export type InfoPage = {
  title: string
  description: string
  sections: DescriptionSection[]
}

export const infoPages: Record<string, InfoPage> = {
  'delivery-payment': {
    title: 'Доставка та оплата',
    description: 'Способи доставки, терміни й умови оплати.',
    sections: [
      {
        heading: 'Способи доставки',
        bullets: [
          'Нова пошта, відділення або кур’єр — 1–2 дні.',
          'Укрпошта — 3–5 днів.',
          'Самовивіз з аптеки — після підтвердження замовлення.',
        ],
      },
      {
        heading: 'Вартість доставки',
        paragraphs: [
          `Доставка безкоштовна від ${siteConfig.freeDeliveryFrom} ₴. Вартість для менших замовлень показується на кроці оформлення.`,
        ],
      },
      {
        heading: 'Оплата',
        bullets: [
          'Карткою онлайн: Visa, Mastercard, Apple Pay.',
          'Накладений платіж — оплата при отриманні з комісією за переказ.',
        ],
      },
    ],
  },
  returns: {
    title: 'Повернення та обмін',
    description: 'Як повернути або обміняти товар.',
    sections: [
      {
        heading: 'Загальні умови',
        paragraphs: [
          'Товари, які отримали неналежну якість або не відповідають замовленню, можна повернути чи обміняти. Зверніться до служби підтримки, і ми підкажемо наступні кроки.',
        ],
      },
      {
        heading: 'Лікарські засоби',
        paragraphs: [
          'Препарати з порушеною упаковкою або з неналежними умовами зберігання не приймаються назад. Питання щодо зберігання уточнюйте у фармацевта.',
        ],
      },
    ],
  },
  about: {
    title: 'Про нас',
    description: 'Хто ми і як працюємо з клієнтами.',
    sections: [
      {
        heading: 'Наша місія',
        paragraphs: [
          'Ми допомагаємо українцям знайти ліки, вітаміни та медтехніку для домашньої аптечки. Кожен товар проходить перевірку асортименту, а фармацевт допоможе з вибором.',
        ],
      },
    ],
  },
  contacts: {
    title: 'Контакти',
    description: 'Зв’язатися з нами можна телефоном або в чаті.',
    sections: [
      {
        heading: 'Як з нами зв’язатися',
        bullets: [
          `Телефон: ${siteConfig.phone}`,
          `Графік роботи: ${siteConfig.workingHours}`,
          `Відправка замовлень сьогодні: до ${siteConfig.dispatchCutoff}`,
        ],
      },
    ],
  },
}
