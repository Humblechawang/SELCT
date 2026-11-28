import { NextResponse } from 'next/server'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(request: Request) {
  let email = ''
  try {
    const body = (await request.json()) as { email?: unknown }
    email = typeof body.email === 'string' ? body.email.trim() : ''
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const webhook = process.env.EARLY_ACCESS_WEBHOOK_URL
  if (!webhook) {
    return NextResponse.json(
      { ok: false, error: 'not_configured' },
      { status: 501 },
    )
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, source: 'selct-site' }),
    })
    if (!res.ok) throw new Error('upstream')
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: 'failed' }, { status: 502 })
  }
}
