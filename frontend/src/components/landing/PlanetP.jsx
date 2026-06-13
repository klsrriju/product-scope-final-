// "P" planet with orbiting ring + small moons — used for the final CTA / continuous intel
import { motion } from "framer-motion";

export default function PlanetP({ size = 460 }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* outer glow */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-70"
        style={{ background: "radial-gradient(circle, rgba(109,93,251,0.55) 0%, rgba(255,61,122,0.2) 50%, transparent 75%)" }} />

      {/* orbit ring (saturn style) */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div
          className="rounded-full"
          style={{
            width: "94%", height: "30%",
            border: "1.5px solid rgba(217,255,80,0.35)",
            transform: "rotateX(72deg) rotateZ(-12deg)",
            boxShadow: "0 0 30px rgba(217,255,80,0.25), inset 0 0 30px rgba(0,194,255,0.15)",
          }}
        />
      </motion.div>

      {/* planet body */}
      <div className="absolute inset-[18%] rounded-full overflow-hidden"
        style={{
          background: "radial-gradient(circle at 32% 28%, #9D5DFB 0%, #5034C7 35%, #2B1670 70%, #0E0832 100%)",
          boxShadow: "inset -40px -40px 80px rgba(0,0,0,0.6), inset 30px 30px 60px rgba(255,255,255,0.08), 0 30px 80px rgba(109,93,251,0.4)",
        }}
      >
        {/* surface texture */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 70% 70%, rgba(255,61,122,0.3) 0%, transparent 40%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 20% 80%, rgba(0,194,255,0.15) 0%, transparent 40%)" }} />

        {/* "P" */}
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-[8rem] font-black text-white/95" style={{ textShadow: "0 0 30px rgba(255,255,255,0.5), 0 6px 20px rgba(0,0,0,0.5)" }}>P</span>
        </div>

        {/* highlight */}
        <div className="absolute top-[8%] left-[14%] h-[26%] w-[40%] rounded-full blur-xl"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)" }} />
      </div>

      {/* tiny moons */}
      <motion.div
        animate={{ rotateZ: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <div className="absolute top-[8%] right-[14%] h-3 w-3 rounded-full bg-lime shadow-[0_0_12px_#D9FF50]" />
        <div className="absolute bottom-[20%] left-[10%] h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_#00C2FF]" />
      </motion.div>
    </div>
  );
}
