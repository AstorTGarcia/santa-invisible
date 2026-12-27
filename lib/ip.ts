import { createHash } from 'node:crypto'

export function getClientIp(headers: Headers) {
  const realIp = headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || 'unknown'
}

/** Hashes the IP so the database never stores the raw address. */
export function hashIp(ip: string) {
  return createHash('sha256').update(`santa-invisible:${ip}`).digest('hex')
}
