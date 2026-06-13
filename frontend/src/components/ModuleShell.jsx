import { motion } from "framer-motion";

export default function ModuleShell({ eyebrow, title, description, children, testId, phase = "startup" }) {
  const accent = phase === "hackathon" ? "text-[#FF1744]" : "text-violet";
  return (
    <motion.section
      data-testid={testId}
      initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      exit={{ opacity: 0, filter: "blur(12px)", y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 overflow-y-auto no-scrollbar pt-20 pb-36 px-8 md:px-16 xl:pr-[380px]"
    >
      <header className="max-w-3xl mb-10">
        <div className={`mono-label mb-3 ${accent}`}>
          {eyebrow ? eyebrow.replace(/^\d+\s*\/\s*/, "") : ""}
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-black tracking-tighter leading-[0.95] text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base md:text-lg text-secondary text-balance max-w-2xl">{description}</p>
        )}
      </header>
      {children}
    </motion.section>
  );
}
