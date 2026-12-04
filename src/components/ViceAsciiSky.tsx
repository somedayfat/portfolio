"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface PuffGust {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  reach: number;
}

type RGB = [number, number, number];

// Exact GTA VI ("vice" / sunset) sky gradient stops from unvalley.me
const SKY_STOPS: { t: number; rgb: RGB }[] = [
  { t: 0.0, rgb: [90, 76, 194] }, // #5a4cc2 deep Vice violet-indigo
  { t: 0.22, rgb: [149, 81, 198] }, // #9551c6 purple-orchid
  { t: 0.4, rgb: [223, 79, 157] }, // #df4f9d hot magenta-pink
  { t: 0.58, rgb: [255, 106, 99] }, // #ff6a63 electric coral-red
  { t: 0.77, rgb: [255, 145, 72] }, // #ff9148 warm tangerine orange
  { t: 1.0, rgb: [255, 187, 74] }, // #ffbb4a golden peach-amber
];

// Exact 4-stop cloud tile fill colors (highlight -> deep shadow)
const CLOUD_TILE_STOPS: RGB[] = [
  [255, 238, 221], // #ffeedd warm cream-peach
  [255, 216, 200], // #ffd8c8 soft peach-blush
  [249, 191, 210], // #f9bfd2 cotton-candy rose
  [227, 166, 214], // #e3a6d6 pastel lavender-orchid
];

// Exact 4-stop cloud glyph colors (highlight -> deep shadow)
const CLOUD_GLYPH_STOPS: RGB[] = [
  [255, 154, 104], // #ff9a68 warm coral-orange
  [248, 122, 150], // #f87a96 rose-pink
  [208, 100, 176], // #d064b0 magenta-violet
  [152, 92, 196], // #985cc4 twilight purple
];

// Vice City neon cyan wind-glow color (#00bee6)
const WIND_CYAN: RGB = [0, 190, 230];

const SKY_RAMP = ".:+*ox%#@";
const CLOUD_RAMP = " .:;o8%@";
const EDGE_GLYPHS = ".,'`-_~():;";

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2D(xi, yi);
  const b = hash2D(xi + 1, yi);
  const c = hash2D(xi, yi + 1);
  const d = hash2D(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, octaves = 3): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  const k = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

function sampleSkyRgb(t: number): RGB {
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 0; i < SKY_STOPS.length - 1; i++) {
    const cur = SKY_STOPS[i];
    const next = SKY_STOPS[i + 1];
    if (clamped >= cur.t && clamped <= next.t) {
      const local = (clamped - cur.t) / Math.max(0.0001, next.t - cur.t);
      return lerpRgb(cur.rgb, next.rgb, local);
    }
  }
  return SKY_STOPS[SKY_STOPS.length - 1].rgb;
}

function sampleRamp4(stops: RGB[], t: number): RGB {
  const clamped = Math.max(0, Math.min(1, t)) * 3;
  const idx = Math.min(2, Math.floor(clamped));
  return lerpRgb(stops[idx], stops[idx + 1], clamped - idx);
}

function windGlyph(vx: number, vy: number): string {
  const angle = Math.atan2(vy, vx);
  const norm = ((angle / Math.PI) * 4 + 8) % 8;
  if (norm < 0.5 || norm >= 7.5 || (norm >= 3.5 && norm < 4.5)) {
    return Math.abs(vx) > 65 ? "~" : "-";
  }
  if ((norm >= 1.5 && norm < 2.5) || (norm >= 5.5 && norm < 6.5)) {
    return "|";
  }
  if ((norm >= 0.5 && norm < 1.5) || (norm >= 4.5 && norm < 5.5)) {
    return "\\";
  }
  return "/";
}

