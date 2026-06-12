import { AlertTriangle, RotateCw, Power, Workflow, Crosshair } from "lucide-react";

const failures = [
  {
    id: "WF-2841",
    mission: "L2 Product Generation · CARTOSAT-3",
    station: "Shadnagar GS-02",
    orbit: "Orbit #48211",
    time: "T-00:04:12",
    error: "GeoRef tile mismatch · ETM payload offset 0x4F2A",
    operator: "Maj. R. Bhatia",
    severity: "CRITICAL",
  },
  {
    id: "WF-2839",
    mission: "L1 Radiometric · RESOURCESAT-2A",
    station: "Antarctica GS-07",
    orbit: "Orbit #19883",
    time: "T-00:11:47",
    error: "Checksum drift on band-3 swath",
    operator: "Lt. A. Menon",
    severity: "MAJOR",
  },
  {
    id: "WF-2836",
    mission: "Ingestion · OCEANSAT-3",
    station: "Svalbard GS-11",
    orbit: "Orbit #07412",
    time: "T-00:22:05",
    error: "Downlink window truncated by 4.2s",
    operator: "Capt. S. Iyer",
    severity: "WARN",
  },
];

const sevColor = (s: string) =>
  s === "CRITICAL" ? "text-destructive" : s === "MAJOR" ? "text-gold" : "text-accent";

export function RecoveryConsole() {
  return (
    <div className="space-y-4">
      {failures.map((f) => (
        <div key={f.id} className="holo-panel corner-brackets scanline relative p-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <AlertTriangle className={`h-5 w-5 ${sevColor(f.severity)} animate-flicker`} />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-destructive shadow-[0_0_10px_oklch(0.65_0.24_25)]" />
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <h4 className="font-display text-sm uppercase tracking-[0.2em] text-foreground">
                    {f.id} · {f.mission}
                  </h4>
                  <span className={`font-mono text-[10px] tracking-widest ${sevColor(f.severity)}`}>
                    [{f.severity}]
                  </span>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {f.station} · {f.orbit} · failure {f.time}
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
              OPERATOR · {f.operator}
            </span>
          </div>

          <div className="grid gap-3 py-3 md:grid-cols-[1fr_auto]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Diagnostic
              </div>
              <p className="font-mono text-sm text-foreground/90">
                <span className="text-destructive">»</span> {f.error}
              </p>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Recommended Recovery
              </div>
              <p className="font-mono text-xs text-accent text-glow-soft">
                ↻ Restart from checkpoint <span className="text-gold">L0→L1</span> · reassign to node{" "}
                <span className="text-gold">GS-02-B</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
              <button className="btn-command flex items-center gap-2 justify-center">
                <Power className="h-3 w-3" /> Initiate Recovery
              </button>
              <button className="btn-command flex items-center gap-2 justify-center" data-variant="gold">
                <Workflow className="h-3 w-3" /> Reassign Node
              </button>
              <button className="btn-command flex items-center gap-2 justify-center">
                <RotateCw className="h-3 w-3" /> Restart Checkpoint
              </button>
              <button className="btn-command flex items-center gap-2 justify-center" data-variant="alert">
                <Crosshair className="h-3 w-3" /> Abort Process
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
