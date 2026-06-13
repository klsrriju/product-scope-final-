import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Mouse-reactive intelligence sphere built from SVG nodes + connecting threads.
// Pure SVG, no canvas, very lightweight.

const NODES = Array.from({ length: 36 }, (_, i) => {
  // distribute on sphere (fibonacci)
  const phi = Math.acos(-1 + (2 * i) / 36);
  const theta = Math.sqrt(36 * Math.PI) * phi;
  return {
    id: i,
    x: Math.cos(theta) * Math.sin(phi),
    y: Math.sin(theta) * Math.sin(phi),
    z: Math.cos(phi),
  };
});

const LINKS = (() => {
  const out = [];
  for (let i = 0; i < NODES.length; i++) {
    for (let j = i + 1; j < NODES.length; j++) {
      const a = NODES[i], b = NODES[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (d < 0.55) out.push([i, j]);
    }
  }
  return out;
})();

export default function IntelligenceCore({ size = 560 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [14, -14]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 60, damping: 18 });
  const [t, setT] = useState(0);

  useEffect(() => {
    let raf;
    const tick = () => {
      setT((v) => v + 0.004);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      mx.set(Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width / 1.5))));
      my.set(Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height / 1.5))));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const cos = Math.cos(t), sin = Math.sin(t);
  const project = (n) => {
    // rotate around Y axis with time
    const x = n.x * cos - n.z * sin;
    const z = n.x * sin + n.z * cos;
    const y = n.y;
    const s = 1 / (1.8 - z);
    return { x: x * s, y: y * s, z, s };
  };

  const pts = NODES.map(project);

  return (
    <motion.div
      ref={ref}
      data-testid="intelligence-core"
      style={{ rotateX: rx, rotateY: ry, perspective: 1200, width: size, height: size }}
      className="relative mx-auto"
    >
      {/* Soft ambient halos */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-60 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(109,93,251,0.45) 0%, rgba(0,194,255,0.15) 40%, transparent 70%)" }} />
      <div className="absolute inset-10 rounded-full blur-2xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,194,255,0.35) 0%, transparent 60%)" }} />

      <svg viewBox="-1 -1 2 2" className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6D5DFB" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#6D5DFB" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#070707" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="threadGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="#6D5DFB" />
            <stop offset="100%" stopColor="#00C2FF" />
          </linearGradient>
        </defs>

        <circle cx="0" cy="0" r="0.95" fill="url(#coreGlow)" />
        <circle cx="0" cy="0" r="0.82" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.004" />
        <circle cx="0" cy="0" r="0.62" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.004" />
        <circle cx="0" cy="0" r="0.42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.004" />

        {/* Links */}
        {LINKS.map(([i, j], k) => {
          const a = pts[i], b = pts[j];
          const op = Math.max(0, (a.z + b.z) / 2) * 0.4 + 0.05;
          return (
            <line
              key={k}
              x1={a.x} y1={a.y}
              x2={b.x} y2={b.y}
              stroke="url(#threadGrad)"
              strokeWidth={0.003}
              opacity={op}
            />
          );
        })}

        {/* Nodes */}
        {pts.map((p, i) => {
          const r = 0.012 + Math.max(0, p.z) * 0.014;
          const fill = i % 5 === 0 ? "#00C2FF" : "#FFFFFF";
          const op = 0.4 + Math.max(0, p.z) * 0.6;
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill={fill} opacity={op * 0.15} />
              <circle cx={p.x} cy={p.y} r={r} fill={fill} opacity={op} />
            </g>
          );
        })}

        {/* Center pulse */}
        <circle cx="0" cy="0" r="0.04" fill="#fff" />
        <circle cx="0" cy="0" r="0.04" fill="none" stroke="#6D5DFB" strokeWidth="0.006">
          <animate attributeName="r" values="0.04;0.5;0.04" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </motion.div>
  );
}
