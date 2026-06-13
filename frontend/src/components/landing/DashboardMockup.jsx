// 3D tilted dashboard mockup — recreates the screenshot's central app preview
import { motion } from "framer-motion";
import { Bell, Compass, Eye, FlaskConical, Home, LineChart, Settings, Target, Users } from "lucide-react";

const FEED = [
  { time: "2h ago", color: "#FF3D7A", title: "Competitor Launched", body: "StudyBuddy AI launched a new pricing plan." },
  { time: "5h ago", color: "#D9FF50", title: "New Opportunity", body: "Rising demand for offline AI study tools." },
  { time: "1d ago", color: "#00C2FF", title: "Funding Alert", body: "LearnGen AI raised $3.2M in Seed round." },
  { time: "2d ago", color: "#9D5DFB", title: "Market Shift", body: "AI tutoring market growing at 28% YoY." },
];

const NODES = [
  { id: "radar", label: "Market Radar", sub: "12 new signals", angle: -90, color: "#00C2FF" },
  { id: "comp", label: "Competitors", sub: "8 updates", angle: -150, color: "#FF3D7A" },
  { id: "opp", label: "Opportunities", sub: "5 high potential", angle: -30, color: "#D9FF50" },
  { id: "cust", label: "Customers", sub: "24 insights", angle: 150, color: "#9D5DFB" },
  { id: "thr", label: "Threats", sub: "3 alerts", angle: 30, color: "#FF8A3D" },
  { id: "sim", label: "Simulation", sub: "Run new scenario", angle: 90, color: "#00C2FF" },
];

export default function DashboardMockup({ phase = "startup" }) {
  const isHack = phase === "hackathon";
  const accent = isHack ? "#FF1744" : "#6D5DFB";
  const accentBg = isHack ? "from-[#FF1744] to-[#7A0925]" : "from-violet to-violet/40";
  const R = 130;
  return (
    <div className="perspective-2000 w-full max-w-[640px] mx-auto" data-testid="dashboard-mockup">
      <motion.div
        initial={{ opacity: 0, y: 40, rotateY: -10 }}
        animate={{ opacity: 1, y: 0, rotateY: -18 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotateY: -14, rotateX: 6 }}
        style={{ rotateX: 8, rotateZ: -2 }}
        className="relative rounded-3xl bg-[#0B0F1F] border border-white/10 overflow-hidden tilt-3d"
      >
        {/* top bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="text-[10px] text-white/40 font-mono">prodscope.ai/command</div>
          <div className="w-12" />
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="w-12 py-4 flex flex-col items-center gap-4 border-r border-white/5">
            <div className="h-7 w-7 rounded-full bg-violet/20 grid place-items-center text-violet text-xs font-bold">P</div>
            {[Home, Compass, LineChart, Users, FlaskConical, Bell, Settings].map((Ic, i) => (
              <div key={i} className={`h-7 w-7 rounded-lg grid place-items-center ${i === 0 ? "bg-violet/15 text-violet" : "text-white/40"}`}>
                <Ic size={13} strokeWidth={1.6} />
              </div>
            ))}
          </div>

          {/* Main panel */}
          <div className="flex-1 p-5">
            <div className="text-white font-bold text-sm">{isHack ? "⚡ Hackathon Sprint · T-47:23:08" : "Welcome back, Founder! 👋"}</div>
            <div className="text-white/40 text-[10px] mt-0.5 mb-4">{isHack ? "48-hour build clock running. Here's your kill plan." : "Here's your startup intelligence for today."}</div>

            {/* Center graph */}
            <div className="relative h-[280px] flex items-center justify-center">
              {/* connection lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="-160 -140 320 280">
                {NODES.map((n) => {
                  const rad = (n.angle * Math.PI) / 180;
                  return (
                    <line key={n.id}
                      x1="0" y1="0"
                      x2={Math.cos(rad) * R}
                      y2={Math.sin(rad) * R * 0.85}
                      stroke="rgba(255,255,255,0.15)"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                    />
                  );
                })}
              </svg>

              {/* center P */}
              <div className={`relative h-16 w-16 rounded-full bg-gradient-to-br ${accentBg} grid place-items-center`}
                style={{ boxShadow: `0 0 40px ${accent}` }}>
                <div className="absolute inset-0 rounded-full blur-xl animate-pulse-glow" style={{ background: `${accent}55` }} />
                <span className="relative text-white font-bold text-xl">P</span>
              </div>

              {/* nodes */}
              {NODES.map((n) => {
                const rad = (n.angle * Math.PI) / 180;
                const x = Math.cos(rad) * R;
                const y = Math.sin(rad) * R * 0.85;
                return (
                  <div key={n.id}
                    className="absolute flex items-center gap-2"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    <span
                      className="h-7 w-7 rounded-full grid place-items-center border"
                      style={{ borderColor: n.color, background: `${n.color}22`, boxShadow: `0 0 18px ${n.color}80` }}
                    >
                      <Target size={11} color={n.color} />
                    </span>
                    <div className="whitespace-nowrap">
                      <div className="text-white text-[10px] font-medium">{n.label}</div>
                      <div className="text-white/50 text-[8px]">{n.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* footer cards */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                <div className="text-[9px] text-white/40 mb-1">Startup Health Score</div>
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 rounded-full grid place-items-center"
                    style={{ background: "conic-gradient(#D9FF50 0deg 313deg, rgba(255,255,255,0.08) 313deg 360deg)" }}>
                    <span className="absolute inset-1 rounded-full bg-[#0B0F1F] grid place-items-center text-white font-bold text-sm">87</span>
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Excellent</div>
                    <div className="text-white/40 text-[8px]">Outperforming 72% of peers</div>
                  </div>
                  <svg viewBox="0 0 60 24" className="ml-auto w-14 h-6">
                    <path d="M2 18 L 12 14 L 22 16 L 32 8 L 42 10 L 58 2" stroke="#D9FF50" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                <div className="text-[9px] text-white/40 mb-1">Next Recommended Action</div>
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-violet/20 grid place-items-center">
                    <Eye size={12} className="text-violet" />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Validate pricing strategy</div>
                    <div className="text-white/40 text-[8px]">Impact: High · Effort: Medium</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Intelligence Feed */}
          <div className="w-[180px] p-4 border-l border-white/5 bg-black/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-[10px] font-semibold">Intelligence Feed</span>
              <span className="text-violet text-[8px]">View All</span>
            </div>
            <div className="space-y-3">
              {FEED.map((f, i) => (
                <div key={i} className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
                  <div className="flex items-start gap-2">
                    <span className="h-5 w-5 rounded-full grid place-items-center mt-0.5"
                      style={{ background: `${f.color}22`, boxShadow: `0 0 8px ${f.color}66` }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: f.color }} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] font-semibold" style={{ color: f.color }}>{f.title}</div>
                      <div className="text-[8px] text-white/60 leading-tight mt-0.5">{f.body}</div>
                      <div className="text-[7px] text-white/30 mt-1">{f.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
