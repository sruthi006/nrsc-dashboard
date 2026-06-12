import { useEffect, useState } from "react";

export function TopHud() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const utc = now.toISOString().split("T")[1].split(".")[0];
  const date = now.toISOString().split("T")[0];

  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest">
          <span className="flex items-center gap-2 text-success">
            <span className="pulse-dot text-success" /> SYSTEMS NOMINAL
          </span>
          <span className="hidden text-muted-foreground sm:inline">DEFCON · IV</span>
          <span className="hidden text-accent md:inline">CONTACT WINDOW · 00:04:11</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest">
          <span className="text-muted-foreground">{date}</span>
          <span className="text-accent text-glow-soft">{utc} <span className="text-muted-foreground">UTC</span></span>
          <span className="hidden rounded-sm border border-gold/40 px-2 py-0.5 text-gold sm:inline">
            FREQ · 8.025 GHz
          </span>
        </div>
      </div>
    </header>
  );
}
