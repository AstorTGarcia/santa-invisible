import { NextResponse } from 'next/server'
import { jsonError, loadRoomSession, readJson, setSessionCookie } from '@/lib/session'
import { MAX_CATEGORIES, MIN_CATEGORIES } from '@/lib/steam-categories'
import { joinRoom } from '@/lib/store'
import { normalizeCategories, normalizeName, normalizeWishlist } from '@/lib/validation'

export async function POST(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await loadRoomSession((await params).code)
  if (!session) return jsonError('Esta sala no existe.', 404)
  if (session.me) return NextResponse.json({ ok: true })

  const body = await readJson(req)
  const name = normalizeName(body?.name)
  if (!name) return jsonError('Escribe un nombre de entre 1 y 32 caracteres.', 400)
  const wishlistUrl = normalizeWishlist(body?.wishlist)
  if (!wishlistUrl) return jsonError('Pon un enlace válido a tu wishlist o perfil de Steam.', 400)
  const categories = normalizeCategories(body?.categories)
  if (!categories) {
    return jsonError(
      `Marca entre ${MIN_CATEGORIES} y ${MAX_CATEGORIES} categorías de Steam que te gusten.`,
      400,
    )
  }

  const result = await joinRoom(session.room.code, name, wishlistUrl, categories)
  if (!result.ok) return jsonError(result.error, result.status)

  const res = NextResponse.json({ ok: true }, { status: 201 })
  setSessionCookie(res, session.room.code, result.participant.token)
  return res
}
