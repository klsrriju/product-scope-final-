// "P" core with surrounding orbiting category nodes — used in hero ambient and continuous intel section
import { motion } from "framer-motion";

const ORBITS = [
  { label: "Competitors", angle: 200, color: "#FF3D7A", icon: "C" },
  { label: "Funding Rounds", angle: 320, color: "#00C2FF", icon: "$" },
  { label: "Reviews", angle: 40, color: "#9D5DFB", icon: "R" },
  { label: "Product Hunt", angle: 100, color: "#FF8A3D", icon: "P" },
  { label: "News", angle: 160, color: "#D9FF50", icon: "N" },
  { label: "Signals", angle: 260, color: "#00C2FF", icon: "S" },
];

export default function IntelNetwork({ size = 540, showLabels = true }) {
  const R = size * 0.38;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* glow */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-60"
        style={{ background: "radial-gradient(circle, rgba(109,93,251,0.45) 0%, transparent 65%)" }} />

      {/* connection lines */}
      <svg className="absolute inset-0 w-full h-full">
        {ORBITS.map((o, i) => {
          const rad = (o.angle * Math.PI) / 180;
          const x = Math.cos(rad) * R + size / 2;
          const y = Math.sin(rad) * R + size / 2;
          return (
            <line
              key={i}
              x1={size / 2} y1={size / 2}
              x2={x} y2={y}
              stroke={o.color}
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          );
        })}
      </svg>

      {/* center P */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative h-32 w-32 rounded-full grid place-items-center"
          style={{
            background: "radial-gradient(circle at 32% 28%, #9D5DFB 0%, #5034C7 60%, #2B1670 100%)",
            boxShadow: "0 0 60px rgba(109,93,251,0.6), inset -20px -20px 40px rgba(0,0,0,0.5), inset 10px 10px 30px rgba(255,255,255,0.1)",
          }}
        >
          <span className="font-display text-5xl font-black text-white">P</span>
        </motion.div>
      </div>

      {/* orbit nodes */}
      {ORBITS.map((o, i) => {
        const rad = (o.angle * Math.PI) / 180;
        const x = Math.cos(rad) * R;
        const y = Math.sin(rad) * R;
        return (
          <motion.div
            key={o.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="absolute flex items-center gap-2"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: "translate(-50%,-50%)" }}
          >
            <span
              className="h-11 w-11 rounded-full grid place-items-center text-sm font-bold"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${o.color}, ${o.color}33)`,
                color: "#fff",
                boxShadow: `0 0 20px ${o.color}80, inset -4px -4px 8px rgba(0,0,0,0.3)`,
              }}
            >
              {o.icon}
            </span>
            {showLabels && (
              <span className="text-xs text-white/80 whitespace-nowrap font-medium">{o.label}</span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
