import { Concept } from '@/components/site/concept'
import { Difference } from '@/components/site/difference'
import { EarlyAccess } from '@/components/site/early-access'
import { Faq } from '@/components/site/faq'
import { Hero } from '@/components/site/hero'
import { Introducing } from '@/components/site/introducing'
import { PackageExperience } from '@/components/site/package-experience'
import { Problem } from '@/components/site/problem'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { Workflow } from '@/components/site/workflow'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <Introducing />
        <Concept />
        <PackageExperience />
        <Difference />
        <Workflow />
        <Faq />
        <EarlyAccess />
      </main>
      <SiteFooter />
    </>
  )
}
