"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { DIARY_YEARS, type DiaryCategory } from "@/data/journal";
import { useApp } from "./AppProvider";

type FilterCat = "all" | DiaryCategory;

function FrostedPhotoFolder({
  year,
  photos,
  locale,
}: {
  year: string;
  photos: string[];
  locale: "id" | "en";
}) {
  return (
    <Link
      href="/photos"
      className="group relative block w-[124px] h-[98px] select-none shrink-0"
      aria-label={
        locale === "id"
          ? `Lihat koleksi foto ${year}`
          : `Browse ${year} photo archive`
      }
    >
      {/* Back folder tab */}
      <div className="absolute top-0 left-0 w-11 h-4 rounded-t-md bg-[var(--surface-hover)] border border-b-0 border-[var(--border-strong)]/70" />

      {/* Back folder body */}
      <div className="absolute top-3 inset-x-0 bottom-0 rounded-[12px] bg-[var(--surface)] border border-[var(--border-strong)]/60" />

      {/* 3 fanned photos peeking upward on hover (manjusha.space signature) */}
      <div className="absolute inset-x-2 top-3 bottom-3 pointer-events-none">
        {photos.slice(0, 3).map((src, idx) => {
          const restTransform =
            idx === 0
              ? "translate-y-1 -rotate-3 scale-[0.92]"
              : idx === 1
                ? "translate-y-0.5 rotate-1 scale-[0.94]"
                : "translate-y-1.5 rotate-3 scale-[0.92]";
          const hoverTransform =
            idx === 0
              ? "group-hover:-translate-y-6 group-hover:-translate-x-2 group-hover:-rotate-10"
              : idx === 1
                ? "group-hover:-translate-y-8 group-hover:rotate-1"
                : "group-hover:-translate-y-5 group-hover:translate-x-2 group-hover:rotate-10";

          return (
            <div
              key={src + idx}
              className={`absolute inset-x-1 top-1 h-[62px] rounded-md overflow-hidden border border-white/80 dark:border-zinc-700 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${restTransform} ${hoverTransform}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Frosted glass front pocket */}
      <div className="absolute inset-x-0 bottom-0 h-[62px] rounded-[12px] border border-white/65 dark:border-white/10 bg-white/72 dark:bg-zinc-900/75 backdrop-blur-md shadow-[0_6px_18px_-8px_rgba(0,0,0,0.16)] flex items-end justify-between px-3 py-2.5 transition-transform duration-300 group-hover:translate-y-0.5">
        <span className="text-[12px] font-medium text-[var(--ink-secondary)] tabular-nums">
          {year}
        </span>
        <span className="text-[10px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
          {photos.length} {locale === "id" ? "foto" : "shots"}
        </span>
      </div>
    </Link>
  );
}

export function DiaryClient() {
  const { locale, t } = useApp();
  const [activeCategory, setActiveCategory] = useState<FilterCat>("all");
  const [collapsedYears, setCollapsedYears] = useState<Record<string, boolean>>(
    {}
  );

  const toggleYear = (year: string) => {
    setCollapsedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const filters: { id: FilterCat; label: string }[] = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "ops", label: "IT Ops" },
    { id: "network", label: locale === "id" ? "Jaringan" : "Network" },
    { id: "systems", label: locale === "id" ? "Sistem Internal" : "Systems" },
    { id: "studio", label: "Kalz Studio" },
  ];

  const categoryTag = (cat: DiaryCategory) => {
    switch (cat) {
      case "ops":
        return "it ops";
      case "network":
        return "network";
      case "systems":
        return "systems";
      case "studio":
        return "studio";
    }
  };

  return (
    <div className="reveal space-y-12">
      {/* Calm editorial intro (manjusha.space restraint — no giant banner H1) */}
      <header className="space-y-4">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Catatan Kerja & Keseharian · /diary"
            : "IT Operations Field Notes · /diary"}
        </div>
        <h1 className="font-display text-[22px] sm:text-[24px] font-medium leading-[1.3] text-[var(--ink)]">
          {locale === "id"
            ? "Apa yang biasa saya kerjakan sehari-hari sebagai IT Systems & Network Engineer."
            : "What day-to-day life looks like as an IT Systems & Network Engineer."}
        </h1>
        <p className="text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {locale === "id"
            ? "Catatan ringan seperti buku harian kerja: mulai dari rutinitas cek jaringan dan rak server di kantor, merapikan aplikasi internal (E-Form, Kupon, Inventory, Dashboard), sampai kiriman proyek Kalz Studio."
            : "A running field diary of office and infrastructure work — morning FortiGate checks, switch cable hygiene, shipping internal software updates, and occasional evening builds for Kalz Studio."}
        </p>

        {/* Quiet underline filter tabs */}
        <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)]">
          {filters.map((f) => {
            const active = activeCategory === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveCategory(f.id)}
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

      {/* Yearly timeline stream with interactive frosted photo folders */}
      <div className="space-y-14">
        {DIARY_YEARS.map((yearBlock) => {
          const isCollapsed = !!collapsedYears[yearBlock.year];
          const filteredMonths = yearBlock.months
            .map((m) => ({
              ...m,
              bullets:
                activeCategory === "all"
                  ? m.bullets
                  : m.bullets.filter((b) => b.category === activeCategory),
            }))
            .filter((m) => m.bullets.length > 0);

          if (filteredMonths.length === 0) return null;

          return (
            <section
              key={yearBlock.year}
              className="flex flex-col sm:flex-row sm:items-start gap-7 sm:gap-9"
            >
              {/* Left sub-column: interactive frosted photo folder */}
              <div className="sm:w-[132px] shrink-0 pt-1">
                <FrostedPhotoFolder
                  year={yearBlock.folderLabel}
                  photos={yearBlock.folderPhotos}
                  locale={locale}
                />
              </div>

              {/* Right sub-column: hairline vertical timeline + collapsible year */}
              <div className="flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleYear(yearBlock.year)}
                  aria-expanded={!isCollapsed}
                  className="group inline-flex items-center gap-2 font-display text-[16px] font-semibold text-[var(--ink)] tabular-nums cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
                  <span>{yearBlock.year}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 ${
                      isCollapsed ? "-rotate-90" : "rotate-0"
                    }`}
                  />
                </button>

                {!isCollapsed && (
                  <div className="mt-4 ml-[2.5px] border-l border-[var(--border)] pl-5 sm:pl-6 space-y-7">
                    {filteredMonths.map((monthBlock, mIdx) => (
                      <div key={mIdx}>
                        <h2 className="text-[13px] font-medium text-[var(--ink-muted)] tracking-[0.01em]">
                          {t(monthBlock.month)}
                        </h2>
                        <ul className="mt-2.5 space-y-3">
                          {monthBlock.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-[14px] leading-[1.68] text-[var(--ink-secondary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[7px] text-[8px] text-[var(--ink-muted)] select-none shrink-0"
                              >
                                ◆
                              </span>
                              <span>
                                {t(bullet.text)}{" "}
                                <span className="ml-1 inline-block text-[11px] text-[var(--ink-muted)]">
                                  ({categoryTag(bullet.category)})
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
