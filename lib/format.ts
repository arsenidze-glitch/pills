/**
 * Formats prices without Intl so server and client markup match exactly.
 * Intl output differs between Node and browsers, which caused hydration mismatches.
 */
export function formatPrice(amount: number) {
  const grouped = String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
  return `${grouped}\u00a0₴`
}

export function formatReviewDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

export function pluralize(count: number, forms: [one: string, few: string, many: string]) {
  const lastTwo = count % 100
  const last = count % 10
  if (last === 1 && lastTwo !== 11) return forms[0]
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[1]
  return forms[2]
}
