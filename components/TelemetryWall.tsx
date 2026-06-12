import { useEffect, useState } from "react";

function Sparkline({ color, seed }: { color: string; seed: number }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPhase((p) => p + 1), 800);
    return () => clearInterval(id);
  }, []);

  const points = Array.from({ length: 40 }, (_, i) => {
    const x = (i / 39) * 100;
    const y =
      50 +
      Math.sin((i + phase + seed) * 0.4) * 14 +
      Math.cos((i + phase) * 0.18 + seed) * 8 +
      (Math.sin(i * 0.07 + seed) * 6);
    return `${x},${Math.max(8, Math.min(92, y))}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-16 w-full">
      <defs>
        <linearGradient id={`fill-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.55" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={`0,100 ${points} 100,100`}
        fill={`url(#fill-${seed})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="0.8"
        style={{ filter: `drop-shadow(0 0 3px ${color})` }}
      />
    </svg>
  );
}

const channels = [
  { name: "S-Band Downlink", value: "98.4%", color: "oklch(0.78 0.16 195)", seed: 1 },
  { name: "X-Band Telemetry", value: "94.1%", color: "oklch(0.72 0.18 230)", seed: 2 },
  { name: "Ka Uplink", value: "87.6%", color: "oklch(0.82 0.16 85)", seed: 3 },
  { name: "Ground Mesh", value: "99.0%", color: "oklch(0.72 0.18 155)", seed: 4 },
  { name: "Inter-Sat Link", value: "76.2%", color: "oklch(0.65 0.24 25)", seed: 5 },
  { name: "Cmd & Control", value: "100%", color: "oklch(0.78 0.16 195)", seed: 6 },
];

export function TelemetryWall() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {channels.map((c) => (
        <div key={c.name} className="holo-panel corner-brackets relative p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {c.name}
            </span>
            <span
              className="font-display text-sm font-bold tracking-widest"
              style={{ color: c.color, textShadow: `0 0 10px ${c.color}` }}
            >
              {c.value}
            </span>
          </div>
          <Sparkline color={c.color} seed={c.seed} />
        </div>
      ))}
    </div>
  );
}
