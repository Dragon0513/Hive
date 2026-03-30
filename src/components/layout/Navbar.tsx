import { Link } from 'react-router-dom'

const links = [
  { to: '/#about', label: 'About' },
  { to: '/#projects', label: 'Case Studies' },
  { to: '/#blog', label: 'Writing' },
  { to: '/#contact', label: 'Contact' },
]

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-[100] border-b border-hive-gold/20 bg-hive-navy/95 px-8 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3 outline-none">
          <div className="size-8 shrink-0">
            <svg viewBox="0 0 32 36" fill="none" className="size-full" aria-hidden>
              <polygon
                points="16,1 31,9 31,27 16,35 1,27 1,9"
                stroke="rgba(240,160,32,0.7)"
                strokeWidth="1.5"
                fill="rgba(240,160,32,0.08)"
              />
              <polygon
                points="16,6 27,12 27,24 16,30 5,24 5,12"
                stroke="rgba(0,212,255,0.4)"
                strokeWidth="0.5"
                fill="none"
              />
            </svg>
          </div>
          <div>
            <div className="font-display text-xl font-bold tracking-[0.08em] text-hive-text">
              THE <span className="text-hive-gold">HIVE</span>
            </div>
            <span className="-mt-0.5 block font-mono text-[9px] uppercase tracking-[0.15em] text-hive-muted">
              Autonomous AI Systems
            </span>
          </div>
        </Link>
        <div className="flex gap-10 max-md:gap-5">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="group relative text-[13px] font-medium uppercase tracking-[0.1em] text-hive-muted transition-colors hover:text-hive-gold"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-hive-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
