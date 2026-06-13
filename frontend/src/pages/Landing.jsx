import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, Sparkles, Check, Star, User, Zap, Rocket,
} from "lucide-react";
import DashboardMockup from "@/components/landing/DashboardMockup";
import DNAHelix from "@/components/landing/DNAHelix";
import CrystalBall from "@/components/landing/CrystalBall";
import RocketLaunch from "@/components/landing/RocketLaunch";
import PlanetP from "@/components/landing/PlanetP";
import IntelNetwork from "@/components/landing/IntelNetwork";
import IntelligenceCore from "@/components/IntelligenceCore";
import Orb from "@/components/Orb";
import PhaseToggle from "@/components/landing/PhaseToggle";
import PhaseJourney from "@/components/landing/PhaseJourney";
import PhaseTransition from "@/components/landing/PhaseTransition";
import { useClickSparks } from "@/hooks/useClickSparks";

const NAV = [
  { id: "home", label: "Home", target: "hero" },
  { id: "features", label: "Features", target: "section-landing" },
  { id: "how", label: "How it Works", target: "phase-journey" },
  { id: "pricing", label: "Pricing", target: "pricing" },
  { id: "about", label: "About", target: "final-cta" },
];

const PHASE_COPY = {
  startup: {
    badge: "AI-Powered Startup Intelligence",
    badgeIcon: "✨",
    h1Top: "Understand",
    h1Mid: "Markets.",
    h1Accent: "Build",
    h1Bot: "What Wins.",
    desc: "ProdScope AI is your startup\u2019s intelligence operating system. We research, analyze, simulate, and predict — so you can build smarter, faster, and ahead of the curve.",
    cta: "Create Your Intelligence Profile",
    note: "It\u2019s Free\nto Start!",
    accent: "#D9FF50",
    accentText: "text-lime",
    accentBgClass: "btn-primary",
    chipBorder: "border-lime/60",
    chipText: "text-lime",
    sparkIcon: Sparkles,
    journeyHeadlinePrefix: "Scale with conviction.",
    moduleEmojis: { dna: "🧬", radar: "🛰️", genome: "🧪", personas: "🧑‍💼", simulation: "📈", threats: "🛡️", launch: "🚀", continuous: "📡" },
  },
  hackathon: {
    badge: "48 Hours · Hackathon Mode",
    badgeIcon: "⚡",
    h1Top: "Skip the",
    h1Mid: "Research.",
    h1Accent: "Ship",
    h1Bot: "What Wins.",
    desc: "Hackathon mode runs every research pass at 10x speed. Get your startup DNA, market radar, and a 48-hour build roadmap in under 60 seconds.",
    cta: "Start the 48-Hour Sprint",
    note: "Ready in\n60 seconds.",
    accent: "#FF1744",
    accentText: "text-[#FF1744]",
    accentBgClass: "btn-hack",
    chipBorder: "border-[#FF1744]/60",
    chipText: "text-[#FF1744]",
    sparkIcon: Zap,
    journeyHeadlinePrefix: "Ship at hackathon speed.",
    moduleEmojis: { dna: "💥", radar: "🎯", genome: "⚙️", personas: "🔥", simulation: "⚡", threats: "💀", launch: "🚀", continuous: "⏱️" },
  },
};

const HACK_LOGOS = ["TechCrunch Disrupt", "ETHGlobal", "MLH", "AngelHack", "PennApps"];
const STARTUP_LOGOS = ["Google", "Y Combinator", "Microsoft", "Zapier", "Notion"];

const PRICING = [
  {
    tier: "Explorer", price: "$0", suffix: "/month", role: "1 Junior Analyst",
    perks: ["Basic Research", "5 Reports / month", "Community Support"],
    cta: "Get Started", featured: false, accent: "#9D5DFB",
  },
  {
    tier: "Builder", price: "$29", suffix: "/month", role: "Full Research Team",
    perks: ["Deep Research", "Unlimited Reports", "Priority Support", "Market Monitoring"],
    cta: "Start Free Trial", featured: true, accent: "#FF3D7A",
  },
  {
    tier: "Startup", price: "$99", suffix: "/month", role: "Intelligence Department",
    perks: ["Advanced Analytics", "Team Collaboration", "24/7 Monitoring", "Custom Insights"],
    cta: "Start Free Trial", featured: false, accent: "#00C2FF",
  },
];

