import ModuleShell from "@/components/ModuleShell";
import { LAUNCH_PLAN } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Check, Rocket } from "lucide-react";

export default function LaunchCenter({ phase }) {
  return (
    <ModuleShell
      eyebrow="08 / Launch Command"
      title="Mission control for your go-to-market."
      description="Strategy, pricing, sequencing, and roadmap — generated from every signal we've gathered."
      testId="module-launch"
      phase={phase}
    >
      {/* Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 mb-14">
        <div className="glass-strong rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full blur-3xl" style={{ background: "rgba(109,93,251,0.4)" }} />
          <div className="mono-label text-violet mb-4">Strategic recommendations</div>
          <ol className="space-y-4">
            {LAUNCH_PLAN.recommendations.map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4"
                data-testid={`launch-rec-${i}`}
              >
                <span className="font-display text-2xl font-black text-white/15 w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-white/90 leading-relaxed">{r}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="glass rounded-3xl p-8 flex flex-col">
          <div className="mono-label text-cyan mb-4">Launch posture</div>
          <h3 className="font-display text-3xl font-bold leading-tight">
            Ship narrow.<br />Win the narrative.<br />Expand from there.
          </h3>
          <div className="mt-auto pt-6 border-t border-white/5 flex items-center gap-3">
            <span className="dot animate-pulse-glow" />
            <span className="mono-label text-white/50">Posture confidence · 91%</span>
          </div>
        </div>
      </div>

      {/* GTM phases */}
      <div className="mb-14">
        <h2 className="font-display text-3xl font-bold mb-6">GTM sequencing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {LAUNCH_PLAN.gtm.map((g, i) => (
            <motion.div
              key={g.phase}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative glass rounded-2xl p-6 hover:border-white/20 transition"
              data-testid={`gtm-${i}`}
            >
              <div className="mono-label text-violet mb-2">{g.phase}</div>
              <h4 className="font-display text-xl font-bold leading-tight">{g.title}</h4>
              <p className="text-sm text-white/60 mt-2 leading-snug">{g.body}</p>
              <div className="absolute top-4 right-4 font-display text-3xl font-black text-white/10">0{i + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="mb-14">
        <h2 className="font-display text-3xl font-bold mb-6">Pricing architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-3xl overflow-hidden">
          {LAUNCH_PLAN.pricing.map((p) => (
            <div
              key={p.tier}
              className={`p-8 ${p.recommended ? "bg-gradient-to-b from-violet/15 to-surface1 relative" : "bg-surface1"}`}
              data-testid={`pricing-${p.tier.toLowerCase()}`}
            >
              {p.recommended && (
                <span className="absolute top-4 right-4 mono-label text-violet">Recommended</span>
              )}
              <div className="mono-label text-white/50">{p.tier}</div>
              <div className="flex items-baseline gap-1 mt-2 mb-6">
                <span className="font-display text-5xl font-black">{p.price}</span>
                {p.suffix && <span className="text-white/40 text-sm">{p.suffix}</span>}
              </div>
              <ul className="space-y-2">
                {p.perks.map((perk, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                    <Check size={14} className="text-violet shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      <div>
        <h2 className="font-display text-3xl font-bold mb-6">Roadmap intelligence</h2>
        <div className="space-y-3">
          {LAUNCH_PLAN.roadmap.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-6 glass rounded-2xl px-6 py-4"
              data-testid={`roadmap-${i}`}
            >
              <div className="mono-label text-violet w-12">{r.quarter}</div>
              <div className="flex-1 font-medium text-white">{r.title}</div>
              <div className="mono-label">
                <span className={r.status === "in-progress" ? "text-cyan" : "text-white/40"}>
                  {r.status === "in-progress" ? "● IN PROGRESS" : "○ PLANNED"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex justify-center">
        <button className="btn-primary" data-testid="launch-export-btn">
          <Rocket size={16} />
          Export launch brief
        </button>
      </div>
    </ModuleShell>
  );
}
