"use client";

import React, { useState } from "react";
import { BOOKS, type BookItem } from "@/data/journal";
import { useApp } from "./AppProvider";

interface BookshelfProps {
  defaultOpenId?: string | null;
}

function SpineAccentTop({ book }: { book: BookItem }) {
  if (book.spineStyle === "band") {
    return (
      <div className="w-full space-y-[2px] px-[2px] shrink-0">
        <span
          aria-hidden="true"
          className="block w-full h-[2.5px] opacity-85"
          style={{ backgroundColor: book.accentColor }}
        />
        <span
          aria-hidden="true"
          className="block w-full h-[1px] opacity-45"
          style={{ backgroundColor: book.accentColor }}
        />
      </div>
    );
  }
  return <span aria-hidden="true" className="h-1 shrink-0" />;
}

function SpineAccentBottom({ book }: { book: BookItem }) {
  if (book.spineStyle === "split") {
    return (
      <span
        aria-hidden="true"
        className="w-full py-1 text-center font-code text-[8px] font-bold tracking-wider shrink-0"
        style={{
          backgroundColor: book.accentColor,
          color: book.spineBg,
        }}
      >
        {book.publisherMark}
      </span>
    );
  }
  return (
    <span
      className="text-[7.5px] font-code opacity-65 tracking-wider select-none shrink-0"
      style={{ color: book.spineSubText }}
    >
      {book.publisherMark}
    </span>
  );
}

export function Bookshelf({ defaultOpenId = "sapiens" }: BookshelfProps) {
  const { t } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(defaultOpenId);

  const activeBook = BOOKS.find((b) => b.id === selectedId) ?? null;

  return (
    <div className="space-y-3.5">
      {/* Uniform flush horizontal row inspired directly by thanhdatnguyen.com */}
      <div className="overflow-x-auto no-scrollbar py-2 -mx-1 px-1">
        <div className="inline-flex items-stretch gap-[6px] min-w-max h-[204px] sm:h-[224px]">
          {BOOKS.map((book) => {
            const isOpen = selectedId === book.id;

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setSelectedId(isOpen ? null : book.id)}
                aria-expanded={isOpen}
                aria-label={`${book.title} — ${book.author}`}
                style={{
                  width: isOpen ? "152px" : `${book.widthPx}px`,
                  backgroundColor: book.spineBg,
                  color: book.spineText,
                }}
                className={`group relative h-full shrink-0 rounded-[1.5px] overflow-hidden text-left transition-[width,box-shadow,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer border border-black/[0.08] dark:border-white/[0.1] ${
                  isOpen
                    ? "shadow-[0_8px_22px_-6px_rgba(0,0,0,0.28)] z-10"
                    : "shadow-[1px_3px_8px_rgba(0,0,0,0.09)] hover:brightness-[0.97]"
                }`}
              >
                {!isOpen ? (
                  /* Crisp vertical spine flush with neighbors */
                  <div className="relative h-full w-full flex flex-col items-center justify-between py-2.5 px-0.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 book-spine-sheen"
                    />

                    <div className="relative z-10 w-full flex justify-center">
                      <SpineAccentTop book={book} />
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col items-center justify-center overflow-hidden gap-2 py-1">
                      <span
                        className={`writing-vertical leading-none select-none truncate max-h-[158px] ${
                          book.spineStyle === "editorial"
                            ? "font-display text-[11px] font-medium tracking-[-0.01em]"
                            : book.spineStyle === "mono"
                              ? "font-code text-[9.5px] font-semibold tracking-[0.06em]"
                              : "font-accent text-[9.5px] font-semibold tracking-[0.07em]"
                        }`}
                      >
                        {book.spineTitle}
                      </span>

                      {book.spineStyle === "circle" && (
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: book.accentColor }}
                        />
                      )}
                    </div>

                    <div className="relative z-10 w-full flex justify-center">
                      <SpineAccentBottom book={book} />
                    </div>
                  </div>
                ) : (
                  /* Full flush front cover right inline (thanhdatnguyen.com look) */
                  <div className="relative h-full w-full bg-[var(--surface)]">
                    {/* Subtle realistic paper crease along spine edge */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[8px]"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0.24) 0%, rgba(255,255,255,0.18) 45%, rgba(0,0,0,0.08) 78%, transparent 100%)",
                      }}
                    />

                    {book.coverImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-full w-full object-cover"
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
