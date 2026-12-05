"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { DIARY_YEARS, PHOTOS } from "@/data/journal";
import { useApp } from "./AppProvider";
import { Bookshelf } from "./Bookshelf";
import { ExternalLink } from "./ExternalLink";
import { GitHubActivity } from "./GitHubActivity";

type FilterOption = "all" | ProjectCategory;

export function HomeClient() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<FilterOption>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const filterOptions: { id: FilterOption; label: string }[] = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "software", label: locale === "id" ? "Sistem" : "Systems" },
    {
      id: "infrastructure",
      label: locale === "id" ? "Infra & Jaringan" : "Infra & Network",
    },
    { id: "venture", label: "Studio" },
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

  return (
    <div className="reveal space-y-20">
      {/* ================================================================
          01 · QUIET INTRO
         ================================================================ */}
      <section className="space-y-5">
        <h1 className="font-display text-[23px] sm:text-[26px] font-medium leading-[1.28] text-[var(--ink)] tracking-[-0.025em]">
          {t(PROFILE.heroHeadline)}
        </h1>

        <p className="text-[15px] leading-[1.72] text-[var(--ink-secondary)]">
          {t(PROFILE.heroLead)}
        </p>

        {/* Clean boarding-pass spec strip (no redundant CV download button — links to /resume) */}
        <div className="pt-4 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Domisili" : "Based in"}
            </div>
            <div className="mt-1 text-[13px] font-medium text-[var(--ink)]">
              Cikarang, ID
            </div>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Jam terbang" : "Experience"}
            </div>
            <div className="mt-1 text-[13px] font-medium text-[var(--ink)]">
              {locale === "id" ? "5+ Tahun IT Ops" : "5+ Years IT Ops"}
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
              Resume
            </div>
            <Link
              href="/resume"
              className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <span>{locale === "id" ? "Lihat CV" : "Read CV"}</span>
              <ArrowRight className="h-3 w-3 opacity-60" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 · THINGS I'VE DONE (Clean vertical list — click for photos & full details)
         ================================================================ */}
      <section id="work" className="scroll-mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id"
              ? "Yang pernah saya kerjakan"
              : "Things I've done"}
          </h2>

          <div className="flex items-center gap-4 text-[13px]">
            {filterOptions.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`transition-colors cursor-pointer ${active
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

        <div className="space-y-1">
          {visibleProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block -mx-3 px-3 py-3.5 rounded-xl hover:bg-[var(--surface)]/80 transition-colors"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 font-display text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                  <span>{t(project.title)}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
                <span className="text-[12.5px] text-[var(--ink-muted)] tabular-nums shrink-0">
                  {project.year}
                </span>
              </div>

              <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--ink-secondary)]">
                {t(project.oneLiner)}
              </p>

              <div className="mt-1.5 text-[11.5px] text-[var(--ink-muted)]">
                {t(project.categoryLabel)} · {t(project.highlightTag)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================
          03 · WHERE I'VE WORKED
         ================================================================ */}
      <section id="about" className="scroll-mt-16">
        <h2 className="font-display text-[18px] font-medium text-[var(--ink)] mb-5">
          {locale === "id" ? "Perjalanan kerja" : "Where I've worked"}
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
                  {t(exp.period)}
                </span>
              </div>

              <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
                {t(exp.summary)}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet 2-column capability index */}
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

        {/* Education, Certifications & Side Projects */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <div className="font-editorial-label text-[var(--ink-muted)]">
                {locale === "id" ? "Pendidikan" : "Education"}
              </div>
              <div className="mt-1.5 font-display text-[14px] font-medium text-[var(--ink)]">
                {t(PROFILE.education.degree)}
              </div>
              <div className="text-[12.5px] text-[var(--ink-secondary)]">
                {PROFILE.education.institution} ·{" "}
                <span className="tabular-nums">{PROFILE.education.period}</span>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">
                {t(PROFILE.education.note)}
              </p>
            </div>

            <div>
              <div className="font-editorial-label text-[var(--ink-muted)]">
                {locale === "id" ? "Proyek sampingan" : "Side projects"}
              </div>
              <div className="mt-2 space-y-2">
                {PROFILE.sideProjects.map((proj) => (
                  <div key={proj.name} className="text-[13px] leading-[1.55]">
                    {proj.url ? (
                      <ExternalLink
                        href={proj.url}
                        className="font-medium text-[var(--ink)] link-quiet hover:text-[var(--accent)]"
                      >
                        {proj.name}
                      </ExternalLink>
                    ) : (
                      <span className="font-medium text-[var(--ink)]">
                        {proj.name}
                      </span>
                    )}
                    <span className="text-[var(--ink-secondary)]">
                      {" "}
                      — {t(proj.description)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="font-editorial-label text-[var(--ink-muted)]">
                {locale === "id"
                  ? "Sertifikasi & pelatihan"
                  : "Certifications & training"}
              </div>
              <ul className="mt-2 space-y-1 text-[13px] text-[var(--ink-secondary)]">
                {PROFILE.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-[12.5px] text-[var(--ink-muted)]">
              <span>
                {locale === "id" ? "Di luar layar: " : "Off-screen: "}
                {PROFILE.interests[locale].join(" · ")}
              </span>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                {locale === "id" ? "Buka resume" : "Full resume"}
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          04 · DAY-TO-DAY IN IT OPS & RECENT FRAMES
         ================================================================ */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id" ? "Keseharian di IT Ops" : "Day-to-day in IT Ops"}
          </h2>
          <Link
            href="/diary"
            className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            {locale === "id" ? "Lihat semua catatan" : "See all notes"}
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

        {/* Compact recent photography strip */}
        <div className="mt-6 pt-6 border-t border-[var(--border)]">
          <div className="flex items-baseline justify-between gap-4 mb-3">
            <span className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Lewat lensa saya" : "Through my lens"}
            </span>
            <Link
              href="/photos"
              className="inline-flex items-center gap-1 text-[12.5px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            >
              {locale === "id" ? "Semua foto & video" : "All photos & clips"}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {PHOTOS.filter((p) => p.kind === "photo")
              .slice(0, 4)
              .map((photo) => (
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
          05 · MY BOOKSHELF (thanhdatnguyen.com precision)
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
            {locale === "id" ? "Lihat semua" : "See all"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Bookshelf defaultOpenId="sapiens" />
      </section>

      {/* ================================================================
          06 · CODING LATELY (GitHub Activity)
         ================================================================ */}
      <GitHubActivity />

      {/* ================================================================
          07 · ON THE SIDE — KALZ STUDIO
         ================================================================ */}
      <section className="pt-8 border-t border-[var(--border)] space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[18px] font-medium text-[var(--ink)]">
            {locale === "id"
              ? "Di luar kantor — Kalz Studio"
              : "On the side — Kalz Studio"}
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
    </div>
  );
}
