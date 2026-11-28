import { APIError } from 'payload'
import type { CollectionConfig, PayloadRequest } from 'payload'
import { getClientIpFromHeaders } from '@/lib/security/client-ip'
import { checkRateLimit, rateLimitEnvInt } from '@/lib/security/rate-limit'

const AUTH_LIMIT = rateLimitEnvInt('RATE_LIMIT_AUTH_MAX', 10)
const AUTH_WINDOW_MS = rateLimitEnvInt('RATE_LIMIT_AUTH_WINDOW_MS', 15 * 60 * 1000)

function enforceAuthRateLimit(req: PayloadRequest, label: string): void {
  const ip = getClientIpFromHeaders(req.headers)
  const key = `auth:${ip}:${label}`
  const result = checkRateLimit(key, AUTH_LIMIT, AUTH_WINDOW_MS)
  if (!result.allowed) {
    throw new APIError('Too many authentication attempts. Please try again later.', 429)
  }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    useSessions: true,
    tokenExpiration: 60 * 60 * 2,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    removeTokenFromResponses: true,
    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
    },
  },
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
  },
  hooks: {
    beforeLogin: [async ({ req }) => {
      enforceAuthRateLimit(req, '/api/users/login')
    }],
    beforeOperation: [
      async ({ operation, req }) => {
        const op = operation as string
        if (op === 'forgotPassword') enforceAuthRateLimit(req, '/api/users/forgot-password')
        if (op === 'resetPassword') enforceAuthRateLimit(req, '/api/users/reset-password')
        if (op === 'unlock') enforceAuthRateLimit(req, '/api/users/unlock')
        if (op === 'refresh') enforceAuthRateLimit(req, '/api/users/refresh-token')
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      required: true,
    },
  ],
}