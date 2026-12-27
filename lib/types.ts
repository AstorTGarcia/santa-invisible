import type { CategoryId } from './steam-categories'

export type PublicParticipant = {
  id: string
  name: string
  wishlistUrl: string
  categories: CategoryId[]
  isCreator: boolean
}

export function formatBudget(budget: number) {
  const amount = Number.isInteger(budget)
    ? budget.toLocaleString('es-ES')
    : budget.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return `≈ ${amount} €`
}

export type RoomState = {
  code: string
  status: 'open' | 'started'
  minParticipants: number
  maxParticipants: number
  budget: number | null
  participants: PublicParticipant[]
  me: { id: string; name: string; isCreator: boolean } | null
  assignment: { name: string; wishlistUrl: string; categories: CategoryId[] } | null
}
