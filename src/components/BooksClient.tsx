"use client";

import React from "react";
import { BOOKS } from "@/data/journal";
import { useApp } from "./AppProvider";
import { Bookshelf } from "./Bookshelf";

export function BooksClient() {
  const { locale, t } = useApp();

  return (
    <div className="reveal space-y-12">
      <header className="space-y-3">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id" ? "Rak Buku · /books" : "Bookshelf · /books"}
        </div>
        <h1 className="font-display text-[22px] sm:text-[24px] font-medium leading-[1.3] text-[var(--ink)]">
          {locale === "id"
            ? "Buku-buku yang membentuk cara saya berpikir dan bekerja."
            : "Books that shaped how I think and work."}
        </h1>
      </header>

      {/* Interactive clickable book-spine shelf with real covers */}
      <section>
        <Bookshelf defaultOpenId="sapiens" />
      </section>

      {/* Clean minimalist 2-column reading list (covers + title + author + note only) */}
      <section className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
        {BOOKS.map((book) => (
          <div key={book.id} className="flex items-start gap-3.5">
            {book.coverImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={book.coverImage}
                alt={book.title}
                loading="lazy"
                className="h-[68px] w-auto rounded-[3px] object-contain border border-black/10 dark:border-white/15 shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
              />
            ) : (
              <div
                style={{
                  backgroundColor: book.spineBg,
                  color: book.spineText,
                }}
                className="h-[68px] w-[45px] rounded-[3px] border border-black/10 dark:border-white/15 shrink-0 p-1 flex items-end text-[7px] font-medium leading-tight"
              >
                <span className="line-clamp-3">{book.spineTitle}</span>
              </div>
            )}

            <div className="min-w-0">
              <div className="text-[14px] font-medium text-[var(--ink)] leading-snug">
                {book.title}
              </div>
              <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                {book.author}
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                {t(book.note)}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
