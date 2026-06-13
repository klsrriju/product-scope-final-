import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MODULES } from "@/lib/mockData";
import ModuleShell from "@/components/ModuleShell";
import { ArrowUpRight } from "lucide-react";

// 8 nodes arranged radially around a center.
const RING = [
  { id: "dna", angle: -90, label: "Product DNA" },
  { id: "radar", angle: -38, label: "Market Radar" },
  { id: "genome", angle: 14, label: "Feature Genome" },
  { id: "personas", angle: 66, label: "Persona Lab" },
  { id: "simulation", angle: 118, label: "Simulation" },
  { id: "threats", angle: 170, label: "Threats & Opps" },
  { id: "launch", angle: 222, label: "Launch" },
];

export default function OverviewMap({ onNavigate, phase }) {
  const navigate = useNavigate();
  const go = (id) => {
    onNavigate?.(id);
    navigate(`/command/${id}`);
  };

  const R = 240;

  return (
    <ModuleShell
      eyebrow="01 / Command Center"
      title="Your living startup intelligence graph."
      description="Every node is a research environment. Hover to feel the signal. Click to enter."
      testId="module-overview"
      phase={phase}
    >
      <div className="relative w-full min-h-[640px] flex items-center justify-center mt-4">
        {/* Concentric rings */}
        <div className="absolute h-[640px] w-[640px] rounded-full border border-white/[0.04]" />
        <div className="absolute h-[520px] w-[520px] rounded-full border border-white/[0.05]" />
        <div className="absolute h-[380px] w-[380px] rounded-full border border-white/[0.07]" />
        <div className="absolute h-[640px] w-[640px] rounded-full blur-3xl opacity-50"
          style={{ background: "radial-gradient(circle, rgba(109,93,251,0.25) 0%, transparent 60%)" }} />

        {/* Center node */}
        <motion.div
          className="relative z-10 h-32 w-32 rounded-full glass-strong flex flex-col items-center justify-center"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-violet/20 blur-2xl" />
          <span className="relative mono-label text-white/60">Lumina</span>
          <span className="relative text-sm font-display font-bold mt-1">Intelligence Core</span>
        </motion.div>

        {/* Connecting lines (SVG) */}
        <svg className="absolute inset-0 pointer-events-none" viewBox="-320 -320 640 640">
          <defs>
            <linearGradient id="lineGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#6D5DFB" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00C2FF" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          {RING.map((n, i) => {
            const rad = (n.angle * Math.PI) / 180;
            const x = Math.cos(rad) * R;
            const y = Math.sin(rad) * R;
            return (
              <line key={i} x1={0} y1={0} x2={x} y2={y} stroke="url(#lineGrad)" strokeWidth="1" />
            );
          })}
        </svg>

        {/* Ring nodes */}
        {RING.map((n, i) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = Math.cos(rad) * R;
          const y = Math.sin(rad) * R;
          return (
            <motion.button
              key={n.id}
              onClick={() => go(n.id)}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 120, damping: 14 }}
              whileHover={{ scale: 1.08 }}
              data-testid={`graph-node-${n.id}`}
              className="absolute group"
              style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: "translate(-50%,-50%)" }}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-violet/20 blur-xl opacity-0 group-hover:opacity-100 transition" />
                <div className="relative glass rounded-2xl px-4 py-3 flex items-center gap-2 hover:border-white/20 transition">
                  <span className="dot" />
                  <span className="text-sm font-medium">{n.label}</span>
                  <ArrowUpRight size={14} className="text-white/40 group-hover:text-white transition" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        {[
          { k: "Signals captured", v: "12,486", d: "+8.4% / 24h" },
          { k: "Confidence", v: "84%", d: "Model v3.1" },
          { k: "Last research run", v: "2m ago", d: "Continuous" },
        ].map((s) => (
          <div key={s.k} className="glass rounded-2xl p-5">
            <div className="mono-label mb-2">{s.k}</div>
            <div className="font-display text-3xl font-bold">{s.v}</div>
            <div className="text-xs text-white/40 mt-1">{s.d}</div>
          </div>
        ))}
      </div>
    </ModuleShell>
  );
}
