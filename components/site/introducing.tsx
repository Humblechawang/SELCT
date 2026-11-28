import { FilePlus2, Layers, Copy } from 'lucide-react'
import { PILLARS } from '@/lib/content'
import { Continuity } from './continuity'
import { Reveal, SectionHeading } from './primitives'

const ICONS = { Copy, Create: FilePlus2, Package: Layers } as const

export function Introducing() {
  return (
    <section
      id="introducing"
      aria-labelledby="introducing-title"
      className="section-pad"
    >
      <div className="container-x">
        <Reveal>
          <div id="introducing-title">
            <SectionHeading
              eyebrow="Introducing SELCT"
              title="Move the work. Keep the thread."
              lead="SELCT is a tool we're building to sit between the apps you already use. Select something, then choose what should happen to it."
            />
          </div>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <Continuity />
          <p className="mt-4 text-sm text-mute">
            Illustration of the idea: content changes tools, the context rail
            underneath stays put.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const Icon = ICONS[pillar.name]
            return (
              <li key={pillar.name}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 md:p-7">
                    <span className="inline-flex size-11 items-center justify-center rounded-full bg-ink text-paper">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                      {pillar.name}
                    </h3>
                    <p className="mt-2 font-medium">{pillar.line}</p>
                    <p className="mt-3 text-pretty leading-relaxed text-mute">
                      {pillar.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
