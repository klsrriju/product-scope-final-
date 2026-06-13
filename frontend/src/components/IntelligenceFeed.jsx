import { motion } from "framer-motion";
import { INTEL_FEED } from "@/lib/mockData";
import { Sparkles } from "lucide-react";

const TYPE_COLOR = {
  competitor: "#FF4D6D",
  funding: "#6D5DFB",
  market: "#00C2FF",
  signal: "#FFFFFF",
  opportunity: "#6D5DFB",
};

export default function IntelligenceFeed({ phase = "startup" }) {
  return (
    <aside
      data-testid="intelligence-feed"
      className="hidden xl:flex fixed right-6 top-6 bottom-28 w-[320px] z-30 flex-col"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-violet" />
          <span className="mono-label text-white/60">Intelligence feed</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono">
          <span className="dot animate-pulse-glow" />
          <span>STREAMING</span>
        </div>
      </div>

      <div className="relative flex-1 overflow-y-auto no-scrollbar pl-5 border-l border-white/5">
        {INTEL_FEED.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="relative group mb-7 pr-2"
            data-testid={`feed-item-${item.id}`}
          >
            <span
              className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full"
              style={{
                background: TYPE_COLOR[item.type] ?? "#6D5DFB",
                boxShadow: `0 0 12px ${TYPE_COLOR[item.type] ?? "#6D5DFB"}`,
              }}
            />
            <div className="flex items-center gap-2 mb-1">
              <span className="mono-label text-white/30">{item.time} ago</span>
              <span className="mono-label" style={{ color: TYPE_COLOR[item.type] }}>{item.type}</span>
            </div>
            <p className="text-sm text-white leading-snug font-medium">{item.title}</p>
            <p className="text-[12px] text-white/50 leading-snug mt-1">{item.body}</p>
          </motion.div>
        ))}
        <div className="text-center py-4 text-[10px] uppercase tracking-[0.3em] text-white/20 font-mono">
          ◦ end of stream ◦
        </div>
      </div>
    </aside>
  );
}
