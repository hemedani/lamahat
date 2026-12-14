"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  phase: number;
}

interface Palette {
  ink: string;
  accents: string[];
  link: string;
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  const value = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;
  return {
    ink: value("--ink", "#f2ead9"),
    accents: [
      value("--saffron", "#e8b665"),
      value("--turquoise", "#5cc9b8"),
      value("--iris", "#a291f5"),
      value("--rose", "#e37c8e"),
      value("--sky", "#7fb8f2"),
    ],
    link: value("--line-strong", "rgba(242,234,217,0.22)"),
  };
}

/**
 * The Glimpse Field — a living constellation behind the hero.
 * - custom canvas, no dependencies
 * - seeded positions, pointer-aware, theme-aware
 * - pauses off-screen and when the tab is hidden
 * - static frame under `prefers-reduced-motion`
 */
export function GlimpseField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reduceQuery.matches;
    let palette = readPalette();
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let hidden = false;
    const pointer = { x: 0.5, y: 0.5, active: false, smoothX: 0.5, smoothY: 0.5 };

    const seedRandom = (() => {
      let s = 20261214;
      return () => {
        s = (s * 1664525 + 1013904223) % 4294967296;
        return s / 4294967296;
      };
    })();

    const buildParticles = () => {
      const count = Math.round(Math.max(34, Math.min(88, (width * height) / 17000)));
      particles = Array.from({ length: count }, () => {
        const color = palette.accents[Math.floor(seedRandom() * palette.accents.length)];
        return {
          x: seedRandom(),
          y: seedRandom(),
          vx: (seedRandom() - 0.5) * 0.00016,
          vy: (seedRandom() - 0.5) * 0.00016,
          r: 0.7 + seedRandom() * 1.5,
          color,
          phase: seedRandom() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) buildParticles();
      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // smooth pointer
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.045;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.045;

      const minDim = Math.min(width, height);
      const linkDistance = Math.max(92, minDim * 0.2);

      // update
      if (!reduced) {
        for (const p of particles) {
          p.x += p.vx + Math.sin(time * 0.00012 + p.phase) * 0.00004;
          p.y += p.vy + Math.cos(time * 0.0001 + p.phase) * 0.00004;

          // gentle pull toward the pointer
          if (pointer.active) {
            const dx = pointer.smoothX - p.x;
            const dy = pointer.smoothY - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 0.28 && dist > 0.001) {
              const force = (1 - dist / 0.28) * 0.00012;
              p.x += dx * force * 10;
              p.y += dy * force * 10;
            }
          }

          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
        }
      }

      // links
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        const ax = a.x * width;
        const ay = a.y * height;
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * 0.2;
            ctx.strokeStyle = palette.ink;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // stars
      for (const p of particles) {
        const px = p.x * width;
        const py = p.y * height;
        const twinkle = reduced ? 1 : 0.72 + 0.28 * Math.sin(time * 0.0011 + p.phase);

        // halo
        ctx.globalAlpha = 0.16 * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 3.6, 0, Math.PI * 2);
        ctx.fill();

        // core
        ctx.globalAlpha = 0.9 * twinkle;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (visible && !hidden && !reduced) {
        draw(time);
        raf = window.requestAnimationFrame(loop);
      }
    };

    const start = () => {
      window.cancelAnimationFrame(raf);
      if (reduced) {
        draw(0);
      } else if (visible && !hidden) {
        raf = window.requestAnimationFrame(loop);
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = Boolean(entry?.isIntersecting);
        if (visible) start();
        else window.cancelAnimationFrame(raf);
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      hidden = document.hidden;
      if (hidden) window.cancelAnimationFrame(raf);
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      pointer.x = Math.max(0, Math.min(1, x));
      pointer.y = Math.max(0, Math.min(1, y));
      pointer.active = x >= -0.1 && x <= 1.1 && y >= -0.1 && y <= 1.1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onReducedChange = () => {
      reduced = reduceQuery.matches;
      start();
    };
    reduceQuery.addEventListener("change", onReducedChange);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      // Re-tint existing particles from the new palette.
      particles.forEach((p, index) => {
        p.color = palette.accents[index % palette.accents.length];
      });
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    start();

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      reduceQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
