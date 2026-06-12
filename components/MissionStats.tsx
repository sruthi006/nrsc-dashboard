import { useEffect, useRef, useState } from "react";

export function Counter({
  value,
  suffix = "",
  decimals = 0,
  duration = 1400,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) {
  const [n, setN] = useState(0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const step = (ts: number) => {
      if (start.current === null) start.current = ts;
      const p = Math.min((ts - start.current) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span className="font-display tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function StatTile({
  label,
  value,
  suffix,
  decimals,
  hint,
  tone = "accent",
}: {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  hint?: string;
  tone?: "accent" | "gold" | "success" | "alert" | "primary";
}) {
  const toneClass = {
    accent: "text-accent",
    gold: "text-gold",
    success: "text-success",
    alert: "text-destructive",
    primary: "text-primary",
  }[tone];

  return (
    <div className="holo-panel corner-brackets relative px-4 py-3">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span className={`pulse-dot ${toneClass}`} />
      </div>
      <div className={`mt-2 text-3xl font-bold tracking-tight text-glow-soft ${toneClass}`}>
        <Counter value={value} suffix={suffix} decimals={decimals} />
      </div>
      {hint && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
