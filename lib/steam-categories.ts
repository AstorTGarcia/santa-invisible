/**
 * The 25 Steam store genres and tags with the widest catalog coverage, so
 * almost any game the user plays fits at least one of them.
 */
export const CATEGORIES = [
  { id: 'action', label: 'Acción' },
  { id: 'adventure', label: 'Aventura' },
  { id: 'rpg', label: 'Rol (RPG)' },
  { id: 'strategy', label: 'Estrategia' },
  { id: 'simulation', label: 'Simulación' },
  { id: 'casual', label: 'Casual' },
  { id: 'indie', label: 'Indie' },
  { id: 'sports', label: 'Deportes' },
  { id: 'racing', label: 'Carreras' },
  { id: 'shooter', label: 'Disparos' },
  { id: 'fighting', label: 'Lucha' },
  { id: 'horror', label: 'Terror' },
  { id: 'survival', label: 'Supervivencia' },
  { id: 'platformer', label: 'Plataformas' },
  { id: 'puzzle', label: 'Puzles' },
  { id: 'multiplayer', label: 'Multijugador' },
  { id: 'singleplayer', label: 'Un jugador' },
  { id: 'coop', label: 'Cooperativo' },
  { id: 'mmo', label: 'MMO' },
  { id: 'open-world', label: 'Mundo abierto' },
  { id: 'sandbox', label: 'Sandbox' },
  { id: 'building', label: 'Construcción' },
  { id: 'roguelike', label: 'Roguelike' },
  { id: 'stealth', label: 'Sigilo' },
  { id: 'story-rich', label: 'Narrativo' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export const MIN_CATEGORIES = 1
export const MAX_CATEGORIES = 8

const BY_ID = new Map<string, { id: CategoryId; label: string }>(
  CATEGORIES.map((category) => [category.id, category]),
)

export const CATEGORY_IDS: ReadonlySet<string> = new Set(BY_ID.keys())

export function categoryLabel(id: string) {
  return BY_ID.get(id)?.label ?? id
}
