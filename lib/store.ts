import { randomInt, randomUUID } from 'node:crypto'
import { and, eq, inArray, lt, or, sql } from 'drizzle-orm'
import { db } from './db'
import { participants, rooms } from './db/schema'
import type { CategoryId } from './steam-categories'

export type Participant = {
  id: string
  token: string
  name: string
  wishlistUrl: string
  categories: CategoryId[]
  joinedAt: Date
  receiverId: string | null
}

export type Room = {
  code: string
  createdAt: Date
  status: 'open' | 'started'
  creatorId: string
  budget: number | null
  participants: Participant[]
}

export const MAX_PARTICIPANTS = 50
export const MIN_PARTICIPANTS = 3
export const MAX_ROOMS_PER_IP = 3
export const STALE_LOBBY_MS = 1000 * 60 * 30
export const STALE_LOBBY_MIN_PEOPLE = 2
const ROOM_TTL_MS = 1000 * 60 * 60 * 24 * 30
const PURGE_INTERVAL_MS = 1000 * 20
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

const globalStore = globalThis as unknown as { __secretSantaLastPurge?: number }

function isUniqueViolation(err: unknown) {
  if (!err || typeof err !== 'object') return false
  const e = err as { code?: string; cause?: { code?: string } }
  return e.code === '23505' || e.cause?.code === '23505'
}

/**
 * Deletes lobbies that are wasting space: open rooms older than 30 minutes
 * with fewer than 2 people, plus any room older than the 30-day limit.
 */
export async function purgeExpired(now = Date.now()) {
  globalStore.__secretSantaLastPurge = now
  const staleBefore = new Date(now - STALE_LOBBY_MS)
  const expiredBefore = new Date(now - ROOM_TTL_MS)

  const stale = await db
    .select({ code: rooms.code })
    .from(rooms)
    .where(
      or(
        lt(rooms.createdAt, expiredBefore),
        and(
          eq(rooms.status, 'open'),
          lt(rooms.createdAt, staleBefore),
          sql`(select count(*) from participants p where p.room_code = ${rooms.code}) < ${STALE_LOBBY_MIN_PEOPLE}`,
        ),
      ),
    )
  if (stale.length === 0) return

  const codes = stale.map((row) => row.code)
  await db.transaction(async (tx) => {
    await tx.delete(participants).where(inArray(participants.roomCode, codes))
    await tx.delete(rooms).where(inArray(rooms.code, codes))
  })
}

async function purgeIfDue() {
  if (Date.now() - (globalStore.__secretSantaLastPurge ?? 0) < PURGE_INTERVAL_MS) return
  await purgeExpired()
}

function generateCode() {
  return Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('')
}

function newParticipant(name: string, wishlistUrl: string, categories: CategoryId[]): Participant {
  return {
    id: randomUUID(),
    token: randomUUID(),
    name,
    wishlistUrl,
    categories,
    joinedAt: new Date(),
    receiverId: null,
  }
}

async function loadRoom(code: string): Promise<Room | null> {
  const [row] = await db.select().from(rooms).where(eq(rooms.code, code)).limit(1)
  if (!row) return null
  const people = await db
    .select()
    .from(participants)
    .where(eq(participants.roomCode, code))
    .orderBy(participants.joinedAt, participants.id)
  return {
    code: row.code,
    createdAt: row.createdAt,
    status: row.status,
    creatorId: row.creatorId,
    budget: row.budget,
    participants: people.map((p) => ({
      id: p.id,
      token: p.token,
      name: p.name,
      wishlistUrl: p.wishlistUrl,
      categories: p.categories as CategoryId[],
      joinedAt: p.joinedAt,
      receiverId: p.receiverId,
    })),
  }
}

export type CreateRoomResult =
  | { ok: true; code: string; participant: Participant }
  | { ok: false; error: string; status: number }

