'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

const DURATION = 9
const TIMES = [0, 0.08, 0.3, 0.5, 0.58, 0.78, 0.9, 0.96, 1]
const PULSE_TIMES = [0, 0.3, 0.5, 0.62, 1]

const SELECTED = [0, 1, 1, 0, 0, 0, 0, 0, 0]
const TRAVELLER_OPACITY = [0, 1, 1, 0, 0, 1, 0, 0, 0]
const TRAVELLER_SCALE = [0.96, 1, 1, 0.35, 0.35, 1, 1, 1, 1]
const LANDED = [0, 0, 0, 0, 0, 0, 1, 1, 0]
const PLACEHOLDER = [1, 1, 1, 1, 1, 1, 0, 0, 1]

const HEAD = ['Source', 'Finding', 'Confidence'] as const
const ROWS = [
  ['Interviews', 'Re-explained', 'High'],
  ['Survey draft', 'Format lost', 'Medium'],
  ['Desk research', 'Tools split', 'Medium'],
] as const

type Geometry = {
  left: number
  top: number
  width: number
  toLogo: { x: number; y: number }
  toEnd: { x: number; y: number }
}

function useGeometry(
  scene: RefObject<HTMLDivElement | null>,
  from: RefObject<HTMLDivElement | null>,
  to: RefObject<HTMLDivElement | null>,
  logo: RefObject<HTMLDivElement | null>,
) {
  const [geometry, setGeometry] = useState<Geometry | null>(null)

  useLayoutEffect(() => {
    const sceneEl = scene.current
    const fromEl = from.current
    const toEl = to.current
    const logoEl = logo.current
    if (!sceneEl || !fromEl || !toEl || !logoEl) return

    const centre = (r: DOMRect) => ({
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
    })

    const measure = () => {
      const s = sceneEl.getBoundingClientRect()
      const f = fromEl.getBoundingClientRect()
      if (f.width === 0) {
        setGeometry(null)
        return
      }
      const fc = centre(f)
      const lc = centre(logoEl.getBoundingClientRect())
      const tc = centre(toEl.getBoundingClientRect())
      setGeometry({
        left: f.left - s.left,
        top: f.top - s.top,
        width: f.width,
        toLogo: { x: lc.x - fc.x, y: lc.y - fc.y },
        toEnd: { x: tc.x - fc.x, y: tc.y - fc.y },
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(sceneEl)
    return () => observer.disconnect()
  }, [scene, from, to, logo])

  return geometry
}

function Fade({
  values,
  rest,
  reduced,
  className,
  children,
}: {
  values: number[]
  rest: number
  reduced: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: reduced ? rest : values }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: DURATION, times: TIMES, ease: 'easeInOut', repeat: Infinity }
      }
    >
      {children}
    </motion.div>
  )
}

function MiniTable({ compact, raised }: { compact: boolean; raised?: boolean }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[0.7em] border border-ink/15 bg-white',
        compact ? 'text-[0.78em]' : 'text-[0.68em]',
        raised && 'shadow-[0_1.2em_2.2em_-1em_rgba(11,11,12,0.55)] ring-2 ring-ink',
      )}
    >
      <table className="w-full table-fixed border-collapse text-left leading-none">
        <colgroup>
          <col style={{ width: '34%' }} />
          <col style={{ width: '33%' }} />
          <col style={{ width: '33%' }} />
        </colgroup>
        <thead>
          <tr className="bg-ink/[0.05]">
            {HEAD.map((label) => (
              <th
                key={label}
                scope="col"
                className="truncate px-[0.9em] py-[0.95em] font-semibold text-ink"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([source, finding, level]) => (
            <tr key={source}>
              <td className="truncate border-t border-ink/10 px-[0.9em] py-[0.95em] font-medium text-ink">
                {source}
              </td>
              <td className="truncate border-t border-ink/10 px-[0.9em] py-[0.95em] text-ink/80">
                {finding}
              </td>
              <td className="truncate border-t border-ink/10 px-[0.9em] py-[0.95em] text-ink/80">
                {level}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function WindowCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative z-10 flex flex-col overflow-hidden rounded-[1em] border border-ink/10 bg-white shadow-[0_1.2em_2.4em_-1.6em_rgba(11,11,12,0.35)]">
      <div className="flex h-[2.6em] shrink-0 items-center justify-between border-b border-line px-[1em]">
        <span className="flex gap-[0.4em]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[0.5em] rounded-full bg-ink/15" />
          ))}
        </span>
        <span className="font-mono text-[0.7em] font-medium uppercase tracking-[0.14em] text-mute">
          {label}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-[0.8em] p-[1em]">{children}</div>
    </div>
  )
}

function Line({ width }: { width: string }) {
  return <span className="block h-[0.5em] rounded-full bg-ink/10" style={{ width }} />
}

