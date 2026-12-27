import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession } from '@/lib/session'
import { MIN_PARTICIPANTS, startDraw } from '@/lib/store'

export async function POST(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session

  if (!me || me.id !== room.creatorId) return jsonError('Solo el creador puede comenzar el sorteo.', 403)
  if (room.status !== 'open') return jsonError('El sorteo ya ha comenzado.', 409)
  if (room.participants.length < MIN_PARTICIPANTS) {
    return jsonError(`Hacen falta al menos ${MIN_PARTICIPANTS} participantes.`, 400)
  }

  startDraw(room)
  return NextResponse.json({ ok: true })
}
