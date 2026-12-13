import { useEffect, useRef } from "react";
import "./SnowCanvas.css";

/* --------------------------------------------------------------------------
   FALLING SNOW SETTINGS (Always on, calm, no UI toggle)
   - speed: multiplies all vertical fall and horizontal sway/wind movement
            (0.2 = very calm, 0.35 = default calm, 0.5 = gentle, 1.0 = fast)
   - count: auto-scaled by screen width (70 phone / 120 tablet / 180 desktop),
            reduced 40% if hardwareConcurrency <= 4; set a number to override
   - wind:  light horizontal drift in px/frame before speed multiplier
   - color: white and soft blue-white flake colors
   -------------------------------------------------------------------------- */
const SNOW_SETTINGS = {
  speed: 0.35,
  count: null,
  wind: 0.22,
  color: ["#FFFFFF", "#DCEEFF"]
};

export default function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;
    let resizeTimer = null;
    const flakes = [];

    function targetFlakeCount() {
      if (typeof SNOW_SETTINGS.count === "number") return SNOW_SETTINGS.count;
      let base = 180;
      if (window.innerWidth < 600) base = 70;
      else if (window.innerWidth < 1080) base = 120;
      const cores = navigator.hardwareConcurrency;
      if (typeof cores === "number" && cores <= 4) base = Math.round(base * 0.6);
      return base;
    }

    function createFlake(randomY = false) {
      const depth = Math.random(); // 0 = small/dim/slow, 1 = large/bright/faster
      const size = 1 + depth * 3; // 1 to 4 px
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -size,
        size,
        opacity: 0.3 + depth * 0.6, // 0.3 to 0.9
        baseFall: 0.5 + depth * 2.0, // 0.5 to 2.5 px/frame before speed multiplier
        phase: Math.random() * Math.PI * 2,
        swayFreq: 0.01 + Math.random() * 0.015,
        swayAmp: 0.25 + depth * 0.45,
        color: SNOW_SETTINGS.color[Math.floor(Math.random() * SNOW_SETTINGS.color.length)]
      };
    }

    function setupCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const needed = targetFlakeCount();
      if (flakes.length === 0) {
        for (let i = 0; i < needed; i++) flakes.push(createFlake(true));
      } else if (flakes.length < needed) {
        while (flakes.length < needed) flakes.push(createFlake(true));
      } else if (flakes.length > needed) {
        flakes.length = needed;
      }
    }

    function tick() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const sp = SNOW_SETTINGS.speed;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq * sp;
        f.y += f.baseFall * sp;
        f.x += (Math.sin(f.phase) * f.swayAmp + SNOW_SETTINGS.wind) * sp;

        if (f.y > height + f.size) {
          f.y = -f.size;
          f.x = Math.random() * width;
        }
        if (f.x > width + f.size) f.x = -f.size;
        else if (f.x < -f.size) f.x = width + f.size;

        ctx.globalAlpha = f.opacity;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    }

    setupCanvas();
    if (!document.hidden) rafId = requestAnimationFrame(tick);

    function handleVisibilityChange() {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setupCanvas, 150);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas id="snow" ref={canvasRef} aria-hidden="true" />;
}
