"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp, type SkyMood, type SkyRenderMode } from "./AppProvider";
import { PROFILE } from "@/data/profile";

interface AsciiSkyCanvasProps {
  variant?: "hero" | "footer" | "playground";
  windSpeed?: number;
  cloudDensity?: number;
  showControls?: boolean;
  onTelemetry?: (info: { cols: number; rows: number; fps: number }) => void;
}

type RGB = [number, number, number];

interface SkyPalette {
  skyStops: RGB[];
  cloudShadow: RGB;
  cloudMid: RGB;
  cloudHighlight: RGB;
  skyGlyph: RGB;
  starColor?: RGB;
  birdColor: string;
}

const PALETTES: Record<SkyMood, SkyPalette> = {
  day: {
    skyStops: [
      [34, 96, 166],
      [74, 143, 209],
      [139, 190, 232],
      [204, 227, 244],
    ],
    cloudShadow: [152, 189, 222],
    cloudMid: [226, 238, 248],
    cloudHighlight: [255, 253, 248],
    skyGlyph: [180, 215, 245],
    birdColor: "rgba(24, 52, 86, 0.72)",
  },
  sunset: {
    skyStops: [
      [29, 26, 68],
      [96, 52, 102],
      [196, 98, 98],
      [246, 184, 118],
    ],
    cloudShadow: [122, 66, 106],
    cloudMid: [228, 138, 114],
    cloudHighlight: [255, 232, 194],
    skyGlyph: [250, 190, 150],
    birdColor: "rgba(38, 19, 44, 0.78)",
  },
  night: {
    skyStops: [
      [9, 13, 25],
      [15, 24, 43],
      [23, 37, 63],
      [36, 54, 84],
    ],
    cloudShadow: [28, 41, 66],
    cloudMid: [57, 79, 112],
    cloudHighlight: [115, 141, 179],
    skyGlyph: [74, 100, 142],
    starColor: [236, 242, 255],
    birdColor: "rgba(218, 232, 255, 0.85)",
  },
};

// Density ramps inspired by painted ASCII skies & ordered pixel dithering
const CLOUD_CHARS = " .,:;-~=+*#%@";
const SKY_CHARS = "  ..·`";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function hash2D(ix: number, iy: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);

  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

function fbm(x: number, y: number): number {
  let value = 0;
  let amp = 0.54;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    value += amp * valueNoise(x * freq, y * freq);
    freq *= 2.04;
    amp *= 0.48;
  }
  return value;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRGB(c1: RGB, c2: RGB, t: number): RGB {
  const clamped = Math.max(0, Math.min(1, t));
  return [
    Math.round(lerp(c1[0], c2[0], clamped)),
    Math.round(lerp(c1[1], c2[1], clamped)),
    Math.round(lerp(c1[2], c2[2], clamped)),
  ];
}

function sampleGradient(stops: RGB[], t: number): RGB {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  return lerpRGB(stops[idx], stops[idx + 1], scaled - idx);
}

