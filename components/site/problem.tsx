import { PROBLEM_POINTS } from '@/lib/content'
import { Reveal, SectionHeading } from './primitives'

export function Problem() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="section-pad border-y border-line bg-paper-2/60"
    >
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <div id="problem-title">
            <SectionHeading
              eyebrow="The problem"
              title="Every handoff starts from zero."
              lead="Work rarely lives in one tool. Each time it moves, the content comes along but the context stays behind."
            />
          </div>
        </Reveal>

        <ol className="flex flex-col">
          {PROBLEM_POINTS.map((point, i) => (
            <li key={point.title}>
              <Reveal delay={i * 0.08}>
                <div className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/20 py-7 md:grid-cols-[4.5rem_1fr]">
                  <span className="font-mono text-sm text-mute">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-pretty leading-relaxed text-mute">
                      {point.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
