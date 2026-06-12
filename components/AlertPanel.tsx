import { ShieldAlert, Zap, CheckCircle2, Radio } from "lucide-react";

const alerts = [
  { icon: ShieldAlert, color: "text-destructive", t: "00:00:42", msg: "CRITICAL — L2 product generation failed on Orbit #48211" },
  { icon: Zap, color: "text-gold", t: "00:02:18", msg: "WARN — Antenna AZ drift detected at Svalbard GS-11" },
  { icon: CheckCircle2, color: "text-success", t: "00:05:03", msg: "RECOVERY — WF-2812 re-routed via GS-04 · NOMINAL" },
  { icon: Radio, color: "text-accent", t: "00:08:55", msg: "SYS — CARTOSAT-3 ground contact acquired (LOS T-12m)" },
  { icon: ShieldAlert, color: "text-destructive", t: "00:12:30", msg: "CRITICAL — Checksum drift band-3 RESOURCESAT-2A" },
];

export function AlertPanel() {
  return (
    <div className="holo-panel corner-brackets relative">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <h3 className="font-display text-sm uppercase tracking-[0.25em] text-accent text-glow-soft">
          ◢ Mission Alert Feed
        </h3>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-destructive">
          <span className="pulse-dot text-destructive" /> Live
        </span>
      </div>
      <ul className="divide-y divide-border/40">
        {alerts.map((a, i) => (
          <li key={i} className="flex items-start gap-3 px-4 py-3 animate-rise" style={{ animationDelay: `${i * 80}ms` }}>
            <a.icon className={`mt-0.5 h-4 w-4 shrink-0 ${a.color}`} />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs text-foreground/90">{a.msg}</p>
            </div>
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
              T+{a.t}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
