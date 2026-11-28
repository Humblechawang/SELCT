'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { WORKFLOW_STEPS } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './primitives'

export function Workflow() {
  const [index, setIndex] = useState(0)
  const step = WORKFLOW_STEPS[index]
  const last = WORKFLOW_STEPS.length - 1

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-title"
      className="section-pad border-y border-line bg-paper-2/60"
    >
      <div className="container-x">
        <Reveal>
          <div id="workflow-title">
            <SectionHeading
              eyebrow="A day in the workflow"
              title="From scattered to continued."
              lead="A fictional example of how SELCT is meant to fit into real work. Step through it."
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-10">
          <ol aria-label="Workflow steps" className="grid grid-cols-4 gap-2 lg:grid-cols-1">
            {WORKFLOW_STEPS.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={i === index ? 'step' : undefined}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  className={cn(
                    'flex min-h-14 w-full items-center gap-3 rounded-2xl border px-3 text-left transition-colors lg:px-4',
                    i === index
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-white hover:border-ink/50',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs',
                      i === index ? 'text-signal' : 'text-mute',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="hidden text-sm font-medium lg:inline">
                    {s.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div
            aria-live="polite"
            className="rounded-3xl border border-line bg-white p-6 md:p-9"
          >
            <p className="eyebrow text-mute">
              Step {index + 1} of {WORKFLOW_STEPS.length}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              {step.title}
            </h3>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-mute">
              {step.body}
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {step.visual.map((v, i) => (
                <li
                  key={v}
                  className={cn(
                    'rounded-lg border px-3.5 py-2 text-sm',
                    index === 1 || (index === 3 && i === 0)
                      ? 'border-ink bg-signal/60'
                      : 'border-line bg-paper',
                  )}
                >
                  {v}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex gap-3">
              <button
                type="button"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/25 px-5 text-sm font-medium hover:border-ink disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(last, i + 1))}
                disabled={index === last}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper hover:bg-ink-2 disabled:pointer-events-none disabled:opacity-40"
              >
                Next
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
