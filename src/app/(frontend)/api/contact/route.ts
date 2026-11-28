import { NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyTurnstileToken } from '@/lib/captcha'
import { getClientIp } from '@/lib/security/client-ip'
import { checkRateLimit, rateLimitEnvInt } from '@/lib/security/rate-limit'
import { getPayloadClient } from '@/lib/payload'

const CONTACT_LIMIT = rateLimitEnvInt('RATE_LIMIT_CONTACT_MAX', 8)
const CONTACT_WINDOW_MS = rateLimitEnvInt('RATE_LIMIT_CONTACT_WINDOW_MS', 15 * 60 * 1000)

const contactSchema = z.object({
  firstName: z.string().min(1).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(40).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(5).max(5000),
  turnstileToken: z.string().min(1),
})

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    const rate = checkRateLimit(`contact:${ip}`, CONTACT_LIMIT, CONTACT_WINDOW_MS)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 },
      )
    }

    const body = await request.json()
    const data = contactSchema.parse(body)
    const remoteIp = ip === 'unknown' ? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() : ip

    const captchaValid = await verifyTurnstileToken(data.turnstileToken, remoteIp)
    if (!captchaValid) {
      return NextResponse.json({ error: 'Security check failed. Please try again.' }, { status: 400 })
    }

    const payload = await getPayloadClient()

    await payload.create({
      collection: 'contact-submissions',
      overrideAccess: true,
      data: {
        firstName: data.firstName,
        email: data.email,
        phone: data.phone || '',
        subject: data.subject || 'Website enquiry',
        message: data.message,
        status: 'new',
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
    }
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Unable to process request' }, { status: 500 })
  }
}
