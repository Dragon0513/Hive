import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Brain, Megaphone, Microscope, Palette, Satellite, TrendingUp } from 'lucide-react'

/** View-box space: hub at (290, 290), spokes & nodes derived from 60° steps clockwise from top. */
const VB = 580
const CX = 290
const CY = 290
const HUB_VERTEX_R = 118
/** Spokes meet the hub at its vertices (pointy-top hex). */
const SPOKE_INNER_R = HUB_VERTEX_R
const SPOKE_OUTER_R = 246
const OUTER_HEX_R = 268

function degToRad(deg: number) {
  return (deg * Math.PI) / 180
}

function polarXY(r: number, angleDeg: number) {
  const rad = degToRad(angleDeg)
  return {
    x: CX + r * Math.cos(rad),
    y: CY + r * Math.sin(rad),
  }
}

const orbitEngines: Array<{
  angleDeg: number
  stroke: string
  fill: string
  Icon: LucideIcon
  iconColor: string
  label: ReactNode
}> = [
  {
    angleDeg: -90,
    stroke: 'rgba(0,212,255,0.6)',
    fill: 'rgba(0,212,255,0.08)',
    Icon: Microscope,
    iconColor: '#00d4ff',
    label: (
      <>
        Deep Research &amp;
        <br />
        Coding Partner
      </>
    ),
  },
  {
    angleDeg: -30,
    stroke: 'rgba(240,160,32,0.6)',
    fill: 'rgba(240,160,32,0.08)',
    Icon: TrendingUp,
    iconColor: '#f0a020',
    label: (
      <>
        Real-Time Market
        <br />
        Analyzer
      </>
    ),
  },
  {
    angleDeg: 30,
    stroke: 'rgba(168,85,247,0.6)',
    fill: 'rgba(168,85,247,0.08)',
    Icon: Satellite,
    iconColor: '#a855f7',
    label: (
      <>
        Productivity
        <br />
        Bot
      </>
    ),
  },
  {
    angleDeg: 90,
    stroke: 'rgba(34,197,94,0.6)',
    fill: 'rgba(34,197,94,0.08)',
    Icon: Palette,
    iconColor: '#22c55e',
    label: (
      <>
        Multimodal
        <br />
        Creative Engine
      </>
    ),
  },
  {
    angleDeg: 150,
    stroke: 'rgba(239,68,68,0.6)',
    fill: 'rgba(239,68,68,0.08)',
    Icon: Megaphone,
    iconColor: '#ef4444',
    label: (
      <>
        Real-Time Social
        <br />
        Analyzer
      </>
    ),
  },
  {
    angleDeg: 210,
    stroke: 'rgba(240,160,32,0.6)',
    fill: 'rgba(240,160,32,0.08)',
    Icon: Brain,
    iconColor: '#f0a020',
    label: (
      <>
        Conversational
        <br />
        Reasoning Engine
      </>
    ),
  },
]

const outerHexPoints = orbitEngines
  .map(({ angleDeg }) => {
    const { x, y } = polarXY(OUTER_HEX_R, angleDeg)
    return `${x},${y}`
  })
  .join(' ')

const hubHexPoints = orbitEngines
  .map(({ angleDeg }) => {
    const { x, y } = polarXY(HUB_VERTEX_R, angleDeg)
    return `${x},${y}`
  })
  .join(' ')

