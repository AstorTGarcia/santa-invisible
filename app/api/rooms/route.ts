import { NextResponse } from 'next/server'
import { jsonError, readJson, setSessionCookie } from '@/lib/session'
import { createRoom } from '@/lib/store'
import { normalizeName, normalizeWishlist } from '@/lib/validation'

export async function POST(req: Request) {
  const body = await readJson(req)
  const name = normalizeName(body?.name)
  if (!name) return jsonError('Escribe un nombre de entre 1 y 32 caracteres.', 400)
  const wishlistUrl = normalizeWishlist(body?.wishlist)
  if (!wishlistUrl) return jsonError('Pon un enlace válido a tu wishlist o perfil de Steam.', 400)

  const { room, participant } = createRoom(name, wishlistUrl)
  const res = NextResponse.json({ code: room.code }, { status: 201 })
  setSessionCookie(res, room.code, participant.token)
  return res
}
