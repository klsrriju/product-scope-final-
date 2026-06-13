import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { PERSONAS } from "@/lib/mockData";
import { MessageSquare } from "lucide-react";

function PersonaAvatar({ hue, size = 96 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <defs>
        <radialGradient id={`pg-${hue}`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor={`hsl(${hue}, 95%, 70%)`} stopOpacity="0.9" />
          <stop offset="60%" stopColor={`hsl(${hue}, 80%, 40%)`} stopOpacity="0.25" />
          <stop offset="100%" stopColor="#070707" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#pg-${hue})`} />
      <circle cx="50" cy="40" r="14" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.6" />
      <path d="M22 80 Q50 56 78 80" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.6" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <circle key={i} cx={50 + Math.cos(a) * 44} cy={50 + Math.sin(a) * 44} r="0.6" fill={`hsl(${hue}, 90%, 70%)`} opacity="0.7" />
        );
      })}
    </svg>
  );
}

export default function PersonaLab({ phase }) {
  const [active, setActive] = useState(PERSONAS[0]);
  const [interview, setInterview] = useState(false);

  return (
    <ModuleShell
      eyebrow="05 / Persona Lab"
      title="Synthetic humans you can interview."
      description="Digital twins of your highest-intent users. Pick one. Ask anything."
      testId="module-personas"
      phase={phase}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10">
        <div className="space-y-4">
          {PERSONAS.map((p) => (
            <motion.button
              key={p.id}
              onClick={() => setActive(p)}
              whileHover={{ x: 4 }}
              data-testid={`persona-${p.id}`}
              className={`w-full text-left p-4 rounded-2xl flex items-center gap-4 transition ${
                active.id === p.id ? "glass-strong border-violet/40" : "glass hover:border-white/15"
              }`}
            >
              <div className="shrink-0">
                <PersonaAvatar hue={p.avatarHue} size={56} />
              </div>
              <div>
                <div className="mono-label text-white/40">{p.role}</div>
                <div className="font-display text-lg font-bold leading-tight">{p.codename}</div>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, filter: "blur(10px)", y: 12 }}
            animate={{ opacity: 1, filter: "blur(0)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(10px)", y: -12 }}
            transition={{ duration: 0.4 }}
            data-testid="persona-detail"
          >
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="relative">
                <PersonaAvatar hue={active.avatarHue} size={180} />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 mono-label text-white/40 whitespace-nowrap">
                  Synthetic profile · v2
                </div>
              </div>
              <div className="flex-1">
                <div className="mono-label text-violet">{active.role}</div>
                <h2 className="font-display text-5xl font-black tracking-tighter">{active.codename}</h2>
                <p className="text-secondary mt-1">{active.company}</p>
                <blockquote className="mt-6 border-l-2 border-violet/60 pl-4 text-lg text-white/85 italic leading-snug">
                  “{active.quote}”
                </blockquote>
                <button
                  onClick={() => setInterview(true)}
                  className="btn-primary mt-6"
                  data-testid="persona-interview-btn"
                >
                  <MessageSquare size={16} />
                  Interview this persona
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden mt-10">
              {[
                ["Goals", active.goals],
                ["Pain points", active.pains],
                ["Motivations", active.motivations],
                ["Frustrations", active.frustrations],
              ].map(([k, items]) => (
                <div key={k} className="bg-surface1 p-6">
                  <div className="mono-label mb-3">{k}</div>
                  <ul className="space-y-2">
                    {items.map((it, i) => (
                      <li key={i} className="flex gap-2 text-sm text-white/85">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-violet shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {interview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xl flex items-end md:items-center justify-center p-4"
            onClick={() => setInterview(false)}
            data-testid="persona-interview-modal"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-3xl w-full max-w-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <PersonaAvatar hue={active.avatarHue} size={56} />
                <div>
                  <div className="mono-label text-white/40">Interview · live</div>
                  <div className="font-display text-2xl font-bold">{active.codename}</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-sm text-white/50">You — would you pay $9/seat/month?</div>
                <div className="glass rounded-2xl p-4 text-white/90 text-[15px] leading-relaxed">
                  “I would. But only if the sprint risk forecast is real on day one — not a roadmap promise.
                  At $9 you&apos;re inside my discretionary budget. Above $15, I need procurement.”
                </div>
                <div className="text-sm text-white/50">You — what would make you uninstall?</div>
                <div className="glass rounded-2xl p-4 text-white/90 text-[15px] leading-relaxed">
                  “Notifications. If you ping my team more than once a day, we&apos;re out by week two.”
                </div>
              </div>
              <button onClick={() => setInterview(false)} className="btn-ghost mt-6 w-full justify-center" data-testid="persona-close-btn">
                Close interview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModuleShell>
  );
}
