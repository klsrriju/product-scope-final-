import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Compass, Dna, Radar, GitBranch, Users, Activity, AlertTriangle, Rocket, Zap,
} from "lucide-react";

const ICONS = {
  overview: Compass,
  dna: Dna,
  radar: Radar,
  genome: GitBranch,
  personas: Users,
  simulation: Activity,
  threats: AlertTriangle,
  launch: Rocket,
};

// Ripple click effect
function useRipple() {
  const [ripples, setRipples] = useState([]);
  const trigger = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((r) => [...r, { id, x, y }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600);
  }, []);
  return [ripples, trigger];
}

function DockIcon({ id, label, active, onClick, mouseX, phase }) {
  const ref = useRef(null);
  const [ripples, triggerRipple] = useRipple();
  const distance = useTransform(mouseX, (val) => {
    const r = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return val - r.y - r.height / 2;
  });
  const scaleRaw = useTransform(distance, [-140, 0, 140], [1, 1.45, 1]);
  const scale = useSpring(scaleRaw, { stiffness: 260, damping: 18 });
  const Icon = ICONS[id] ?? Compass;
  const isHack = phase === "hackathon";
  const activeBg = isHack ? "bg-[#FF1744]" : "bg-violet";
  const activeShadow = isHack
    ? "shadow-[0_8px_24px_rgba(255,23,68,0.6)]"
    : "shadow-[0_8px_24px_rgba(109,93,251,0.55)]";
  const dotColor = isHack ? "#FF1744" : "#6D5DFB";

  const handleClick = (e) => {
    triggerRipple(e);
    onClick();
  };

  return (
    <motion.button
      ref={ref}
      onClick={handleClick}
      style={{ scale }}
      whileTap={{ scale: 0.88 }}
      data-testid={`dock-${id}`}
      className={`relative h-12 w-12 rounded-2xl flex items-center justify-center overflow-hidden transition-colors ${
        active ? `${activeBg} text-white ${activeShadow}` : "bg-white/5 text-white/80 hover:bg-white/10"
      }`}
      aria-label={label}
    >
      <Icon size={18} strokeWidth={1.6} />
      {active && (
        <span
          className="absolute -bottom-2 h-1 w-1 rounded-full"
          style={{ background: dotColor, boxShadow: `0 0 8px ${dotColor}` }}
        />
      )}
      {/* Ripple effects */}
      {ripples.map((rp) => (
        <motion.span
          key={rp.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: rp.x,
            top: rp.y,
            background: isHack ? "rgba(255,23,68,0.45)" : "rgba(109,93,251,0.45)",
            translateX: "-50%",
            translateY: "-50%",
          }}
          initial={{ width: 0, height: 0, opacity: 0.8 }}
          animate={{ width: 80, height: 80, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
      ))}
    </motion.button>
  );
}

function PhaseChip({ label, icon: Icon, active, color, onClick, phase }) {
  const [ripples, triggerRipple] = useRipple();
  const isHack = phase === "hackathon";

  const handleClick = (e) => {
    triggerRipple(e);
    onClick();
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className="relative h-9 px-3 rounded-xl flex items-center gap-1.5 overflow-hidden transition-all"
      style={{
        background: active
          ? `linear-gradient(135deg, ${color}33, ${color}18)`
          : "rgba(255,255,255,0.04)",
        border: `1px solid ${active ? color + "55" : "rgba(255,255,255,0.06)"}`,
        color: active ? color : "rgba(255,255,255,0.45)",
        boxShadow: active ? `0 4px 16px ${color}30` : "none",
      }}
    >
      <Icon size={12} strokeWidth={2.5} />
      <span className="text-[10px] font-bold tracking-wider uppercase">{label}</span>
      {ripples.map((rp) => (
        <motion.span
          key={rp.id}
          className="absolute rounded-full pointer-events-none"
          style={{ left: rp.x, top: rp.y, background: color + "55", translateX: "-50%", translateY: "-50%" }}
          initial={{ width: 0, height: 0, opacity: 0.8 }}
          animate={{ width: 80, height: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      ))}
    </motion.button>
  );
}

export default function FloatingDock({ modules, active, onSelect, phase = "startup", onPhaseChange }) {
  const mouseX = useMotionValue(Infinity);
  const navigate = useNavigate();
  const isHack = phase === "hackathon";
  const accent = isHack ? "#FF1744" : "#6D5DFB";

  return (
    <div
      className="fixed left-4 top-1/2 -translate-y-1/2 z-50 pointer-events-auto"
      data-testid="floating-dock"
    >
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientY)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass-strong flex flex-col items-center gap-3 rounded-r-[28px] py-6 px-3 shadow-[12px_0_40px_rgba(0,0,0,0.6)] border-y border-r border-white/10"
      >
        {/* Home button */}
        <motion.button
          onClick={() => navigate("/")}
          whileTap={{ scale: 0.92 }}
          className="h-12 w-12 rounded-2xl flex flex-col items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          data-testid="dock-home"
        >
          <span
            className="h-2 w-2 rounded-full mb-1"
            style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          />
          <span className="text-[9px] font-mono uppercase text-white/70">Home</span>
        </motion.button>

        <span className="w-8 h-px bg-white/10 my-1" />

        {/* Module icons */}
        {modules.map((m) => (
          <DockIcon
            key={m.id}
            id={m.id}
            label={m.label}
            active={active === m.id}
            onClick={() => onSelect(m.id)}
            mouseX={mouseX}
            phase={phase}
          />
        ))}

        <span className="w-8 h-px bg-white/10 my-1" />

        <div className="flex flex-col items-center gap-1 text-white/60">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          />
          <span className="text-[8px] font-mono uppercase">Live</span>
        </div>
      </motion.div>
    </div>
  );
}
