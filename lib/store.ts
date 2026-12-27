import { randomInt, randomUUID } from 'node:crypto'

export type Participant = {
  id: string
  token: string
  name: string
  wishlistUrl: string
  joinedAt: number
}

export type Room = {
  code: string
  createdAt: number
  status: 'open' | 'started'
  creatorId: string
  participants: Participant[]
  assignments: Record<string, string>
  budget: number | null
}

export const MAX_PARTICIPANTS = 50
export const MIN_PARTICIPANTS = 3
export const STALE_LOBBY_MS = 1000 * 60 * 30
export const STALE_LOBBY_MIN_PEOPLE = 2
const ROOM_TTL_MS = 1000 * 60 * 60 * 24 * 30
const CLEANUP_INTERVAL_MS = 1000 * 30
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

// In-memory storage: survives hot reloads in dev, but not server restarts or
// multiple serverless instances. Swap this module for a database in production.
const globalStore = globalThis as unknown as {
  __secretSantaRooms?: Map<string, Room>
  __secretSantaCleanup?: ReturnType<typeof setInterval>
}
const rooms = (globalStore.__secretSantaRooms ??= new Map<string, Room>())

export function purgeExpired(now = Date.now()) {
  for (const [code, room] of rooms) {
    const age = now - room.createdAt
    const abandonedLobby =
      room.status === 'open' &&
      age > STALE_LOBBY_MS &&
      room.participants.length < STALE_LOBBY_MIN_PEOPLE
    if (abandonedLobby || age > ROOM_TTL_MS) rooms.delete(code)
  }
}

if (!globalStore.__secretSantaCleanup) {
  globalStore.__secretSantaCleanup = setInterval(() => purgeExpired(), CLEANUP_INTERVAL_MS)
  globalStore.__secretSantaCleanup.unref?.()
}

function generateCode() {
  let code = ''
  do {
    code = Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('')
  } while (rooms.has(code))
  return code
}

function newParticipant(name: string, wishlistUrl: string): Participant {
  return { id: randomUUID(), token: randomUUID(), name, wishlistUrl, joinedAt: Date.now() }
}

export function createRoom(name: string, wishlistUrl: string) {
  purgeExpired()
  const creator = newParticipant(name, wishlistUrl)
  const room: Room = {
    code: generateCode(),
    createdAt: Date.now(),
    status: 'open',
    creatorId: creator.id,
    participants: [creator],
    assignments: {},
    budget: null,
  }
  rooms.set(room.code, room)
  return { room, participant: creator }
}

export function getRoom(code: string) {
  purgeExpired()
  return rooms.get(code.toUpperCase()) ?? null
}

export function findByToken(room: Room, token: string | undefined) {
  if (!token) return null
  return room.participants.find((p) => p.token === token) ?? null
}

export type JoinResult =
  | { ok: true; participant: Participant }
  | { ok: false; error: string; status: number }

export function joinRoom(room: Room, name: string, wishlistUrl: string): JoinResult {
  if (room.status !== 'open') return { ok: false, error: 'El sorteo ya ha comenzado.', status: 409 }
  if (room.participants.length >= MAX_PARTICIPANTS) {
    return { ok: false, error: 'La sala está llena.', status: 409 }
  }
  const normalized = name.toLocaleLowerCase('es')
  if (room.participants.some((p) => p.name.toLocaleLowerCase('es') === normalized)) {
    return { ok: false, error: 'Ya hay alguien con ese nombre en la sala.', status: 409 }
  }
  const participant = newParticipant(name, wishlistUrl)
  room.participants.push(participant)
  return { ok: true, participant }
}

export function removeParticipant(room: Room, participantId: string) {
  if (room.status !== 'open' || participantId === room.creatorId) return false
  const before = room.participants.length
  room.participants = room.participants.filter((p) => p.id !== participantId)
  return room.participants.length < before
}

/**
 * Shuffles participants and links them in a single cycle (each one gives to
 * the next). This guarantees a 1:1 assignment where nobody gets themselves.
 */
export function startDraw(room: Room) {
  const order = [...room.participants]
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const assignments: Record<string, string> = {}
  order.forEach((giver, i) => {
    assignments[giver.id] = order[(i + 1) % order.length].id
  })
  room.assignments = assignments
  room.status = 'started'
}
