import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { SIMULATION_FRAMES } from "@/lib/mockData";
import { Play, Pause } from "lucide-react";

export default function SimulationChamber({ phase }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % SIMULATION_FRAMES.length);
    }, 1800);
    return () => clearInterval(t);
  }, [playing]);

  const frame = SIMULATION_FRAMES[idx];
  const max = 140;

  const ENTITIES = [
    { key: "you", label: "Lumina", color: "#6D5DFB" },
    { key: "range", label: "Range", color: "#FF4D6D" },
    { key: "geekbot", label: "Geekbot", color: "#00C2FF" },
    { key: "polly", label: "Polly", color: "#52525B" },
  ];

  return (
    <ModuleShell
      eyebrow="06 / Simulation Chamber"
      title="Observe a living market for the next 36 weeks."
      description="Particle ecosystem simulating launch, adoption, retention, and competitive response."
      testId="module-simulation"
      phase={phase}
    >
      <div className="relative h-[460px] glass-strong rounded-3xl overflow-hidden">
        {/* ambient field */}
        <div className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(ellipse at 30% 30%, rgba(109,93,251,0.15), transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(0,194,255,0.12), transparent 60%)" }} />

        {/* particle bubbles */}
        <div className="absolute inset-0 flex items-center justify-center">
          {ENTITIES.map((e, i) => {
            const v = frame[e.key];
            const size = 40 + (v / max) * 220;
            const positions = [
              { left: "32%", top: "42%" },
              { left: "62%", top: "32%" },
              { left: "70%", top: "62%" },
              { left: "28%", top: "70%" },
            ];
            return (
              <motion.div
                key={e.key}
                animate={{ width: size, height: size }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute rounded-full"
                style={{
                  ...positions[i],
                  transform: "translate(-50%,-50%)",
                  background: `radial-gradient(circle, ${e.color}55 0%, ${e.color}10 60%, transparent 80%)`,
                  boxShadow: `0 0 80px ${e.color}40`,
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="mono-label text-white/60">{e.label}</span>
                  <span className="font-display text-2xl font-bold" style={{ color: e.color }}>{v}</span>
                </div>
                <span
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: `${e.color}33` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* narrative caption */}
        <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
          <div>
            <div className="mono-label text-white/40">Week {frame.week}</div>
            <motion.p
              key={frame.week}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 max-w-md text-sm md:text-base text-white/85 leading-snug"
            >
              {frame.narrative}
            </motion.p>
          </div>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="btn-ghost"
            data-testid="sim-toggle"
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? "Pause" : "Resume"}</span>
          </button>
        </div>
      </div>

      {/* Timeline scrubber */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <div className="mono-label text-white/40">Simulation timeline</div>
          <div className="mono-label text-white/30">36 week horizon</div>
        </div>
        <div className="relative h-14">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
          <div className="relative flex items-center justify-between h-full">
            {SIMULATION_FRAMES.map((f, i) => (
              <button
                key={f.week}
                onClick={() => { setIdx(i); setPlaying(false); }}
                className="group flex flex-col items-center gap-2"
                data-testid={`sim-frame-${i}`}
              >
                <span className="mono-label text-white/30 group-hover:text-white">W{f.week}</span>
                <span
                  className={`h-3 w-3 rounded-full transition ${i === idx ? "bg-violet shadow-[0_0_16px_#6D5DFB] scale-125" : "bg-white/20 group-hover:bg-white/50"}`}
                />
                <span className="mono-label text-white/30">{f.you}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModuleShell>
  );
}
