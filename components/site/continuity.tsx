'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'
import { CONTEXT_TAGS, CONTINUITY_STOPS } from '@/lib/content'

gsap.registerPlugin(ScrollTrigger)

function MiniContent({ id }: { id: (typeof CONTINUITY_STOPS)[number]['id'] }) {
  if (id === 'notes') {
    return (
      <div className="space-y-1.5" aria-hidden>
        {[90, 70, 80, 50].map((w, i) => (
          <div
            key={i}
            className="h-1.5 rounded-full bg-ink/15"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    )
  }
  if (id === 'chat') {
    return (
      <div className="space-y-1.5" aria-hidden>
        <div className="h-3 w-4/5 rounded-md bg-ink/10" />
        <div className="ml-auto h-3 w-3/5 rounded-md bg-ink/80" />
        <div className="h-3 w-2/3 rounded-md bg-ink/10" />
      </div>
    )
  }
  return (
    <div className="grid grid-cols-3 gap-1" aria-hidden>
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className={i < 3 ? 'h-2.5 rounded-sm bg-ink/80' : 'h-2.5 rounded-sm bg-ink/10'}
        />
      ))}
    </div>
  )
}

export function Continuity() {
  const root = useRef<HTMLDivElement>(null)
  const token = useRef<HTMLDivElement>(null)
  const stops = useRef<(HTMLDivElement | null)[]>([])

  useLayoutEffect(() => {
    const rootEl = root.current
    const tokenEl = token.current
    if (!rootEl || !tokenEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const els = stops.current.filter(Boolean) as HTMLDivElement[]
      const center = (el: HTMLElement) => {
        const r = el.getBoundingClientRect()
        const base = rootEl.getBoundingClientRect()
        return {
          x: r.left - base.left + r.width / 2,
          y: r.top - base.top + r.height * 0.62,
        }
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: rootEl,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(
        tokenEl,
        { x: () => center(els[0]).x, y: () => center(els[0]).y, autoAlpha: 0 },
        { x: () => center(els[0]).x, y: () => center(els[0]).y, autoAlpha: 1, duration: 0.15 },
      )
        .to(tokenEl, { x: () => center(els[1]).x, y: () => center(els[1]).y, duration: 1 })
        .to(tokenEl, { x: () => center(els[2]).x, y: () => center(els[2]).y, duration: 1 })

      els.forEach((el, i) => {
        tl.to(
          el,
          { backgroundColor: '#eef9c2', duration: 0.2, ease: 'power1.out' },
          i === 0 ? 0.05 : 0.15 + i * 1,
        )
      })

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <div
      ref={root}
      role="img"
      aria-label="Illustration: a piece of content moves from notes to an AI chat to a spreadsheet, while the goal, decision and status stay fixed on a rail underneath."
      className="relative overflow-x-clip rounded-3xl border border-line bg-white p-4 shadow-[0_1px_0_rgb(11_11_12/0.04)] md:p-8"
    >
      <div className="grid grid-cols-3 gap-2 md:gap-6">
        {CONTINUITY_STOPS.map((stop, i) => (
          <div
            key={stop.id}
            ref={(el) => {
              stops.current[i] = el
            }}
            className="flex min-h-36 flex-col justify-between gap-6 rounded-xl border border-line bg-white p-2.5 md:min-h-44 md:p-4"
          >
            <div>
              <p className="eyebrow text-[0.62rem] text-ink md:text-[0.72rem]">
                {stop.label}
              </p>
              <p className="mt-1 hidden text-xs text-mute md:block">
                {stop.caption}
              </p>
            </div>
            <MiniContent id={stop.id} />
          </div>
        ))}
      </div>

      <div
        ref={token}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-md bg-ink px-2 py-1.5 font-mono text-[0.6rem] text-paper shadow-lg md:px-3 md:text-xs"
      >
        Findings table
      </div>

      <div className="mt-8 md:mt-10">
        <div className="relative h-px bg-ink/15">
          <div className="absolute inset-x-0 -top-px h-[3px] rounded-full bg-signal" />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-1 text-mute">Context rail</span>
          {CONTEXT_TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-signal px-3 py-1 text-xs font-medium text-ink"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
