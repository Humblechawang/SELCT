'use client'

import { useId, useState } from 'react'
import { Reveal } from './primitives'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string }

export function EarlyAccess() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const emailId = useId()
  const hintId = useId()
  const messageId = useId()

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/early-access', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = (await res.json()) as { ok: boolean; error?: string }
      if (data.ok) {
        setStatus({ kind: 'success' })
      } else if (data.error === 'invalid') {
        setStatus({ kind: 'error', message: 'Please enter a valid email address.' })
      } else if (data.error === 'not_configured') {
        setStatus({
          kind: 'error',
          message:
            'Sign-up isn’t switched on for this preview yet, so your email was not saved. Please check back soon.',
        })
      } else {
        setStatus({
          kind: 'error',
          message: 'Something went wrong on our side. Please try again in a moment.',
        })
      }
    } catch {
      setStatus({
        kind: 'error',
        message: 'We couldn’t reach the server. Check your connection and try again.',
      })
    }
  }

  const hasError = status.kind === 'error'

  return (
    <section
      id="early-access"
      aria-labelledby="early-access-title"
      className="on-dark section-pad relative overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-5 text-signal">Follow development</p>
            <h2
              id="early-access-title"
              className="display text-balance text-[clamp(2.2rem,6vw,4.4rem)]"
            >
              Be there when it&apos;s ready.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-mute-dark">
              Leave your email and we&apos;ll share progress as SELCT takes
              shape. No launch date is promised, and you can opt out any time.
            </p>

            {status.kind === 'success' ? (
              <p
                role="status"
                className="mx-auto mt-10 max-w-md rounded-2xl bg-signal px-6 py-5 font-medium text-ink"
              >
                Thanks. You&apos;re on the list. We&apos;ll be in touch when
                there&apos;s something real to show.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <div className="flex-1 text-left">
                  <label htmlFor={emailId} className="sr-only">
                    Email address
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    aria-invalid={hasError}
                    aria-describedby={`${hintId}${hasError ? ` ${messageId}` : ''}`}
                    className="min-h-14 w-full rounded-full border border-paper/30 bg-paper/5 px-6 text-base text-paper placeholder:text-mute-dark focus-visible:border-signal"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status.kind === 'sending'}
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-signal px-7 text-base font-medium text-ink transition hover:brightness-95 disabled:opacity-60"
                >
                  {status.kind === 'sending' ? 'Sending…' : 'Keep me posted'}
                </button>
              </form>
            )}

            <p id={hintId} className="mt-4 text-sm text-mute-dark">
              We&apos;ll only use your email to share SELCT updates.
            </p>
            {hasError && (
              <p
                id={messageId}
                role="alert"
                className="mx-auto mt-4 max-w-md text-sm text-signal"
              >
                {status.message}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