function Traveller({
  geometry,
  compact,
}: {
  geometry: Geometry
  compact: boolean
}) {
  const { toLogo, toEnd } = geometry
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute z-30 will-change-transform"
      style={{ left: geometry.left, top: geometry.top, width: geometry.width }}
      initial={false}
      animate={{
        x: [0, 0, 0, toLogo.x, toLogo.x, toEnd.x, toEnd.x, toEnd.x, toEnd.x],
        y: [0, 0, 0, toLogo.y, toLogo.y, toEnd.y, toEnd.y, toEnd.y, toEnd.y],
        opacity: TRAVELLER_OPACITY,
        scale: TRAVELLER_SCALE,
      }}
      transition={{
        duration: DURATION,
        times: TIMES,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
    >
      <MiniTable compact={compact} raised />
    </motion.div>
  )
}

function Scene({ reduced }: { reduced: boolean }) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const fromRef = useRef<HTMLDivElement>(null)
  const toRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const geometry = useGeometry(sceneRef, fromRef, toRef, logoRef)

  const [compact, setCompact] = useState(true)
  useLayoutEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const update = () => setCompact(!query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return (
    <div className="mx-auto max-w-[26rem] [container-type:inline-size] md:max-w-[46rem]">
      <div
        ref={sceneRef}
        className="relative grid grid-cols-1 items-stretch [font-size:3.7cqw] md:grid-cols-[35fr_30fr_35fr] md:[font-size:2.1cqw]"
      >
        <WindowCard label="Assistant">
          <div className="ml-auto w-fit max-w-full rounded-[0.9em] bg-ink px-[0.9em] py-[0.55em] text-[0.78em] text-white">
            Compare our research sources
          </div>
          <div className="flex items-center gap-[0.6em]">
            <span className="flex size-[1.7em] shrink-0 items-center justify-center rounded-full bg-ink">
              <span className="size-[0.5em] rounded-full bg-signal" />
            </span>
            <p className="text-[0.78em] text-ink">Here is the comparison:</p>
          </div>
          <div ref={fromRef} className="relative mt-[0.8em]">
            <MiniTable compact={compact} />
            <Fade
              values={SELECTED}
              rest={1}
              reduced={reduced}
              className="pointer-events-none absolute -inset-[0.35em] rounded-[0.95em] border-2 border-ink"
            >
              <span className="absolute -top-[0.95em] right-[0.8em] flex items-center gap-[0.45em] rounded-full bg-ink px-[0.8em] py-[0.3em] font-mono text-[0.6em] font-medium uppercase tracking-[0.12em] text-white">
                <span className="size-[0.7em] rounded-full bg-signal" />
                Selected
              </span>
            </Fade>
          </div>
          <div className="mt-auto flex items-center justify-between rounded-full bg-ink/[0.06] py-[0.5em] pl-[1em] pr-[0.5em] text-[0.75em] text-mute">
            Ask anything
            <span className="size-[1.4em] rounded-full bg-ink" />
          </div>
        </WindowCard>

        <div
          ref={logoRef}
          className="relative z-20 flex items-center justify-center py-[1.9em] md:py-0"
        >
          <span
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-[0.2em] -translate-x-1/2 bg-signal md:inset-x-0 md:inset-y-auto md:left-auto md:top-1/2 md:h-[0.2em] md:w-auto md:translate-x-0 md:-translate-y-1/2"
          />
          <div className="relative w-[58%] md:w-[88%]">
            <motion.div
              aria-hidden
              className="absolute -inset-[14%] rounded-full bg-signal/50 blur-2xl"
              animate={
                reduced ? { opacity: 0.4 } : { opacity: [0.28, 0.28, 0.85, 0.28, 0.28] }
              }
              transition={{ duration: DURATION, times: PULSE_TIMES, repeat: Infinity }}
            />
            <motion.div
              className="relative rounded-[1em] bg-paper/80 px-[0.6em] py-[0.4em] backdrop-blur-sm"
              animate={reduced ? undefined : { scale: [1, 1, 1.05, 1, 1] }}
              transition={{ duration: DURATION, times: PULSE_TIMES, repeat: Infinity }}
            >
              <Logo tone="black" priority className="w-full" />
            </motion.div>
          </div>
        </div>

        <WindowCard label="Workspace">
          <div className="space-y-[0.55em]">
            <p className="text-[1em] font-semibold text-ink">Research report</p>
            <Line width="82%" />
            <Line width="60%" />
          </div>
          <div ref={toRef} className="relative mt-[0.8em]">
            <Fade values={LANDED} rest={1} reduced={reduced}>
              <MiniTable compact={compact} />
            </Fade>
            <Fade
              values={PLACEHOLDER}
              rest={0}
              reduced={reduced}
              className="absolute inset-0 flex items-center justify-center rounded-[0.7em] border border-dashed border-ink/25 bg-ink/[0.02]"
            >
              <span className="font-mono text-[0.62em] uppercase tracking-[0.14em] text-mute">
                Table lands here
              </span>
            </Fade>
          </div>
          <div className="h-[1.9em]">
            <Fade
              values={LANDED}
              rest={1}
              reduced={reduced}
              className="flex w-fit items-center gap-[0.5em] rounded-full bg-ink px-[0.9em] py-[0.4em] font-mono text-[0.62em] font-medium uppercase tracking-[0.12em] text-white"
            >
              <span className="size-[0.7em] rounded-full bg-signal" />
              Structure kept
            </Fade>
          </div>
          <div className="mt-auto space-y-[0.55em]">
            <Line width="90%" />
            <Line width="70%" />
            <Line width="46%" />
          </div>
        </WindowCard>

        {!reduced && geometry ? (
          <Traveller geometry={geometry} compact={compact} />
        ) : null}
      </div>
    </div>
  )
}

export function HeroVisual() {
  const reduced = useReducedMotion() ?? false

  return (
    <div
      role="img"
      aria-label="Illustration: a table selected in an AI chat reply passes through the SELCT logo and lands in a workspace with its structure intact."
    >
      <div aria-hidden>
        <Scene reduced={reduced} />
      </div>
    </div>
  )
}
