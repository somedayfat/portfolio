"use client";

import React, { useState } from "react";
import { BOOKS } from "@/data/journal";
import { useApp } from "./AppProvider";

interface BookshelfProps {
  defaultOpenId?: string | null;
}

interface ShelfPose {
  heightScale: number;
  tiltDeg: number;
  leanMarginLeftPx?: number;
  leanMarginRightPx?: number;
}

// Curated natural bookshelf poses: subtle paperback/hardcover height variation
// and a few books leaning organically against their neighbors without colliding.
const SHELF_POSES: Record<string, ShelfPose> = {
  sapiens: { heightScale: 1.0, tiltDeg: 0 },
  "atomic-habits": { heightScale: 0.96, tiltDeg: -1.4, leanMarginLeftPx: 2 },
  "psychology-of-money": { heightScale: 0.92, tiltDeg: 0.9 },
  "building-a-ship": { heightScale: 0.98, tiltDeg: 0 },
  "filosofi-teras": {
    heightScale: 0.91,
    tiltDeg: -5.5,
    leanMarginLeftPx: 10,
    leanMarginRightPx: 4,
  },
  "how-to-win-friends": { heightScale: 0.95, tiltDeg: 0.7 },
  winning: { heightScale: 0.99, tiltDeg: 0 },
  "mans-search-for-meaning": {
    heightScale: 0.88,
    tiltDeg: -3.8,
    leanMarginLeftPx: 7,
    leanMarginRightPx: 2,
  },
  "zero-to-one": { heightScale: 0.94, tiltDeg: 0.5 },
  copywriting: { heightScale: 0.91, tiltDeg: 1.4, leanMarginRightPx: 2 },
  pengasuhan: { heightScale: 1.0, tiltDeg: 0 },
  "subtle-art": {
    heightScale: 0.93,
    tiltDeg: -9.5,
    leanMarginLeftPx: 18,
    leanMarginRightPx: 6,
  },
};

export function Bookshelf({ defaultOpenId = "sapiens" }: BookshelfProps) {
  const { t } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(defaultOpenId);

  const activeBook = BOOKS.find((b) => b.id === selectedId) ?? null;

  return (
    <div className="space-y-3.5">
      {/* Natural home bookshelf row: bottom-aligned, varied book heights, organic leaning poses */}
      <div className="overflow-x-auto no-scrollbar pt-4 pb-1 -mx-1 px-1">
        <div className="[--shelf-h:204px] sm:[--shelf-h:224px] inline-flex items-end gap-[5px] min-w-max h-[var(--shelf-h)] px-1 pb-[1px] border-b border-[var(--border)]">
          {BOOKS.map((book) => {
            const isOpen = selectedId === book.id;
            const pose = SHELF_POSES[book.id] ?? {
              heightScale: 0.95,
              tiltDeg: 0,
            };

            const bookHeight = `calc(var(--shelf-h) * ${pose.heightScale})`;
            const bookWidth = isOpen
              ? `calc(var(--shelf-h) * ${pose.heightScale} * ${book.coverAspect})`
              : `${book.widthPx}px`;

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setSelectedId(isOpen ? null : book.id)}
                aria-expanded={isOpen}
                aria-label={`${book.title} — ${book.author}`}
                style={{
                  height: bookHeight,
                  width: bookWidth,
                  marginLeft: isOpen ? "2px" : `${pose.leanMarginLeftPx ?? 0}px`,
                  marginRight: isOpen
                    ? "2px"
                    : `${pose.leanMarginRightPx ?? 0}px`,
                  transform: isOpen
                    ? "rotate(0deg)"
                    : `rotate(${pose.tiltDeg}deg)`,
                  transformOrigin:
                    pose.tiltDeg < 0
                      ? "bottom left"
                      : pose.tiltDeg > 0
                        ? "bottom right"
                        : "bottom center",
                  backgroundColor: book.spineBg,
                  color: book.spineText,
                }}
                className={`group relative shrink-0 rounded-t-[2px] rounded-b-[1px] overflow-hidden text-left transition-[width,height,margin,transform,box-shadow,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer border border-black/[0.08] dark:border-white/[0.1] ${
                  isOpen
                    ? "shadow-[0_10px_24px_-8px_rgba(0,0,0,0.32)] z-20"
                    : "shadow-[1px_4px_10px_-3px_rgba(0,0,0,0.16)] hover:brightness-[0.96] hover:-translate-y-1 hover:z-10"
                }`}
              >
                {!isOpen ? (
                  /* High-res cover-matched printed book spine */
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={book.spineImage}
                    alt={`${book.title} spine`}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-fill select-none block"
                  />
                ) : (
                  /* Full flush front cover rendered at exact 1:1 natural aspect ratio — zero zoom/crop */
                  <div className="relative h-full w-full bg-[var(--surface)]">
                    {/* Subtle realistic paper crease along left spine edge */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[7px]"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.16) 45%, rgba(0,0,0,0.06) 78%, transparent 100%)",
                      }}
                    />

                    {book.coverImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        draggable={false}
                        className="h-full w-full object-contain block select-none"
                      />
                    ) : (
                      <div
                        className="h-full w-full pl-4 pr-3 py-4 flex flex-col justify-between"
                        style={{
                          backgroundColor: book.spineBg,
                          color: book.spineText,
                        }}
                      >
                        <div className="font-display text-[13px] font-semibold leading-[1.28]">
                          {book.title}
                        </div>
                        <div
                          className="text-[10.5px] leading-snug"
                          style={{ color: book.spineSubText }}
                        >
                          {book.author}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Whisper-quiet note underneath (no heavy box, just clean text) */}
      {activeBook && (
        <div key={activeBook.id} className="reveal space-y-1 pt-0.5">
          <div className="flex flex-wrap items-baseline gap-x-2 text-[13.5px]">
            <span className="font-medium text-[var(--ink)]">
              {activeBook.title}
            </span>
            <span className="text-[var(--ink-muted)]">
              {activeBook.author}
            </span>
          </div>
          <p className="text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
            {t(activeBook.note)}
          </p>
        </div>
      )}
    </div>
  );
}
