// Phase transition burst — full-screen flash when toggling phase
import { motion, AnimatePresence } from "framer-motion";

export default function PhaseTransition({ trigger, phase }) {
  const color = phase === "hackathon" ? "#FF1744" : "#D9FF50";
  return (
    <AnimatePresence>
      {trigger && (
        <motion.div
          key={trigger}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] pointer-events-none"
        >
          {/* radial burst */}
          <motion.div
            initial={{ scale: 0.05, opacity: 0.9 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[280px] w-[280px] rounded-full"
            style={{ background: `radial-gradient(circle, ${color}aa 0%, ${color}33 30%, transparent 70%)` }}
          />
          {/* shockwave ring */}
          <motion.div
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 6, opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.05 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full border-2"
            style={{ borderColor: color, boxShadow: `0 0 40px ${color}` }}
          />
          {/* sweep line */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="absolute top-0 left-0 h-full w-1/3"
            style={{ background: `linear-gradient(90deg, transparent 0%, ${color}55 50%, transparent 100%)` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
