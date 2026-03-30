import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const projects = [
  {
    num: '// 001',
    type: 'Agent Infrastructure',
    title: 'Digital Assistant POC — Hive Core',
    body: 'Architected the foundational multi-model assistant layer powering The Hive. Designed a context-aware routing system delegating tasks across specialized AI engines based on capability threshold, cost, and latency constraints — establishing the baseline for all subsequent infrastructure.',
    tags: ['Multi-Model Routing', 'Claude API', 'Orchestration', 'Context Management'],
    delay: '',
  },
  {
    num: '// 002',
    type: 'Security Architecture',
    title: 'Agentic Security Audit Framework',
    body: 'Led a structured threat model and security audit of the Hive assistant stack — covering prompt injection vectors, data exfiltration risks, and privilege escalation specific to agentic AI. Produced a hardened access control model and a repeatable audit protocol for future AI integrations.',
    tags: ['Threat Modeling', 'Prompt Defense', 'Access Control', 'Audit Protocol'],
    delay: 'reveal-delay-1',
  },
  {
    num: '// 003',
    type: 'Browser Automation',
    title: 'AI Browser Automation Pipeline',
    body: 'Built a production-grade POC for AI-driven browser automation with safety-first architecture: human-in-the-loop confirmation gates for sensitive actions, injection defense against malicious page content, and structured session logging for full auditability. Handoff-ready module design.',
    tags: ['Claude in Chrome', 'Safety Gates', 'Observability', 'Agent Guardrails'],
    delay: '',
  },
  {
    num: '// 004',
    type: 'Developer Tooling',
    title: 'AI Infrastructure Portfolio Platform',
    body: 'Architected and documented a Next.js static portfolio system as a contained developer handoff task — defining the scaffold, deployment target, component boundaries, and markdown-driven content architecture. Structured to evaluate developer capability without exposing internal systems.',
    tags: ['Next.js', 'DigitalOcean', 'Handoff Design', 'Static Deploy'],
    delay: 'reveal-delay-1',
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-[1] bg-hive-navy px-8 py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="reveal mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal">
            <span className="h-px w-6 bg-hive-teal" />
            002 — Case Studies
          </div>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold uppercase leading-tight tracking-[0.04em]">
            Built Inside
            <br />
            <span className="text-hive-gold">The Hive.</span>
          </h2>
          <div className="mt-6 h-0.5 w-[60px] bg-gradient-to-r from-hive-gold to-transparent" />
        </header>

        <div className="grid grid-cols-1 gap-px bg-hive-gold/10 md:grid-cols-2">
          {projects.map((p) => (
            <Card
              key={p.num}
              className={`reveal group relative border-0 bg-hive-navy p-10 after:absolute after:left-0 after:top-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-hive-gold after:to-[#1a6fd4] after:transition-transform after:duration-300 hover:bg-hive-navy2 hover:after:scale-x-100 ${p.delay}`}
            >
              <CardHeader className="p-0">
                <div className="mb-4 font-mono text-[11px] tracking-[0.1em] text-hive-dim">{p.num}</div>
                <div className="mb-4 inline-block clip-chamfer-sm border border-hive-gold/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-hive-gold">
                  {p.type}
                </div>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent className="mt-4 p-0">
                <CardDescription className="mb-6 text-[14px] leading-relaxed">
                  {p.body}
                </CardDescription>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/[0.07] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-hive-dim transition-colors group-hover:border-hive-gold/20 group-hover:text-hive-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
