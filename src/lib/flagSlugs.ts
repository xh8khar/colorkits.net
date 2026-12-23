import { FLAG_COUNTRIES, type FlagCountry } from './flagData'

export function flagCountrySlug(id: string): string {
  return `${id.replace(/_/g, '-')}-flag-colors-codes`
}

export function flagCountryPath(id: string): string {
  return `/${flagCountrySlug(id)}/`
}

export const FLAG_COUNTRY_SLUGS: string[] = FLAG_COUNTRIES.map(c => flagCountrySlug(c.id))

export function getFlagCountryBySlug(slug: string): FlagCountry | undefined {
  const found = FLAG_COUNTRIES.find(c => flagCountrySlug(c.id) === slug)
  return found
}

export function getFlagCountry(id: string): FlagCountry | undefined {
  return FLAG_COUNTRIES.find(c => c.id === id)
}

/** Neighbouring flags (alphabetical) for internal linking between country pages. */
export function getRelatedFlags(id: string, count = 8): FlagCountry[] {
  const index = FLAG_COUNTRIES.findIndex(c => c.id === id)
  if (index === -1) return FLAG_COUNTRIES.slice(0, count)
  const total = FLAG_COUNTRIES.length
  const related: FlagCountry[] = []
  const half = Math.floor(count / 2)
  for (let offset = -half; offset <= half && related.length < count; offset++) {
    if (offset === 0) continue
    const i = (index + offset + total) % total
    const country = FLAG_COUNTRIES[i]
    if (country && !related.includes(country)) related.push(country)
  }
  return related
}
