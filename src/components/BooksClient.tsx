"use client";

import React from "react";
import { BOOKS } from "@/data/journal";
import { useApp } from "./AppProvider";
import { Bookshelf } from "./Bookshelf";

export function BooksClient() {
  const { locale, t } = useApp();

  const favoriteAndRead = BOOKS.filter(
    (b) => b.status === "favorite" || b.status === "read"
  );
  const readingNow = BOOKS.filter((b) => b.status === "reading");

  return (
    <div className="reveal space-y-12">
      <header className="space-y-3">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Rak Buku & Bacaan · /books"
            : "Bookshelf & Reading Notes · /books"}
        </div>
        <h1 className="font-display text-[22px] sm:text-[24px] font-medium leading-[1.3] text-[var(--ink)]">
          {locale === "id"
            ? "Buku-buku yang membentuk cara saya melihat sistem, desain, dan pekerjaan."
            : "Books that shaped how I think about systems, design, and craft."}
        </h1>
        <p className="text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {locale === "id"
            ? "Klik punggung buku mana saja di rak untuk membuka sampul dan catatan singkat saya."
            : "Click any spine on the shelf below to pull it open and read a quick personal note."}
        </p>
      </header>

      {/* Interactive clickable 3D book-spine shelf */}
      <section>
        <Bookshelf defaultOpenId="phoenix-project" />
      </section>

      {/* Clean 2-column reading directory (manjusha.space/books inspired) */}
      <section className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
        <div>
          <h2 className="font-display text-[15px] font-medium text-[var(--ink)] mb-5">
            {locale === "id" ? "Favorit & Selesai Dibaca" : "Favorites & Read"}
          </h2>
          <ul className="space-y-5">
            {favoriteAndRead.map((book) => (
              <li key={book.id} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-3.5 w-2.5 rounded-[2px] shrink-0 border border-black/20 dark:border-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  style={{ backgroundColor: book.spineBg }}
                />
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[var(--ink)] leading-snug">
                    {book.title}
                  </div>
                  <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                    {book.author} · {book.year}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                    {t(book.note)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-[15px] font-medium text-[var(--ink)] mb-5">
            {locale === "id" ? "Sedang Dibaca" : "Currently Reading"}
          </h2>
          <ul className="space-y-5">
            {readingNow.map((book) => (
              <li key={book.id} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-3.5 w-2.5 rounded-[2px] shrink-0 border border-black/20 dark:border-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  style={{ backgroundColor: book.spineBg }}
                />
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[var(--ink)] leading-snug">
                    {book.title}
                  </div>
                  <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                    {book.author} · {book.year}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                    {t(book.note)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-6 border-t border-[var(--border)]">
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Punya rekomendasi?" : "Recommendations?"}
            </div>
            <p className="mt-2 text-[13px] leading-[1.65] text-[var(--ink-secondary)]">
              {locale === "id"
                ? "Selalu senang menerima rekomendasi buku soal rekayasa sistem, desain antarmuka, atau biografi pendiri. Kirim saja lewat email di footer."
                : "Always happy to hear good recommendations on systems engineering, calm UI craft, or biographies — drop a line anytime."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
