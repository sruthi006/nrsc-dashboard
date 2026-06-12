import { createFileRoute } from "@tanstack/react-router";
import { TelemetryWall } from "@/components/TelemetryWall";

export const Route = createFileRoute("/telemetry")({
  component: () => (
    <div className="relative px-4 py-8 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative">
        <div className="mb-4 flex items-baseline gap-3 border-b border-border/50 pb-2">
          <span className="font-mono text-[10px] tracking-widest text-gold">◢ TL-06</span>
          <h1 className="font-display text-base uppercase tracking-[0.3em] text-accent text-glow-soft">
            Telemetry Wall
          </h1>
        </div>
        <TelemetryWall />
      </div>
    </div>
  ),
});