export function ViceAsciiSky() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const puffsRef = useRef<PuffGust[]>([]);
  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({ x: 0, y: 0, vx: 0, vy: 0, active: false });

  useEffect(() => {
    if (!isHome) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Fine authentic ASCII-sky cell metrics (6.5px x 10px)
    const CELL_W = 6.5;
    const CELL_H = 10;

    let width = window.innerWidth;
    let height = 480;
    let cols = Math.ceil(width / CELL_W);
    let rows = Math.ceil(height / CELL_H);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let velX = new Float32Array(cols * rows);
    let velY = new Float32Array(cols * rows);
    let glowField = new Float32Array(cols * rows);
    let cellJitter = new Float32Array(cols * rows);
    let cellPace = new Float32Array(cols * rows);
    let rowColors: RGB[] = [];

    const rebuild = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(320, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      const count = cols * rows;

      velX = new Float32Array(count);
      velY = new Float32Array(count);
      glowField = new Float32Array(count);
      cellJitter = new Float32Array(count);
      cellPace = new Float32Array(count);

      rowColors = Array.from({ length: rows }, (_, r) => {
        // Compress sunset stops cleanly across the visible upper 72% of the sky canvas
        const t = Math.min(1, ((r + 0.5) * CELL_H) / (height * 0.74));
        return sampleSkyRgb(t);
      });

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          cellJitter[idx] = (hash2D(c * 1.7, r * 3.1) - 0.5) * 1.1;
          cellPace[idx] = 0.25 + hash2D(c * 4.3, r * 2.9) * 0.9;
        }
      }
    };

    rebuild();
    const ro = new ResizeObserver(rebuild);
    ro.observe(wrapper);

    // Window-level pointer interaction matching unvalley.me (pointer-events-none canvas)
    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 0 || y > rect.height || x < 0 || x > rect.width) {
        pointerRef.current.active = false;
        return;
      }
      const prev = pointerRef.current;
      const vx = prev.active ? (x - prev.x) * 12 : 0;
      const vy = prev.active ? (y - prev.y) * 12 : 0;
      pointerRef.current = { x, y, vx, vy, active: true };
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest("a, button, input, select, textarea")) {
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 0 || y > rect.height || x < 0 || x > rect.width) return;

      if (puffsRef.current.length >= 4) {
        puffsRef.current.shift();
      }
      puffsRef.current.push({
        x,
        y,
        age: 0,
        maxAge: 0.8,
        reach: 128,
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let rafId = 0;
    let time = 12.0;
    let lastRender = 0;
    let isInView = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(wrapper);

    const render = (now: number) => {
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }

      // Pause drawing completely when scrolled off-screen or tab hidden
      if (!isInView || document.hidden) return;

      // Throttle to calm 20fps like unvalley/ascii-sky; ramp to ~42fps during interactive wind/puffs
      const isInteractive =
        pointerRef.current.active || puffsRef.current.length > 0;
      const minInterval = isInteractive ? 24 : 50;
      if (lastRender !== 0 && now - lastRender < minInterval) return;

      const dt = lastRender === 0 ? 0.033 : Math.min(0.06, (now - lastRender) / 1000);
      lastRender = now;
      if (!reducedMotion) {
        time += dt;
      }

      // 1. Apply pointer wind blow
      if (!reducedMotion && pointerRef.current.active) {
        const ptr = pointerRef.current;
        const speed = Math.hypot(ptr.vx, ptr.vy);
        if (speed > 4) {
          const radius = 68;
          const minC = Math.max(0, Math.floor((ptr.x - radius) / CELL_W));
          const maxC = Math.min(cols - 1, Math.ceil((ptr.x + radius) / CELL_W));
          const minR = Math.max(0, Math.floor((ptr.y - radius) / CELL_H));
          const maxR = Math.min(rows - 1, Math.ceil((ptr.y + radius) / CELL_H));

          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              const cx = c * CELL_W + CELL_W * 0.5;
              const cy = r * CELL_H + CELL_H * 0.5;
              const dist = Math.hypot(cx - ptr.x, cy - ptr.y);
              if (dist < radius) {
                const falloff = 1 - dist / radius;
                const idx = r * cols + c;
                velX[idx] += ptr.vx * falloff * 0.14;
                velY[idx] += ptr.vy * falloff * 0.14;
                glowField[idx] = Math.min(1, glowField[idx] + falloff * 0.45);
              }
            }
          }
          ptr.vx *= 0.68;
          ptr.vy *= 0.68;
        }
      }

      // 2. Apply expanding radial click puffs
      const nextPuffs: PuffGust[] = [];
      for (const puff of puffsRef.current) {
        puff.age += dt;
        if (puff.age < puff.maxAge) {
          nextPuffs.push(puff);
          const progress = puff.age / puff.maxAge;
          const waveR = progress * puff.reach;
          const band = 26;
          const strength = (1 - progress) * 165;
          const minC = Math.max(0, Math.floor((puff.x - waveR - band) / CELL_W));
          const maxC = Math.min(cols - 1, Math.ceil((puff.x + waveR + band) / CELL_W));
          const minR = Math.max(0, Math.floor((puff.y - waveR - band) / CELL_H));
          const maxR = Math.min(rows - 1, Math.ceil((puff.y + waveR + band) / CELL_H));

          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              const cx = c * CELL_W + CELL_W * 0.5;
              const cy = r * CELL_H + CELL_H * 0.5;
              const dx = cx - puff.x;
              const dy = cy - puff.y;
              const dist = Math.hypot(dx, dy);
              const delta = Math.abs(dist - waveR);
              if (delta < band && dist > 1) {
                const f = (1 - delta / band) * (1 - progress);
                const idx = r * cols + c;
                velX[idx] += (dx / dist) * strength * f * dt * 11;
                velY[idx] += (dy / dist) * strength * f * dt * 11;
                glowField[idx] = Math.min(1, glowField[idx] + f * 0.58);
              }
            }
          }
        }
      }
      puffsRef.current = nextPuffs;

      // 3. Spring-damped air decay
      const damp = Math.exp(-3.1 * dt);
      const glowDecay = Math.exp(-2.4 * dt);
      for (let i = 0; i < velX.length; i++) {
        velX[i] *= damp;
        velY[i] *= damp;
        glowField[i] *= glowDecay;
      }

      // 4. Paint crisp GTA VI vertical base backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height * 0.78);
      for (const stop of SKY_STOPS) {
        bgGrad.addColorStop(
          stop.t,
          `rgb(${stop.rgb[0]},${stop.rgb[1]},${stop.rgb[2]})`
        );
      }
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = bgGrad;
      ctx.globalAlpha = 0.42;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      ctx.font = `700 9.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Horizontal cumulus cloud drift with dual sinusoidal gust waves (unvalley/ascii-sky motion)
      const drift =
        time * 0.055 +
        Math.sin((time * Math.PI * 2) / 23) * 0.015 +
        Math.sin((time * Math.PI * 2) / 8.7 + 1.1) * 0.005;

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(rows - 1, 1);
        const skyBase = rowColors[r] ?? SKY_STOPS[SKY_STOPS.length - 1].rgb;

        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const px = c * CELL_W;
          const py = r * CELL_H;
          const nx = (c * CELL_W) / 960;

          const g = glowField[idx];
          const speed = Math.abs(velX[idx]) + Math.abs(velY[idx]);

          // Subtle open-sky breathing + diagonal light band
          const breathe = 0.92 + 0.08 * Math.sin(time * cellPace[idx] + idx * 0.13);
          const diagBand = 0.93 + 0.07 * Math.sin(c * 0.04 + r * 0.12 - time * 0.45);
          const skyDensity = Math.max(
            0,
            Math.min(1, (0.32 + 0.45 * (1 - ny) + 0.22 * valueNoise(nx * 2.6, ny * 2.2)) * diagBand)
          );

          // Large dramatic GTA VI cumulus cloud banks (no tiny stray puffs, no farClouds)
          const cx = nx * 2.15 - drift;
          const cy = ny * 2.6;
          const billow = fbm(cx * 0.9 + time * 0.018, cy * 0.9 - time * 0.006, 2);
          const curl = valueNoise(cx * 2.2 - time * 0.024, cy * 2.1 + time * 0.009);
          const rawCloud = fbm(
            cx + (billow - 0.5) * 0.55 + (curl - 0.5) * 0.14,
            cy + (billow - 0.5) * 0.25,
            3
          );
          // Concentrate bold cumulus banks through the middle-upper sunset zone
          const verticalEnvelope =
            smoothstep(0.04, 0.26, ny) * (1 - smoothstep(0.56, 0.86, ny));
          const coverage = smoothstep(0.49, 0.72, rawCloud * (0.72 + 0.42 * verticalEnvelope));

          // Tile wash (thin 0.30 -> dense 0.60)
          const wash = 0.3 + skyDensity * 0.3;

          if (coverage > 0.15) {
            // Cloud shading: warm cream-peach top highlight -> rose/lavender underside shadow
            const upperSample = fbm(
              cx + (billow - 0.5) * 0.55,
              cy - 0.14 + (billow - 0.5) * 0.25,
              2
            );
            const shade = Math.max(
              0,
              Math.min(
                1,
                0.42 + (ny - 0.22) * 0.85 + (upperSample - rawCloud) * 1.4 + (curl - 0.5) * 0.24
              )
            );

            let tileRgb = sampleRamp4(CLOUD_TILE_STOPS, shade);
            let glyphRgb = sampleRamp4(CLOUD_GLYPH_STOPS, shade);

            // Vice neon cyan wind tint (tile: 0.4, glyph: 2.2)
            if (g > 0.03) {
              tileRgb = lerpRgb(tileRgb, WIND_CYAN, Math.min(0.45, g * 0.4));
              glyphRgb = lerpRgb(glyphRgb, WIND_CYAN, Math.min(1, g * 2.2));
            }

            const isInterior = coverage >= 0.58;
            const fill = isInterior
              ? smoothstep(0.55, 0.9, coverage)
              : 0.8 * smoothstep(0.15, 0.9, coverage);
            const tileAlpha = fill + (1 - fill) * wash;

            ctx.fillStyle = `rgba(${Math.round(tileRgb[0])},${Math.round(
              tileRgb[1]
            )},${Math.round(tileRgb[2])},${Math.min(0.95, tileAlpha).toFixed(2)})`;
            ctx.fillRect(px, py, CELL_W + 0.3, CELL_H + 0.3);

            // Interior sunlit cloud cores become clean spaces letting cream-peach glow through
            if (speed > 42 && g > 0.24) {
              ctx.fillStyle = `rgb(${Math.round(glyphRgb[0])},${Math.round(
                glyphRgb[1]
              )},${Math.round(glyphRgb[2])})`;
              ctx.fillText(
                windGlyph(velX[idx], velY[idx]),
                px + CELL_W * 0.5,
                py + CELL_H * 0.54
              );
            } else if (isInterior) {
              const shadedIdx = Math.floor(
                Math.pow(shade, 1.35) * (CLOUD_RAMP.length - 1) +
                  cellJitter[idx] * 0.65
              );
              const ch =
                CLOUD_RAMP[Math.max(0, Math.min(CLOUD_RAMP.length - 1, shadedIdx))];
              if (ch !== " ") {
                ctx.fillStyle = `rgb(${Math.round(glyphRgb[0])},${Math.round(
                  glyphRgb[1]
                )},${Math.round(glyphRgb[2])})`;
                ctx.fillText(ch, px + CELL_W * 0.5, py + CELL_H * 0.54);
              }
            } else {
              const edgeIdx = Math.floor(
                ((coverage - 0.15) / 0.43) * (EDGE_GLYPHS.length - 1)
              );
              const ch =
                EDGE_GLYPHS[Math.max(0, Math.min(EDGE_GLYPHS.length - 1, edgeIdx))];
              ctx.fillStyle = `rgb(${Math.round(glyphRgb[0])},${Math.round(
                glyphRgb[1]
              )},${Math.round(glyphRgb[2])})`;
              ctx.fillText(ch, px + CELL_W * 0.5, py + CELL_H * 0.54);
            }
          } else {
            // Open GTA VI sunset sky cell
            let tileRgb = skyBase;
            let glyphRgb: RGB = [
              Math.max(0, skyBase[0] - 28),
              Math.max(0, skyBase[1] - 24),
              Math.max(0, skyBase[2] - 22),
            ];

            if (g > 0.03) {
              tileRgb = lerpRgb(tileRgb, WIND_CYAN, Math.min(0.45, g * 0.4));
              glyphRgb = lerpRgb(glyphRgb, WIND_CYAN, Math.min(1, g * 2.2));
            }

            ctx.fillStyle = `rgba(${Math.round(tileRgb[0])},${Math.round(
              tileRgb[1]
            )},${Math.round(tileRgb[2])},${(wash * breathe).toFixed(2)})`;
            ctx.fillRect(px, py, CELL_W + 0.3, CELL_H + 0.3);

            const rampIdx = Math.min(
              SKY_RAMP.length - 1,
              Math.max(0, Math.floor(skyDensity * (SKY_RAMP.length - 1)))
            );
            const ch =
              speed > 42 && g > 0.24
                ? windGlyph(velX[idx], velY[idx])
                : SKY_RAMP[rampIdx];

            ctx.fillStyle = `rgba(${Math.round(glyphRgb[0])},${Math.round(
              glyphRgb[1]
            )},${Math.round(glyphRgb[2])},${Math.min(0.95, 0.68 * breathe + g * 0.3).toFixed(2)})`;
            ctx.fillText(ch, px + CELL_W * 0.5, py + CELL_H * 0.54);
          }
        }
      }

    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <>
      {/* Full-bleed GTA VI Orange Sunset ASCII sky pinned to top of homepage with zero overlay text */}
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[340px] sm:h-[470px] overflow-hidden select-none vice-sky-mask"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>

      {/* Layout push spacer so the sidebar & intro sit cleanly right where the golden horizon melts into the page */}
      <div
        aria-hidden="true"
        className="w-full h-[185px] sm:h-[255px] shrink-0"
      />
    </>
  );
}
