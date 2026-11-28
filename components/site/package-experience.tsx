'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import { PACKAGE_HANDOFFS, PACKAGE_SECTIONS } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './primitives'

gsap.registerPlugin(ScrollTrigger)

const SCATTER = [
  { x: -180, y: -70, r: -9 },
  { x: 160, y: -110, r: 7 },
  { x: -120, y: 40, r: 5 },
  { x: 200, y: 60, r: -6 },
  { x: -210, y: 120, r: 8 },
  { x: 130, y: 150, r: -4 },
]

export function PackageExperience() {
  const card = useRef<HTMLDivElement>(null)
  const rows = useRef<(HTMLLIElement | null)[]>([])
  const [handoff, setHandoff] = useState(PACKAGE_HANDOFFS[0].id)
  const baseId = useId()

  useLayoutEffect(() => {
    const cardEl = card.current
    if (!cardEl) return
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const els = rows.current.filter(Boolean) as HTMLLIElement[]
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardEl,
          start: 'top 85%',
          end: 'top 35%',
          scrub: 0.6,
        },
      })
      els.forEach((el, i) => {
        const s = SCATTER[i % SCATTER.length]
        tl.from(
          el,
          {
            x: s.x,
            y: s.y,
            rotation: s.r,
            autoAlpha: 0,
            ease: 'power2.out',
            duration: 1,
          },
          i * 0.08,
        )
      })
      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    })

    return () => mm.revert()
  }, [])

  const active = PACKAGE_HANDOFFS.find((h) => h.id === handoff)!
  const activeSections = PACKAGE_SECTIONS.filter((s) =>
    active.sections.includes(s.id),
  )

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = PACKAGE_HANDOFFS.length - 1
    let next = index
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else return
    e.preventDefault()
    setHandoff(PACKAGE_HANDOFFS[next].id)
    document.getElementById(`${baseId}-tab-${PACKAGE_HANDOFFS[next].id}`)?.focus()
  }

  return (
    <section
      id="package"
      aria-labelledby="package-title"
      className="on-dark section-pad relative overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="container-x relative">
        <Reveal>
          <div id="package-title">
            <SectionHeading
              tone="dark"
              eyebrow="The package"
              title="Not just what you copied. Everything around it."
              lead="A package is our idea for carrying the whole picture: the project background, goals, decisions, progress, open questions and next actions, ready to hand over."
            />
          </div>
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div
            ref={card}
            className="rounded-3xl border border-paper/15 bg-ink-2 p-5 md:p-7"
          >
            <div className="flex items-center justify-between border-b border-paper/15 pb-4">
              <p className="font-semibold tracking-tight">Research report</p>
              <span className="eyebrow rounded-full bg-signal px-3 py-1 text-ink">
                Package
              </span>
            </div>
            <ul className="mt-2 divide-y divide-paper/10">
              {PACKAGE_SECTIONS.map((s, i) => (
                <li
                  key={s.id}
                  ref={(el) => {
                    rows.current[i] = el
                  }}
                  className="grid grid-cols-[2rem_1fr] gap-3 py-3.5"
                >
                  <span className="font-mono text-xs text-signal">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="mt-0.5 text-sm leading-snug text-mute-dark">
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-mute-dark">
              Illustrative package with sample content.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-mute-dark">Where could it go?</p>
            <div
              role="tablist"
              aria-label="Package destinations"
              aria-orientation="vertical"
              className="flex flex-col gap-2"
            >
              {PACKAGE_HANDOFFS.map((h, i) => (
                <button
                  key={h.id}
                  id={`${baseId}-tab-${h.id}`}
                  role="tab"
                  type="button"
                  aria-selected={handoff === h.id}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={handoff === h.id ? 0 : -1}
                  onClick={() => setHandoff(h.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    'min-h-14 rounded-2xl border px-5 text-left text-base font-medium transition-colors',
                    handoff === h.id
                      ? 'border-signal bg-signal text-ink'
                      : 'border-paper/20 hover:border-paper/50',
                  )}
                >
                  {h.label}
                </button>
              ))}
            </div>

            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${handoff}`}
              tabIndex={0}
              className="mt-5 rounded-2xl border border-paper/15 p-5 md:p-6"
            >
              <p className="text-pretty leading-relaxed text-mute-dark">
                {active.summary}
              </p>
              <p className="eyebrow mt-5 text-paper">
                Sections included ({activeSections.length} of{' '}
                {PACKAGE_SECTIONS.length})
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {activeSections.map((s) => (
                  <li
                    key={s.id}
                    className="rounded-full border border-paper/25 px-3 py-1.5 text-sm"
                  >
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