export async function createRoom(
  name: string,
  wishlistUrl: string,
  categories: CategoryId[],
  ipHash: string,
): Promise<CreateRoomResult> {
  await purgeExpired()
  const participant = newParticipant(name, wishlistUrl, categories)

  for (let attempt = 0; attempt < 6; attempt++) {
    const code = generateCode()
    try {
      const result = await db.transaction(async (tx): Promise<CreateRoomResult> => {
        // Serializes creations from the same connection so two simultaneous
        // requests cannot both slip under the limit.
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${ipHash}))`)
        const [row] = await tx
          .select({ total: sql<number>`count(*)::int` })
          .from(rooms)
          .where(eq(rooms.creatorIpHash, ipHash))
        if ((row?.total ?? 0) >= MAX_ROOMS_PER_IP) {
          return {
            ok: false,
            error: `Desde esta conexión ya hay ${MAX_ROOMS_PER_IP} salas creadas. Podrás crear otra en cuanto alguna se borre.`,
            status: 429,
          }
        }

        await tx.insert(rooms).values({ code, creatorId: participant.id, creatorIpHash: ipHash })
        await tx.insert(participants).values({
          id: participant.id,
          roomCode: code,
          token: participant.token,
          name: participant.name,
          wishlistUrl: participant.wishlistUrl,
          categories: participant.categories,
        })
        return { ok: true as const, code, participant }
      })
      if (!result.ok) return result
      return result
    } catch (err) {
      // A repeated code collides on rooms_pkey; try another one.
      if (!isUniqueViolation(err) || attempt === 5) throw err
    }
  }
  throw new Error('No se pudo generar un código de sala único.')
}

export async function getRoom(code: string) {
  await purgeIfDue()
  return loadRoom(code.toUpperCase())
}

export function findByToken(room: Room, token: string | undefined) {
  if (!token) return null
  return room.participants.find((p) => p.token === token) ?? null
}

export type JoinResult =
  | { ok: true; participant: Participant }
  | { ok: false; error: string; status: number }

export async function joinRoom(
  code: string,
  name: string,
  wishlistUrl: string,
  categories: CategoryId[],
): Promise<JoinResult> {
  const participant = newParticipant(name, wishlistUrl, categories)

  return db.transaction(async (tx) => {
    const [room] = await tx.select().from(rooms).where(eq(rooms.code, code)).for('update')
    if (!room) return { ok: false, error: 'Esta sala no existe.', status: 404 }
    if (room.status !== 'open') return { ok: false, error: 'El sorteo ya ha comenzado.', status: 409 }

    const people = await tx
      .select({ name: participants.name })
      .from(participants)
      .where(eq(participants.roomCode, code))
    if (people.length >= MAX_PARTICIPANTS) {
      return { ok: false, error: 'La sala está llena.', status: 409 }
    }
    const normalized = name.toLocaleLowerCase('es')
    if (people.some((p) => p.name.toLocaleLowerCase('es') === normalized)) {
      return { ok: false, error: 'Ya hay alguien con ese nombre en la sala.', status: 409 }
    }

    const inserted = await tx
      .insert(participants)
      .values({
        id: participant.id,
        roomCode: code,
        token: participant.token,
        name: participant.name,
        wishlistUrl: participant.wishlistUrl,
        categories: participant.categories,
      })
      .onConflictDoNothing()
      .returning({ id: participants.id })
    if (inserted.length === 0) {
      return { ok: false, error: 'Ya hay alguien con ese nombre en la sala.', status: 409 }
    }
    return { ok: true as const, participant }
  })
}

export async function removeParticipant(code: string, participantId: string) {
  return db.transaction(async (tx) => {
    const [room] = await tx.select().from(rooms).where(eq(rooms.code, code)).for('update')
    if (!room || room.status !== 'open' || participantId === room.creatorId) return false
    const deleted = await tx
      .delete(participants)
      .where(and(eq(participants.id, participantId), eq(participants.roomCode, code)))
      .returning({ id: participants.id })
    return deleted.length > 0
  })
}

export async function setBudget(code: string, budget: number | null) {
  const updated = await db
    .update(rooms)
    .set({ budget })
    .where(and(eq(rooms.code, code), eq(rooms.status, 'open')))
    .returning({ code: rooms.code })
  return updated.length > 0
}

export type DrawResult = { ok: true } | { ok: false; error: string; status: number }

/**
 * Shuffles participants and links them in a single cycle (each one gives to
 * the next). This guarantees a 1:1 assignment where nobody gets themselves.
 */
export async function startDraw(code: string): Promise<DrawResult> {
  return db.transaction(async (tx) => {
    const [room] = await tx.select().from(rooms).where(eq(rooms.code, code)).for('update')
    if (!room) return { ok: false, error: 'Esta sala no existe.', status: 404 }
    if (room.status !== 'open') return { ok: false, error: 'El sorteo ya ha comenzado.', status: 409 }

    const people = await tx
      .select({ id: participants.id })
      .from(participants)
      .where(eq(participants.roomCode, code))
      .orderBy(participants.joinedAt, participants.id)
    if (people.length < MIN_PARTICIPANTS) {
      return { ok: false, error: `Hacen falta al menos ${MIN_PARTICIPANTS} participantes.`, status: 400 }
    }

    const order = people.map((p) => p.id)
    for (let i = order.length - 1; i > 0; i--) {
      const j = randomInt(i + 1)
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    for (let i = 0; i < order.length; i++) {
      await tx
        .update(participants)
        .set({ receiverId: order[(i + 1) % order.length] })
        .where(eq(participants.id, order[i]))
    }
    await tx.update(rooms).set({ status: 'started' }).where(eq(rooms.code, code))
    return { ok: true as const }
  })
}
