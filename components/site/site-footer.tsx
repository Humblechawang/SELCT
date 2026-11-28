import { NAV_LINKS } from '@/lib/content'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-paper/15 bg-ink pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 text-paper">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo tone="white" className="w-28 md:w-36" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute-dark">
            SELCT is in development and not yet available. This site is a
            pre-launch concept; the demo uses sample content only.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-sm text-mute-dark transition-colors hover:text-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#early-access"
                className="inline-flex min-h-11 items-center text-sm text-signal"
              >
                Follow development
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-x mt-10 border-t border-paper/15 pt-6 text-xs text-mute-dark">
        © {new Date().getFullYear()} SELCT. All rights reserved.
      </div>
    </footer>
  )
}
