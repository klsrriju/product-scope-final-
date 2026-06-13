// Animated 3D rocket with motion trail and launch path nodes
import { motion } from "framer-motion";

export default function RocketLaunch({ size = 480 }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* curved trajectory */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="trail" x1="0" x2="1">
            <stop offset="0%" stopColor="#D9FF50" stopOpacity="0" />
            <stop offset="60%" stopColor="#D9FF50" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF3D7A" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 60 340 Q 160 320 200 220 T 360 60"
          stroke="url(#trail)"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="4 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2 }}
        />
        {/* milestone nodes */}
        {[
          { x: 90, y: 332, label: "Beta Testing", c: "#D9FF50" },
          { x: 200, y: 220, label: "Product Hunt", c: "#00C2FF" },
          { x: 320, y: 100, label: "Scale", c: "#FF3D7A" },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="14" fill={`${n.c}22`} />
            <circle cx={n.x} cy={n.y} r="6" fill={n.c} style={{ filter: `drop-shadow(0 0 10px ${n.c})` }} />
          </g>
        ))}
      </svg>

      {/* milestone labels */}
      {[
        { x: 90, y: 332, label: "Beta", sub: "Testing", c: "#D9FF50", offsetX: -90, offsetY: 0 },
        { x: 200, y: 220, label: "Product Hunt", sub: "Launch", c: "#00C2FF", offsetX: 25, offsetY: -10 },
        { x: 320, y: 100, label: "Scale", sub: "Beyond", c: "#FF3D7A", offsetX: 25, offsetY: -10 },
      ].map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.3 }}
          className="absolute glass rounded-xl px-2.5 py-1.5"
          style={{ left: n.x + n.offsetX, top: n.y + n.offsetY }}
        >
          <div className="text-[10px] font-semibold" style={{ color: n.c }}>{n.label}</div>
          <div className="text-[9px] text-white/60">{n.sub}</div>
        </motion.div>
      ))}

      {/* rocket */}
      <motion.div
        initial={{ x: -10, y: 30, rotate: -45 }}
        animate={{ x: 0, y: 0, rotate: -45 }}
        className="absolute"
        style={{ left: size * 0.78, top: size * 0.14 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 80 140" width="76" height="130" className="overflow-visible">
            <defs>
              <linearGradient id="bodyG" x1="0" x2="1">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="50%" stopColor="#E0E5FF" />
                <stop offset="100%" stopColor="#888BAA" />
              </linearGradient>
              <radialGradient id="flameG">
                <stop offset="0%" stopColor="#FFD93D" />
                <stop offset="50%" stopColor="#FF8A3D" />
                <stop offset="100%" stopColor="#FF3D7A" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* flame */}
            <ellipse cx="40" cy="135" rx="14" ry="28" fill="url(#flameG)" style={{ filter: "blur(2px)" }}>
              <animate attributeName="ry" values="28;36;28" dur="0.4s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="40" cy="128" rx="8" ry="16" fill="#FFEB6E" opacity="0.9" />
            {/* body */}
            <path d="M 40 5 Q 60 20 60 65 L 60 110 L 20 110 L 20 65 Q 20 20 40 5 Z" fill="url(#bodyG)" stroke="#3A3F66" strokeWidth="1" />
            {/* window */}
            <circle cx="40" cy="55" r="11" fill="#00C2FF" />
            <circle cx="40" cy="55" r="9" fill="#0E0F2C" />
            <circle cx="37" cy="52" r="3" fill="#00C2FF" opacity="0.9" />
            {/* fins */}
            <path d="M 20 90 L 8 115 L 20 110 Z" fill="#FF3D7A" />
            <path d="M 60 90 L 72 115 L 60 110 Z" fill="#FF3D7A" />
            {/* belt */}
            <rect x="20" y="78" width="40" height="3" fill="#FF3D7A" />
          </svg>
        </motion.div>
      </motion.div>

      {/* product ready badge */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute left-2 bottom-12 glass rounded-2xl px-3 py-2 flex items-center gap-2"
      >
        <span className="h-5 w-5 rounded-full bg-lime grid place-items-center">
          <svg viewBox="0 0 12 12" width="10" height="10">
            <path d="M3 6 L 5 8 L 9 4" stroke="#070914" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <div className="text-[10px] font-semibold text-lime">Product</div>
          <div className="text-[9px] text-white/60">Ready</div>
        </div>
      </motion.div>
    </div>
  );
}
