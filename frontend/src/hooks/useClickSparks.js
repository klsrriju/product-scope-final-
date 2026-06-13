import { useCallback } from "react";

export function useClickSparks(color = "#D9FF50") {
  const trigger = useCallback((e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Ripple
    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.background = color + "55";
    ripple.style.position = "absolute";
    el.style.overflow = "hidden";
    el.style.position = el.style.position || "relative";
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    // Sparks
    const count = 6;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      const angle = (360 / count) * i + Math.random() * 30;
      const dist = 28 + Math.random() * 24;
      const rad = (angle * Math.PI) / 180;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.background = color;
      spark.style.setProperty("--tx", `${Math.cos(rad) * dist}px`);
      spark.style.setProperty("--ty", `${Math.sin(rad) * dist}px`);
      spark.style.boxShadow = `0 0 6px ${color}`;
      el.appendChild(spark);
      setTimeout(() => spark.remove(), 520);
    }
  }, [color]);

  return trigger;
}
