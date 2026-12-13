import { useEffect, useState } from "react";

export function useCountUp(target, active, { duration = 1100, suffix = "", noComma = false } = {}) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const formatNum = (val) => (noComma ? String(val) : Number(val).toLocaleString()) + suffix;
  const [display, setDisplay] = useState(() => (prefersReduced ? formatNum(target) : formatNum(0)));

  useEffect(() => {
    if (!active) return undefined;
    if (prefersReduced || !Number.isFinite(target)) {
      setDisplay(formatNum(target));
      return undefined;
    }

    let rafId = null;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(formatNum(Math.round(target * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, active, duration, suffix, noComma, prefersReduced]);

  return display;
}
