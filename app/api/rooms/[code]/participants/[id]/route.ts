import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession } from '@/lib/session'
import { removeParticipant } from '@/lib/store'

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ code: string; id: string }> },
) {
  const { code, id } = await params
  const session = await loadRoomSession(code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session

  const isCreator = me?.id === room.creatorId
  const isSelf = me?.id === id
  if (!me || (!isCreator && !isSelf)) return jsonError('No tienes permiso para hacer esto.', 403)

  const removed = await removeParticipant(room.code, id)
  if (!removed) return jsonError('No se puede quitar a este participante.', 400)
  return NextResponse.json({ ok: true })
}
