// Phase toggle pill — switches between Hackathon (red/black) and Startup (lime/violet) modes
import { motion } from "framer-motion";
import { Zap, Rocket } from "lucide-react";

export default function PhaseToggle({ phase, onChange }) {
  return (
    <div
      className="inline-flex items-center gap-1 p-1 rounded-full border"
      style={{
        background: "rgba(8, 11, 22, 0.85)",
        borderColor: phase === "hackathon" ? "rgba(255, 23, 68, 0.4)" : "rgba(217, 255, 80, 0.3)",
        boxShadow: phase === "hackathon"
          ? "0 0 24px rgba(255, 23, 68, 0.25), inset 0 0 0 1px rgba(255,23,68,0.15)"
          : "0 0 24px rgba(217, 255, 80, 0.15), inset 0 0 0 1px rgba(217,255,80,0.1)",
      }}
      data-testid="phase-toggle"
    >
      <PhaseBtn
        active={phase === "hackathon"}
        onClick={() => onChange("hackathon")}
        icon={<Zap size={13} strokeWidth={2.5} />}
        label="Hackathon"
        activeBg="linear-gradient(135deg, #FF1744 0%, #C70039 100%)"
        activeShadow="0 6px 20px rgba(255, 23, 68, 0.45)"
        testId="phase-hackathon"
      />
      <PhaseBtn
        active={phase === "startup"}
        onClick={() => onChange("startup")}
        icon={<Rocket size={13} strokeWidth={2.5} />}
        label="Startup"
        activeBg="linear-gradient(135deg, #D9FF50 0%, #B8E03A 100%)"
        activeText="#070914"
        activeShadow="0 6px 20px rgba(217, 255, 80, 0.45)"
        testId="phase-startup"
      />
    </div>
  );
}

function PhaseBtn({ active, onClick, icon, label, activeBg, activeText = "#fff", activeShadow, testId }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className="relative px-4 py-2 rounded-full text-xs font-bold tracking-wide flex items-center gap-2 transition-colors"
      style={{
        background: active ? activeBg : "transparent",
        color: active ? activeText : "rgba(255,255,255,0.55)",
        boxShadow: active ? activeShadow : "none",
      }}
      data-testid={testId}
    >
      {icon}
      <span>{label}</span>
    </motion.button>
  );
}