interface Bird {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export function AsciiSkyCanvas({
  variant = "hero",
  windSpeed = 1,
  cloudDensity = 0.52,
  showControls = true,
  onTelemetry,
}: AsciiSkyCanvasProps) {
  const { locale, skyMood, setSkyMood, skyRenderMode, setSkyRenderMode } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -100,
    y: -100,
    active: false,
  });
  const birdsRef = useRef<Bird[]>([]);
  const starsRef = useRef<ShootingStar[]>([]);
  const [wibTime, setWibTime] = useState<string>("");

  // Live WIB clock for hero & playground
  useEffect(() => {
    if (variant === "footer") return;
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(`${formatted} WIB`);
      } catch {
        setWibTime("GMT+7");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, [variant]);

  // Spawn initial ambient birds
  useEffect(() => {
    birdsRef.current = [
      { x: 0.16, y: 0.34, vx: 0.018, vy: -0.001, phase: 0 },
      { x: 0.2, y: 0.38, vx: 0.017, vy: -0.0005, phase: 1.5 },
      { x: 0.23, y: 0.32, vx: 0.019, vy: 0.0004, phase: 3.1 },
    ];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cellW = skyRenderMode === "pixel" ? 8 : 8.4;
    let cellH = skyRenderMode === "pixel" ? 8 : 13.5;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (skyRenderMode === "pixel") {
        cellW = variant === "footer" ? 7 : 8;
        cellH = variant === "footer" ? 7 : 8;
      } else {
        cellW = variant === "footer" ? 7.6 : 8.2;
        cellH = variant === "footer" ? 12.2 : 13.2;
      }

      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / cellH);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let lastTime = performance.now();
    let elapsed = 0;
    let frameCount = 0;
    let fpsTimer = lastTime;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt * windSpeed;
      }

      const palette = PALETTES[skyMood];
      const densityThreshold = 0.72 - cloudDensity * 0.42;

      // Paint subtle base vertical sky gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      const stops = palette.skyStops;
      stops.forEach((rgb, i) => {
        bgGrad.addColorStop(
          i / (stops.length - 1),
          `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
        );
      });
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      if (skyRenderMode === "ascii") {
        ctx.font = `500 ${Math.round(cellH * 0.88)}px "JetBrains Mono Variable", "JetBrains Mono", monospace`;
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
      }

      const pointer = pointerRef.current;

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1);
        const skyRgb = sampleGradient(palette.skyStops, ny);

        // Gentle perspective scaling: clouds compress near horizon
        const horizonFactor = 0.65 + ny * 0.85;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);

          // Pointer gust ripple
          let gust = 0;
          if (pointer.active) {
            const dx = nx - pointer.x;
            const dy = (ny - pointer.y) * (height / Math.max(1, width));
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.03) {
              gust = Math.exp(-distSq * 90) * 0.24;
            }
          }

          // Domain-warped drifting cumulus field
          const driftX = elapsed * 0.16;
          const driftY = elapsed * 0.025;
          const warpX = fbm(nx * 2.1 + driftX * 0.55, ny * 1.9 - driftY) * 0.75;
          const warpY = fbm(nx * 2.4 - driftX * 0.35 + 4.3, ny * 2.1 + 1.7) * 0.55;

          const baseNoise = fbm(
            nx * 3.1 * horizonFactor + driftX + warpX,
            ny * 2.6 + warpY
          );

          // Shape clouds higher in sky, softer near bottom edge
          const verticalMask =
            variant === "footer"
              ? 1 - Math.abs(ny - 0.5) * 0.45
              : 1 - Math.pow(Math.max(0, ny - 0.72) / 0.28, 1.8) * 0.45;

          const cloudVal = (baseNoise + gust) * verticalMask;
          const isCloud = cloudVal > densityThreshold;

          const px = c * cellW;
          const py = r * cellH;

          // Night crescent moon & twinkling stars
          if (skyMood === "night" && variant !== "footer") {
            const moonDx = (nx - 0.84) * (width / Math.max(1, height));
            const moonDy = ny - 0.24;
            const moonDist = Math.hypot(moonDx, moonDy);
            const innerCut = Math.hypot(moonDx - 0.038, moonDy + 0.015);
            if (moonDist < 0.085 && innerCut > 0.072) {
              if (skyRenderMode === "pixel") {
                ctx.fillStyle = "rgb(245, 240, 214)";
                ctx.fillRect(px, py, cellW - 0.5, cellH - 0.5);
              } else {
                ctx.fillStyle = "rgb(248, 243, 218)";
                ctx.fillText(moonDist < 0.06 ? "@" : "*", px, py);
              }
              continue;
            }
          }

          if (isCloud) {
            const norm = Math.min(
              1,
              (cloudVal - densityThreshold) / Math.max(0.12, 1 - densityThreshold)
            );
            // Fake sun lighting from upper-left so clouds have sculpted underside shadows
            const litNoise = fbm(
              nx * 3.1 * horizonFactor + driftX + warpX - 0.14,
              ny * 2.6 + warpY - 0.16
            );
            const lightFactor = Math.max(
              0,
              Math.min(1, 0.5 + (cloudVal - litNoise) * 2.8 + (1 - ny) * 0.25)
            );

            const shadeRgb =
              lightFactor > 0.55
                ? lerpRGB(
                    palette.cloudMid,
                    palette.cloudHighlight,
                    (lightFactor - 0.55) / 0.45
                  )
                : lerpRGB(
                    palette.cloudShadow,
                    palette.cloudMid,
                    lightFactor / 0.55
                  );

            const blendedRgb = lerpRGB(skyRgb, shadeRgb, Math.min(1, norm * 1.25));

            if (skyRenderMode === "pixel") {
              const bayer = BAYER_4X4[r & 3][c & 3] / 16;
              if (norm + 0.18 > bayer) {
                ctx.fillStyle = `rgb(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]})`;
                ctx.fillRect(px, py, cellW - 0.6, cellH - 0.6);
              } else {
                ctx.fillStyle = `rgb(${skyRgb[0]}, ${skyRgb[1]}, ${skyRgb[2]})`;
                ctx.fillRect(px, py, cellW, cellH);
              }
            } else {
              const charIdx = Math.min(
                CLOUD_CHARS.length - 1,
                Math.max(1, Math.floor(norm * (CLOUD_CHARS.length - 1)) + 1)
              );
              const glyph = CLOUD_CHARS[charIdx];
              ctx.fillStyle = `rgb(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]})`;
              ctx.fillText(glyph, px, py);
            }
          } else {
            // Clear sky texture or night stars
            if (skyMood === "night") {
              const starSeed = hash2D(c * 13 + 7, r * 29 + 3);
              if (starSeed > 0.986 && ny < 0.78) {
                const twinkle =
                  0.45 + 0.55 * Math.sin(elapsed * 2.4 + starSeed * 400);
                const starRgb = lerpRGB(
                  skyRgb,
                  palette.starColor ?? [236, 242, 255],
                  twinkle
                );
                ctx.fillStyle = `rgb(${starRgb[0]}, ${starRgb[1]}, ${starRgb[2]})`;
                if (skyRenderMode === "pixel") {
                  ctx.fillRect(px + 1, py + 1, Math.max(2, cellW - 3), Math.max(2, cellH - 3));
                } else {
                  const starGlyph =
                    twinkle > 0.85 ? "✦" : twinkle > 0.65 ? "+" : "·";
                  ctx.fillText(starGlyph, px, py);
                }
                continue;
              }
            }

            if (skyRenderMode === "pixel") {
              const bayer = BAYER_4X4[r & 3][c & 3] / 16;
              const bandTint = lerpRGB(
                skyRgb,
                sampleGradient(palette.skyStops, Math.min(1, ny + 0.08)),
                bayer > 0.55 ? 0.35 : 0
              );
              ctx.fillStyle = `rgb(${bandTint[0]}, ${bandTint[1]}, ${bandTint[2]})`;
              ctx.fillRect(px, py, cellW - 0.5, cellH - 0.5);
            } else {
              const shimmer = hash2D(
                c + Math.floor(elapsed * 0.4),
                r
              );
              if (shimmer > 0.86 || gust > 0.06) {
                const glyph =
                  gust > 0.06
                    ? "~"
                    : SKY_CHARS[Math.floor(shimmer * SKY_CHARS.length) % SKY_CHARS.length];
                const tint = lerpRGB(skyRgb, palette.skyGlyph, gust > 0.06 ? 0.65 : 0.28);
                ctx.fillStyle = `rgb(${tint[0]}, ${tint[1]}, ${tint[2]})`;
                ctx.fillText(glyph, px, py);
              }
            }
          }
        }
      }

      // Draw ambient gliding birds in day & sunset
      if (skyMood !== "night" && !reducedMotion) {
        ctx.fillStyle = palette.birdColor;
        birdsRef.current.forEach((b) => {
          b.x += b.vx * dt * windSpeed;
          b.y += b.vy * dt + Math.sin(elapsed * 2 + b.phase) * 0.00018;
          if (b.x > 1.08) {
            b.x = -0.06;
            b.y = 0.18 + Math.random() * 0.45;
          }
          const bx = b.x * width;
          const by = b.y * height;
          const flap = Math.sin(elapsed * 7.5 + b.phase);
          if (skyRenderMode === "pixel") {
            const s = 3;
            ctx.fillRect(bx, by, s, s);
            ctx.fillRect(bx - s, by + (flap > 0 ? -s : 0), s, s);
            ctx.fillRect(bx + s, by + (flap > 0 ? -s : 0), s, s);
          } else {
            ctx.fillText(flap > 0.15 ? "^" : flap < -0.15 ? "v" : "~", bx, by);
          }
        });
      }

      // Draw shooting stars at night
      if (skyMood === "night" && !reducedMotion) {
        if (Math.random() < dt * 0.22 && starsRef.current.length < 2) {
          starsRef.current.push({
            x: 0.2 + Math.random() * 0.6,
            y: 0.06 + Math.random() * 0.24,
            vx: 0.48,
            vy: 0.22,
            life: 0,
            maxLife: 0.85,
          });
        }
        starsRef.current = starsRef.current.filter((s) => {
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const alpha = Math.max(0, 1 - s.life / s.maxLife);
          for (let trail = 0; trail < 5; trail++) {
            const tx = (s.x - s.vx * trail * 0.025) * width;
            const ty = (s.y - s.vy * trail * 0.025) * height;
            ctx.fillStyle = `rgba(245, 248, 255, ${(alpha * (1 - trail * 0.19)).toFixed(2)})`;
            if (skyRenderMode === "pixel") {
              ctx.fillRect(tx, ty, 3, 3);
            } else {
              ctx.fillText(trail === 0 ? "✦" : trail < 3 ? "·" : ".", tx, ty);
            }
          }
          return s.life < s.maxLife;
        });
      }

      // Telemetry FPS callback (playground)
      frameCount++;
      if (onTelemetry && now - fpsTimer >= 500) {
        const fps = Math.round((frameCount * 1000) / (now - fpsTimer));
        onTelemetry({ cols, rows, fps });
        frameCount = 0;
        fpsTimer = now;
      }
    };

    const loop = (now: number) => {
      if (isVisible) {
        renderFrame(now);
      } else {
        lastTime = now;
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    renderFrame(performance.now());
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [skyMood, skyRenderMode, windSpeed, cloudDensity, variant, onTelemetry]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);

    if (skyMood === "night") {
      starsRef.current.push({
        x: nx,
        y: ny,
        vx: 0.46,
        vy: 0.21,
        life: 0,
        maxLife: 0.9,
      });
    } else {
      birdsRef.current.push(
        { x: nx, y: ny, vx: 0.024, vy: -0.002, phase: Math.random() * 6 },
        { x: nx - 0.025, y: ny + 0.03, vx: 0.021, vy: -0.001, phase: Math.random() * 6 }
      );
      if (birdsRef.current.length > 10) {
        birdsRef.current = birdsRef.current.slice(-10);
      }
    }
  };

  const heightClass =
    variant === "footer"
      ? "h-[108px] sm:h-[124px]"
      : variant === "playground"
        ? "h-[300px] sm:h-[360px]"
        : "h-[220px] sm:h-[268px]";

  const moods: { id: SkyMood; label: string }[] = [
    { id: "day", label: locale === "id" ? "Siang" : "Day" },
    { id: "sunset", label: locale === "id" ? "Senja" : "Sunset" },
    { id: "night", label: locale === "id" ? "Malam" : "Night" },
  ];

  const renderModes: { id: SkyRenderMode; label: string }[] = [
    { id: "ascii", label: "ASCII" },
    { id: "pixel", label: "Pixel" },
  ];

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        variant === "footer"
          ? "rounded-xl border border-[var(--border)]"
          : "rounded-2xl border border-[var(--border)] shadow-[var(--shadow-subtle)]"
      }`}
    >
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        className={`relative w-full cursor-crosshair ${heightClass}`}
        role="img"
        aria-label={
          locale === "id"
            ? "Kanvas langit interaktif bergaya ASCII dan pixel yang bergerak"
            : "Interactive animated ASCII and pixel sky canvas"
        }
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Soft bottom vignette for readable HUD */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
          style={{
            background:
              "linear-gradient(to top, rgba(9, 13, 24, 0.42), rgba(9, 13, 24, 0))",
          }}
        />

        {showControls && variant !== "footer" && (
          <div
            className="absolute inset-x-3 bottom-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-tech text-white/90"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-md border border-white/15">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
              <span className="tracking-tight">
                {PROFILE.coordinates} · {wibTime || PROFILE.timezoneLabel}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Sky Mood Switcher */}
              <div className="flex items-center rounded-full bg-black/30 p-0.5 backdrop-blur-md border border-white/15">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSkyMood(m.id)}
                    className={`rounded-full px-2 py-0.5 text-[11px] transition-colors cursor-pointer ${
                      skyMood === m.id
                        ? "bg-white text-neutral-900 font-medium"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* ASCII vs Pixel Switcher */}
              <div className="flex items-center rounded-full bg-black/30 p-0.5 backdrop-blur-md border border-white/15">
                {renderModes.map((rm) => (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => setSkyRenderMode(rm.id)}
                    className={`rounded-full px-2 py-0.5 text-[11px] transition-colors cursor-pointer ${
                      skyRenderMode === rm.id
                        ? "bg-white text-neutral-900 font-medium"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {rm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {variant === "footer" && (
          <div className="pointer-events-none absolute inset-x-3 bottom-2 flex items-center justify-between text-[10px] font-tech text-white/85">
            <span className="rounded-full bg-black/25 px-2 py-0.5 backdrop-blur-sm border border-white/10">
              {locale === "id"
                ? "klik langit · geser kursor untuk angin"
                : "click sky · move cursor for breeze"}
            </span>
            <span className="rounded-full bg-black/25 px-2 py-0.5 backdrop-blur-sm border border-white/10 uppercase">
              {skyRenderMode} · {skyMood}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
