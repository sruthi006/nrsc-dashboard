import { useEffect, useState } from "react";

const stations = [
  { name: "Hyderabad", lat: 17, lng: 78 },
  { name: "Shadnagar", lat: 17.1, lng: 78.2 },
  { name: "Antarctica", lat: -70, lng: 0 },
  { name: "Svalbard", lat: 78, lng: 15 },
  { name: "Bangalore", lat: 12.97, lng: 77.59 },
  { name: "Lucknow", lat: 26.85, lng: 80.94 },
];

const project = (lat: number, lng: number, rot: number) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + rot) * (Math.PI / 180);
  const x = Math.sin(phi) * Math.cos(theta);
  const y = Math.cos(phi);
  const z = Math.sin(phi) * Math.sin(theta);
  return { x, y, z };
};

export function HolographicEarth() {
  const [rot, setRot] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRot((r) => (r + 0.4) % 360), 50);
    return () => clearInterval(id);
  }, []);

  const R = 140;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      {/* Outer orbit rings */}
      <div className="absolute inset-0 animate-spin-slow">
        <div className="absolute inset-0 rounded-full border border-accent/30" style={{ transform: "rotateX(72deg)" }} />
      </div>
      <div className="absolute inset-[-8%] animate-spin-reverse">
        <div className="absolute inset-0 rounded-full border border-primary/25" style={{ transform: "rotateX(60deg) rotateZ(20deg)" }} />
      </div>
      <div className="absolute inset-[-16%] animate-spin-slow">
        <div className="absolute inset-0 rounded-full border border-gold/20" style={{ transform: "rotateX(82deg) rotateZ(-15deg)" }} />
      </div>

      {/* Globe */}
      <svg viewBox="-160 -160 320 320" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="globe" cx="35%" cy="35%">
            <stop offset="0%" stopColor="oklch(0.45 0.18 230)" />
            <stop offset="60%" stopColor="oklch(0.22 0.10 240)" />
            <stop offset="100%" stopColor="oklch(0.08 0.04 250)" />
          </radialGradient>
          <radialGradient id="glow" cx="50%" cy="50%">
            <stop offset="60%" stopColor="transparent" />
            <stop offset="100%" stopColor="oklch(0.72 0.18 230 / 0.35)" />
          </radialGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="0.8" /></filter>
        </defs>

        {/* atmosphere glow */}
        <circle r={R + 20} fill="url(#glow)" />
        <circle r={R} fill="url(#globe)" stroke="oklch(0.78 0.16 195 / 0.5)" strokeWidth="0.6" />

        {/* meridians / parallels */}
        {[...Array(8)].map((_, i) => {
          const lng0 = (i * 22.5 + rot) % 360;
          return (
            <ellipse
              key={`m${i}`}
              cx="0" cy="0"
              rx={Math.abs(R * Math.cos((lng0 * Math.PI) / 180))}
              ry={R}
              fill="none"
              stroke="oklch(0.78 0.16 195 / 0.18)"
              strokeWidth="0.5"
            />
          );
        })}
        {[-60, -30, 0, 30, 60].map((lat) => (
          <ellipse
            key={lat}
            cx="0" cy={-R * Math.sin((lat * Math.PI) / 180)}
            rx={R * Math.cos((lat * Math.PI) / 180)}
            ry={R * Math.cos((lat * Math.PI) / 180) * 0.18}
            fill="none"
            stroke="oklch(0.78 0.16 195 / 0.20)"
            strokeWidth="0.5"
          />
        ))}

        {/* Ground stations */}
        {stations.map((s, i) => {
          const p = project(s.lat, s.lng, rot);
          if (p.z < 0) return null;
          const x = p.x * R;
          const y = -p.y * R;
          return (
            <g key={s.name}>
              <circle cx={x} cy={y} r="3" fill="oklch(0.82 0.16 85)" filter="url(#soft)">
                <animate attributeName="r" values="3;6;3" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={y} r="1.5" fill="oklch(0.95 0.10 90)" />
              {/* beam to center / orbit */}
              <line x1={x} y1={y} x2={x * 1.4} y2={y * 1.4 - 30}
                stroke="oklch(0.82 0.16 195 / 0.6)" strokeWidth="0.6"
                strokeDasharray="2 3">
                <animate attributeName="stroke-dashoffset" from="0" to="-10" dur="1.5s" repeatCount="indefinite" />
              </line>
            </g>
          );
        })}

        {/* Satellites */}
        {[0, 120, 240].map((deg, i) => {
          const a = ((deg + rot * 3) * Math.PI) / 180;
          const orbitR = R + 28 + i * 14;
          const tilt = [0.35, 0.25, 0.45][i];
          const x = Math.cos(a) * orbitR;
          const y = Math.sin(a) * orbitR * tilt;
          return (
            <g key={i}>
              <ellipse cx="0" cy="0" rx={orbitR} ry={orbitR * tilt}
                fill="none" stroke="oklch(0.72 0.18 230 / 0.25)" strokeWidth="0.5" strokeDasharray="3 4" />
              <g transform={`translate(${x} ${y})`}>
                <rect x="-4" y="-2" width="8" height="4" fill="oklch(0.95 0.05 200)" />
                <rect x="-10" y="-1" width="5" height="2" fill="oklch(0.72 0.18 230)" />
                <rect x="5" y="-1" width="5" height="2" fill="oklch(0.72 0.18 230)" />
                <circle r="10" fill="oklch(0.78 0.16 195 / 0.15)" />
              </g>
            </g>
          );
        })}

        {/* radar sweep */}
        <g style={{ transformOrigin: "0 0" }} className="animate-radar">
          <path d={`M 0 0 L ${R} 0 A ${R} ${R} 0 0 1 ${R * 0.6} ${R * 0.8} Z`}
            fill="url(#sweepG)" opacity="0.4" />
          <defs>
            <linearGradient id="sweepG">
              <stop offset="0%" stopColor="oklch(0.82 0.16 195 / 0.5)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </g>
      </svg>

      {/* HUD label */}
      <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.4em] text-accent/80">
        ◢ Orbital Telemetry · LIVE ◣
      </div>
    </div>
  );
}
