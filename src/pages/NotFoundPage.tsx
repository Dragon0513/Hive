import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="relative z-[1] flex min-h-[70vh] flex-col items-center justify-center px-8 pt-24 pb-16 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal">404</p>
      <h1 className="mt-4 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold uppercase tracking-[0.06em] text-hive-text">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-hive-muted">
        This route does not exist. Head back to the lab.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex clip-chamfer border border-hive-gold/40 bg-transparent px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-hive-gold transition-all hover:border-hive-gold hover:bg-[rgba(240,160,32,0.15)]"
      >
        Return home
      </Link>
    </main>
  )
}
