export function StubPage({ title, code, blurb }: { title: string; code: string; blurb: string }) {
  return (
    <div className="relative px-4 py-8 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative">
        <div className="mb-4 flex items-baseline gap-3 border-b border-border/50 pb-2">
          <span className="font-mono text-[10px] tracking-widest text-gold">◢ {code}</span>
          <h1 className="font-display text-base uppercase tracking-[0.3em] text-accent text-glow-soft">
            {title}
          </h1>
        </div>
        <div className="holo-panel corner-brackets scanline relative p-10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent">
            ◢ Module Online ◣
          </p>
          <h2 className="mt-3 font-display text-2xl uppercase tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-mono text-xs text-muted-foreground">
            {blurb}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-success">
            <span className="pulse-dot text-success" /> Awaiting operator input
          </div>
        </div>
      </div>
    </div>
  );
}