export function HeroSection() {
  return (
    <div className="relative z-[1]">
      <div className="mx-auto grid min-h-screen max-w-[1300px] grid-cols-1 items-center gap-16 px-8 pb-16 pt-24 lg:grid-cols-2 lg:gap-16 lg:px-16">
        <div className="relative z-[1] max-lg:text-center">
          <div className="reveal mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal max-lg:justify-center">
            <span className="h-px w-6 bg-hive-teal" />
            AI Infrastructure Research Lab
          </div>
          <h1 className="reveal reveal-delay-1 font-display text-[clamp(3rem,5vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[0.04em]">
            <span className="block text-[0.55em] font-light tracking-[0.2em] text-hive-muted">
              The
            </span>
            <span className="block text-hive-gold drop-shadow-[0_0_40px_rgba(240,160,32,0.4)]">
              HIVE
            </span>
          </h1>
          <div className="reveal reveal-delay-2 mt-2 font-display text-[clamp(1.1rem,2vw,1.6rem)] font-semibold uppercase tracking-[0.06em] text-hive-muted">
            One Operator. <em className="not-italic text-hive-gold">Five Engines.</em> Zero Wasted
            Potential.
          </div>
          <p className="reveal reveal-delay-2 mx-auto mt-8 max-w-[480px] text-[15px] leading-relaxed text-hive-muted max-lg:mx-auto lg:mx-0">
            A private AI infrastructure lab designing, building, and battle-testing multi-agent
            systems — from orchestration architecture to security-first deployments — before
            they&apos;re ready for the world.
          </p>
          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap gap-4 max-lg:justify-center">
            <a
              href="#projects"
              className="inline-flex clip-chamfer bg-hive-gold px-8 py-3.5 font-display text-sm font-bold uppercase tracking-[0.12em] text-hive-navy transition-all hover:bg-[#ffc040] hover:shadow-[0_0_30px_rgba(240,160,32,0.5)]"
            >
              View Case Studies
            </a>
            <a
              href="#contact"
              className="inline-flex clip-chamfer border border-hive-gold/40 bg-transparent px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-hive-gold transition-all hover:border-hive-gold hover:bg-[rgba(240,160,32,0.15)]"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="reveal reveal-delay-1 relative mx-auto w-full max-w-[min(100%,420px)] lg:max-w-[580px]">
          <div className="relative aspect-square w-full">
            <svg
              className="pointer-events-none absolute inset-0 size-full"
              viewBox={`0 0 ${VB} ${VB}`}
              fill="none"
              aria-hidden
            >
              <polygon
                points={outerHexPoints}
                stroke="rgba(240,160,32,0.14)"
                strokeWidth="1"
                strokeDasharray="5 10"
                fill="none"
              />
              <polygon
                points={hubHexPoints}
                fill="rgba(10,22,42,0.92)"
                stroke="rgba(240,160,32,0.45)"
                strokeWidth="1.5"
              />
              {orbitEngines.map(({ angleDeg }) => {
                const a = polarXY(SPOKE_INNER_R, angleDeg)
                const b = polarXY(SPOKE_OUTER_R, angleDeg)
                return (
                  <line
                    key={`spoke-${angleDeg}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="rgba(240,160,32,0.32)"
                    strokeWidth="1"
                    strokeDasharray="4 7"
                  />
                )
              })}
            </svg>

            <div className="pointer-events-none absolute inset-[12%] z-[1] flex items-center justify-center">
              <div className="relative flex size-[min(58%,220px)] items-center justify-center lg:size-[min(52%,300px)]">
                <img
                  src="/1000028390.png"
                  alt="The Hive Operator"
                  className="clip-hex-photo relative z-[2] h-full max-h-[260px] w-full max-w-[200px] border-2 border-hive-gold/50 object-cover object-top shadow-[0_0_40px_rgba(10,74,138,0.35)] lg:max-h-[360px] lg:max-w-[280px]"
                  onError={(e) => {
                    const t = e.currentTarget
                    t.style.display = 'none'
                    const fb = t.nextElementSibling as HTMLElement
                    if (fb) fb.style.display = 'flex'
                  }}
                />
                <div
                  className="clip-hex-photo relative z-[2] hidden h-[260px] w-[200px] items-center justify-center border-2 border-hive-gold/50 bg-[rgba(10,22,42,0.98)] font-display text-xl font-bold uppercase leading-tight tracking-[0.08em] text-hive-gold shadow-[inset_0_0_40px_rgba(240,160,32,0.08)] lg:h-[320px] lg:w-[260px] lg:text-3xl"
                  aria-hidden
                >
                  THE
                  <br />
                  HIVE
                </div>
              </div>
            </div>

            {orbitEngines.map((engine) => {
              const { Icon, angleDeg } = engine
              const node = polarXY(SPOKE_OUTER_R, angleDeg)
              const leftPct = (node.x / VB) * 100
              const topPct = (node.y / VB) * 100
              return (
                <div
                  key={angleDeg}
                  className="pointer-events-auto absolute z-[2] flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1.5 transition-transform hover:scale-[1.1]"
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                >
                  <div className="relative flex h-[68px] w-[60px] items-center justify-center">
                    <svg
                      viewBox="0 0 60 68"
                      fill="none"
                      className="pointer-events-none absolute size-full"
                      aria-hidden
                    >
                      <polygon
                        points="30,2 58,17 58,51 30,66 2,51 2,17"
                        stroke={engine.stroke}
                        strokeWidth="1.5"
                        fill={engine.fill}
                      />
                    </svg>
                    <Icon
                      className="relative z-[1] size-5"
                      strokeWidth={2}
                      aria-hidden
                      style={{ color: engine.iconColor }}
                    />
                  </div>
                  <div className="pointer-events-none max-w-[86px] text-center font-mono text-[7px] uppercase leading-snug tracking-[0.07em] text-hive-muted sm:max-w-[92px] sm:text-[8px] sm:tracking-[0.08em]">
                    {engine.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
