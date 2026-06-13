// Animated 3D DNA helix using SVG. Two intertwining sine waves with connecting rungs.
import { useEffect, useState } from "react";

export default function DNAHelix({ height = 540, palette = ["#6D5DFB", "#00C2FF"], speed = 0.04 }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    let raf;
    const tick = () => { setT((v) => v + speed); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const W = 220;
  const STEPS = 28;
  const points = Array.from({ length: STEPS }, (_, i) => {
    const y = (i / (STEPS - 1)) * height;
    const phase = (i / STEPS) * Math.PI * 2.6 + t;
    const x1 = W / 2 + Math.cos(phase) * 70;
    const x2 = W / 2 + Math.cos(phase + Math.PI) * 70;
    const z1 = Math.sin(phase);
    const z2 = Math.sin(phase + Math.PI);
    return { y, x1, x2, z1, z2 };
  });

  return (
    <svg viewBox={`0 0 ${W} ${height}`} width={W} height={height} className="overflow-visible">
      <defs>
        <linearGradient id="helixA" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={palette[0]} />
          <stop offset="100%" stopColor={palette[1]} />
        </linearGradient>
      </defs>

      {/* rungs */}
      {points.map((p, i) => (
        <line
          key={`r${i}`}
          x1={p.x1} y1={p.y}
          x2={p.x2} y2={p.y}
          stroke="url(#helixA)"
          strokeWidth={0.7 + Math.max(p.z1, p.z2) * 0.6}
          opacity={0.25 + Math.max(p.z1, p.z2) * 0.5}
        />
      ))}

      {/* spheres on strand 1 */}
      {points.map((p, i) => {
        const r = 5 + (p.z1 + 1) * 4;
        const c = palette[i % palette.length];
        return (
          <g key={`a${i}`}>
            <circle cx={p.x1} cy={p.y} r={r * 1.8} fill={c} opacity={0.15} />
            <circle cx={p.x1} cy={p.y} r={r} fill={c} opacity={0.55 + p.z1 * 0.4} />
            <circle cx={p.x1 - r * 0.3} cy={p.y - r * 0.3} r={r * 0.4} fill="#fff" opacity={0.3 + p.z1 * 0.3} />
          </g>
        );
      })}
      {/* spheres on strand 2 */}
      {points.map((p, i) => {
        const r = 5 + (p.z2 + 1) * 4;
        const c = palette[(i + 1) % palette.length];
        return (
          <g key={`b${i}`}>
            <circle cx={p.x2} cy={p.y} r={r * 1.8} fill={c} opacity={0.15} />
            <circle cx={p.x2} cy={p.y} r={r} fill={c} opacity={0.55 + p.z2 * 0.4} />
            <circle cx={p.x2 - r * 0.3} cy={p.y - r * 0.3} r={r * 0.4} fill="#fff" opacity={0.3 + p.z2 * 0.3} />
          </g>
        );
      })}
    </svg>
  );
}
