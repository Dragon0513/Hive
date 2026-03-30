import { Fragment } from 'react'

const stats = [
  { n: '6', l: 'AI Engines Deployed' },
  { n: '4+', l: 'Models Orchestrated' },
  { n: '100%', l: 'Security-First Design' },
  { n: '0', l: 'Wasted Potential' },
]

export function StatsBar() {
  return (
    <div className="relative z-[1] border-y border-hive-gold/15 bg-gradient-to-r from-hive-navy2 via-hive-blue/15 to-hive-navy2 px-8 py-6 lg:px-16">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-around gap-8 md:flex-nowrap md:gap-0">
        {stats.map((s, i) => (
          <Fragment key={s.l}>
            {i > 0 ? (
              <div
                className="hidden h-10 w-px shrink-0 bg-hive-gold/20 md:block"
                aria-hidden
              />
            ) : null}
            <div className="min-w-[120px] text-center">
              <span className="block font-display text-4xl font-bold leading-none text-hive-gold">
                {s.n}
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-hive-muted">
                {s.l}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
