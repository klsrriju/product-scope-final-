// "Phase Journey" connector section — shows Hackathon → MVP → Startup with animated path
import { motion } from "framer-motion";
import { Zap, Wrench, Rocket, ArrowRight } from "lucide-react";

const STEPS = [
  { id: "hackathon", label: "Hackathon", sub: "48 hours · ship the idea", icon: Zap, color: "#FF1744", glow: "rgba(255,23,68,0.45)" },
  { id: "mvp", label: "MVP", sub: "Week 1 · find the wedge", icon: Wrench, color: "#FF8A3D", glow: "rgba(255,138,61,0.45)" },
  { id: "startup", label: "Startup", sub: "Month 1+ · build the company", icon: Rocket, color: "#D9FF50", glow: "rgba(217,255,80,0.45)" },
];

export default function PhaseJourney({ phase, onPhaseChange }) {
  const isHack = phase === "hackathon";
  const accentText = isHack ? "text-[#FF1744]" : "text-lime";
  const scribbleCls = isHack ? "underline-scribble scribble-red" : "underline-scribble";

  return (
    <section className="relative py-24 md:py-32" data-testid="phase-journey">
      {/* ambient blobs */}
      {isHack ? (
        <>
          <div className="blob blob-red h-[420px] w-[420px]" style={{ top: "10%", left: "10%", opacity: 0.4 }} />
          <div className="blob blob-orange h-[380px] w-[380px]" style={{ top: "20%", right: "5%", opacity: 0.35 }} />
        </>
      ) : (
        <>
          <div className="blob blob-pink h-[320px] w-[320px]" style={{ top: "10%", left: "10%", opacity: 0.35 }} />
          <div className="blob blob-purple h-[420px] w-[420px]" style={{ top: "20%", right: "5%", opacity: 0.4 }} />
        </>
      )}

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5">
            <span className="h-6 w-6 rounded-full grid place-items-center text-[10px] font-bold"
              style={{ background: isHack ? "#FF1744" : "#D9FF50", color: isHack ? "#fff" : "#070914" }}>∞</span>
            <span className="mono-label text-white">YOUR JOURNEY</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.95] mt-6">
            {isHack ? (
              <>Ship in 48 hours,<br />then <span className={`${accentText} ${scribbleCls}`}>scale forever.</span></>
            ) : (
              <>From a wild idea<br />to a <span className={`${accentText} ${scribbleCls}`}>funded startup.</span></>
            )}
          </h2>
          <p className="mt-6 text-white/65 text-lg max-w-2xl mx-auto">
            ProdScope adapts to where you are. Switch modes anytime — the intelligence follows.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* connecting line */}
          <svg className="absolute inset-0 w-full h-full hidden md:block pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1000 200">
            <defs>
              <linearGradient id="journeyLine" x1="0" x2="1">
                <stop offset="0%" stopColor="#FF1744" />
                <stop offset="50%" stopColor="#FF8A3D" />
                <stop offset="100%" stopColor={isHack ? "#FF1744" : "#D9FF50"} />
              </linearGradient>
            </defs>
            <motion.path
              d="M 120 100 Q 350 30 500 100 T 880 100"
              stroke="url(#journeyLine)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
            <motion.circle
              r="5"
              fill="#fff"
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ offsetPath: 'path("M 120 100 Q 350 30 500 100 T 880 100")' }}
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = (phase === "hackathon" && i === 0) || (phase === "startup" && i === 2);
              const clickable = s.id !== "mvp";
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={clickable ? { y: -6, scale: 1.01 } : {}}
                  className={`relative text-left p-8 rounded-3xl glass overflow-hidden transition ${
                    isActive ? "border-white/30" : "hover:border-white/15"
                  }`}
                  data-testid={`journey-${s.id}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="journey-active-bg"
                      className="absolute inset-0 -z-0"
                      style={{ background: `radial-gradient(circle at 30% 20%, ${s.color}22 0%, transparent 70%)` }}
                    />
                  )}

                  {/* phase number */}
                  <div className="absolute top-6 right-6 font-display text-5xl font-black opacity-10">0{i + 1}</div>

                  {/* icon */}
                  <motion.div
                    animate={{ y: [0, -6, 0], rotateZ: [0, 6, -6, 0] }}
                    transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                    className="relative h-14 w-14 rounded-2xl grid place-items-center mb-6"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${s.color}, ${s.color}33)`,
                      boxShadow: `0 12px 32px ${s.glow}, inset -4px -4px 8px rgba(0,0,0,0.3), inset 4px 4px 8px rgba(255,255,255,0.15)`,
                    }}
                  >
                    <Icon size={22} className="text-white" strokeWidth={2} />
                  </motion.div>

                  <div className="mono-label mb-1" style={{ color: s.color }}>PHASE 0{i + 1}</div>
                  <h3 className="font-display text-3xl font-black tracking-tight">{s.label}</h3>
                  <p className="text-sm text-white/60 mt-2">{s.sub}</p>

                  {/* action — explicit activate button */}
                  <div className="mt-6">
                    {isActive ? (
                      <div className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 12px ${s.color}` }} />
                        <span className="text-xs font-semibold" style={{ color: s.color }}>You are in this phase</span>
                      </div>
                    ) : clickable ? (
                      <motion.button
                        onClick={() => onPhaseChange(s.id)}
                        whileTap={{ scale: 0.94 }}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition"
                        style={{
                          background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`,
                          color: s.id === "startup" ? "#070914" : "#fff",
                          boxShadow: `0 8px 22px ${s.glow}`,
                        }}
                        data-testid={`journey-activate-${s.id}`}
                      >
                        Activate {s.label} mode
                        <ArrowRight size={12} />
                      </motion.button>
                    ) : (
                      <span className="text-xs text-white/40">Bridge phase</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
