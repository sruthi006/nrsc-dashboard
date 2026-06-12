import { createFileRoute } from "@tanstack/react-router";
import { HolographicEarth } from "@/components/HolographicEarth";
import { WorkflowPipeline } from "@/components/WorkflowPipeline";
import { RecoveryConsole } from "@/components/RecoveryConsole";
import { TelemetryWall } from "@/components/TelemetryWall";
import { AlertPanel } from "@/components/AlertPanel";
import { StatTile } from "@/components/MissionStats";
import { Activity, Radio, Satellite, Workflow } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NRSC Mission Control · Command Dashboard" },
      { name: "description", content: "Live satellite workflow recovery and telemetry command center." },
      { property: "og:title", content: "NRSC Workflow Recovery Command Center" },
      { property: "og:description", content: "Live satellite workflow recovery and telemetry command center." },
    ],
  }),
  component: MissionDashboard,
});

function SectionTitle({ code, title, sub }: { code: string; title: string; sub?: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-border/50 pb-2">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[10px] tracking-widest text-gold">◢ {code}</span>
        <h2 className="font-display text-base uppercase tracking-[0.3em] text-accent text-glow-soft">
          {title}
        </h2>
      </div>
      {sub && <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{sub}</span>}
    </div>
  );
}

function HoloRing({
  value, label, color,
}: { value: number; label: string; color: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="holo-panel corner-brackets relative grid place-items-center p-4">
      <svg viewBox="0 0 120 120" className="h-32 w-32">
        <circle cx="60" cy="60" r={r} fill="none" stroke="oklch(0.20 0.04 245)" strokeWidth="6" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={c} strokeDashoffset={off}
          strokeLinecap="round" transform="rotate(-90 60 60)"
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: "stroke-dashoffset 1s ease" }}
        />
        <text x="60" y="58" textAnchor="middle" className="fill-foreground font-display text-[20px] font-bold">
          {value}%
        </text>
        <text x="60" y="74" textAnchor="middle" className="fill-muted-foreground font-mono text-[8px] uppercase tracking-widest">
          NOMINAL
        </text>
      </svg>
      <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  );
}

