type Bucket = {
  count: number
  resetAt: number
}

const globalStore = globalThis as typeof globalThis & {
  __lubtRateLimitStore?: Map<string, Bucket>
}

function getStore(): Map<string, Bucket> {
  if (!globalStore.__lubtRateLimitStore) {
    globalStore.__lubtRateLimitStore = new Map()
  }
  return globalStore.__lubtRateLimitStore
}

export type RateLimitResult = {
  allowed: boolean
  limit: number
  remaining: number
  resetAt: number
}

export function checkRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now()
  const store = getStore()
  let bucket = store.get(key)

  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs }
    store.set(key, bucket)
  }

  if (bucket.count >= limit) {
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetAt: bucket.resetAt,
    }
  }

  bucket.count += 1
  store.set(key, bucket)

  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - bucket.count),
    resetAt: bucket.resetAt,
  }
}

export function rateLimitEnvInt(name: string, fallback: number): number {
  const raw = process.env[name]
  if (!raw) return fallback
  const n = Number.parseInt(raw, 10)
  return Number.isFinite(n) && n > 0 ? n : fallback
}

/** Payload CMS auth-related POST routes (collection slug: users). */
export const SENSITIVE_AUTH_POST_PATHS: RegExp[] = [
  /^\/api\/users\/login$/i,
  /^\/api\/users\/logout$/i,
  /^\/api\/users\/forgot-password$/i,
  /^\/api\/users\/reset-password$/i,
  /^\/api\/users\/refresh-token$/i,
  /^\/api\/users\/unlock$/i,
  /^\/api\/users\/first-register$/i,
  /^\/api\/users\/verify(?:\/|$)/i,
]

export function isSensitiveAuthPost(pathname: string, method: string): boolean {
  if (method.toUpperCase() !== 'POST') return false
  return SENSITIVE_AUTH_POST_PATHS.some((re) => re.test(pathname))
}