import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { findByToken, getRoom } from './store'
import { ROOM_CODE, roomCookieName } from './validation'

export function jsonError(error: string, status: number) {
  return NextResponse.json({ error }, { status })
}

export function setSessionCookie(res: NextResponse, code: string, token: string) {
  res.cookies.set(roomCookieName(code), token, {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export async function loadRoomSession(rawCode: string) {
  const code = rawCode.toUpperCase()
  if (!ROOM_CODE.test(code)) return null
  const room = await getRoom(code)
  if (!room) return null
  const jar = await cookies()
  const me = findByToken(room, jar.get(roomCookieName(code))?.value)
  return { room, me }
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}
