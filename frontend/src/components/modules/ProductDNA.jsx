import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ModuleShell from "@/components/ModuleShell";
import IntelligenceCore from "@/components/IntelligenceCore";
import { PRODUCT_DNA } from "@/lib/mockData";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowRight, Sparkles, Loader2 } from "lucide-react";

export default function ProductDNAModule({ phase }) {
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const [features, setFeatures] = useState("");
  const [differentiator, setDifferentiator] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [url, setUrl] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(() => {
    return localStorage.getItem("dna-submitted") === "true";
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!idea || !features || !differentiator || !price || !duration) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    toast.info("Analyzing market wedge & synthesizing startup DNA...");

    // Store in localStorage
    localStorage.setItem("user-idea", idea);
    localStorage.setItem("user-features", features);
    localStorage.setItem("user-differentiator", differentiator);
    localStorage.setItem("user-price", price);
    localStorage.setItem("user-duration", duration);
    localStorage.setItem("user-url", url);
    localStorage.setItem("dna-submitted", "true");

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Startup DNA generated successfully!");
      
      // Auto-navigate after 2 seconds
      setTimeout(() => {
        navigate("/command/radar");
      }, 2000);
    }, 1500);
  };

  const resetForm = () => {
    localStorage.removeItem("dna-submitted");
    setSubmitted(false);
    setIdea("");
    setFeatures("");
    setDifferentiator("");
    setPrice("");
    setDuration("");
    setUrl("");
  };

  return (
    <ModuleShell
      eyebrow="Product DNA"
      title={<span className="text-3xl md:text-4xl">The genetic code of your startup.</span>}
      description="Enter your idea to compile a live strategic blueprint."
      testId="module-dna"
      phase={phase}
    >
      <div className="flex flex-col items-center max-w-2xl mx-auto w-full gap-10">
        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="w-full space-y-5 glass-strong p-8 rounded-3xl border border-white/10"
          >
            <h3 className="text-xl font-bold tracking-tight mb-2">Startup Intake</h3>
            
            <div>
              <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">What is your startup idea? *</label>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="e.g. An AI agent for code reviews that integrates with GitHub Actions..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">What are the key features? *</label>
              <textarea
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                placeholder="e.g. PR comments, summarization, security scans..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">What feature is different from existing tools? *</label>
              <input
                type="text"
                value={differentiator}
                onChange={(e) => setDifferentiator(e.target.value)}
                placeholder="e.g. Full codebase context understanding"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">Price / Prize *</label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. $19/mo"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">Duration (Weeks) *</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 6"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-white/50 mb-1.5">Website URL (Optional)</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://myproject.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-white/30 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl btn-primary font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:brightness-110 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating DNA...
                </>
              ) : (
                <>
                  Generate Startup DNA
                  <Sparkles size={16} />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div>
              <div className="mono-label mb-2">Codename</div>
              <h2 className="font-display text-6xl font-black tracking-tighter">{PRODUCT_DNA.name}</h2>
              <p className="text-secondary mt-2 text-lg">{localStorage.getItem("user-idea") || PRODUCT_DNA.tagline}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden">
              {[
                ["Idea", localStorage.getItem("user-idea") || PRODUCT_DNA.problem],
                ["Key Features", localStorage.getItem("user-features") || PRODUCT_DNA.solution],
                ["Differentiator", localStorage.getItem("user-differentiator") || PRODUCT_DNA.positioning],
                ["Pricing Structure", localStorage.getItem("user-price") || "Subscription"],
                ["Duration", `${localStorage.getItem("user-duration") || "4"} Weeks`],
                ["Workspace URL", localStorage.getItem("user-url") || "Not provided"],
              ].map(([k, v]) => (
                <div key={k} className="bg-surface1 p-5">
                  <div className="mono-label mb-2">{k}</div>
                  <p className="text-sm text-white/85 leading-relaxed">{v}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                onClick={resetForm}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-xs font-mono uppercase text-white/40 hover:text-white transition"
              >
                Reset Intake
              </button>
              <div className="flex items-center gap-2 text-xs font-mono text-white/50 animate-pulse">
                <span>Auto-advancing to Market Radar</span>
                <ArrowRight size={12} />
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex items-center justify-center lg:mt-12"
        >
          <IntelligenceCore size={460} />
        </motion.div>
      </div>
    </ModuleShell>
  );
}
