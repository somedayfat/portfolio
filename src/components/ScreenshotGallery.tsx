"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
  liveUrl?: string;
}

export function ScreenshotGallery({
  screenshots,
  projectTitle,
  liveUrl,
}: ScreenshotGalleryProps) {
  const { locale, t } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = screenshots.length;
  const active = screenshots[activeIndex] ?? screenshots[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && total > 1) handlePrev();
      if (e.key === "ArrowRight" && total > 1) handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, total, handlePrev, handleNext]);

  if (!active) return null;

  return (
    <div className="space-y-3">
      {/* Screen switcher tabs when multiple screenshots exist */}
      {total > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {screenshots.map((shot, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-md px-2.5 py-1 font-tech text-[11px] border transition-colors cursor-pointer ${
                    selected
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  0{idx + 1} · {t(shot.label)}
                </button>
              );
            })}
          </div>
          <span className="font-tech text-[10.5px] text-[var(--ink-muted)]">
            {activeIndex + 1} / {total}
          </span>
        </div>
      )}

      {/* Minimalist Browser-Framed Screenshot */}
      <div className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-subtle)]">
        {/* Subtle top chrome bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)]/65 px-3.5 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            </div>
            <span className="truncate font-tech text-[11px] text-[var(--ink-muted)] pl-1">
              {active.urlBar}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`rounded-full px-2 py-0.5 font-tech text-[10px] uppercase tracking-wider ${
                active.kind === "live"
                  ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)]"
              }`}
            >
              {active.kind === "live"
                ? locale === "id"
                  ? "Live Capture"
                  : "Live Capture"
                : locale === "id"
                  ? "UI Preview"
                  : "UI Preview"}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={
                locale === "id"
                  ? "Perbesar tangkapan layar"
                  : "Expand screenshot fullscreen"
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-tech text-[10.5px] text-[var(--ink-secondary)] hover:bg-[var(--bg)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <Maximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">
                {locale === "id" ? "Perbesar" : "Zoom"}
              </span>
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative block w-full aspect-[16/10] overflow-hidden bg-[var(--bg-elevated)] cursor-zoom-in text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={`${projectTitle} — ${t(active.label)}`}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </button>

        {/* Caption bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2.5 text-[12.5px] text-[var(--ink-secondary)]">
          <span>{t(active.caption)}</span>
          {liveUrl && (
            <ExternalLink
              href={liveUrl}
              className="inline-flex items-center gap-1 font-tech text-[11px] text-[var(--accent)] hover:underline shrink-0"
            >
              {locale === "id" ? "Buka situs" : "Visit live"}
              <ArrowUpRight className="h-3 w-3" />
            </ExternalLink>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={projectTitle}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0F1218] shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-medium">
                  {projectTitle} ·{" "}
                  <span className="text-white/65">{t(active.label)}</span>
                </div>
                <div className="font-tech text-[11px] text-white/50">
                  {active.urlBar}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {liveUrl && (
                  <ExternalLink
                    href={liveUrl}
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-tech text-[11px] text-white/90 hover:bg-white/15 transition-colors"
                  >
                    Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </ExternalLink>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="rounded-md p-1.5 text-white/75 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Image Stage */}
            <div className="relative flex items-center justify-center bg-black/40 p-2 sm:p-4 max-h-[78vh] overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={`${projectTitle} — ${t(active.label)}`}
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Footer Caption */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-[12px] text-white/75">
              <span>{t(active.caption)}</span>
              {total > 1 && (
                <span className="font-tech text-[11px] text-white/50">
                  {activeIndex + 1} / {total} · ← / → / ESC
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
