import type { LucideIcon } from 'lucide-react'
import { Brain, Bolt, Camera, Microscope, Satellite, TrendingUp } from 'lucide-react'

const engines: Array<{
  Icon: LucideIcon
  border: string
  iconColor: string
  name: string
  desc: string
}> = [
  {
    Icon: Microscope,
    border: 'rgba(0,212,255,0.3)',
    iconColor: '#00d4ff',
    name: 'Deep Research & Coding',
    desc: 'Advanced research synthesis and technical implementation across complex codebases',
  },
  {
    Icon: Brain,
    border: 'rgba(240,160,32,0.3)',
    iconColor: '#f0a020',
    name: 'Conversational Reasoning',
    desc: 'Multi-turn reasoning, planning, and strategic analysis with contextual memory',
  },
  {
    Icon: TrendingUp,
    border: 'rgba(240,160,32,0.3)',
    iconColor: '#f0a020',
    name: 'Real-Time Market Analyzer',
    desc: 'Live data synthesis, signal detection, and market intelligence at machine speed',
  },
  {
    Icon: Camera,
    border: 'rgba(34,197,94,0.3)',
    iconColor: '#22c55e',
    name: 'Multimodal Creative Engine',
    desc: 'Visual, audio, and generative content workflows with brand-consistent output',
  },
  {
    Icon: Bolt,
    border: 'rgba(239,68,68,0.3)',
    iconColor: '#ef4444',
    name: 'Real-Time Social Analyzer',
    desc: 'Social signal monitoring, sentiment analysis, and trend detection pipelines',
  },
  {
    Icon: Satellite,
    border: 'rgba(168,85,247,0.3)',
    iconColor: '#a855f7',
    name: 'Custom Productivity Bot',
    desc: 'Personal automation, task orchestration, and workflow integration layer',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative z-[1] bg-hive-navy2 px-8 py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="reveal mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal">
            <span className="h-px w-6 bg-hive-teal" />
            001 — About
          </div>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold uppercase leading-tight tracking-[0.04em]">
            One Operator.
            <br />
            <span className="text-hive-gold">Infinite Leverage.</span>
          </h2>
          <div className="mt-6 h-0.5 w-[60px] bg-gradient-to-r from-hive-gold to-transparent" />
        </header>

        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-start">
          <div className="reveal space-y-5 text-[15px] leading-relaxed text-hive-muted">
            <p>
              The Hive is a <strong className="font-semibold text-hive-text">private AI infrastructure lab</strong>{' '}
              — a controlled environment where multi-agent systems are designed, stress-tested, and
              refined before organizational deployment. It&apos;s not a product. It&apos;s a proving
              ground.
            </p>
            <p>
              The work here sits at the intersection of{' '}
              <strong className="font-semibold text-hive-text">multi-model orchestration</strong>,
              security-first agentic architecture, browser automation with production guardrails, and
              the developer-facing infrastructure that makes AI systems legible to the teams who
              depend on them.
            </p>
            <p>
              The core philosophy:{' '}
              <strong className="font-semibold text-hive-text">
                AI adoption isn&apos;t blocked by model capability
              </strong>{' '}
              — it&apos;s blocked by infrastructure maturity and organizational trust. The Hive closes
              that gap, one engine at a time.
            </p>
            <div className="relative mt-8 border border-hive-gold/25 bg-hive-gold/5 p-6">
              <span className="absolute -top-2.5 left-4 bg-hive-navy2 px-2 font-mono text-[9px] uppercase tracking-[0.15em] text-hive-gold">
                Operator Philosophy
              </span>
              <p className="text-[13px] italic leading-relaxed text-hive-muted">
                &quot;The future isn&apos;t one AI doing everything. It&apos;s one operator knowing exactly
                which engine to deploy, when to deploy it, and how to ensure it operates within
                sanctioned boundaries.&quot;
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-1 flex flex-col">
            {engines.map((e) => (
              <div
                key={e.name}
                className="group flex cursor-default items-center gap-4 border-b border-white/[0.04] border-l-[3px] border-l-hive-dim py-4 pl-5 transition-all hover:border-l-hive-gold hover:bg-hive-gold/5"
              >
                <div
                  className="flex size-11 shrink-0 items-center justify-center clip-hex-icon border border-hive-dim bg-hive-navy3 text-lg transition-all group-hover:border-hive-gold group-hover:shadow-[0_0_16px_rgba(240,160,32,0.25)]"
                  style={{ borderColor: e.border }}
                >
                  <e.Icon
                    className="relative z-[1] size-5"
                    strokeWidth={2}
                    aria-hidden
                    style={{ color: e.iconColor }}
                  />
                </div>
                <div>
                  <div className="mb-1 font-display text-[15px] font-bold uppercase tracking-[0.06em] text-hive-text">
                    {e.name}
                  </div>
                  <div className="text-xs leading-snug text-hive-muted">{e.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
