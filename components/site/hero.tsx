import { ArrowDown } from 'lucide-react'
import { HeroVisual } from './hero-visual'
import { SiteButton, Tag } from './primitives'

const LEGEND = ['Where it starts', 'SELCT carries it', 'Where it lands'] as const

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-[calc(var(--header-h)+env(safe-area-inset-top)+1.75rem)] pb-14 sm:pt-[calc(var(--header-h)+env(safe-area-inset-top)+2.5rem)] md:pb-20 lg:pt-[calc(var(--header-h)+3.5rem)]"
    >
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="container-x relative grid items-center gap-8 md:gap-12 lg:grid-cols-[minmax(0,5.2fr)_minmax(0,6.8fr)] lg:gap-4">
        <div className="relative z-10">
          <Tag>Pre-launch · In development</Tag>
          <h1
            id="hero-title"
            className="display mt-6 text-[clamp(2.35rem,10.6vw,4.4rem)] lg:text-[clamp(2.4rem,3.45vw,4.2rem)]"
          >
            <span className="block">Stop moving content.</span>
            <span className="block">
              Start moving{' '}
              <span className="relative inline-block">
                <span className="relative z-10">context.</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.28em] bg-signal"
                />
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-[1.05rem] leading-relaxed text-mute md:max-w-lg md:text-xl">
            Your work moves between tools. SELCT is being built to help the
            important context move with it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <SiteButton href="#concept" className="w-full sm:w-auto">
              Explore the interactive concept
              <ArrowDown className="size-4" aria-hidden />
            </SiteButton>
            <SiteButton
              href="#early-access"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Follow development
            </SiteButton>
          </div>
          <p className="mt-5 text-sm text-mute">
            SELCT is not available yet. This site is a concept preview.
          </p>
        </div>

        <div className="relative lg:-mr-[4vw]">
          <HeroVisual />
          <ol
            aria-hidden
            className="eyebrow mx-auto mt-5 hidden max-w-[46rem] grid-cols-[35fr_30fr_35fr] text-mute md:grid"
          >
            {LEGEND.map((item, i) => (
              <li key={item} className="flex items-center justify-center gap-2">
                <span className="text-ink">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
