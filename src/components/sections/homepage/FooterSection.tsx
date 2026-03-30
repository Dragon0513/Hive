export function FooterSection() {
  return (
    <footer className="relative z-[1] border-t border-hive-gold/15 bg-hive-navy2 px-8 py-8 lg:px-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div className="font-display text-base font-bold tracking-[0.1em] text-hive-text">
          THE <span className="text-hive-gold">HIVE</span> · Autonomous AI Systems
        </div>
        <div className="font-mono text-[10px] leading-relaxed tracking-[0.08em] text-hive-dim md:text-right">
          All case studies are internal R&amp;D · No proprietary information disclosed
          <br />
          Digital Assistant POC · Built in The Hive
        </div>
      </div>
    </footer>
  )
}
