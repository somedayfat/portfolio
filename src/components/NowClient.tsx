"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { NOW_DATA } from "@/data/now";
import { useApp, type SkyMood, type SkyRenderMode } from "./AppProvider";
import { AsciiSkyCanvas } from "./AsciiSkyCanvas";

export function NowClient() {
  const { locale, t, skyMood, setSkyMood, skyRenderMode, setSkyRenderMode } = useApp();
  const [windSpeed, setWindSpeed] = useState(1.1);
  const [cloudDensity, setCloudDensity] = useState(0.55);
  const [telemetry, setTelemetry] = useState({ cols: 0, rows: 0, fps: 60 });

  const handleTelemetry = useCallback(
    (info: { cols: number; rows: number; fps: number }) => {
      setTelemetry(info);
    },
    []
  );

  const moods: { id: SkyMood; label: string }[] = [
    { id: "day", label: locale === "id" ? "Siang" : "Day" },
    { id: "sunset", label: locale === "id" ? "Senja" : "Sunset" },
    { id: "night", label: locale === "id" ? "Malam" : "Night" },
  ];

  const modes: { id: SkyRenderMode; label: string }[] = [
    { id: "ascii", label: "ASCII Glyphs" },
    { id: "pixel", label: "Bayer Pixel" },
  ];

  return (
    <div className="editorial-container pt-10 pb-16">
      <div className="mb-8 animate-rise">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-tech text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {locale === "id" ? "Kembali ke beranda" : "Back home"}
        </Link>
      </div>

      {/* Header */}
      <header className="pb-8 border-b border-[var(--border)] animate-rise-delay-1">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          /NOW · {t(NOW_DATA.updatedAt)}
        </div>
        <h1 className="mt-3 font-editorial text-3xl sm:text-[40px] leading-[1.12] text-[var(--ink)]">
          {locale === "id" ? "Sekarang & Playground." : "Now & Playground."}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
          {t(NOW_DATA.intro)}
        </p>
      </header>

      {/* Current Focus Entries */}
      <section className="py-8 border-b border-[var(--border)] animate-rise-delay-2">
        <div className="divide-y divide-[var(--border)]">
          {NOW_DATA.entries.map((entry) => (
            <div
              key={entry.tag}
              className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
            >
              <div className="sm:col-span-3 font-tech text-[11px] uppercase tracking-wider text-[var(--accent)] pt-0.5">
                {entry.tag}
              </div>
              <div className="sm:col-span-9">
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">
                  {t(entry.title)}
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {t(entry.body)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Sky Playground */}
      <section id="sky-lab" className="pt-10 animate-rise-delay-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
              PLAYGROUND · 01
            </div>
            <h2 className="mt-1 font-editorial text-3xl text-[var(--ink)]">
              {locale === "id"
                ? "Laboratorium Langit ASCII & Pixel"
                : "Procedural ASCII & Pixel Sky Lab"}
            </h2>
          </div>
          <div className="font-tech text-[11px] text-[var(--ink-muted)]">
            GRID {telemetry.cols}×{telemetry.rows} · {telemetry.fps} FPS
          </div>
        </div>

        <AsciiSkyCanvas
          variant="playground"
          windSpeed={windSpeed}
          cloudDensity={cloudDensity}
          showControls={false}
          onTelemetry={handleTelemetry}
        />

        {/* Control Deck */}
        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Mode & Mood */}
          <div className="space-y-4">
            <div>
              <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                {locale === "id" ? "Atmosfer Langit" : "Atmosphere"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSkyMood(m.id)}
                    className={`rounded-md px-3 py-1.5 font-tech text-[11.5px] border transition-colors cursor-pointer ${
                      skyMood === m.id
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                {locale === "id" ? "Gaya Render" : "Render Mode"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {modes.map((rm) => (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => setSkyRenderMode(rm.id)}
                    className={`rounded-md px-3 py-1.5 font-tech text-[11.5px] border transition-colors cursor-pointer ${
                      skyRenderMode === rm.id
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {rm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between font-tech text-[11px] mb-1.5">
                <span className="uppercase tracking-wider text-[var(--ink-muted)]">
                  {locale === "id" ? "Kecepatan Angin" : "Wind Velocity"}
                </span>
                <span className="text-[var(--ink)]">{windSpeed.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="3.0"
                step="0.1"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseFloat(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between font-tech text-[11px] mb-1.5">
                <span className="uppercase tracking-wider text-[var(--ink-muted)]">
                  {locale === "id" ? "Kepadatan Awan" : "Cloud Coverage"}
                </span>
                <span className="text-[var(--ink)]">
                  {Math.round(cloudDensity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="0.85"
                step="0.05"
                value={cloudDensity}
                onChange={(e) => setCloudDensity(parseFloat(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>
          </div>
        </div>

        <p className="mt-3 font-tech text-[11px] text-[var(--ink-muted)] leading-relaxed">
          {locale === "id"
            ? "Dibangun murni di HTML5 Canvas2D dengan 4-octave domain-warped fBm noise dan ordered Bayer dithering — terinspirasi oleh unvalley/ascii-sky dan eksperimen ASCII daoho.dev. Pengaturan yang dipilih di sini langsung menyinkronkan langit di beranda & footer."
            : "Built purely on HTML5 Canvas2D using 4-octave domain-warped fBm noise and ordered Bayer dithering — inspired by unvalley/ascii-sky and daoho.dev. Choices here sync directly with the homepage & footer skies."}
        </p>
      </section>
    </div>
  );
}
