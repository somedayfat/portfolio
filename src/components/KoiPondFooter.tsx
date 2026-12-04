"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";

interface SpinePoint {
  x: number;
  y: number;
}

interface KoiFish {
  x: number;
  y: number;
  angle: number;
  speed: number;
  baseSpeed: number;
  phase: number;
  depth: number;
  depthPhase: number;
  wanderTimer: number;
  wanderTarget: number;
  scale: number;
  bodyColor: string;
  spotColor: string;
  accentSpot: string | null;
  finColor: string;
  spine: SpinePoint[];
}

interface Pellet {
  x: number;
  y: number;
  bob: number;
  life: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

// 8 vivid Japanese Nishikigoi variations with clear silhouette & high contrast
const KOI_CONFIGS = [
  { body: "#f8f4ec", spot: "#e04826", accent: null, fin: "#ebd8cc", scale: 1.08 }, // Kohaku
  { body: "#f2642a", spot: "#fff7ed", accent: "#27272a", fin: "#f9b28a", scale: 1.0 }, // Sanke orange
  { body: "#f5f1e8", spot: "#d93b1c", accent: "#262523", fin: "#e6dfd4", scale: 0.96 }, // Showa
  { body: "#f59e0b", spot: "#ea580c", accent: null, fin: "#fde08d", scale: 0.92 }, // Yamabuki gold
  { body: "#e85428", spot: "#fb923c", accent: "#f8f4ec", fin: "#f7bca0", scale: 1.04 }, // Red-gold
  { body: "#f7f3eb", spot: "#e65c2e", accent: null, fin: "#e8dfd5", scale: 0.88 }, // Tancho
  { body: "#ef7a2c", spot: "#fff4e6", accent: null, fin: "#fbd0a7", scale: 0.94 }, // Tangerine
  { body: "#3c3b38", spot: "#e85428", accent: "#f5f1e8", fin: "#8f8d88", scale: 0.9 }, // Sumi koi
];

const SPINE_LEN = 15;
const SEG_DIST = 1.45;

function wrapAngle(a: number): number {
  let r = a;
  while (r > Math.PI) r -= Math.PI * 2;
  while (r < -Math.PI) r += Math.PI * 2;
  return r;
}

export function KoiPondFooter() {
  const { locale, theme } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pelletsRef = useRef<Pellet[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const bubblesRef = useRef<Bubble[]>([]);
  const themeRef = useRef(theme);
  const [fedCount, setFedCount] = useState(0);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Fine crisp 2.5px logical pixel grid so koi bodies, fins, eyes & forked tails are razor clear
    const PIXEL = 2.5;
    let gridW = 264;
    let gridH = 76;

    const fishes: KoiFish[] = KOI_CONFIGS.map((cfg, idx) => {
      const angle = (idx / KOI_CONFIGS.length) * Math.PI * 2 + 0.3;
      const startX = 28 + ((idx * 31) % 200);
      const startY = 14 + ((idx * 17) % 48);
      const spine: SpinePoint[] = Array.from({ length: SPINE_LEN }, (_, s) => ({
        x: startX - Math.cos(angle) * s * SEG_DIST * cfg.scale,
        y: startY - Math.sin(angle) * s * SEG_DIST * cfg.scale,
      }));
      const baseSpeed = 16 + (idx % 3) * 3.5;
      return {
        x: startX,
        y: startY,
        angle,
        speed: baseSpeed,
        baseSpeed,
        phase: idx * 1.3,
        depth: (idx % 3) * 0.12,
        depthPhase: idx * 1.1,
        wanderTimer: 1.2 + (idx % 3),
        wanderTarget: angle,
        scale: cfg.scale,
        bodyColor: cfg.body,
        spotColor: cfg.spot,
        accentSpot: cfg.accent,
        finColor: cfg.fin,
        spine,
      };
    });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(280, Math.floor(rect.width));
      const cssH = Math.max(176, Math.floor(rect.height));
      gridW = Math.max(120, Math.floor(cssW / PIXEL));
      gridH = Math.max(68, Math.floor(cssH / PIXEL));
      canvas.width = gridW;
      canvas.height = gridH;

      for (const f of fishes) {
        f.x = Math.max(14, Math.min(gridW - 14, f.x));
        f.y = Math.max(12, Math.min(gridH - 12, f.y));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawDisc = (cx: number, cy: number, r: number, color: string) => {
      ctx.fillStyle = color;
      const ri = Math.ceil(r);
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      const rSq = r * r;
      for (let dy = -ri; dy <= ri; dy++) {
        for (let dx = -ri; dx <= ri; dx++) {
          if (dx * dx + dy * dy <= rSq) {
            ctx.fillRect(ix + dx, iy + dy, 1, 1);
          }
        }
      }
    };

    const drawRing = (cx: number, cy: number, r: number, color: string) => {
      ctx.fillStyle = color;
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      const steps = Math.max(18, Math.floor(r * 6.5));
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        ctx.fillRect(
          Math.round(ix + Math.cos(a) * r),
          Math.round(iy + Math.sin(a) * r),
          1,
          1
        );
      }
    };

    // Tapered koi silhouette width profile along spine (0 = snout, 1 = tail tip)
    const koiRadius = (t: number, scale: number): number => {
      if (t < 0.14) return (1.35 + (t / 0.14) * 1.45) * scale; // rounded head
      if (t < 0.34) return (2.8 + Math.sin(((t - 0.14) / 0.2) * Math.PI * 0.5) * 0.35) * scale; // broad shoulder
      return Math.max(0.55, (3.15 * Math.pow(1 - (t - 0.34) / 0.66, 1.25)) * scale); // sleek taper to tail
    };

    let rafId = 0;
    let time = 0;
    let last = performance.now();
    let ambientRippleTimer = 1.6;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reducedMotion) {
        time += dt;
        ambientRippleTimer -= dt;
        if (ambientRippleTimer <= 0 && ripplesRef.current.length < 7) {
          const f = fishes[Math.floor(Math.random() * fishes.length)];
          if (f) {
            ripplesRef.current.push({
              x: f.x,
              y: f.y,
              radius: 2,
              maxRadius: 14,
              alpha: 0.32,
            });
          }
          ambientRippleTimer = 2.0 + Math.random() * 2.2;
        }
      }

      const isDark = themeRef.current === "dark";

      // Clean warm sumi-e water backdrop (rice paper light / inkstone dark)
      ctx.fillStyle = isDark ? "#151514" : "#f2f0eb";
      ctx.fillRect(0, 0, gridW, gridH);

      // Subtle drifting fine pixel water caustics
      ctx.fillStyle = isDark
        ? "rgba(255, 255, 255, 0.035)"
        : "rgba(38, 37, 35, 0.035)";
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 37 + time * (4 + (i % 3))) % (gridW + 24)) - 12;
        const sy = Math.floor(((i * 23 + 7) % (gridH - 8)) + 4);
        ctx.fillRect(Math.floor(sx), sy, 5 + (i % 4) * 2, 1);
      }

      // 1. Expanding crisp pixel water ripples
      const nextRipples: Ripple[] = [];
      for (const rip of ripplesRef.current) {
        rip.radius += dt * 16;
        rip.alpha -= dt * 0.62;
        if (rip.alpha > 0.04 && rip.radius < rip.maxRadius) {
          nextRipples.push(rip);
          drawRing(
            rip.x,
            rip.y,
            rip.radius,
            isDark
              ? `rgba(255, 247, 240, ${rip.alpha.toFixed(2)})`
              : `rgba(38, 37, 35, ${(rip.alpha * 0.55).toFixed(2)})`
          );
        }
      }
      ripplesRef.current = nextRipples;

      // 2. Update koi physics & spine-follow kinematics
      const pellets = pelletsRef.current;

      for (const f of fishes) {
        if (!reducedMotion) {
          let nearest: Pellet | null = null;
          let nearestDist = Infinity;

          for (const p of pellets) {
            const dist = Math.hypot(p.x - f.x, p.y - f.y);
            if (dist < nearestDist) {
              nearestDist = dist;
              nearest = p;
            }
          }

          if (nearest && nearestDist < 150) {
            const desired = Math.atan2(nearest.y - f.y, nearest.x - f.x);
            const diff = wrapAngle(desired - f.angle);
            f.angle += Math.max(-dt * 4.6, Math.min(dt * 4.6, diff));
            const targetSpd = f.baseSpeed * 2.1;
            f.speed += (targetSpd - f.speed) * Math.min(1, dt * 4.5);
            f.depth += (0 - f.depth) * Math.min(1, dt * 3.5);
            f.phase += dt * 14;

            if (nearestDist < 5.2) {
              const idx = pellets.indexOf(nearest);
              if (idx !== -1) {
                pellets.splice(idx, 1);
                setFedCount((n) => n + 1);
                ripplesRef.current.push({
                  x: nearest.x,
                  y: nearest.y,
                  radius: 1.8,
                  maxRadius: 15,
                  alpha: 0.65,
                });
                for (let b = 0; b < 4; b++) {
                  bubblesRef.current.push({
                    x: nearest.x + (Math.random() - 0.5) * 4,
                    y: nearest.y + (Math.random() - 0.5) * 3,
                    vx: (Math.random() - 0.5) * 7,
                    vy: -4 - Math.random() * 5,
                    life: 0.65 + Math.random() * 0.35,
                  });
                }
              }
            }
          } else {
            f.wanderTimer -= dt;
            if (f.wanderTimer <= 0) {
              f.wanderTarget = f.angle + (Math.random() - 0.5) * 1.45;
              f.wanderTimer = 1.4 + Math.random() * 2.4;
            }
            const diff = wrapAngle(f.wanderTarget - f.angle);
            f.angle += Math.max(-dt * 1.6, Math.min(dt * 1.6, diff));
            f.speed += (f.baseSpeed - f.speed) * Math.min(1, dt * 2.4);
            f.depth = 0.08 + 0.14 * (0.5 + 0.5 * Math.sin(time * 0.55 + f.depthPhase));
            f.phase += dt * 7.2;
          }

          // Smooth wall turn-back
          const marginX = 16;
          const marginY = 12;
          if (f.x < marginX) f.angle += wrapAngle(0 - f.angle) * dt * 3.4;
          else if (f.x > gridW - marginX)
            f.angle += wrapAngle(Math.PI - f.angle) * dt * 3.4;
          if (f.y < marginY) f.angle += wrapAngle(Math.PI / 2 - f.angle) * dt * 3.4;
          else if (f.y > gridH - marginY)
            f.angle += wrapAngle(-Math.PI / 2 - f.angle) * dt * 3.4;

          f.x = Math.max(6, Math.min(gridW - 6, f.x + Math.cos(f.angle) * f.speed * dt));
          f.y = Math.max(6, Math.min(gridH - 6, f.y + Math.sin(f.angle) * f.speed * dt));

          // Update true inverse-kinematic follow spine so the koi curves gracefully!
          f.spine[0].x = f.x;
          f.spine[0].y = f.y;
          const segSpacing = SEG_DIST * f.scale;
          for (let i = 1; i < f.spine.length; i++) {
            const prev = f.spine[i - 1];
            const cur = f.spine[i];
            const dx = cur.x - prev.x;
            const dy = cur.y - prev.y;
            const segAngle = Math.atan2(dy, dx);
            // Gentle lateral swimming S-wave added to back half of body
            const swayAmp = (i / f.spine.length) * 0.18;
            const sway = Math.sin(f.phase - i * 0.52) * swayAmp;
            const a = segAngle + sway * dt * 10;
            cur.x = prev.x + Math.cos(a) * segSpacing;
            cur.y = prev.y + Math.sin(a) * segSpacing;
          }
        }

        const fishAlpha = 1 - f.depth * 0.35;
        ctx.save();
        ctx.globalAlpha = fishAlpha;

        // A) Subtle pond-floor shadow beneath fish
        const shadowColor = isDark
          ? "rgba(0, 0, 0, 0.34)"
          : "rgba(32, 30, 28, 0.12)";
        for (let i = 0; i < f.spine.length; i++) {
          const t = i / (f.spine.length - 1);
          const r = koiRadius(t, f.scale) * 0.92;
          drawDisc(f.spine[i].x + 1.8, f.spine[i].y + 2.6, r, shadowColor);
        }

        // B) Flowing curved pectoral fins (at shoulder index 3)
        const sh = f.spine[3];
        const shPrev = f.spine[2];
        const shAngle = Math.atan2(shPrev.y - sh.y, shPrev.x - sh.x);
        const finFlap = Math.sin(f.phase * 0.85) * 0.28;
        for (const side of [-1, 1]) {
          const finAng = shAngle + side * (Math.PI * 0.62 + finFlap);
          for (let step = 1; step <= 5; step++) {
            const dist = (1.6 + step * 0.95) * f.scale;
            const fx = sh.x + Math.cos(finAng) * dist;
            const fy = sh.y + Math.sin(finAng) * dist;
            const fr = Math.max(0.6, (1.55 - step * 0.22) * f.scale);
            drawDisc(fx, fy, fr, f.finColor);
          }
        }

        // C) Smaller pelvic fins (at index 7)
        const pv = f.spine[7];
        const pvPrev = f.spine[6];
        const pvAngle = Math.atan2(pvPrev.y - pv.y, pvPrev.x - pv.x);
        for (const side of [-1, 1]) {
          const finAng = pvAngle + side * (Math.PI * 0.68);
          for (let step = 1; step <= 3; step++) {
            const dist = (1.1 + step * 0.8) * f.scale;
            drawDisc(
              pv.x + Math.cos(finAng) * dist,
              pv.y + Math.sin(finAng) * dist,
              Math.max(0.5, (1.0 - step * 0.2) * f.scale),
              f.finColor
            );
          }
        }

        // D) Graceful wide forked V-tail fin behind last spine segment
        const tailTip = f.spine[f.spine.length - 1];
        const tailPrev = f.spine[f.spine.length - 2];
        const tailAngle = Math.atan2(tailTip.y - tailPrev.y, tailTip.x - tailPrev.x);
        const tailFlick = Math.sin(f.phase - 5.5) * 0.35;
        for (const lobe of [-1, 1]) {
          const lobeAngle = tailAngle + tailFlick + lobe * 0.42;
          for (let step = 1; step <= 5; step++) {
            const d = step * 1.15 * f.scale;
            const lx = tailTip.x + Math.cos(lobeAngle) * d;
            const ly = tailTip.y + Math.sin(lobeAngle) * d;
            drawDisc(lx, ly, Math.max(0.55, (1.15 - step * 0.14) * f.scale), f.finColor);
          }
        }
        // Center tail webbing
        drawDisc(
          tailTip.x + Math.cos(tailAngle + tailFlick) * 2.1 * f.scale,
          tailTip.y + Math.sin(tailAngle + tailFlick) * 2.1 * f.scale,
          0.85 * f.scale,
          f.finColor
        );

        // E) Main koi torso (drawn tail -> head so head overlaps cleanly)
        for (let i = f.spine.length - 1; i >= 0; i--) {
          const t = i / (f.spine.length - 1);
          const r = koiRadius(t, f.scale);
          const pt = f.spine[i];

          // Base body color
          drawDisc(pt.x, pt.y, r, f.bodyColor);

          // Authentic Nishikigoi dorsal pattern patches
          if (i === 1 || i === 2 || i === 5 || i === 6 || i === 10) {
            drawDisc(pt.x, pt.y, r * 0.78, f.spotColor);
          }
          if (f.accentSpot && (i === 4 || i === 8)) {
            drawDisc(pt.x + 0.5, pt.y - 0.4, r * 0.52, f.accentSpot);
          }
        }

        // F) Crisp dark dorsal highlight line + two distinct eyes + tiny whiskers
        const head = f.spine[0];
        const neck = f.spine[1];
        const headAngle = Math.atan2(head.y - neck.y, head.x - neck.x);
        const hPerpX = -Math.sin(headAngle);
        const hPerpY = Math.cos(headAngle);

        // Eyes
        const eyeDist = 1.55 * f.scale;
        const eyeBack = -0.35 * f.scale;
        const eyeColor = "#18181b";
        ctx.fillStyle = eyeColor;
        ctx.fillRect(
          Math.round(head.x + Math.cos(headAngle) * eyeBack + hPerpX * eyeDist),
          Math.round(head.y + Math.sin(headAngle) * eyeBack + hPerpY * eyeDist),
          1,
          1
        );
        ctx.fillRect(
          Math.round(head.x + Math.cos(headAngle) * eyeBack - hPerpX * eyeDist),
          Math.round(head.y + Math.sin(headAngle) * eyeBack - hPerpY * eyeDist),
          1,
          1
        );

        // Delicate barbels (whiskers)
        ctx.fillStyle = f.finColor;
        ctx.fillRect(
          Math.round(head.x + Math.cos(headAngle) * 1.9 * f.scale + hPerpX * 1.1),
          Math.round(head.y + Math.sin(headAngle) * 1.9 * f.scale + hPerpY * 1.1),
          1,
          1
        );
        ctx.fillRect(
          Math.round(head.x + Math.cos(headAngle) * 1.9 * f.scale - hPerpX * 1.1),
          Math.round(head.y + Math.sin(headAngle) * 1.9 * f.scale - hPerpY * 1.1),
          1,
          1
        );

        ctx.restore();
      }

      // 3. Draw floating pixel fish pellets (umpan)
      const nextPellets: Pellet[] = [];
      for (const p of pellets) {
        p.bob += dt * 4.5;
        p.life -= dt;
        if (p.life > 0) {
          nextPellets.push(p);
          const py = p.y + Math.sin(p.bob) * 0.45;
          // Warm amber/ochre pixel bait
          ctx.fillStyle = isDark ? "#c27829" : "#9a5514";
          ctx.fillRect(Math.round(p.x), Math.round(py), 2, 2);
          ctx.fillStyle = isDark ? "#fbbf24" : "#d97706";
          ctx.fillRect(Math.round(p.x), Math.round(py), 1, 1);
        }
      }
      pelletsRef.current = nextPellets;

      // 4. Draw tiny splash bubbles when fish eat pellets
      const nextBubbles: Bubble[] = [];
      for (const b of bubblesRef.current) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;
        if (b.life > 0) {
          nextBubbles.push(b);
          ctx.fillStyle = isDark
            ? `rgba(255, 247, 240, ${Math.min(0.85, b.life).toFixed(2)})`
            : `rgba(82, 82, 91, ${Math.min(0.55, b.life).toFixed(2)})`;
          ctx.fillRect(Math.round(b.x), Math.round(b.y), 1, 1);
        }
      }
      bubblesRef.current = nextBubbles;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const dropFood = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * canvas.width;
    const gy = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * canvas.height;

    // Drop a cluster of 5 golden fish pellets (umpan)
    for (let i = 0; i < 5; i++) {
      if (pelletsRef.current.length >= 32) {
        pelletsRef.current.shift();
      }
      pelletsRef.current.push({
        x: Math.max(8, Math.min(canvas.width - 8, gx + (Math.random() - 0.5) * 12)),
        y: Math.max(8, Math.min(canvas.height - 8, gy + (Math.random() - 0.5) * 9)),
        bob: Math.random() * Math.PI * 2,
        life: 20,
      });
    }

    ripplesRef.current.push({
      x: gx,
      y: gy,
      radius: 1.5,
      maxRadius: 18,
      alpha: 0.72,
    });
    ripplesRef.current.push({
      x: gx,
      y: gy,
      radius: 0.6,
      maxRadius: 11,
      alpha: 0.48,
    });
  };

  return (
    <div
      ref={containerRef}
      className="group relative w-full h-[182px] sm:h-[204px] rounded-xl overflow-hidden border border-[var(--border)] select-none"
    >
      <canvas
        ref={canvasRef}
        onClick={dropFood}
        style={{ imageRendering: "pixelated" }}
        aria-label={
          locale === "id"
            ? "Kolam ikan koi pixel interaktif — klik di mana saja untuk melempar umpan ikan"
            : "Interactive pixel koi pond — click anywhere to drop fish food"
        }
        className="block h-full w-full cursor-pointer"
      />

      {/* Quiet minimal counter in corner (daoho.dev inspired) */}
      <div className="pointer-events-none absolute top-2.5 right-3 text-right font-code text-[10.5px] leading-[1.35] text-[var(--ink-muted)] tabular-nums">
        <div>{KOI_CONFIGS.length} koi</div>
        <div>{fedCount}</div>
      </div>

      <div className="pointer-events-none absolute left-3 bottom-2.5 font-code text-[10.5px] text-[var(--ink-muted)] opacity-75 group-hover:opacity-100 transition-opacity">
        {locale === "id"
          ? "klik air untuk lempar umpan"
          : "click water to feed"}
      </div>
    </div>
  );
}
