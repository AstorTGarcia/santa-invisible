import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession } from '@/lib/session'
import { startDraw } from '@/lib/store'

export async function POST(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session

  if (!me || me.id !== room.creatorId) return jsonError('Solo el creador puede comenzar el sorteo.', 403)

  const result = await startDraw(room.code)
  if (!result.ok) return jsonError(result.error, result.status)
  return NextResponse.json({ ok: true })
}
