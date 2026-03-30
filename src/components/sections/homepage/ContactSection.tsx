import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const links = [
  { label: 'Email', href: 'mailto:rgmitchell@gmail.com', text: 'rgmitchell@gmail.com' },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yourprofile',
    text: 'linkedin.com/in/yourprofile',
  },
  { label: 'GitHub', href: 'https://github.com/yourgithub', text: 'github.com/yourgithub' },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative z-[1] overflow-hidden bg-hive-navy px-8 py-24 lg:px-16">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,160,32,0.06)_0%,transparent_60%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1200px]">
        <header className="reveal mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal">
            <span className="h-px w-6 bg-hive-teal" />
            004 — Contact
          </div>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold uppercase leading-tight tracking-[0.04em]">
            Ready to Deploy
            <br />
            <span className="text-hive-gold">Something Real?</span>
          </h2>
          <div className="mt-6 h-0.5 w-[60px] bg-gradient-to-r from-hive-gold to-transparent" />
        </header>

        <div className="grid grid-cols-1 gap-24 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="reveal mb-10 text-[15px] leading-relaxed text-hive-muted">
              Selectively available for advisory work, technical leadership consulting, and
              conversations with organizations serious about AI infrastructure — not just AI adoption.
              If you&apos;re building something that matters, let&apos;s talk.
            </p>
            <div className="reveal reveal-delay-1 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group grid grid-cols-[80px_1fr] items-center gap-4 border-b border-white/[0.06] py-4 text-sm text-hive-muted transition-all hover:pl-2 hover:text-hive-gold"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-hive-dim transition-colors group-hover:text-hive-gold2">
                    {l.label}
                  </span>
                  <span>{l.text}</span>
                </a>
              ))}
            </div>
          </div>

          <form
            className="reveal reveal-delay-2 flex flex-col gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" autoComplete="name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="rgmitchell@gmail.com"
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="What are you building?" />
            </div>
            <Button asChild className="self-start">
              <a href="mailto:rgmitchell@gmail.com">Initiate Contact</a>
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
