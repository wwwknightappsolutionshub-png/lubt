import type { NextRequest } from 'next/server'

export function getClientIpFromHeaders(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const realIp = headers.get('x-real-ip')?.trim()
  const cfConnecting = headers.get('cf-connecting-ip')?.trim()
  return forwarded || realIp || cfConnecting || 'unknown'
}

/**
 * Best-effort client IP for rate limiting (trust your reverse proxy to set X-Forwarded-For).
 */
export function getClientIp(request: NextRequest | Request): string {
  const headers = request.headers
  const ip = getClientIpFromHeaders(headers)
  if (ip !== 'unknown') return ip
  if ('ip' in request && typeof request.ip === 'string' && request.ip) {
    return request.ip
  }
  return 'unknown'
}