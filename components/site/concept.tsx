import { ConceptDemo } from './demo/concept-demo'
import { Reveal, SectionHeading, Tag } from './primitives'

export function Concept() {
  return (
    <section
      id="concept"
      aria-labelledby="concept-title"
      className="section-pad border-y border-line bg-paper-2/60"
    >
      <div className="container-x">
        <Reveal>
          <div id="concept-title" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Interactive concept"
              title="Select it. Then decide what happens."
              lead="This is a simulation of the Quick Action we're designing. Select a line or the table, then try Copy, Create and Package."
            />
            <div>
              <Tag tone="signal">Simulation · sample content only</Tag>
            </div>
          </div>
        </Reveal>
        <div className="mt-10 md:mt-14">
          <ConceptDemo />
        </div>
      </div>
    </section>
  )
}
