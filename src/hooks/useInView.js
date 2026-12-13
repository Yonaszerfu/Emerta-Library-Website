import { useEffect, useRef, useState } from "react";

export function useInView(options = {}) {
  const { threshold = 0.1, rootMargin = "0px", once = true } = options;
  const ref = useRef(null);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [isInView, setIsInView] = useState(() => prefersReduced || !("IntersectionObserver" in window));

  useEffect(() => {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (once) obs.unobserve(entry.target);
          } else if (!once) {
            setIsInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin, once, prefersReduced]);

  return [ref, isInView];
}
