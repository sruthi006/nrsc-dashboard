import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  GitBranch,
  AlertOctagon,
  LifeBuoy,
  ListTree,
  Satellite,
  HeartPulse,
  ShieldCheck,
  FileBarChart,
} from "lucide-react";

const nav = [
  { to: "/", label: "Mission Dashboard", icon: LayoutGrid, code: "MD-01" },
  { to: "/workflow", label: "Workflow Monitor", icon: GitBranch, code: "WM-02" },
  { to: "/failed-jobs", label: "Failed Jobs", icon: AlertOctagon, code: "FJ-03" },

  // NEW
  { to: "/manual-actions/restart", label: "Restart Console", icon: LifeBuoy, code: "MA-04" },

  { to: "/recovery", label: "Recovery Console 124", icon: LifeBuoy, code: "RC-05" },
  { to: "/queue", label: "Queue Management", icon: ListTree, code: "QM-06" },

  // Telemetry Removed

  { to: "/analytics", label: "Satellite Analytics", icon: Satellite, code: "SA-07" },
  { to: "/health", label: "System Health", icon: HeartPulse, code: "SH-08" },
  { to: "/admin", label: "Admin Control", icon: ShieldCheck, code: "AC-09" },
  { to: "/reports", label: "Reports", icon: FileBarChart, code: "RP-10" },
];

export function CommandSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="sticky top-0 z-30 hidden h-screen w-[260px] shrink-0 border-r border-border/60 bg-sidebar/90 backdrop-blur-xl lg:block">
      <div className="relative flex h-full flex-col">
        {/* glow header */}
        <div className="relative border-b border-border/60 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="relative grid h-10 w-10 place-items-center">
              <div className="absolute inset-0 rounded-full border border-accent/50 animate-spin-slow" />
              <div className="absolute inset-1 rounded-full border border-primary/40 animate-spin-reverse" />
              <Satellite className="h-4 w-4 text-accent text-glow" />
            </div>
            <div>
              <div className="font-display text-[11px] tracking-[0.3em] text-accent text-glow-soft">
                NRSC · CMD
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Mission Control v4.2
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="pulse-dot text-success" /> SECURE LINK</span>
            <span className="text-gold">CLEAR · L4</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative flex items-center gap-3 rounded-sm border px-3 py-2.5 transition-all ${
                  active
                    ? "border-accent/70 bg-sidebar-accent text-accent shadow-[0_0_18px_oklch(0.78_0.16_195_/_0.25)]"
                    : "border-transparent text-sidebar-foreground/80 hover:border-border hover:bg-sidebar-accent/50 hover:text-accent"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-6 w-[2px] -translate-y-1/2 bg-accent shadow-[0_0_10px_oklch(0.78_0.16_195)]" />
                )}
                <item.icon className={`h-4 w-4 ${active ? "text-accent text-glow" : ""}`} />
                <span className="flex-1 font-display text-[12px] uppercase tracking-[0.16em]">
                  {item.label}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-muted-foreground/60">
                  {item.code}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border/60 px-4 py-4 font-mono text-[10px] uppercase tracking-widest">
          <div className="flex justify-between text-muted-foreground">
            <span>Operator</span><span className="text-accent">CMDR · K. RAO</span>
          </div>
          <div className="mt-1 flex justify-between text-muted-foreground">
            <span>Sector</span><span className="text-gold">IND-01-SH</span>
          </div>
          <div className="mt-1 flex justify-between text-muted-foreground">
            <span>Uptime</span><span className="text-success">412d 02:14:08</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
