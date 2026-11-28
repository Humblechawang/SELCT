import { DIFFERENCES } from '@/lib/content'
import { Reveal, SectionHeading } from './primitives'

export function Difference() {
  return (
    <section
      id="difference"
      aria-labelledby="difference-title"
      className="section-pad"
    >
      <div className="container-x">
        <Reveal>
          <div id="difference-title">
            <SectionHeading
              eyebrow="Why it's different"
              title="More than copy and paste."
              lead="Here is what we're designing for. These are goals for the product we're building, not features you can use today."
            />
          </div>
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {DIFFERENCES.map((d, i) => (
            <li key={d.title} className="bg-paper">
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col gap-3 p-6 md:p-9">
                  <span className="font-mono text-xs text-mute">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {d.title}
                  </h3>
                  <p className="text-pretty leading-relaxed text-mute">
                    {d.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