function PillNav({ active, setActive, phase, setPhase, onSignIn }) {
  const navigate = useNavigate();
  const hackSparks = useClickSparks("#FF1744");
  const startupSparks = useClickSparks("#D9FF50");
  const navSparks = useClickSparks(phase === "hackathon" ? "#FF1744" : "#6D5DFB");
  const ctaSparks = useClickSparks(phase === "hackathon" ? "#FF1744" : "#D9FF50");

  const scrollTo = (target, id) => {
    setActive(id);
    const el = document.querySelector(`[data-testid="${target}"]`) || document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-5 left-5 right-5 z-50 max-w-[calc(100%-3rem)]"
      data-testid="pill-nav"
    >
      <div className="pill-nav rounded-full pl-3 pr-2 py-2 flex items-center justify-between gap-3">


        <button onClick={() => navigate("/")} className="flex items-center gap-2 shrink-0 pl-2" data-testid="nav-logo">
          <span className="font-display text-4xl md:text-5xl font-black tracking-tight">
            Product <span className="bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">Scope</span>
          </span>
          <span className="bg-hotpink text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md tracking-wider">AI</span>
        </button>

        <div className="hidden xl:flex items-center gap-1 ml-auto">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={(e) => { navSparks(e); scrollTo(n.target, n.id); }}
              className={`relative px-3.5 py-2 rounded-full text-sm transition-all overflow-hidden ${
                active === n.id
                  ? "bg-violet text-white shadow-[0_4px_16px_rgba(109,93,251,0.45)]"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
              data-testid={`nav-${n.id}`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <button
          onClick={(e) => { ctaSparks(e); navigate("/command/dna"); }}
          className="relative overflow-hidden btn-primary !py-2.5 !px-5 text-sm ml-auto sm:ml-0"
          data-testid="nav-cta"
        >
          Get Started
          <ArrowRight size={14} />
        </button>
      </div>
    </motion.nav>
  );
}

function SectionBadge({ num, label, color = "#D9FF50" }) {
  return (
    <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5">
      <span
        className="h-6 w-6 rounded-full grid place-items-center text-[10px] font-bold"
        style={{ background: color, color: "#070914" }}
      >
        {num}
      </span>
      <span className="mono-label text-white">{label}</span>
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const [active, setActive] = useState("home");
  const phase = "startup";
  const copy = PHASE_COPY[phase];
  const LOGOS = STARTUP_LOGOS;
  const SparkIcon = copy.sparkIcon;
  const ctaSparks = useClickSparks("#D9FF50");

  const setPhase = () => {};

  // Mouse parallax for hero
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px1 = useSpring(useTransform(mx, [0, 1], [-25, 25]), { stiffness: 60, damping: 18 });
  const py1 = useSpring(useTransform(my, [0, 1], [-15, 15]), { stiffness: 60, damping: 18 });
  const px2 = useSpring(useTransform(mx, [0, 1], [20, -20]), { stiffness: 50, damping: 20 });
  const py2 = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 50, damping: 20 });

  useEffect(() => {
    document.title = phase === "hackathon"
      ? "ProdScope AI — 48-Hour Hackathon Mode"
      : "ProdScope AI — Understand Markets. Build What Wins.";
  }, [phase]);

  const handleMouse = (e) => {
    const w = window.innerWidth, h = window.innerHeight;
    mx.set(e.clientX / w);
    my.set(e.clientY / h);
  };

  return (
    <main
      className={`relative min-h-screen text-white overflow-x-hidden transition-colors duration-700 ${phase === "hackathon" ? "theme-hack" : "bg-void"} landing-textured`}
      onMouseMove={handleMouse}
      data-testid="landing-root"
      data-phase={phase}
    >
      <PillNav active={active} setActive={setActive} phase={phase} setPhase={setPhase} />

      {/* =========================================================================
          HERO
      ========================================================================== */}
      <section id="hero" className="relative pt-32 pb-24 md:pt-36 md:pb-28">
        {/* parallax blobs */}
        {phase === "startup" ? (
          <>
            <motion.div style={{ x: px1, y: py1 }} className="blob blob-blue h-[600px] w-[600px]" data-anim="blob1" />
            <motion.div style={{ x: px2, y: py2, top: "8%", right: "8%", opacity: 0.7 }} className="blob blob-pink h-[280px] w-[280px]" data-anim="blob2" />
            <div className="blob blob-purple h-[420px] w-[420px]" style={{ top: "35%", right: "-10%" }} />
            <div className="blob blob-cyan h-[200px] w-[200px]" style={{ bottom: "10%", left: "42%", opacity: 0.65 }} />
          </>
        ) : (
          <>
            <motion.div style={{ x: px1, y: py1 }} className="blob blob-red h-[600px] w-[600px]" data-anim="blob1" />
            <motion.div style={{ x: px2, y: py2, top: "8%", right: "8%", opacity: 0.6 }} className="blob blob-orange h-[280px] w-[280px]" data-anim="blob2" />
            <div className="blob blob-red h-[420px] w-[420px]" style={{ top: "35%", right: "-10%", opacity: 0.4 }} />
          </>
        )}
        {/* hero blob layout positions for first blob */}
        <style>{`[data-anim="blob1"] { top: 10%; left: -15%; }`}</style>

        {/* orb */}
        <div className="absolute top-6 right-6 hidden md:block pointer-events-none z-0" style={{ width: 420, height: 420 }}>
          <Orb phase={phase} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_1.1fr] gap-12 items-center">
          <div>
            <motion.div
              key={`badge-${phase}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 mb-8 ${copy.chipBorder}`}
              data-testid="hero-badge"
            >
              <SparkIcon size={14} className={copy.accentText} />
              <span className={`text-xs font-bold tracking-[0.18em] uppercase ${copy.accentText}`}>{copy.badge}</span>
            </motion.div>

            <motion.h1
              key={`h1-${phase}`}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8 }}
              className="font-display font-black tracking-[-0.04em] leading-[0.92] text-[3.4rem] sm:text-[4.2rem] md:text-[5rem] lg:text-[5.6rem]"
              data-testid="hero-headline"
            >
              {copy.h1Top}<br />
              {copy.h1Mid}<br />
              <span className={`${phase === "hackathon" ? "text-[#FF1744] underline-scribble scribble-red" : "text-hotpink underline-scribble"}`}>
                {copy.h1Accent}
              </span><br />
              {copy.h1Bot}
            </motion.h1>

            <motion.p
              key={`desc-${phase}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-8 text-base md:text-lg text-white/65 max-w-xl leading-relaxed"
            >
              {copy.desc}
            </motion.p>

            <motion.div
              key={`cta-${phase}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-10 flex items-center gap-6 flex-wrap"
            >
              <button onClick={(e) => { ctaSparks(e); navigate("/command/dna"); }} className={`relative overflow-hidden ${copy.accentBgClass}`} data-testid="hero-cta-primary">
                {copy.cta}
                <ArrowRight size={16} />
              </button>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 60 40" width="50" height="34" style={{ color: copy.accent }}>
                  <path d="M 4 10 Q 20 25 40 20 T 56 30 M 56 30 L 48 24 M 56 30 L 50 36" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
                <span className="handwriting text-lg whitespace-pre-line" style={{ color: copy.accent }}>{copy.note}</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <DashboardMockup phase={phase} />
          </motion.div>
        </div>
      </section>


      {/* =========================================================================
          ORIGINAL "Build Less. Know More."  (Module 1 — Landing Echo)
      ========================================================================== */}
      <ModuleSection
        num="01"
        chip={`${copy.moduleEmojis.dna ? "" : ""}LANDING PAGE`}
        chipColor={copy.accent}
        title={<>Build Less.<br /><span className={phase === "hackathon" ? "text-hack underline-scribble scribble-red" : "text-hotpink underline-scribble"}>Know More.</span></>}
        body="Your startup deserves an intelligence team before it deserves code."
        cta="Create Intelligence Profile"
        ctaClass={copy.accentBgClass}
        onCta={() => navigate("/command/dna")}
        visual={
          <motion.div
            animate={{ rotateZ: [0, 4, 0, -4, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[460px] w-full flex items-center justify-center"
          >
            <IntelligenceCore size={420} />
          </motion.div>
        }
        blobs={["blue-l", "pink-r"]}
        testId="section-landing"
        phase={phase}
        emoji={copy.moduleEmojis.dna}
      />

      {/* =========================================================================
          MODULE 2 — PRODUCT DNA
      ========================================================================== */}
      <ModuleSection
        num="02"
        chip="PRODUCT DNA"
        chipColor="#9D5DFB"
        title={<>Define Your<br />Startup <span className="text-cyan">DNA</span></>}
        body="Every great startup starts with clarity. Let's build your foundation."
        cta="Next: Market Radar"
        onCta={() => navigate("/command/dna")}
        visual={
          <div className="relative flex items-center justify-center h-[540px] w-full">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[460px] w-[300px] rounded-full blur-3xl opacity-60"
                style={{ background: "radial-gradient(circle, rgba(109,93,251,0.5) 0%, rgba(0,194,255,0.25) 50%, transparent 70%)" }} />
            </div>
            <DNAHelix height={540} palette={["#6D5DFB", "#00C2FF"]} />
            <FloatingPill style={{ top: "8%", right: "6%" }} title="Industry" sub="AI Education" color="#9D5DFB" />
            <FloatingPill style={{ top: "30%", left: "0%" }} title="Problem" sub="Students struggle to study effectively." color="#FF3D7A" />
            <FloatingPill style={{ top: "44%", right: "0%" }} title="Solution" sub="AI-powered study companion." color="#00C2FF" />
            <FloatingPill style={{ bottom: "20%", left: "2%" }} title="Audience" sub="Students, Learners" color="#9D5DFB" />
            <FloatingPill style={{ bottom: "8%", right: "8%" }} title="Stage" sub="Idea Stage" color="#FF8A3D" />
          </div>
        }
        blobs={["purple-r"]}
        testId="section-dna"
        reverse
        phase={phase}
        emoji={copy.moduleEmojis.dna}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 3 — MARKET RADAR
      ========================================================================== */}
      <ModuleSection
        num="03"
        chip="MARKET RADAR"
        chipColor="#00C2FF"
        title={<>Who Owns Your<br /><span className="text-cyan">Market?</span></>}
        body="We scan the universe so you can focus on your mission."
        cta="Next: Feature Genome"
        onCta={() => navigate("/command/radar")}
        visual={<MarketRadarVisual />}
        blobs={["blue-l", "purple-r"]}
        testId="section-radar"
        phase={phase}
        emoji={copy.moduleEmojis.radar}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 4 — FEATURE GENOME
      ========================================================================== */}
      <ModuleSection
        num="04"
        chip="FEATURE GENOME"
        chipColor="#FF3D7A"
        title={<>Decode Products<br />Like <span className="text-hotpink underline-scribble">DNA.</span></>}
        body="We break down every product to reveal patterns, strengths, and gaps."
        cta="Next: Persona Lab"
        onCta={() => navigate("/command/genome")}
        visual={
          <div className="relative flex items-center justify-center h-[540px] w-full">
            <DNAHelix height={520} palette={["#FF3D7A", "#FF8A3D", "#D9FF50", "#00C2FF", "#9D5DFB"]} speed={0.03} />
            <FloatingPill style={{ top: "8%", right: "4%" }} title="AI Chat" color="#9D5DFB" />
            <FloatingPill style={{ top: "30%", right: "8%" }} title="Analytics" color="#00C2FF" />
            <FloatingPill style={{ top: "44%", left: "2%" }} title="Flashcards" color="#FF8A3D" />
            <FloatingPill style={{ bottom: "30%", right: "2%" }} title="Gamification" color="#D9FF50" />
            <FloatingPill style={{ bottom: "16%", left: "4%" }} title="Progress Tracking" color="#FF3D7A" />
            <FloatingPill style={{ bottom: "2%", right: "30%" }} title="Notes" color="#9D5DFB" />
            <div className="absolute bottom-2 left-2 space-y-2 text-xs">
              <div className="flex items-center gap-2"><span className="dot" /><span className="text-white/70">Common</span></div>
              <div className="flex items-center gap-2"><span className="dot dot-cyan" style={{ background: "#FF8A3D", boxShadow: "0 0 10px #FF8A3D" }} /><span className="text-white/70">Rare</span></div>
              <div className="flex items-center gap-2"><span className="dot dot-lime" /><span className="text-white/70">Missing Opportunity</span></div>
            </div>
          </div>
        }
        blobs={["purple-l"]}
        testId="section-genome"
        reverse
        phase={phase}
        emoji={copy.moduleEmojis.genome}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 5 — PERSONA LAB
      ========================================================================== */}
      <ModuleSection
        num="05"
        chip="PERSONA LAB"
        chipColor="#9D5DFB"
        title={<>Talk to Future<br /><span className="text-hotpink">Customers.</span></>}
        body="Real insights from real people. Not guesses, not assumptions."
        cta="Interview Your Users"
        onCta={() => navigate("/command/personas")}
        visual={<PersonaVisual />}
        blobs={["pink-r"]}
        testId="section-personas"
        phase={phase}
        emoji={copy.moduleEmojis.personas}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 6 — SIMULATION CHAMBER
      ========================================================================== */}
      <ModuleSection
        num="06"
        chip="SIMULATION CHAMBER"
        chipColor="#00C2FF"
        title={<>Before You Build.<br /><span className="text-cyan">See What Happens.</span></>}
        body="Simulate outcomes. Reduce risks. Make smarter decisions."
        cta="Next: Opportunity Engine"
        onCta={() => navigate("/command/simulation")}
        visual={
          <div className="relative flex items-center justify-center h-[520px] w-full">
            <CrystalBall size={460} />
            <div className="absolute top-6 right-2 space-y-3">
              <StatPill label="Adoption" value="72%" tone="High" color="#00C2FF" />
              <StatPill label="Retention" value="62%" tone="Good" color="#FFD93D" />
              <StatPill label="Growth Potential" value="8.4/10" tone="High" color="#FF3D7A" />
            </div>
            <div className="absolute bottom-2 left-0 right-0 flex justify-around text-[10px] text-white/40 font-mono">
              {["Launch", "M1", "M3", "M6", "M12"].map((m) => (
                <div key={m} className="flex flex-col items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>
        }
        blobs={["blue-l"]}
        testId="section-simulation"
        reverse
        phase={phase}
        emoji={copy.moduleEmojis.simulation}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 7 — THREAT ENGINE
      ========================================================================== */}
      <ModuleSection
        num="07"
        chip="THREAT ENGINE"
        chipColor="#FF3D7A"
        title={<>See Risks<br /><span className="text-hotpink">Before They</span> Grow.</>}
        body="We track threats so you stay ahead of surprises."
        cta="Next: Launch Command"
        onCta={() => navigate("/command/threats")}
        visual={<ThreatRadarVisual />}
        blobs={["pink-l"]}
        testId="section-threats"
        phase={phase}
        emoji={copy.moduleEmojis.threats}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 8 — LAUNCH COMMAND
      ========================================================================== */}
      <ModuleSection
        num="08"
        chip="LAUNCH COMMAND CENTER"
        chipColor="#D9FF50"
        title={<>Launch With<br /><span className="text-violet">Intelligence.</span></>}
        body="We give you the roadmap, strategy, and timing to win the launch."
        cta="Next: Intelligence Network"
        onCta={() => navigate("/command/launch")}
        visual={
          <div className="relative flex items-center justify-center h-[520px] w-full">
            <RocketLaunch size={500} />
          </div>
        }
        blobs={["purple-r"]}
        testId="section-launch"
        reverse
        phase={phase}
        emoji={copy.moduleEmojis.launch}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          MODULE 9 — CONTINUOUS INTELLIGENCE
      ========================================================================== */}
      <ModuleSection
        num="09"
        chip="CONTINUOUS INTELLIGENCE"
        chipColor="#00C2FF"
        title={<>While You Build.<br /><span className="text-cyan">We Watch.</span></>}
        body="24/7 monitoring across the web so you never miss what matters."
        cta="See Live Intelligence"
        onCta={() => navigate("/command")}
        visual={
          <div className="relative flex items-center justify-center h-[520px] w-full">
            <IntelNetwork size={500} />
          </div>
        }
        blobs={["purple-l"]}
        testId="section-continuous"
        phase={phase}
        emoji={copy.moduleEmojis.continuous}
        ctaClass={copy.accentBgClass}
      />

      {/* =========================================================================
          PRICING
      ========================================================================== */}
      <section id="pricing" className="relative py-24 md:py-32">
        {phase === "hackathon" ? (
          <>
            <div className="blob blob-red h-[520px] w-[520px]" style={{ top: "5%", right: "-15%", opacity: 0.4 }} />
            <div className="blob blob-orange h-[280px] w-[280px]" style={{ bottom: "10%", left: "-5%", opacity: 0.3 }} />
          </>
        ) : (
          <>
            <div className="blob blob-purple h-[520px] w-[520px]" style={{ top: "5%", right: "-15%" }} />
            <div className="blob blob-pink h-[280px] w-[280px]" style={{ bottom: "10%", left: "-5%", opacity: 0.4 }} />
          </>
        )}

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge num={10} label="PRICING PAGE" color={copy.accent} />
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.95] mt-6">
              {phase === "hackathon" ? <>Pick Your<br /><span className="text-[#FF1744]">Sprint Pack.</span></> : <>Choose Your<br /><span className="text-violet">Intelligence Team.</span></>}
            </h2>
            <p className="mt-5 text-white/60 text-lg">{phase === "hackathon" ? "Free during the hackathon. Upgrade when you raise." : "From solo builders to fast-growing startups."}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING.map((p, i) => (
              <motion.div
                key={p.tier}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-3xl p-8 overflow-hidden ${
                  p.featured
                    ? "bg-gradient-to-b from-hotpink/20 to-[#0F1117] border-2 border-hotpink/40"
                    : "bg-[#0F1117] border border-white/8"
                }`}
                data-testid={`pricing-card-${p.tier.toLowerCase()}`}
              >
                {p.featured && (
                  <span className="absolute top-5 right-5 mono-label bg-hotpink/20 text-hotpink px-2 py-1 rounded-full">Most Popular</span>
                )}
                <div className="mono-label" style={{ color: p.accent }}>{p.tier}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-6xl font-black">{p.price}</span>
                  <span className="text-white/40 text-sm">{p.suffix}</span>
                </div>
                <div className="mt-2 text-white/70 text-sm font-medium">{p.role}</div>

                {/* 3D-feel avatar stack */}
                <div className="my-6 flex -space-x-3">
                  {[0, 1, 2].map((j) => (
                    <div
                      key={j}
                      className="h-12 w-12 rounded-full border-2 border-[#0F1117] grid place-items-center"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, hsl(${(i * 60 + j * 40) % 360}, 80%, 60%) 0%, hsl(${(i * 60 + j * 40) % 360}, 80%, 30%) 100%)`,
                        boxShadow: "inset -4px -4px 8px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.3)",
                      }}
                    >
                      <User size={20} className="text-white/90" />
                    </div>
                  ))}
                </div>

                <ul className="space-y-2 mb-8">
                  {p.perks.map((perk, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-white/85">
                      <Check size={14} className="text-lime shrink-0 mt-1" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate("/command/dna")}
                  className={`w-full py-3 rounded-full font-semibold text-sm transition ${
                    p.featured
                      ? "bg-hotpink text-white hover:brightness-110"
                      : "bg-white/5 border border-white/15 text-white hover:bg-white/10"
                  }`}
                  data-testid={`pricing-cta-${p.tier.toLowerCase()}`}
                >
                  {p.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA
      ========================================================================== */}
      <section className="relative py-24 md:py-32" id="final-cta">
        {phase === "hackathon" ? (
          <>
            <div className="blob blob-red h-[400px] w-[400px]" style={{ top: "10%", right: "5%", opacity: 0.5 }} />
            <div className="blob blob-orange h-[260px] w-[260px]" style={{ bottom: "5%", left: "5%", opacity: 0.4 }} />
            <div className="blob blob-red h-[500px] w-[500px]" style={{ top: "30%", left: "50%", transform: "translateX(-50%)", opacity: 0.35 }} />
          </>
        ) : (
          <>
            <div className="blob blob-pink h-[300px] w-[300px]" style={{ top: "10%", right: "5%", opacity: 0.5 }} />
            <div className="blob blob-cyan h-[260px] w-[260px]" style={{ bottom: "5%", left: "5%", opacity: 0.4 }} />
            <div className="blob blob-purple h-[500px] w-[500px]" style={{ top: "30%", left: "50%", transform: "translateX(-50%)", opacity: 0.5 }} />
          </>
        )}

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionBadge num={11} label="FINAL CTA" color={copy.accent} />
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.95] mt-6">
              {phase === "hackathon" ? (
                <>Your Next<br />48 Hours Deserve<br /><span className="text-[#FF1744] underline-scribble scribble-red">Better Intel.</span></>
              ) : (
                <>Your Next<br />Startup Deserves<br /><span className="text-hotpink underline-scribble">Better Decisions.</span></>
              )}
            </h2>
            <p className="mt-6 text-white/65 text-lg max-w-lg">
              {phase === "hackathon" ? "Spin up your hackathon intelligence in 60 seconds." : "Create your intelligence profile and build with confidence."}
            </p>
            <button onClick={() => navigate("/command/dna")} className={`${copy.accentBgClass} mt-8`} data-testid="final-cta">
              {phase === "hackathon" ? "Start the Sprint" : "Create Intelligence Profile"}
              <ArrowRight size={16} />
            </button>
          </div>
          <motion.div
            animate={{ rotateZ: [0, 6, 0, -6, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center justify-center"
          >
            <PlanetP size={500} />
          </motion.div>
        </div>
      </section>

      {/* footer */}
      <footer className="relative border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-5xl font-black tracking-tighter">
              Product <span className="bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">Scope</span>{" "}
              <span className="bg-hotpink text-white text-xs px-1.5 py-0.5 rounded-md align-middle">AI</span>
            </div>
            <p className="mono-label mt-2 text-white/40">© 2026 — Startup Intelligence OS</p>
          </div>
          <div className="flex gap-8 mono-label text-white/40 flex-wrap">
            <span>Manifesto</span><span>Features</span><span>Pricing</span><span>Changelog</span><span>Contact</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable subcomponents below                                       */
/* ------------------------------------------------------------------ */

function ModuleSection({ num, chip, chipColor, title, body, cta, ctaClass = "btn-primary", onCta, visual, blobs = [], testId, reverse, phase, emoji }) {
  const sparks = useClickSparks(chipColor || "#D9FF50");
  return (
    <section className="relative py-24 md:py-28" data-testid={testId}>
      {phase !== "hackathon" && blobs.includes("blue-l") && <div className="blob blob-blue h-[500px] w-[500px]" style={{ top: "5%", left: "-12%" }} />}
      {phase !== "hackathon" && blobs.includes("purple-r") && <div className="blob blob-purple h-[460px] w-[460px]" style={{ top: "10%", right: "-12%" }} />}
      {phase !== "hackathon" && blobs.includes("pink-r") && <div className="blob blob-pink h-[300px] w-[300px]" style={{ top: "20%", right: "5%", opacity: 0.5 }} />}
      {phase !== "hackathon" && blobs.includes("pink-l") && <div className="blob blob-pink h-[300px] w-[300px]" style={{ top: "20%", left: "5%", opacity: 0.5 }} />}
      {phase !== "hackathon" && blobs.includes("purple-l") && <div className="blob blob-purple h-[460px] w-[460px]" style={{ top: "10%", left: "-12%" }} />}
      {phase === "hackathon" && <div className="blob blob-red h-[460px] w-[460px]" style={{ top: "10%", [blobs[0]?.endsWith("-r") ? "right" : "left"]: "-12%", opacity: 0.35 }} />}
      {phase === "hackathon" && <div className="blob blob-orange h-[300px] w-[300px]" style={{ top: "30%", [blobs[0]?.endsWith("-r") ? "left" : "right"]: "10%", opacity: 0.25 }} />}

      <div className={`relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.92] mt-6"
          >
            {title}
          </motion.h2>
          <p className="mt-6 text-white/65 text-lg max-w-lg">{body}</p>
          <button onClick={(e) => { sparks(e); onCta(); }} className={`relative overflow-hidden ${ctaClass} mt-8`} data-testid={`${testId}-cta`}>
            {cta} <ArrowRight size={16} />
          </button>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateY: -12 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
          className="relative perspective-1500"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {visual}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingPill({ title, sub, color, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="absolute glass rounded-2xl px-3 py-2 min-w-[140px]"
      style={style}
    >
      <div className="text-xs font-semibold" style={{ color }}>{title}</div>
      {sub && <div className="text-[10px] text-white/60 leading-snug mt-0.5">{sub}</div>}
    </motion.div>
  );
}

function StatPill({ label, value, tone, color }) {
  return (
    <div className="glass rounded-xl px-3 py-2 min-w-[140px]">
      <div className="text-[10px] text-white/40 uppercase tracking-wider">{label}</div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs font-bold" style={{ color }}>{tone}</span>
        <span className="font-display font-black text-lg" style={{ color }}>{value}</span>
      </div>
    </div>
  );
}

function MarketRadarVisual() {
  const COMPETITORS = [
    { name: "QuizWhiz", angle: 200, r: 0.45, color: "#FFD93D" },
    { name: "StudyBuddy", angle: -40, r: 0.55, color: "#00C2FF" },
    { name: "LearnMate AI", angle: 30, r: 0.78, color: "#D9FF50" },
    { name: "SmartNotes", angle: 180, r: 0.85, color: "#FF3D7A" },
    { name: "MindMaster", angle: 90, r: 0.62, color: "#FFD93D" },
  ];
  return (
    <div className="relative flex items-center justify-center h-[540px] w-full">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[420px] w-[420px] rounded-full blur-3xl opacity-50"
          style={{ background: "radial-gradient(circle, rgba(0,194,255,0.4) 0%, transparent 70%)" }} />
      </div>
      <div className="relative h-[460px] w-[460px] rounded-full"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,194,255,0.18) 0%, rgba(7,9,20,0.95) 60%)" }}>
        {[1, 0.78, 0.55, 0.32].map((r, i) => (
          <div key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20"
            style={{ width: 460 * r, height: 460 * r }}
          />
        ))}
        {/* sweep */}
        <div className="absolute inset-0 rounded-full overflow-hidden animate-radar-sweep">
          <div className="absolute inset-0" style={{
            background: "conic-gradient(from 0deg, rgba(0,194,255,0.5) 0deg, rgba(0,194,255,0) 90deg, transparent 360deg)",
          }} />
        </div>
        {/* center YOU */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full grid place-items-center"
          style={{ background: "radial-gradient(circle, #00C2FF 0%, #0D4A6E 80%)", boxShadow: "0 0 30px #00C2FF, inset -8px -8px 16px rgba(0,0,0,0.4)" }}
        >
          <span className="font-display font-black text-white">YOU</span>
        </div>
        {/* competitors */}
        {COMPETITORS.map((c, i) => {
          const rad = (c.angle * Math.PI) / 180;
          const x = Math.cos(rad) * 50 * c.r;
          const y = Math.sin(rad) * 50 * c.r;
          return (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="absolute flex items-center gap-2"
              style={{ left: `${50 + x}%`, top: `${50 + y}%`, transform: "translate(-50%, -50%)" }}
            >
              <span className="h-8 w-8 rounded-full grid place-items-center text-xs font-bold shrink-0"
                style={{ background: `radial-gradient(circle, ${c.color}, ${c.color}33)`, color: "#fff", boxShadow: `0 0 16px ${c.color}80` }}>
                <Star size={12} />
              </span>
              <span className="text-xs font-medium text-white whitespace-nowrap">{c.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ThreatRadarVisual() {
  const THREATS = [
    { label: "New Competitor", sub: "Detected", angle: -45, r: 0.7, color: "#FF3D7A" },
    { label: "Feature", sub: "Copy Risk", angle: 35, r: 0.78, color: "#FF8A3D" },
    { label: "Price War", sub: "Risk", angle: 180, r: 0.7, color: "#FF3D7A" },
    { label: "Market", sub: "Saturation", angle: 120, r: 0.85, color: "#FF8A3D" },
  ];
  return (
    <div className="relative flex items-center justify-center h-[540px] w-full">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[420px] w-[420px] rounded-full blur-3xl opacity-50"
          style={{ background: "radial-gradient(circle, rgba(255,61,122,0.5) 0%, transparent 70%)" }} />
      </div>
      <div className="relative h-[460px] w-[460px] rounded-full"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,61,122,0.15) 0%, rgba(7,9,20,0.95) 60%)" }}>
        {[1, 0.78, 0.55, 0.32].map((r, i) => (
          <div key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-hotpink/30"
            style={{ width: 460 * r, height: 460 * r }}
          />
        ))}
        <div className="absolute inset-0 rounded-full overflow-hidden animate-radar-sweep">
          <div className="absolute inset-0" style={{
            background: "conic-gradient(from 0deg, rgba(255,61,122,0.5) 0deg, rgba(255,61,122,0) 90deg, transparent 360deg)",
          }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full grid place-items-center"
          style={{ background: "radial-gradient(circle, #00C2FF 0%, #0D4A6E 80%)", boxShadow: "0 0 30px #00C2FF" }}>
          <span className="font-display font-black text-white">YOU</span>
        </div>
        {THREATS.map((t, i) => {
          const rad = (t.angle * Math.PI) / 180;
          const x = Math.cos(rad) * 50 * t.r;
          const y = Math.sin(rad) * 50 * t.r;
          return (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="absolute flex items-center gap-2"
              style={{ left: `${50 + x}%`, top: `${50 + y}%`, transform: "translate(-50%, -50%)" }}
            >
              <span className="h-9 w-9 rounded-full grid place-items-center shrink-0"
                style={{ background: `radial-gradient(circle, ${t.color}cc, ${t.color}33)`, boxShadow: `0 0 16px ${t.color}` }}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#fff"><path d="M12 2 L2 22 L22 22 Z" stroke="#fff" strokeWidth="2" fill="none" /></svg>
              </span>
              <div className="glass rounded-lg px-2 py-1 whitespace-nowrap">
                <div className="text-xs font-bold" style={{ color: t.color }}>{t.label}</div>
                {t.sub && <div className="text-[10px] text-white/60">{t.sub}</div>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function PersonaVisual() {
  const PEOPLE = [
    { name: "Ananya", role: "Student", note: "Wants better study planning and focus.", hue: 320, side: "right", offset: { top: "0%", right: "0%" } },
    { name: "Rohan", role: "Founder", note: "Needs analytics to improve outcomes.", hue: 200, side: "left", offset: { top: "32%", left: "0%" } },
    { name: "Meera", role: "Working Professional", note: "Learns at night after work.", hue: 280, side: "right", offset: { bottom: "0%", right: "5%" } },
  ];
  return (
    <div className="relative h-[560px] w-full">
      {PEOPLE.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="absolute flex items-center gap-4"
          style={p.offset}
        >
          {p.side === "left" && <PersonaCard {...p} />}
          <Avatar3D hue={p.hue} />
          {p.side === "right" && <PersonaCard {...p} />}
        </motion.div>
      ))}
    </div>
  );
}

function Avatar3D({ hue }) {
  return (
    <div className="relative h-32 w-32 shrink-0">
      <div className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 25%, hsl(${hue}, 85%, 65%) 0%, hsl(${hue}, 70%, 35%) 60%, hsl(${hue + 30}, 60%, 20%) 100%)`,
          boxShadow: `0 12px 32px hsl(${hue}, 70%, 30%), inset -10px -10px 24px rgba(0,0,0,0.4), inset 8px 8px 20px rgba(255,255,255,0.15)`,
        }}
      />
      {/* face features */}
      <div className="absolute inset-0">
        {/* hair top */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-10 w-20 rounded-t-full"
          style={{ background: `linear-gradient(180deg, hsl(${hue - 20}, 50%, 15%), hsl(${hue - 20}, 50%, 25%))` }} />
        {/* eyes */}
        <div className="absolute top-12 left-9 h-2.5 w-2.5 rounded-full bg-black" />
        <div className="absolute top-12 right-9 h-2.5 w-2.5 rounded-full bg-black" />
        <div className="absolute top-11 left-9 h-1 w-1 rounded-full bg-white" />
        <div className="absolute top-11 right-9 h-1 w-1 rounded-full bg-white" />
        {/* glasses */}
        <div className="absolute top-12 left-6 right-6 h-3 border-2 border-black/70 rounded-full" style={{ background: "transparent" }} />
        {/* mouth */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 h-2 w-6 rounded-b-full border-b-2 border-pink-700" />
        {/* cheek glow */}
        <div className="absolute bottom-9 left-5 h-2.5 w-2.5 rounded-full bg-pink-400/40 blur-sm" />
        <div className="absolute bottom-9 right-5 h-2.5 w-2.5 rounded-full bg-pink-400/40 blur-sm" />
      </div>
    </div>
  );
}

function PersonaCard({ name, role, note }) {
  return (
    <div className="glass-strong rounded-2xl px-4 py-3 min-w-[200px] max-w-[240px]">
      <div className="font-display text-lg font-bold text-white">{name}</div>
      <div className="text-xs text-violet font-semibold">{role}</div>
      <p className="text-xs text-white/65 mt-1.5 leading-snug">{note}</p>
    </div>
  );
}
