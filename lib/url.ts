export type SearchParams = Record<string, string | string[] | undefined>

export function toList(value: string | string[] | undefined): string[] {
  if (value === undefined) return []
  return Array.isArray(value) ? value : [value]
}

export function buildSearchHref(
  basePath: string,
  params: SearchParams,
  overrides: Record<string, string | undefined> = {},
) {
  const merged: SearchParams = { ...params, ...overrides }
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(merged)) {
    for (const item of toList(value)) {
      if (item) search.append(key, item)
    }
  }
  const query = search.toString()
  return query ? `${basePath}?${query}` : basePath
}
