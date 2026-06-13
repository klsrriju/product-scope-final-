// Sign-in modal — UI only (mocked), JWT/Google can be wired later
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, X, Github } from "lucide-react";
import { toast } from "sonner";

export default function SignInModal({ open, onClose, phase = "startup" }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin"); // signin | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isHack = phase === "hackathon";
  const accent = isHack ? "#FF1744" : "#D9FF50";
  const accentText = isHack ? "#fff" : "#070914";

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Email and password required");
      return;
    }
    toast.success(mode === "signin" ? "Welcome back, Founder." : "Profile created. Spinning up your intel team…");
    setTimeout(() => {
      onClose();
      navigate("/command");
    }, 50);
  };

  const oauth = (provider) => {
    toast.message(`${provider} sign-in coming soon`, { description: "Wire up real auth in the next iteration." });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-2xl flex items-center justify-center p-4"
          onClick={onClose}
          data-testid="signin-modal"
        >
          <motion.div
            initial={{ scale: 0.92, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative glass-strong rounded-3xl w-full max-w-md p-8 overflow-hidden"
          >
            {/* ambient blob */}
            <div className="absolute -top-32 -right-20 h-64 w-64 rounded-full blur-3xl opacity-60"
              style={{ background: `radial-gradient(circle, ${accent}40 0%, transparent 70%)` }} />

            <button onClick={onClose} className="absolute top-4 right-4 h-8 w-8 rounded-full grid place-items-center bg-white/5 hover:bg-white/10 transition" data-testid="signin-close">
              <X size={14} className="text-white/70" />
            </button>

            <div className="relative">
              <div className="mono-label mb-2" style={{ color: accent }}>{mode === "signin" ? "WELCOME BACK" : "JOIN PRODSCOPE"}</div>
              <h2 className="font-display text-3xl font-black tracking-tight">
                {mode === "signin" ? "Sign in to your intel." : "Spin up your intel team."}
              </h2>
              <p className="text-sm text-white/60 mt-1">
                {mode === "signin" ? "Pick up where your research left off." : "Free to start. No credit card."}
              </p>

              {/* OAuth */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  onClick={() => oauth("Google")}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-sm"
                  data-testid="oauth-google"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14">
                    <path d="M21.35 11.1H12v3.2h5.34c-.23 1.46-1.62 4.28-5.34 4.28-3.21 0-5.83-2.66-5.83-5.94S8.79 6.7 12 6.7c1.83 0 3.05.78 3.75 1.45L18.2 5.7C16.66 4.27 14.55 3.4 12 3.4 6.96 3.4 2.88 7.48 2.88 12.52S6.96 21.64 12 21.64c6.93 0 9.5-4.86 9.5-9.36 0-.63-.07-1.12-.15-1.58Z" fill="#fff"/>
                  </svg>
                  Google
                </button>
                <button
                  onClick={() => oauth("GitHub")}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-sm"
                  data-testid="oauth-github"
                >
                  <Github size={14} />
                  GitHub
                </button>
              </div>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-white/10" />
                <span className="mono-label text-white/40">or</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* email form */}
              <form onSubmit={submit} className="space-y-3">
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@startup.co"
                    className="w-full pl-9 pr-3 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
                    data-testid="signin-email"
                  />
                </div>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
                    data-testid="signin-password"
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-sm"
                  style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: accentText, boxShadow: `0 12px 32px ${accent}55` }}
                  data-testid="signin-submit"
                >
                  {mode === "signin" ? "Sign in" : "Create my intelligence profile"}
                </motion.button>
              </form>

              <div className="text-center text-xs text-white/50 mt-5">
                {mode === "signin" ? "New to ProdScope?" : "Already have an account?"}{" "}
                <button
                  onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                  className="font-semibold underline-offset-2 hover:underline"
                  style={{ color: accent }}
                  data-testid="signin-switch-mode"
                >
                  {mode === "signin" ? "Create a profile" : "Sign in"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
