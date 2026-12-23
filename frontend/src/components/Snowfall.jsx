import { useEffect, useRef } from "react";
import { CHRISTMAS } from "../lib/theme";

// Gentle snowfall canvas. Blue-grey-white flakes so they read on cream.
export default function Snowfall() {
  const ref = useRef(null);

  useEffect(() => {
    if (!CHRISTMAS) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;

    const COUNT = window.innerWidth < 640 ? 50 : 90;
    const flakes = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (init) => ({
      x: Math.random() * (w || window.innerWidth),
      y: init ? Math.random() * (h || window.innerHeight) : -8,
      r: 1 + Math.random() * 2.1,
      vy: 0.35 + Math.random() * 0.75,
      vx: -0.12 + Math.random() * 0.24,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.003 + Math.random() * 0.008,
      pale: Math.random() < 0.65,
    });

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.sway += f.swaySpeed * 16;
        f.x += f.vx + Math.sin(f.sway) * 0.25;
        if (f.y > h + 8) {
          Object.assign(f, spawn(false));
        }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.pale ? "rgba(255,255,255,0.95)" : "rgba(158,180,196,0.55)";
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    for (let i = 0; i < COUNT; i += 1) flakes.push(spawn(true));
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (!CHRISTMAS) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-testid="snowfall"
      className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
    />
  );
}
