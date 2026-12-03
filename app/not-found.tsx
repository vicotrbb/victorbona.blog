import type { Metadata } from 'next'
import { CurrentPath } from './components/CurrentPath'
import { ContactCommand } from './components/ContactCommand'
import { GlyphPlate } from './components/Glyph'

export const metadata: Metadata = {
  title: '404',
  robots: { index: false },
}

export default function NotFound() {
  const hint = 'ml-3 text-[var(--dim)]'
  const command =
    'text-[var(--text)] underline-offset-4 decoration-1 hover:underline'

  return (
    <section className="font-mono">
      <h1 className="[overflow-wrap:anywhere] text-base font-normal leading-relaxed text-[var(--text)] sm:text-lg">
        <span className="text-[var(--warn)]">panic:</span> route not found: <CurrentPath />
      </h1>
      <p className="mt-2 text-sm text-[var(--dim)]">off the edge of the survey. the site is back that way.</p>
      <GlyphPlate scene="lost" className="mt-8" />
      <ol className="mt-8 space-y-3 border-l border-[var(--line)] pl-5 text-sm">
        <li>
          <a href="/" className={command}>
            <span aria-hidden="true">$ </span>cd /
          </a>
          <span className={hint}># home</span>
        </li>
        <li>
          <a href="/blog" className={command}>
            <span aria-hidden="true">$ </span>cd /blog
          </a>
          <span className={hint}># writing</span>
        </li>
        <li className="text-[var(--dim)]">
          <kbd className="text-[var(--text)]">:</kbd> opens the terminal
        </li>
      </ol>
      <p className="mt-10 text-sm">
        <ContactCommand variant="inline" />
      </p>
    </section>
  )
}
