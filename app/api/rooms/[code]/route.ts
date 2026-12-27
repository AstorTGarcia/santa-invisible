import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession, readJson } from '@/lib/session'
import { MAX_PARTICIPANTS, MIN_PARTICIPANTS, setBudget } from '@/lib/store'
import type { RoomState } from '@/lib/types'
import { MAX_BUDGET, normalizeBudget } from '@/lib/validation'

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session

  const receiver = me?.receiverId
    ? room.participants.find((p) => p.id === me.receiverId)
    : undefined

  const state: RoomState = {
    code: room.code,
    status: room.status,
    minParticipants: MIN_PARTICIPANTS,
    maxParticipants: MAX_PARTICIPANTS,
    budget: room.budget,
    participants: room.participants.map((p) => ({
      id: p.id,
      name: p.name,
      wishlistUrl: p.wishlistUrl,
      categories: p.categories,
      isCreator: p.id === room.creatorId,
    })),
    me: me ? { id: me.id, name: me.name, isCreator: me.id === room.creatorId } : null,
    assignment: receiver
      ? { name: receiver.name, wishlistUrl: receiver.wishlistUrl, categories: receiver.categories }
      : null,
  }
  return NextResponse.json(state, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PATCH(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session
  if (!me || me.id !== room.creatorId) return jsonError('Solo el anfitrión puede cambiar el presupuesto.', 403)
  if (room.status !== 'open') return jsonError('El sorteo ya ha comenzado.', 409)

  const body = await readJson(req)
  const budget = normalizeBudget(body?.budget)
  if (budget === undefined) {
    return jsonError(`El presupuesto debe estar entre 1 y ${MAX_BUDGET} €, o quedar vacío.`, 400)
  }
  const saved = await setBudget(room.code, budget)
  if (!saved) return jsonError('El sorteo ya ha comenzado.', 409)
  return NextResponse.json({ ok: true, budget })
}
