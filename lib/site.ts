export const siteConfig = {
  name: 'Pills',
  url: 'https://pills.org.ua',
  description:
    'Оригінальні ліки, вітаміни та медичні пристрої з швидкою доставкою по Україні. Консультація фармацевта та оформлення замовлення в один крок.',
  phone: '+380 (00) 000-00-00',
  workingHours: 'Щодня 8:00–22:00',
  dispatchCutoff: '16:00',
  freeDeliveryFrom: 800,
  /**
   * Prices, ratings and reviews are demo data. They stay out of structured data
   * until the catalog is connected to a real inventory.
   */
  isDemoCatalog: true,
}

export const footerMenu = [
  {
    title: 'Каталог',
    links: [
      { label: 'Усі товари', href: '/catalog/all' },
      { label: 'Ліки', href: '/catalog/liky' },
      { label: 'БАДи та вітаміни', href: '/catalog/bady' },
      { label: 'Медтехніка', href: '/catalog/medtekhnika' },
      { label: 'Для дітей', href: '/catalog/dytiachi' },
    ],
  },
  {
    title: 'Покупцям',
    links: [
      { label: 'Доставка та оплата', href: '/info/delivery-payment' },
      { label: 'Повернення та обмін', href: '/info/returns' },
      { label: 'Оформити замовлення', href: '/checkout' },
    ],
  },
  {
    title: 'Компанія',
    links: [
      { label: 'Про нас', href: '/info/about' },
      { label: 'Контакти', href: '/info/contacts' },
    ],
  },
]
