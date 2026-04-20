"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
};

const LINK_RADIUS = 140;
const STAR_DENSITY = 3800; // 1 star per ~3800px² of viewport
const STAR_COLORS = [
  "rgba(255, 255, 255, ",
  "rgba(192, 220, 255, ",
  "rgba(255, 226, 180, ",
];
const LINK_COLOR = "rgba(249, 115, 22, "; // accent-500

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);
  const starColorsRef = useRef<string[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const reseed = () => {
      const count = Math.round((width * height) / STAR_DENSITY);
      starsRef.current = Array.from({ length: count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.4 + 0.3,
        baseAlpha: Math.random() * 0.5 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
      }));
      starColorsRef.current = starsRef.current.map(
        () => STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      );
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      reseed();
    };
    resize();

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      const stars = starsRef.current;
      const colors = starColorsRef.current;

      // Twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${colors[i]}${alpha})`;
        ctx.fill();
      }

      // Constellation links near cursor
      if (mouseRef.current.active) {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const nearbyIdx: number[] = [];
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const dx = s.x - mx;
          const dy = s.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_RADIUS * LINK_RADIUS) {
            nearbyIdx.push(i);
            const dist = Math.sqrt(d2);
            const alpha = (1 - dist / LINK_RADIUS) * 0.55;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = `${LINK_COLOR}${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Links between nearby stars (constellation)
        for (let a = 0; a < nearbyIdx.length; a++) {
          const sa = stars[nearbyIdx[a]];
          for (let b = a + 1; b < nearbyIdx.length; b++) {
            const sb = stars[nearbyIdx[b]];
            const dx = sa.x - sb.x;
            const dy = sa.y - sb.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < (LINK_RADIUS * 0.8) * (LINK_RADIUS * 0.8)) {
              const dist = Math.sqrt(d2);
              const alpha = (1 - dist / (LINK_RADIUS * 0.8)) * 0.3;
              ctx.beginPath();
              ctx.moveTo(sa.x, sa.y);
              ctx.lineTo(sb.x, sb.y);
              ctx.strokeStyle = `${LINK_COLOR}${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }

        // Glow around cursor
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 80);
        glow.addColorStop(0, "rgba(249, 115, 22, 0.25)");
        glow.addColorStop(1, "rgba(249, 115, 22, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mx, my, 80, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#13174a_0%,_#070a24_55%,_#030414_100%)]"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
