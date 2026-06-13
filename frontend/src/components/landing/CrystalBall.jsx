// Crystal ball / simulation dome with animated growth chart inside
import { motion } from "framer-motion";

export default function CrystalBall({ size = 460 }) {
  const lines = [
    { color: "#00C2FF", label: "Adoption", value: "72%", points: "10,180 40,160 70,140 100,120 130,90 160,70 190,55 220,40" },
    { color: "#FFD93D", label: "Retention", value: "62%", points: "10,200 40,190 70,170 100,150 130,135 160,120 190,105 220,90" },
    { color: "#FF3D7A", label: "Growth", value: "8.4/10", points: "10,220 40,210 70,195 100,175 130,155 160,130 190,110 220,80" },
  ];

  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      {/* glow halo */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-60"
        style={{ background: "radial-gradient(circle, rgba(0,194,255,0.35) 0%, rgba(109,93,251,0.15) 50%, transparent 70%)" }} />

      {/* glass sphere */}
      <div className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 25%, rgba(15,17,40,0.6) 50%, rgba(7,9,20,0.95) 100%)",
          boxShadow: "inset -30px -30px 60px rgba(0,0,0,0.5), inset 20px 20px 60px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.6)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* chart inside */}
        <div className="absolute inset-[12%] rounded-full overflow-hidden">
          <svg viewBox="0 0 230 230" className="w-full h-full">
            {/* grid */}
            {[0.25, 0.5, 0.75].map((p) => (
              <line key={p} x1="10" x2="220" y1={40 + p * 180} y2={40 + p * 180} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="2 3" />
            ))}
            {lines.map((l) => (
              <motion.polyline
                key={l.label}
                points={l.points}
                stroke={l.color}
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, delay: 0.2 }}
                style={{ filter: `drop-shadow(0 0 6px ${l.color})` }}
              />
            ))}
          </svg>
        </div>

        {/* highlight */}
        <div className="absolute top-[6%] left-[12%] h-[22%] w-[42%] rounded-full blur-xl"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.35), transparent 70%)" }} />
        {/* shadow bottom */}
        <div className="absolute bottom-[8%] right-[12%] h-[20%] w-[40%] rounded-full blur-xl opacity-60"
          style={{ background: "radial-gradient(circle, #6D5DFB66 0%, transparent 70%)" }} />
      </div>

      {/* base */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-2 w-3/5 rounded-full blur-md bg-black/60" />
    </div>
  );
}
