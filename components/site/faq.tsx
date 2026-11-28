'use client'

import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { FAQS } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './primitives'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <div id="faq-title">
            <SectionHeading
              eyebrow="FAQ"
              title="Straight answers."
              lead="We'd rather be clear about what exists and what doesn't."
            />
          </div>
        </Reveal>
        <div className="border-t border-ink/20">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="border-b border-ink/20">
                <h3>
                  <button
                    type="button"
                    id={`${baseId}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-lg font-medium tracking-tight"
                  >
                    {item.q}
                    <Plus
                      aria-hidden
                      className={cn(
                        'size-5 shrink-0 transition-transform',
                        isOpen && 'rotate-45',
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={`${baseId}-a-${i}`}
                  role="region"
                  aria-labelledby={`${baseId}-q-${i}`}
                  hidden={!isOpen}
                  className="pb-6 pr-10"
                >
                  <p className="text-pretty leading-relaxed text-mute">{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
