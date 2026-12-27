import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession } from '@/lib/session'
import { MAX_PARTICIPANTS, MIN_PARTICIPANTS } from '@/lib/store'
import type { RoomState } from '@/lib/types'

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  const { room, me } = session

  const receiverId = me ? room.assignments[me.id] : undefined
  const receiver = receiverId ? room.participants.find((p) => p.id === receiverId) : undefined

  const state: RoomState = {
    code: room.code,
    status: room.status,
    minParticipants: MIN_PARTICIPANTS,
    maxParticipants: MAX_PARTICIPANTS,
    participants: room.participants.map((p) => ({
      id: p.id,
      name: p.name,
      wishlistUrl: p.wishlistUrl,
      isCreator: p.id === room.creatorId,
    })),
    me: me ? { id: me.id, name: me.name, isCreator: me.id === room.creatorId } : null,
    assignment: receiver ? { name: receiver.name, wishlistUrl: receiver.wishlistUrl } : null,
  }
  return NextResponse.json(state, { headers: { 'Cache-Control': 'no-store' } })
}
