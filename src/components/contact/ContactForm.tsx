'use client'

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { useRef, useState } from 'react'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm({ siteKey }: { siteKey: string }) {
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<TurnstileInstance>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState('submitting')
    setError('')

    if (!turnstileToken) {
      setState('error')
      setError('Please complete the security check before sending.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())

    if (payload.website) {
      setState('error')
      setError('Unable to send message.')
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: payload.firstName,
          email: payload.email,
          phone: payload.phone,
          subject: payload.subject,
          message: payload.message,
          turnstileToken,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Unable to send message')
      }

      setState('success')
      setTurnstileToken('')
      turnstileRef.current?.reset()
      event.currentTarget.reset()
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Something went wrong')
      turnstileRef.current?.reset()
      setTurnstileToken('')
    }
  }

  return (
    <div className="relative overflow-hidden bg-paper p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
      <div
        className="service-orb pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bloom/15 blur-2xl"
        aria-hidden
      />

      <form onSubmit={onSubmit} className="relative">
        <p className="label-tag text-charcoal">Send a message</p>
        <h2 className="mt-3 font-display text-2xl font-bold text-charcoal-dark sm:text-3xl">Tell us how we can help</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          Share as much detail as you like. We read every message and will respond as soon as we can.
        </p>

        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
                Name *
              </span>
              <input
                name="firstName"
                required
                autoComplete="name"
                className="w-full border border-charcoal/15 bg-cream/40 px-4 py-3 text-charcoal-dark outline-none transition focus:border-bloom focus:bg-paper"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
                Email *
              </span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="w-full border border-charcoal/15 bg-cream/40 px-4 py-3 text-charcoal-dark outline-none transition focus:border-bloom focus:bg-paper"
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
                Phone
              </span>
              <input
                name="phone"
                autoComplete="tel"
                className="w-full border border-charcoal/15 bg-cream/40 px-4 py-3 text-charcoal-dark outline-none transition focus:border-bloom focus:bg-paper"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
                Subject
              </span>
              <input
                name="subject"
                className="w-full border border-charcoal/15 bg-cream/40 px-4 py-3 text-charcoal-dark outline-none transition focus:border-bloom focus:bg-paper"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
              Message *
            </span>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full resize-none border border-charcoal/15 bg-cream/40 px-4 py-3 text-charcoal-dark outline-none transition focus:border-bloom focus:bg-paper"
            />
          </label>

          {siteKey ? (
            <div className="border border-charcoal/10 bg-cream/30 px-4 py-4">
              <p className="mb-3 font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/50">
                Security check
              </p>
              <Turnstile
                ref={turnstileRef}
                siteKey={siteKey}
                onSuccess={setTurnstileToken}
                onExpire={() => setTurnstileToken('')}
                onError={() => setTurnstileToken('')}
                options={{ theme: 'light' }}
              />
            </div>
          ) : (
            <p className="text-sm text-bloom">
              Security check is not configured. Please set Turnstile keys in the environment.
            </p>
          )}

          <button
            type="submit"
            disabled={state === 'submitting' || !siteKey}
            className="inline-flex w-full items-center justify-center gap-2 bg-bloom px-8 py-4 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light disabled:opacity-60 sm:w-auto"
          >
            {state === 'submitting' ? 'Sending…' : 'Send message'}
            <span aria-hidden>→</span>
          </button>

          {state === 'success' && (
            <p className="border-l-4 border-growth bg-growth/10 px-4 py-3 font-ui text-sm text-charcoal-dark">
              Thank you — your message has been received. We will be in touch soon.
            </p>
          )}
          {state === 'error' && (
            <p className="border-l-4 border-bloom bg-bloom/10 px-4 py-3 font-ui text-sm text-charcoal-dark">{error}</p>
          )}
        </div>
      </form>
    </div>
  )
}