function QueueStream() {
  const queues = [
    { name: "Ingest Q · GS-02", load: 78, color: "oklch(0.78 0.16 195)" },
    { name: "L0 Pipeline · NODE-A", load: 92, color: "oklch(0.82 0.16 85)" },
    { name: "L1 Pipeline · NODE-B", load: 54, color: "oklch(0.72 0.18 230)" },
    { name: "L2 Geo · NODE-C", load: 41, color: "oklch(0.72 0.18 155)" },
    { name: "Archive · COLD-04", load: 18, color: "oklch(0.55 0.10 230)" },
  ];
  return (
    <div className="space-y-3">
      {queues.map((q) => (
        <div key={q.name} className="relative">
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
            <span className="text-muted-foreground">{q.name}</span>
            <span style={{ color: q.color }} className="text-glow-soft">{q.load}% LOAD</span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-sm border border-border/60 bg-secondary/40">
            <div
              className="h-full"
              style={{
                width: `${q.load}%`,
                background: `linear-gradient(90deg, ${q.color}33, ${q.color})`,
                boxShadow: `inset 0 0 12px ${q.color}, 0 0 14px ${q.color}66`,
              }}
            />
            <div
              className="absolute inset-y-0 left-0 w-12 opacity-60"
              style={{
                background: `linear-gradient(90deg, transparent, ${q.color}, transparent)`,
                animation: "dataFlow 2.2s linear infinite",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ManualActions() {
  const rows = [
    { date: "2026-05-31", station: "Shadnagar-02", orbit: "#48211", err: "GeoRef offset", op: "K.Rao", point: "L0→L1", action: "Reassign" },
    { date: "2026-05-31", station: "Antarctica-07", orbit: "#19883", err: "Band-3 drift", op: "A.Menon", point: "L1", action: "Restart" },
    { date: "2026-05-30", station: "Svalbard-11", orbit: "#07412", err: "DL window", op: "S.Iyer", point: "Ingest", action: "Re-uplink" },
    { date: "2026-05-30", station: "Bangalore-04", orbit: "#92044", err: "CRC fail", op: "R.Bhatia", point: "Validation", action: "Recover" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 font-mono text-[11px]">
        <thead>
          <tr className="text-left uppercase tracking-widest text-muted-foreground">
            {["Date","Station","Orbit","Error","Operator","Restart Point","Action"].map((h) => (
              <th key={h} className="border-b border-border/60 px-3 py-2 text-[10px] font-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="text-foreground/90 transition-colors hover:bg-accent/5">
              <td className="border-b border-border/30 px-3 py-2 text-gold">{r.date}</td>
              <td className="border-b border-border/30 px-3 py-2">{r.station}</td>
              <td className="border-b border-border/30 px-3 py-2 text-accent">{r.orbit}</td>
              <td className="border-b border-border/30 px-3 py-2 text-destructive/90">» {r.err}</td>
              <td className="border-b border-border/30 px-3 py-2">{r.op}</td>
              <td className="border-b border-border/30 px-3 py-2 text-accent">{r.point}</td>
              <td className="border-b border-border/30 px-3 py-2">
                <button className="btn-command !px-2 !py-1 !text-[9px]">{r.action}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MissionDashboard() {
  useEffect(() => {
  fetch("http://localhost:8080/test")
    .then((res) => res.text())
    .then((data) => {
      console.log("BACKEND:", data);
    })
    .catch((err) => {
      console.error("Backend Error:", err);
    });
}, []);
  return (
    <div className="relative">
      {/* grid bg overlay */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />

      <div className="relative space-y-10 px-4 py-6 lg:px-8">

        {/* ============ HERO ============ */}
        <section className="relative">
          <div className="holo-panel corner-brackets scanline relative overflow-hidden p-6 lg:p-8">
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-accent text-glow-soft">
                  <span className="pulse-dot text-accent" />
                  Sector IND-01 · Authorized Access
                </div>
                <h1 className="mt-3 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  <span className="block text-glow text-accent">NRSC Workflow</span>
                  <span className="block">Recovery Command</span>
                  <span className="block text-gold text-glow-soft">// Center</span>
                </h1>
                <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Real-time monitoring, fault diagnosis & autonomous recovery for India's
                  national satellite data acquisition network.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <StatTile label="Mission Status"     value={98.7} suffix="%" decimals={1} tone="success" hint="ALL SYSTEMS GO" />
                  <StatTile label="Active Sat Ops"     value={14}             tone="accent"  hint="LEO · MEO · GEO" />
                  <StatTile label="Workflow Health"    value={94.2} suffix="%" decimals={1} tone="primary" hint="ROLLING 24H" />
                  <StatTile label="Recovery Efficiency" value={89.4} suffix="%" decimals={1} tone="gold"  hint="AUTO + MANUAL" />
                  <StatTile label="Ground Stations"    value={11}             tone="accent"  hint="6 PRIMARY · 5 RELAY" />
                  <StatTile label="System Uptime"      value={412}            tone="success" hint="DAYS · 02:14:08" />
                </div>
              </div>
              

              <div className="relative">
                <HolographicEarth />
              </div>
            </div>
          </div>
        </section>

        {/* ============ WORKFLOW + ALERTS ============ */}
        <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionTitle code="WM-02" title="Workflow Pipeline · CARTOSAT-3" sub="ORBIT #48211 · LIVE" />
            <WorkflowPipeline />
          </div>
          <div>
            <SectionTitle code="AL-00" title="Alert Console" sub="REAL-TIME" />
            <AlertPanel />
          </div>
        </section>

        {/* ============ RECOVERY ============ */}
        <section>
          <SectionTitle code="RC-04" title="Failed Job Recovery Center" sub="3 ACTIVE FAULTS" />
          <RecoveryConsole />
        </section>

        {/* ============ QUEUE + ANALYTICS ============ */}
        <section className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <SectionTitle code="QM-05" title="Queue & Node Throughput" sub="STREAMING" />
            <div className="holo-panel corner-brackets relative p-5">
              <QueueStream />
            </div>
          </div>
          <div>
            <SectionTitle code="SA-07" title="Mission Performance" />
            <div className="grid grid-cols-2 gap-3">
              <HoloRing value={94} label="Network Health" color="oklch(0.78 0.16 195)" />
              <HoloRing value={87} label="Node Load" color="oklch(0.82 0.16 85)" />
              <HoloRing value={99} label="Data Integrity" color="oklch(0.72 0.18 155)" />
              <HoloRing value={76} label="Recovery Rate" color="oklch(0.72 0.18 230)" />
            </div>
          </div>
        </section>

        {/* ============ TELEMETRY ============ */}
        <section>
          <SectionTitle code="TL-06" title="Telemetry Wall" sub="6 CHANNELS · LIVE" />
          <TelemetryWall />
        </section>

        {/* ============ MISSION RECOVERY CONSOLE ============ */}
        <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionTitle code="MR-11" title="Mission Recovery Log" sub="MANUAL ACTIONS" />
            <div className="holo-panel corner-brackets relative p-3">
              <ManualActions />
            </div>
          </div>
          <div>
            <SectionTitle code="STG-12" title="Workflow Stages" />
            <div className="holo-panel corner-brackets relative space-y-3 p-5">
              {[
                { icon: Satellite, name: "Acquisition", v: 100 },
                { icon: Radio, name: "Ingestion", v: 92 },
                { icon: Workflow, name: "Processing", v: 68 },
                { icon: Activity, name: "Distribution", v: 44 },
              ].map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <s.icon className="h-4 w-4 text-accent" />
                  <span className="w-28 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {s.name}
                  </span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-sm border border-border/60 bg-secondary/40">
                    <div
                      className="h-full"
                      style={{
                        width: `${s.v}%`,
                        background: "linear-gradient(90deg, oklch(0.72 0.18 230 / 0.3), oklch(0.78 0.16 195))",
                        boxShadow: "0 0 10px oklch(0.78 0.16 195 / 0.7)",
                      }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-[11px] text-accent">{s.v}%</span>
                </div>
              ))}
              

              <div className="mt-4 flex flex-wrap gap-2 border-t border-border/50 pt-4">
                <button className="btn-command">Initiate Recovery</button>
                <button className="btn-command" data-variant="gold">Reassign Node</button>
                <button className="btn-command">Restart Checkpoint</button>
                <button className="btn-command" data-variant="alert">Abort Process</button>
              </div>
            </div>
          </div>
        </section>

        <footer className="relative border-t border-border/40 py-6 text-center font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          ◢ NRSC · ISRO · Sector IND-01 · Transmission End ◣
        </footer>
      </div>
    </div>
  );
}
