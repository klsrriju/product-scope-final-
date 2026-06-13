import { motion } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { FEATURE_GENOME, COMPETITORS } from "@/lib/mockData";

const TIERS = {
  common: { color: "#52525B", label: "Common" },
  hidden: { color: "#00C2FF", label: "Hidden" },
  new: { color: "#D9FF50", label: "New" },
};

export default function FeatureGenome({ phase }) {
  return (
    <ModuleShell
      eyebrow="04 / Feature Genome"
      title="Decode what makes your product native."
      description="Every feature becomes a base pair. Gaps are unclaimed territory."
      testId="module-genome"
      phase={phase}
    >
      <div className="flex gap-3 mb-8">
        {Object.entries(TIERS).map(([k, v]) => (
          <div key={k} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: v.color, boxShadow: `0 0 10px ${v.color}` }} />
            <span className="mono-label">{v.label}</span>
          </div>
        ))}
      </div>

      <div className="relative">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 360" preserveAspectRatio="none">
          <defs>
            <linearGradient id="strand" x1="0" x2="1">
              <stop offset="0%" stopColor="#6D5DFB" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00C2FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path d="M 0 100 Q 150 40 300 100 T 600 100 T 900 100 T 1200 100" stroke="url(#strand)" strokeWidth="1.5" fill="none" />
          <path d="M 0 260 Q 150 320 300 260 T 600 260 T 900 260 T 1200 260" stroke="url(#strand)" strokeWidth="1.5" fill="none" />
        </svg>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-6">
          {FEATURE_GENOME.map((f, i) => {
            const t = TIERS[f.tier];
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                data-testid={`gene-${f.id}`}
                className="group relative"
              >
                <div className="absolute -top-2 left-4 mono-label text-white/40">{String(i + 1).padStart(2, "0")}</div>
                <div className="relative rounded-2xl p-5 glass hover:border-white/20 transition flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color, boxShadow: `0 0 12px ${t.color}` }} />
                    <span className="mono-label" style={{ color: t.color }}>{t.label}</span>
                  </div>
                  <h4 className="font-display text-xl font-bold leading-tight mb-6">{f.label}</h4>
                  
                  <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/40">In Our Product</span>
                      <span className={`font-mono ${f.hasOurProduct ? "text-lime" : "text-[#FF4D6D]"}`}>
                        {f.hasOurProduct ? "YES" : "NO"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/40">Competitors</span>
                      <span className="text-white font-mono">{f.competitors} / {COMPETITORS.length}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 glass rounded-3xl p-8">
        <h3 className="font-display text-2xl font-bold mb-6 text-white">Competitor Price Analysis</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {COMPETITORS.map((c) => (
            <div key={c.id} className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h4 className="font-bold text-lg text-white mb-1">{c.name}</h4>
              <p className="text-xs text-white/50 font-mono mb-4">Funding: {c.funding}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Base Price</span>
                  <span className="font-mono text-white/90">
                    {c.threat > 0.7 ? "$49/mo" : c.threat > 0.5 ? "$29/mo" : "$19/mo"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Enterprise</span>
                  <span className="font-mono text-white/90">
                    {c.threat > 0.6 ? "Contact Sales" : "$99/mo"}
                  </span>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-gradient-to-br from-violet/20 to-cyan/20 border border-violet/30 rounded-2xl p-5 flex flex-col justify-center">
            <h4 className="font-bold text-lg text-white mb-2">Our Proposed Pricing</h4>
            <div className="text-3xl font-display font-black text-lime mb-2">$39<span className="text-lg text-white/50">/mo</span></div>
            <p className="text-xs text-white/60">Positioned slightly below high-threat competitors while offering unique differentiators.</p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-6">
        {[
          { k: "Genome breadth", v: `${FEATURE_GENOME.length}`, d: "Mapped features" },
          { k: "Differentiation", v: `${FEATURE_GENOME.filter(f => f.tier === "new").length}`, d: "Unique signal" },
          { k: "Unclaimed gaps", v: `${FEATURE_GENOME.filter(f => f.tier === "hidden").length}`, d: "Greenfield" },
        ].map(s => (
          <div key={s.k} className="glass rounded-2xl p-5">
            <div className="mono-label mb-2">{s.k}</div>
            <div className="font-display text-3xl font-bold">{s.v}</div>
            <div className="text-xs text-white/40 mt-1">{s.d}</div>
          </div>
        ))}
      </div>
    </ModuleShell>
  );
}
