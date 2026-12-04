"use client";

import React, { useState } from "react";
import { BOOKS, type BookItem } from "@/data/journal";
import { useApp } from "./AppProvider";

interface BookshelfProps {
  defaultOpenId?: string | null;
  showHint?: boolean;
}

function SpineDecoration({ book }: { book: BookItem }) {
  if (book.spineStyle === "circle") {
    return (
      <span
        aria-hidden="true"
        className="my-2 h-4 w-4 rounded-full shrink-0"
        style={{ backgroundColor: book.accentColor }}
      />
    );
  }
  if (book.spineStyle === "band") {
    return (
      <span
        aria-hidden="true"
        className="w-full h-[3px] shrink-0 opacity-75"
        style={{ backgroundColor: book.accentColor }}
      />
    );
  }
  if (book.spineStyle === "split") {
    return (
      <span
        aria-hidden="true"
        className="w-full h-5 shrink-0 flex items-center justify-center text-[8px] font-bold tracking-wider"
        style={{
          backgroundColor: book.accentColor,
          color: "#ffffff",
        }}
      >
        01
      </span>
    );
  }
  return null;
}

export function Bookshelf({
  defaultOpenId = "phoenix-project",
  showHint = true,
}: BookshelfProps) {
  const { locale, t } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(defaultOpenId);

  const activeBook = BOOKS.find((b) => b.id === selectedId) ?? null;

  const statusLabel = (status: BookItem["status"]) => {
    if (status === "favorite") return locale === "id" ? "Favorit" : "Favorite";
    if (status === "reading")
      return locale === "id" ? "Sedang dibaca" : "Reading";
    return locale === "id" ? "Selesai dibaca" : "Read";
  };

  return (
    <div>
      {/* Horizontal interactive book spine row */}
      <div className="relative overflow-x-auto no-scrollbar pt-4 pb-3 -mx-1 px-1">
        <div className="inline-flex items-end gap-[7px] min-w-max">
          {BOOKS.map((book) => {
            const isOpen = selectedId === book.id;

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setSelectedId(isOpen ? null : book.id)}
                aria-expanded={isOpen}
                aria-label={`${book.title} by ${book.author}`}
                style={{
                  height: `${book.heightPx}px`,
                  width: isOpen ? "154px" : `${book.widthPx}px`,
                  backgroundColor: book.spineBg,
                  color: book.spineText,
                }}
                className={`group relative shrink-0 rounded-[3px] overflow-hidden text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer border border-black/10 dark:border-white/10 ${
                  isOpen
                    ? "-translate-y-1.5 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.28)]"
                    : "hover:-translate-y-2 shadow-[2px_4px_10px_rgba(0,0,0,0.09)] hover:shadow-[3px_10px_20px_rgba(0,0,0,0.16)]"
                }`}
              >
                {/* Realistic vertical lighting overlay */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 book-spine-sheen"
                />

                {/* Closed Spine View */}
                {!isOpen ? (
                  <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-3 px-1">
                    {book.spineStyle === "band" && (
                      <SpineDecoration book={book} />
                    )}

                    <div className="flex-1 flex flex-col items-center justify-center overflow-hidden gap-1.5">
                      <span
                        className={`writing-vertical leading-none select-none truncate max-h-[148px] ${
                          book.spineStyle === "editorial"
                            ? "font-display text-[11px] font-medium tracking-[-0.01em]"
                            : book.spineStyle === "mono"
                              ? "font-code text-[10px] font-semibold tracking-[0.06em]"
                              : "font-accent text-[10px] font-semibold tracking-[0.08em]"
                        }`}
                      >
                        {book.spineTitle}
                      </span>

                      {book.spineStyle === "circle" && (
                        <SpineDecoration book={book} />
                      )}
                    </div>

                    {book.spineStyle === "split" ? (
                      <SpineDecoration book={book} />
                    ) : (
                      <span
                        className="text-[8px] font-code opacity-60 tracking-wider select-none"
                        style={{ color: book.spineSubText }}
                      >
                        {book.publisherMark}
                      </span>
                    )}
                  </div>
                ) : (
                  /* Open Cover View (rotates/expands open cleanly when clicked) */
                  <div className="relative z-10 h-full w-full flex">
                    {/* Left folded spine crease */}
                    <div
                      aria-hidden="true"
                      className="w-[10px] h-full shrink-0 border-r border-black/15"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0.22), rgba(255,255,255,0.08), rgba(0,0,0,0.12))",
                      }}
                    />

                    {/* Front cover composition */}
                    <div className="flex-1 p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="text-[9px] font-editorial-label opacity-75"
                          style={{ color: book.spineSubText }}
                        >
                          {book.year}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: book.accentColor }}
                        />
                      </div>

                      <div>
                        <div className="font-display text-[13.5px] font-semibold leading-[1.2] tracking-[-0.02em]">
                          {book.title}
                        </div>
                        <div
                          className="mt-1.5 text-[10.5px] leading-snug line-clamp-2"
                          style={{ color: book.spineSubText }}
                        >
                          {book.author}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-current/15 flex items-center justify-between text-[9.5px] opacity-75">
                        <span>{statusLabel(book.status)}</span>
                        <span className="font-code">{book.publisherMark}</span>
                      </div>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Subtle shelf shadow line */}
        <div
          aria-hidden="true"
          className="mt-1.5 h-px w-full bg-gradient-to-r from-[var(--border)] via-[var(--border-strong)] to-transparent"
        />
      </div>

      {/* Selected Book Reading Note */}
      {activeBook ? (
        <div
          key={activeBook.id}
          className="reveal mt-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-3.5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-[14.5px] font-medium text-[var(--ink)]">
                {activeBook.title}
              </span>
              <span className="text-[12.5px] text-[var(--ink-muted)]">
                {activeBook.author}
              </span>
            </div>
            <span className="font-editorial-label text-[var(--accent)]">
              {statusLabel(activeBook.status)}
            </span>
          </div>
          <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
            {t(activeBook.note)}
          </p>
        </div>
      ) : (
        showHint && (
          <p className="mt-2.5 text-[12.5px] text-[var(--ink-muted)]">
            {locale === "id"
              ? "Klik salah satu punggung buku di atas untuk membuka sampul dan catatan singkat saya."
              : "Click any book spine above to open its cover and read my short note."}
          </p>
        )
      )}
    </div>
  );
}
