import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { THREATS, OPPORTUNITIES } from "@/lib/mockData";

export default function ThreatEngine({ phase }) {
  const [hover, setHover] = useState(null);

  const nodes = useMemo(() => {
    const all = [
      ...THREATS.map((t, i) => ({ ...t, x: 0.25 + (i % 2) * 0.12, y: 0.25 + Math.floor(i / 2) * 0.4 })),
      ...OPPORTUNITIES.map((o, i) => ({ ...o, x: 0.7 + (i % 2) * 0.1 - 0.05, y: 0.22 + (i % 4) * 0.22 })),
    ];
    return all;
  }, []);

  const links = [
    [0, 4], [0, 5], [1, 4], [2, 6], [1, 5], [2, 4], [0, 6],
  ];

  return (
    <ModuleShell
      eyebrow="07 / Threats & Opportunities"
      title="A live cause-and-effect network."
      description="Red shapes risk. Blue shapes upside. Links are how one moves the other."
      testId="module-threats"
      phase={phase}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10">
        <div className="relative h-[560px] glass rounded-3xl overflow-hidden" data-testid="threat-canvas">
          {/* grid bg */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeOpacity="0.04" strokeWidth="0.2" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>

          {/* link lines */}
          <svg className="absolute inset-0 w-full h-full">
            {links.map(([a, b], i) => {
              const A = nodes[a], B = nodes[b];
              if (!A || !B) return null;
              return (
                <line
                  key={i}
                  x1={`${A.x * 100}%`} y1={`${A.y * 100}%`}
                  x2={`${B.x * 100}%`} y2={`${B.y * 100}%`}
                  stroke={hover && (hover === a || hover === b) ? "#6D5DFB" : "rgba(255,255,255,0.08)"}
                  strokeWidth="1"
                />
              );
            })}
          </svg>

          {nodes.map((n, i) => {
            const isThreat = n.type === "threat";
            const color = isThreat ? "#FF4D6D" : "#00C2FF";
            const r = 18 + n.weight * 30;
            return (
              <motion.button
                key={n.id}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, type: "spring" }}
                whileHover={{ scale: 1.1 }}
                className="absolute group"
                style={{ left: `${n.x * 100}%`, top: `${n.y * 100}%`, transform: "translate(-50%,-50%)" }}
                data-testid={`threat-node-${n.id}`}
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{ background: color, opacity: 0.18, width: r * 2.2, height: r * 2.2, left: -r * 1.1, top: -r * 1.1, filter: "blur(20px)" }}
                />
                <span
                  className="block rounded-full"
                  style={{ width: r, height: r, background: color, boxShadow: `0 0 ${r}px ${color}` }}
                />
                <span className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-xs text-white/90 bg-surface2/80 backdrop-blur px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition">
                  {n.title}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="dot dot-red" />
              <span className="mono-label">Threats</span>
            </div>
            <ul className="space-y-3">
              {THREATS.map((t) => (
                <li key={t.id} className="glass rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">{t.title}</span>
                    <span className="mono-label text-[#FF4D6D]">{(t.weight * 100).toFixed(0)}</span>
                  </div>
                  <p className="text-xs text-white/50 mt-1">{t.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="dot dot-cyan" />
              <span className="mono-label">Opportunities</span>
            </div>
            <ul className="space-y-3">
              {OPPORTUNITIES.map((o) => (
                <li key={o.id} className="glass rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">{o.title}</span>
                    <span className="mono-label text-cyan">{(o.weight * 100).toFixed(0)}</span>
                  </div>
                  <p className="text-xs text-white/50 mt-1">{o.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ModuleShell>
  );
}
