"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { PHOTOS } from "@/data/journal";
import { useApp } from "./AppProvider";

type MediaFilter = "all" | "photo" | "video";

export function PhotosClient() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<MediaFilter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const visibleItems =
    filter === "all"
      ? PHOTOS
      : PHOTOS.filter((item) => item.kind === filter);

  const activeIndex =
    activeId !== null
      ? visibleItems.findIndex((item) => item.id === activeId)
      : -1;
  const activeItem = activeIndex >= 0 ? visibleItems[activeIndex] : null;

  const photoCount = PHOTOS.filter((p) => p.kind === "photo").length;
  const videoCount = PHOTOS.filter((p) => p.kind === "video").length;

  useEffect(() => {
    if (activeIndex < 0) return;
    const total = visibleItems.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
      if (e.key === "ArrowLeft" && total > 1) {
        const nextIdx = (activeIndex - 1 + total) % total;
        setActiveId(visibleItems[nextIdx]?.id ?? null);
      }
      if (e.key === "ArrowRight" && total > 1) {
        const nextIdx = (activeIndex + 1) % total;
        setActiveId(visibleItems[nextIdx]?.id ?? null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems]);

  const filters: { id: MediaFilter; label: string }[] = [
    {
      id: "all",
      label: `${locale === "id" ? "Semua" : "All"} (${PHOTOS.length})`,
    },
    {
      id: "photo",
      label: `${locale === "id" ? "Foto" : "Photos"} (${photoCount})`,
    },
    {
      id: "video",
      label: `${locale === "id" ? "Video" : "Videos"} (${videoCount})`,
    },
  ];

  return (
    <div className="reveal space-y-9">
      <header className="space-y-3">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Arsip Visual & Momen · /photos"
            : "Visual Archive & Reels · /photos"}
        </div>
        <h1 className="font-display text-[22px] sm:text-[24px] font-medium leading-[1.3] text-[var(--ink)]">
          {locale === "id"
            ? "Potongan foto dan klip singkat yang saya ambil di sela pekerjaan."
            : "Photographs and short reels captured between work and weekends."}
        </h1>
        <p className="text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {locale === "id"
            ? "Kumpulan jepretan lanskap, monokrom, momen berkuda, dokumentasi pernikahan, serta beberapa klip singkat. Klik mana saja untuk melihat ukuran penuh."
            : "Landscapes, monochrome studies, horse riding moments, wedding details, and short clips. Click any frame to inspect fullscreen."}
        </p>

        {/* Quiet underline filter tabs */}
        <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)]">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setActiveId(null);
                }}
                className={`pb-2.5 text-[13.5px] transition-colors cursor-pointer relative ${
                  active
                    ? "text-[var(--ink)] font-medium"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {f.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--ink)]" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Natural 2-column masonry-style gallery preserving portrait/landscape/square frames */}
      <div className="columns-1 sm:columns-2 gap-6 space-y-7">
        {visibleItems.map((item) => (
          <figure
            key={item.id}
            className="group break-inside-avoid space-y-2"
          >
            <button
              type="button"
              onClick={() => setActiveId(item.id)}
              className="relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] cursor-zoom-in text-left"
            >
              {item.kind === "photo" ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.src}
                  alt={t(item.title)}
                  loading="lazy"
                  className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="relative aspect-[9/14] w-full bg-black/90">
                  <video
                    src={item.src}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onMouseEnter={(e) => {
                      e.currentTarget.play().catch(() => {});
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause();
                    }}
                    className="h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10.5px] font-code text-white backdrop-blur-sm">
                    <Play className="h-2.5 w-2.5 fill-current" />
                    MP4
                  </span>
                </div>
              )}
            </button>

            <figcaption className="flex items-baseline justify-between gap-2 pt-0.5">
              <span className="text-[13.5px] font-medium text-[var(--ink)] leading-snug">
                {t(item.title)}
              </span>
              <span className="font-editorial-label text-[var(--ink-muted)] shrink-0">
                {item.tag}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Portal Lightbox supporting both Photos & Videos */}
      {activeItem &&
        activeIndex >= 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(activeItem.title)}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111112] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate font-display text-[14px] font-medium">
                    {t(activeItem.title)}
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    {activeItem.tag}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Close viewer"
                  className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-black/50 p-3 sm:p-5 max-h-[76vh]">
                {activeItem.kind === "photo" ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={activeItem.src}
                    alt={t(activeItem.title)}
                    className="max-h-[70vh] w-auto rounded-lg object-contain"
                  />
                ) : (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[70vh] w-auto rounded-lg bg-black"
                  />
                )}

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + visibleItems.length) %
                          visibleItems.length;
                        setActiveId(visibleItems[prevIdx]?.id ?? null);
                      }}
                      aria-label="Previous item"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx =
                          (activeIndex + 1) % visibleItems.length;
                        setActiveId(visibleItems[nextIdx]?.id ?? null);
                      }}
                      aria-label="Next item"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[12.5px] text-white/75">
                <span>{t(activeItem.caption)}</span>
                <span className="font-code text-[11px] text-white/45 tabular-nums">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
