import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import FloatingDock from "@/components/FloatingDock";
import IntelligenceFeed from "@/components/IntelligenceFeed";
import { MODULES } from "@/lib/mockData";
import Orb from "@/components/Orb";

import Overview from "@/components/modules/Overview";
import ProductDNA from "@/components/modules/ProductDNA";
import MarketRadar from "@/components/modules/MarketRadar";
import FeatureGenome from "@/components/modules/FeatureGenome";
import PersonaLab from "@/components/modules/PersonaLab";
import SimulationChamber from "@/components/modules/SimulationChamber";
import ThreatEngine from "@/components/modules/ThreatEngine";
import LaunchCenter from "@/components/modules/LaunchCenter";

const MAP = {
  dna: ProductDNA,
  radar: MarketRadar,
  genome: FeatureGenome,
  personas: PersonaLab,
  simulation: SimulationChamber,
  threats: ThreatEngine,
  launch: LaunchCenter,
};

const MODULE_ORDER = ["dna", "radar", "genome", "personas", "simulation", "threats", "launch"];

// Determine navigation direction for 3D slide
function getDirection(from, to) {
  const fi = MODULE_ORDER.indexOf(from);
  const ti = MODULE_ORDER.indexOf(to);
  if (fi === -1 || ti === -1) return 1;
  return ti > fi ? 1 : -1;
}

// Variants: slide + depth for 3D feel
function makeVariants(dir) {
  return {
    initial: {
      x: dir * 80,
      opacity: 0,
      scale: 0.97,
      rotateY: dir * 6,
      filter: "blur(4px)",
    },
    animate: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      filter: "blur(0px)",
      transition: { duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: {
      x: dir * -60,
      opacity: 0,
      scale: 0.96,
      rotateY: dir * -5,
      filter: "blur(3px)",
      transition: { duration: 0.22, ease: [0.55, 0, 1, 0.45] },
    },
  };
}

export default function Command() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const prevModuleRef = useRef(null);
  const active = moduleId && MAP[moduleId] ? moduleId : "dna";
  const Active = MAP[active];
  const phase = "startup";
  const isHack = false;
  const [navDir, setNavDir] = useState(1);

  useEffect(() => {
    document.title = `ProdScope AI — ${active}`;
  }, [active]);

  // Compute direction whenever active changes
  useEffect(() => {
    if (prevModuleRef.current && prevModuleRef.current !== active) {
      setNavDir(getDirection(prevModuleRef.current, active));
    }
    prevModuleRef.current = active;
  }, [active]);

  const handleNavigate = (id) => {
    navigate(`/command/${id}`);
  };

  const variants = makeVariants(navDir);

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden text-white grain-overlay transition-colors duration-700 ${isHack ? "theme-hack" : "bg-void"}`}
      data-testid="command-center"
      data-phase={phase}
      style={{ perspective: "1200px" }}
    >
      {/* Textured grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        {isHack ? (
          <>
            <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-35"
              style={{ background: "radial-gradient(circle, rgba(255,23,68,0.55) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(255,138,61,0.45) 0%, transparent 70%)" }} />
          </>
        ) : (
          <>
            <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(109,93,251,0.4) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-25"
              style={{ background: "radial-gradient(circle, rgba(0,194,255,0.4) 0%, transparent 70%)" }} />
          </>
        )}
      </div>

      {/* orb background (large, subtle) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div style={{ position: "absolute", right: "6%", top: "6%", width: 520, height: 520, opacity: 0.95 }}>
          <Orb phase={phase} />
        </div>
      </div>

      {/* top-left identity */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-3" data-testid="cc-identity">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 group">
          <span
            className="relative h-2.5 w-2.5 rounded-full"
            style={{
              background: isHack ? "#FF1744" : "#6D5DFB",
              boxShadow: `0 0 12px ${isHack ? "#FF1744" : "#6D5DFB"}`,
            }}
          />
          <span className="font-display text-2xl font-bold tracking-tight group-hover:opacity-80 transition">Product Scope</span>
          <span className="mono-label text-white/40">AI</span>
        </button>
      </div>


      {/* 3D animated module container */}
      <div style={{ transformStyle: "preserve-3d", height: "100%", width: "100%" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ transformStyle: "preserve-3d", height: "100%", width: "100%", position: "absolute", inset: 0 }}
          >
            <Active onNavigate={handleNavigate} phase={phase} />
          </motion.div>
        </AnimatePresence>
      </div>

      <IntelligenceFeed phase={phase} />

      <FloatingDock
        modules={MODULES}
        active={active}
        onSelect={handleNavigate}
        phase={phase}
      />
    </div>
  );
}
