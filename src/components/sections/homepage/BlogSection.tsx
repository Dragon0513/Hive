const posts = [
  {
    num: '// 01',
    title: 'The Multi-Model Routing Decision No One Talks About',
    excerpt:
      "When you orchestrate GPT-4, Claude, and Gemini simultaneously, the problem isn't capability — it's routing logic, cost governance, and what happens when models disagree on the same task.",
    cat: 'Architecture',
    delay: '',
  },
  {
    num: '// 02',
    title: 'Prompt Injection Is the New SQL Injection',
    excerpt:
      'A primer on the threat surface most AI teams are ignoring: how malicious environment content hijacks agents, and what a layered defense looks like in a real production deployment.',
    cat: 'Security',
    delay: 'reveal-delay-1',
  },
  {
    num: '// 03',
    title: 'The Developer Is Now the Integration Layer',
    excerpt:
      'AI didn\'t eliminate the developer role — it transformed it. What it means to "write software" when the primary skill is knowing what to delegate, what to constrain, and what to audit.',
    cat: 'Leadership',
    delay: 'reveal-delay-2',
  },
  {
    num: '// 04',
    title: "Human-in-the-Loop Is Not a Feature. It's Architecture.",
    excerpt:
      'How to design AI systems where human oversight is structurally guaranteed — not bolted on — and why this distinction will define which organizations actually trust their deployments.',
    cat: 'Systems',
    delay: '',
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="relative z-[1] bg-hive-navy2 px-8 py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="reveal mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-hive-teal">
            <span className="h-px w-6 bg-hive-teal" />
            003 — Writing
          </div>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold uppercase leading-tight tracking-[0.04em]">
            Intelligence
            <br />
            <span className="text-hive-gold">Dispatches.</span>
          </h2>
          <div className="mt-6 h-0.5 w-[60px] bg-gradient-to-r from-hive-gold to-transparent" />
        </header>

        <div className="flex flex-col">
          {posts.map((post) => (
            <article
              key={post.num}
              className={`reveal grid cursor-pointer grid-cols-1 gap-4 border-b border-white/[0.06] py-8 transition-all hover:pl-4 md:grid-cols-[120px_1fr_140px] md:items-start md:gap-8 ${post.delay}`}
            >
              <div className="pt-1 font-mono text-[11px] tracking-[0.1em] text-hive-dim">
                {post.num}
                <br />
                <span className="text-[9px] text-hive-gold">COMING SOON</span>
              </div>
              <div>
                <h3 className="mb-2 font-display text-xl font-bold uppercase leading-tight tracking-[0.04em] text-hive-text transition-colors hover:text-hive-gold lg:text-2xl">
                  {post.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-hive-muted">{post.excerpt}</p>
              </div>
              <div className="flex flex-row items-center gap-2 md:flex-col md:items-end">
                <span className="whitespace-nowrap border border-hive-teal/20 px-2 py-1 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-hive-teal">
                  {post.cat}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-hive-dim">
                  Draft
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
