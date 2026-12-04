"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PHOTOS } from "@/data/journal";
import { useApp } from "./AppProvider";

export function PhotosClient() {
  const { locale, t } = useApp();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const total = PHOTOS.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <div className="reveal space-y-10">
      <header className="space-y-3">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Arsip Visual & Momen · /photos"
            : "Visual Journal & Moments · /photos"}
        </div>
        <h1 className="font-display text-[22px] sm:text-[24px] font-medium leading-[1.3] text-[var(--ink)]">
          {locale === "id"
            ? "Potongan foto kecil dari meja kerja, ruang server, dan perjalanan pulang."
            : "Small frames from the desk, server room, and quiet commutes home."}
        </h1>
        <p className="text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {locale === "id"
            ? "Bukan fotografer profesional — sekadar menangkap momen-momen tenang di sela pekerjaan operasional harian. Klik foto mana saja untuk melihat ukuran penuh."
            : "Not a professional photographer — just keeping quiet frames caught between daily operations and weekend coffee. Click any frame to inspect."}
        </p>
      </header>

      {/* Clean 2-column gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-9">
        {PHOTOS.map((photo, idx) => (
          <figure key={photo.id} className="group space-y-2.5">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] aspect-[4/3] cursor-zoom-in text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={t(photo.title)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </button>

            <figcaption className="space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-[14.5px] font-medium text-[var(--ink)]">
                  {t(photo.title)}
                </span>
                <span className="font-editorial-label text-[var(--ink-muted)] shrink-0">
                  {photo.date}
                </span>
              </div>
              <p className="text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                {t(photo.caption)}
              </p>
              <div className="pt-0.5 text-[11.5px] text-[var(--ink-muted)]">
                {photo.location} · {photo.meta}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Minimalist Fullscreen Lightbox */}
      {activePhoto &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(activePhoto.title)}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111112] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate font-display text-[14px] font-medium">
                    {t(activePhoto.title)}
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    {activePhoto.location} · {activePhoto.date} ·{" "}
                    {activePhoto.meta}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close photo"
                  className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-black/40 p-3 sm:p-5 max-h-[75vh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto.src}
                  alt={t(activePhoto.title)}
                  className="max-h-[68vh] w-auto rounded-lg object-contain"
                />
                {PHOTOS.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + PHOTOS.length) % PHOTOS.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % PHOTOS.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[12.5px] text-white/75">
                <span>{t(activePhoto.caption)}</span>
                <span className="font-code text-[11px] text-white/45">
                  {activeIndex + 1} / {PHOTOS.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
