import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getClientIp } from '@/lib/security/client-ip'
import {
  checkRateLimit,
  isSensitiveAuthPost,
  rateLimitEnvInt,
} from '@/lib/security/rate-limit'

const AUTH_LIMIT = rateLimitEnvInt('RATE_LIMIT_AUTH_MAX', 10)
const AUTH_WINDOW_MS = rateLimitEnvInt('RATE_LIMIT_AUTH_WINDOW_MS', 15 * 60 * 1000)
const CONTACT_LIMIT = rateLimitEnvInt('RATE_LIMIT_CONTACT_MAX', 8)
const CONTACT_WINDOW_MS = rateLimitEnvInt('RATE_LIMIT_CONTACT_WINDOW_MS', 15 * 60 * 1000)

function applySecurityHeaders(response: NextResponse, isProduction: boolean): void {
  response.headers.delete('X-Powered-By')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  )
  if (isProduction) {
    response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const method = request.method

  if (pathname.includes('/..') || pathname.includes('\\..')) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const segment = pathname.split('/').find(Boolean) ?? ''
  if (segment.startsWith('.')) {
    return new NextResponse('Not Found', { status: 404 })
  }

  if (
    pathname === '/.env' ||
    pathname.startsWith('/.env.') ||
    pathname === '/.git' ||
    pathname.startsWith('/.git/')
  ) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const ip = getClientIp(request)

  if (isSensitiveAuthPost(pathname, method)) {
    const key = `auth:${ip}:${pathname.toLowerCase()}`
    const result = checkRateLimit(key, AUTH_LIMIT, AUTH_WINDOW_MS)
    if (!result.allowed) {
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((result.resetAt - Date.now()) / 1000)),
        },
      })
    }
  }

  if (pathname === '/api/contact' && method.toUpperCase() === 'POST') {
    const key = `contact:${ip}`
    const result = checkRateLimit(key, CONTACT_LIMIT, CONTACT_WINDOW_MS)
    if (!result.allowed) {
      return new NextResponse(JSON.stringify({ error: 'Too many requests. Please try again later.' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json' },
      })
    }
  }

  const response = NextResponse.next()
  applySecurityHeaders(response, process.env.NODE_ENV === 'production')
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}