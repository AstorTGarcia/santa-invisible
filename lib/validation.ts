import {
  CATEGORIES,
  CATEGORY_IDS,
  MAX_CATEGORIES,
  MIN_CATEGORIES,
  type CategoryId,
} from './steam-categories'

const STEAM_ID64 = /^7656\d{13}$/
const VANITY = /^[A-Za-z0-9_-]{2,32}$/

export function normalizeName(input: unknown) {
  if (typeof input !== 'string') return null
  const name = input.trim().replace(/\s+/g, ' ')
  if (name.length < 1 || name.length > 32) return null
  return name
}

/**
 * Accepts a Steam wishlist URL, a Steam profile URL or a raw SteamID64 and
 * returns a canonical store wishlist URL. Returns null when it is not Steam.
 */
export function normalizeWishlist(input: unknown) {
  if (typeof input !== 'string') return null
  const raw = input.trim()
  if (raw.length === 0 || raw.length > 200) return null

  if (STEAM_ID64.test(raw)) return `https://store.steampowered.com/wishlist/profiles/${raw}`

  let url: URL
  try {
    url = new URL(raw.startsWith('http') ? raw : `https://${raw}`)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null

  const host = url.hostname.toLowerCase()
  const segments = url.pathname.split('/').filter(Boolean)

  let kind: string | undefined
  let id: string | undefined
  if (host === 'store.steampowered.com' && segments[0] === 'wishlist') {
    ;[, kind, id] = segments
  } else if (host === 'steamcommunity.com') {
    ;[kind, id] = segments
  } else {
    return null
  }

  if (kind === 'profiles' && id && STEAM_ID64.test(id)) {
    return `https://store.steampowered.com/wishlist/profiles/${id}`
  }
  if (kind === 'id' && id && VANITY.test(id)) {
    return `https://store.steampowered.com/wishlist/id/${id}`
  }
  return null
}

export const MAX_BUDGET = 10000

/** Empty means "no budget", otherwise a positive amount in euros, rounded to cents. */
export function normalizeBudget(input: unknown) {
  if (input === null || input === undefined || input === '') return null
  const value = typeof input === 'number' ? input : Number(input)
  if (!Number.isFinite(value) || value <= 0 || value > MAX_BUDGET) return undefined
  return Math.round(value * 100) / 100
}

/**
 * Accepts only known catalog ids, deduped and returned in catalog order.
 * Returns null when the payload is not a valid selection.
 */
export function normalizeCategories(input: unknown): CategoryId[] | null {
  if (!Array.isArray(input) || input.length > MAX_CATEGORIES) return null
  const selected = new Set<string>()
  for (const item of input) {
    if (typeof item !== 'string' || !CATEGORY_IDS.has(item)) return null
    selected.add(item)
  }
  if (selected.size < MIN_CATEGORIES) return null
  return CATEGORIES.filter((category) => selected.has(category.id)).map((category) => category.id)
}

export const ROOM_CODE = /^[A-Z0-9]{6}$/

export function roomCookieName(code: string) {
  return `ss_${code}`
}
