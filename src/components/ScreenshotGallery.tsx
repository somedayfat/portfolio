"use client";

import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
  const safeIndex = activeIndex < total ? activeIndex : 0;
  const active = screenshots[safeIndex] ?? screenshots[0];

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
      {/* Clean borderless switcher when multiple screenshots exist */}
      {total > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 text-[13px]">
            {screenshots.map((shot, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`transition-colors cursor-pointer ${
                    selected
                      ? "text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {t(shot.label)}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-[var(--ink-muted)] tabular-nums">
            {safeIndex + 1} / {total}
          </span>
        </div>
      )}

      {/* Minimal clean screenshot frame (no macOS 3-dot chrome) */}
      <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={
            locale === "id"
              ? "Perbesar tangkapan layar"
              : "Expand screenshot fullscreen"
          }
          className={`relative w-full aspect-[16/10] overflow-hidden cursor-zoom-in text-left ${
            active.fit === "contain"
              ? "flex items-center justify-center bg-[var(--bg-subtle)] p-2 sm:p-3"
              : "block"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={`${projectTitle} — ${t(active.label)}`}
            className={
              active.fit === "contain"
                ? "max-h-full max-w-full rounded-md object-contain shadow-xs transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                : "h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            }
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-black/65 px-2.5 py-1 text-[11px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-sm">
            <Maximize2 className="h-3 w-3" />
            {locale === "id" ? "Perbesar" : "Zoom"}
          </span>
        </button>
      </div>

      {/* Quiet caption line below */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[13px] text-[var(--ink-secondary)] leading-relaxed">
        <span>{t(active.caption)}</span>
        {liveUrl && (
          <ExternalLink
            href={liveUrl}
            className="inline-flex items-center gap-0.5 text-[12.5px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            {locale === "id" ? "Buka situs" : "Visit live"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ExternalLink>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={projectTitle}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111112] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate font-display text-[14px] font-medium">
                    {projectTitle}
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    {t(active.label)}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {liveUrl && (
                    <ExternalLink
                      href={liveUrl}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[12px] text-white hover:bg-white/20 transition-colors"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </ExternalLink>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close preview"
                    className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-black/40 p-3 sm:p-5 max-h-[76vh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.src}
                  alt={`${projectTitle} — ${t(active.label)}`}
                  className="max-h-[70vh] w-auto rounded-lg object-contain"
                />

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[12.5px] text-white/75">
                <span>{t(active.caption)}</span>
                {total > 1 && (
                  <span className="font-code text-[11px] text-white/45">
                    {safeIndex + 1} / {total}
                  </span>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
