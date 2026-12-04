"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  PROJECTS,
  type CaseStudy,
  type ProjectCategory,
} from "@/data/projects";
import { DIARY_YEARS, PHOTOS } from "@/data/journal";
import { useApp } from "./AppProvider";
import { Bookshelf } from "./Bookshelf";
import { ExternalLink } from "./ExternalLink";
import { GitHubActivity } from "./GitHubActivity";

type FilterOption = "all" | ProjectCategory;

export function HomeClient() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<FilterOption>("all");
  const [lightboxState, setLightboxState] = useState<{
    project: CaseStudy;
    shotIndex: number;
  } | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const filterOptions: { id: FilterOption; label: string }[] = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "software", label: locale === "id" ? "Sistem" : "Systems" },
    { id: "infrastructure", label: locale === "id" ? "Jaringan" : "Network" },
    { id: "venture", label: locale === "id" ? "Studio" : "Studio" },
  ];

  // Pull 3 latest diary snippets for the Overview preview
  const recentDiaryEntries = DIARY_YEARS[0].months
    .flatMap((m) =>
      m.bullets.map((b) => ({
        month: m.month,
        year: DIARY_YEARS[0].year,
        category: b.category,
        text: b.text,
      }))
    )
    .slice(0, 3);

  useEffect(() => {
    if (!lightboxState) return;
    const total = lightboxState.project.screenshots.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxState(null);
      if (e.key === "ArrowLeft" && total > 1) {
        setLightboxState((prev) =>
          prev
            ? { ...prev, shotIndex: (prev.shotIndex - 1 + total) % total }
            : null
        );
      }
      if (e.key === "ArrowRight" && total > 1) {
        setLightboxState((prev) =>
          prev ? { ...prev, shotIndex: (prev.shotIndex + 1) % total } : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxState]);

  const activeLightboxShot = lightboxState
    ? lightboxState.project.screenshots[lightboxState.shotIndex]
    : null;

  return (
    <div className="reveal space-y-20">
      {/* ================================================================
          01 · QUIET INTRO (thanhdatnguyen.com calm flat hierarchy)
         ================================================================ */}
      <section className="space-y-5">
        <h1 className="font-display text-[23px] sm:text-[26px] font-medium leading-[1.28] text-[var(--ink)] tracking-[-0.025em]">
          {t(PROFILE.heroHeadline)}
        </h1>

        <p className="text-[15px] leading-[1.72] text-[var(--ink-secondary)]">
          {t(PROFILE.heroLead)}
        </p>

        {/* Subtle boarding-pass spec strip (Montserrat 10px tracked labels) */}
        <div className="pt-4 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Lokasi" : "Base"}
            </div>
            <div className="mt-1 text-[13px] font-medium text-[var(--ink)]">
              Cikarang, ID
            </div>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Fokus" : "Focus"}
            </div>
            <div className="mt-1 text-[13px] font-medium text-[var(--ink)]">
              Apps &amp; NetOps
            </div>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              Studio
            </div>
            <ExternalLink
              href={PROFILE.venture.url}
              className="mt-1 inline-flex items-center gap-0.5 text-[13px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              kalzstudio.com
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </ExternalLink>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Catatan Kerja" : "IT Ops Log"}
            </div>
            <Link
              href="/diary"
              className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              Nov 2026
              <ArrowRight className="h-3 w-3 opacity-60" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 · SELECTED PROJECTS (2-column clean visual gallery)
         ================================================================ */}
      <section id="work" className="scroll-mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id" ? "Karya Pilihan" : "Selected Projects"}
          </h2>

          <div className="flex items-center gap-4 text-[13px]">
            {filterOptions.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`transition-colors cursor-pointer ${
                    active
                      ? "text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-x-6 gap-y-9 ${
            visibleProjects.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {visibleProjects.map((project) => {
            const leadShot = project.screenshots[0];
            return (
              <article key={project.slug} className="group flex flex-col">
                {/* Clean visual frame — zero fake browser bars, click to zoom */}
                {leadShot && (
                  <button
                    type="button"
                    onClick={() => setLightboxState({ project, shotIndex: 0 })}
                    aria-label={`${locale === "id" ? "Perbesar preview" : "Preview"} ${t(project.title)}`}
                    className="relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] cursor-zoom-in text-left transition-colors hover:border-[var(--border-strong)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={leadShot.src}
                      alt={t(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                {/* Title row + link to full case study */}
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 font-display text-[15px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors leading-snug"
                  >
                    <span>{t(project.title)}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-45 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <span className="text-[12px] text-[var(--ink-muted)] tabular-nums shrink-0">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1 text-[13.5px] leading-[1.58] text-[var(--ink-secondary)] line-clamp-2">
                  {t(project.oneLiner)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          03 · WORK EXPERIENCE (thanhdatnguyen.com calm neutral cards)
         ================================================================ */}
      <section id="about" className="scroll-mt-16">
        <h2 className="font-display text-[18px] font-medium text-[var(--ink)] mb-5">
          {locale === "id" ? "Pengalaman Kerja" : "Work Experience"}
        </h2>

        <div className="space-y-3">
          {PROFILE.experience.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-[15px] font-medium text-[var(--ink)]">
                    {t(exp.role)}
                  </span>
                  <span className="text-[13.5px] text-[var(--ink-muted)]">
                    {exp.url ? (
                      <ExternalLink
                        href={exp.url}
                        className="link-quiet text-[var(--ink-secondary)]"
                      >
                        {exp.organization}
                      </ExternalLink>
                    ) : (
                      exp.organization
                    )}
                  </span>
                </div>
                <span className="text-[13px] text-[var(--ink-muted)] tabular-nums shrink-0">
                  {exp.period}
                </span>
              </div>

              <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
                {t(exp.summary)}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet 2-column capability index underneath */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-8">
          {PROFILE.capabilities.map((cap) => (
            <div key={cap.id}>
              <div className="font-display text-[14px] font-medium text-[var(--ink)]">
                {t(cap.title)}
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.62] text-[var(--ink-secondary)]">
                {t(cap.description)}
              </p>
              <div className="mt-2.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                {cap.skills.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          04 · IT OPS DIARY & RECENT FRAMES (manjusha.space warmth)
         ================================================================ */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id" ? "Diary IT Operations" : "IT Ops Diary"}
          </h2>
          <Link
            href="/diary"
            className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            {locale === "id" ? "Buka semua catatan" : "Read all logs"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-1">
          {recentDiaryEntries.map((entry, idx) => (
            <Link
              key={idx}
              href="/diary"
              className="group block -mx-3 px-3 py-3 rounded-xl hover:bg-[var(--surface)]/80 transition-colors"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12px] font-medium text-[var(--ink-muted)]">
                  {t(entry.month)} {entry.year} · {entry.category}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
              <p className="mt-1 text-[14px] leading-[1.62] text-[var(--ink-secondary)] group-hover:text-[var(--ink)] transition-colors">
                {t(entry.text)}
              </p>
            </Link>
          ))}
        </div>

        {/* Compact recent photography filmstrip */}
        <div className="mt-6 pt-6 border-t border-[var(--border)]">
          <div className="flex items-baseline justify-between gap-4 mb-3">
            <span className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Foto terbaru" : "Recent frames"}
            </span>
            <Link
              href="/photos"
              className="inline-flex items-center gap-1 text-[12.5px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            >
              {locale === "id" ? "Galeri foto" : "View photos"}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {PHOTOS.map((photo) => (
              <Link
                key={photo.id}
                href="/photos"
                className="group block aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={t(photo.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          05 · MY BOOKSHELF (Interactive clickable 3D book spines)
         ================================================================ */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id" ? "Rak buku saya" : "My bookshelf"}
          </h2>
          <Link
            href="/books"
            className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            {locale === "id" ? "Daftar lengkap" : "All books"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Bookshelf defaultOpenId="phoenix-project" />
      </section>

      {/* ================================================================
          06 · GITHUB ACTIVITY (52-week contribution heatmap)
         ================================================================ */}
      <GitHubActivity />

      {/* ================================================================
          07 · KALZ STUDIO (Quiet editorial note, zero bloated boxes)
         ================================================================ */}
      <section className="pt-8 border-t border-[var(--border)] space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {PROFILE.venture.name}
          </h2>
          <ExternalLink
            href={PROFILE.venture.url}
            className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            {PROFILE.venture.domain}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ExternalLink>
        </div>

        <p className="text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {t(PROFILE.venture.description)}
        </p>
      </section>

      {/* ================================================================
          HOMEPAGE QUICK-PREVIEW LIGHTBOX
         ================================================================ */}
      {lightboxState &&
        activeLightboxShot &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(lightboxState.project.title)}
            onClick={() => setLightboxState(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111112] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate font-display text-[14px] font-medium">
                    {t(lightboxState.project.title)}
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    {t(activeLightboxShot.label)}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/work/${lightboxState.project.slug}`}
                    onClick={() => setLightboxState(null)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1 text-[12px] text-white hover:bg-white/20 transition-colors"
                  >
                    {locale === "id" ? "Baca studi kasus" : "Case study"}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setLightboxState(null)}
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
                  src={activeLightboxShot.src}
                  alt={`${t(lightboxState.project.title)} — ${t(activeLightboxShot.label)}`}
                  className="max-h-[70vh] w-auto rounded-lg object-contain"
                />

                {lightboxState.project.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? {
                                ...prev,
                                shotIndex:
                                  (prev.shotIndex -
                                    1 +
                                    prev.project.screenshots.length) %
                                  prev.project.screenshots.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? {
                                ...prev,
                                shotIndex:
                                  (prev.shotIndex + 1) %
                                  prev.project.screenshots.length,
                              }
                            : null
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/85 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[12.5px] text-white/75">
                <span>{t(activeLightboxShot.caption)}</span>
                {lightboxState.project.screenshots.length > 1 && (
                  <span className="font-code text-[11px] text-white/45">
                    {lightboxState.shotIndex + 1} /{" "}
                    {lightboxState.project.screenshots.length}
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
