import { useEffect, useState } from "react";

type Status = "ok" | "active" | "fail" | "pending";

const stages: { label: string; sub: string; status: Status }[] = [
  { label: "Satellite Pass", sub: "RESOURCESAT-2A · 04:12:33Z", status: "ok" },
  { label: "Ingestion", sub: "12.4 TB · CRC verified", status: "ok" },
  { label: "Validation", sub: "Metadata · checksum", status: "ok" },
  { label: "L0 Processing", sub: "Raw frame decode", status: "active" },
  { label: "L1 Processing", sub: "Radiometric correction", status: "pending" },
  { label: "L2 Product Generation", sub: "Geo-referenced output", status: "fail" },
];

const color = (s: Status) =>
  s === "ok"
    ? "oklch(0.72 0.18 155)"
    : s === "active"
    ? "oklch(0.78 0.16 195)"
    : s === "fail"
    ? "oklch(0.65 0.24 25)"
    : "oklch(0.55 0.05 230)";

export function WorkflowPipeline() {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPulse((p) => p + 1), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-2">
      {stages.map((stage, i) => {
        const c = color(stage.status);
        return (
          <div key={stage.label}>
            <div
              className="holo-panel corner-brackets relative flex items-center gap-4 px-4 py-3"
              style={{ borderColor: `${c}` }}
            >
              {/* glowing node */}
              <div
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-sm border"
                style={{
                  borderColor: c,
                  color: c,
                  background: `radial-gradient(circle, ${c}33, transparent 70%)`,
                }}
              >
                <div
                  className="h-3 w-3 rounded-full animate-node-pulse"
                  style={{ background: c, color: c }}
                />
                <span className="absolute -top-2 -left-2 font-mono text-[9px] text-accent/80">
                  N{(i + 1).toString().padStart(2, "0")}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-sm uppercase tracking-[0.18em] text-foreground">
                    {stage.label}
                  </h4>
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: c }}
                  >
                    ● {stage.status === "active" ? "RUNNING" : stage.status === "ok" ? "NOMINAL" : stage.status === "fail" ? "FAULT" : "QUEUED"}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground">{stage.sub}</p>

                {/* data flow bar */}
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary/60">
                  <div
                    className="h-full"
                    style={{
                      width: stage.status === "ok" ? "100%" : stage.status === "active" ? "62%" : stage.status === "fail" ? "38%" : "10%",
                      background: `linear-gradient(90deg, transparent, ${c})`,
                      boxShadow: `0 0 12px ${c}`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* connector */}
            {i < stages.length - 1 && (
              <div className="relative ml-[34px] h-6">
                <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-accent/70 to-primary/30" />
                <div
                  key={pulse}
                  className="absolute -left-[3px] h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_oklch(0.78_0.16_195)]"
                  style={{ animation: "dataFlow 1.4s ease-in", top: "0%" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
