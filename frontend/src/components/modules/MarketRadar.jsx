import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { COMPETITORS as INITIAL_COMPETITORS } from "@/lib/mockData";
import { Plus } from "lucide-react";

export default function MarketRadar({ phase }) {
  const [competitors, setCompetitors] = useState(INITIAL_COMPETITORS);
  const [active, setActive] = useState(INITIAL_COMPETITORS[2]);
  const [newCompName, setNewCompName] = useState("");
  const R = 260;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCompName.trim()) return;
    const newComp = {
      id: "comp_" + Date.now(),
      name: newCompName.trim(),
      angle: Math.random() * 360,
      distance: 0.3 + Math.random() * 0.6,
      threat: 0.3 + Math.random() * 0.6,
      funding: "Unknown",
      traction: "Unknown"
    };
    setCompetitors([...competitors, newComp]);
    setNewCompName("");
  };

  return (
    <ModuleShell
      eyebrow="03 / Market Radar"
      title={<span className="text-3xl md:text-4xl text-white/80">our competitors</span>}
      description=""
      testId="module-radar"
      phase={phase}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
        <div className="relative h-[600px] flex items-center justify-center" data-testid="radar-canvas">
          {/* concentric rings */}
          {[1, 0.78, 0.55, 0.32].map((r, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-white/[0.06]"
              style={{ width: R * 2 * r, height: R * 2 * r }}
            />
          ))}
          {/* cross */}
          <div className="absolute h-px w-[520px] bg-white/[0.04]" />
          <div className="absolute w-px h-[520px] bg-white/[0.04]" />

          {/* sweep */}
          <div className="absolute h-[520px] w-[520px] rounded-full overflow-hidden animate-radar-sweep">
            <div className="absolute inset-0"
              style={{ background: "conic-gradient(from 0deg, rgba(109,93,251,0.45) 0deg, rgba(109,93,251,0) 60deg, transparent 360deg)" }} />
          </div>

          {/* radial gradient under */}
          <div className="absolute h-[600px] w-[600px] rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,194,255,0.25) 0%, transparent 60%)" }} />

          {/* center pip */}
          <div className="absolute h-3 w-3 rounded-full bg-white shadow-[0_0_20px_#fff]" />
          <div className="absolute mono-label translate-y-7 text-white/40">YOU</div>

          {/* signals */}
          {competitors.map((c) => {
            const rad = (c.angle * Math.PI) / 180;
            const x = Math.cos(rad) * R * c.distance;
            const y = Math.sin(rad) * R * c.distance;
            const size = 10 + c.threat * 14;
            return (
              <motion.button
                key={c.id}
                onClick={() => setActive(c)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.25 }}
                transition={{ type: "spring", stiffness: 150 }}
                className="absolute group"
                data-testid={`radar-signal-${c.id}`}
                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: "translate(-50%,-50%)" }}
              >
                <span
                  className="absolute inset-0 rounded-full animate-data-pulse"
                  style={{ background: c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF", opacity: 0.4 }}
                />
                <span
                  className="block rounded-full"
                  style={{
                    width: size, height: size,
                    background: c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF",
                    boxShadow: `0 0 ${size}px ${c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF"}`,
                  }}
                />
                <span className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-xs text-white/80 opacity-0 group-hover:opacity-100 transition">
                  {c.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-6">
          <div className="glass-strong rounded-3xl p-6 flex flex-col h-[600px]">
            <h3 className="font-display text-2xl font-bold mb-4">Competitors List</h3>
            
            <form onSubmit={handleAdd} className="flex gap-2 mb-6 shrink-0">
              <input
                type="text"
                value={newCompName}
                onChange={(e) => setNewCompName(e.target.value)}
                placeholder="Add competitor..."
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
              />
              <button
                type="submit"
                className="px-4 rounded-xl btn-primary flex items-center justify-center hover:brightness-110"
              >
                <Plus size={20} />
              </button>
            </form>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
              <AnimatePresence>
                {competitors.map((c) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                      active?.id === c.id ? "bg-white/10 border-white/20" : "bg-white/5 border-white/5 hover:bg-white/10"
                    }`}
                    onClick={() => setActive(c)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white/90">{c.name}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        c.threat > 0.7 ? "bg-[#FF4D6D]/20 text-[#FF4D6D]" : 
                        c.threat > 0.5 ? "bg-violet/20 text-violet" : "bg-cyan/20 text-cyan"
                      }`}>
                        Threat: {(c.threat * 100).toFixed(0)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-white/50">
                      <div>Funding: {c.funding}</div>
                      <div>Traction: {c.traction}</div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </ModuleShell>
  );
}
