"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/projects";
import { PROJECTS } from "@/data/projects";
import { useApp } from "./AppProvider";
import { SystemDiagram } from "./SystemDiagram";
import { ExternalLink } from "./ExternalLink";
import { ScreenshotGallery } from "./ScreenshotGallery";

interface CaseStudyViewProps {
  project: CaseStudy;
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { locale, t } = useApp();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : PROJECTS[0];

  return (
    <article className="editorial-container pt-10 pb-20">
      {/* Back navigation */}
      <div className="mb-8 animate-rise">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 font-tech text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {locale === "id" ? "Kembali ke semua karya" : "Back to selected work"}
        </Link>
      </div>

      {/* Case Study Header */}
      <header className="pb-8 border-b border-[var(--border)] animate-rise-delay-1">
        <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          <span>{project.index}</span>
          <span>/</span>
          <span>{t(project.categoryLabel)}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="mt-3 font-editorial text-3xl sm:text-[38px] leading-[1.14] text-[var(--ink)]">
          {t(project.title)}
        </h1>

        <p className="mt-3 text-[16px] sm:text-[17px] leading-relaxed text-[var(--ink-secondary)]">
          {t(project.subtitle)}
        </p>

        {/* Metadata bar */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[var(--border)] text-[13px]">
          <div>
            <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "id" ? "Peran" : "Role"}
            </div>
            <div className="mt-1 font-medium text-[var(--ink)]">
              {t(project.role)}
            </div>
          </div>
          <div>
            <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "id" ? "Cakupan" : "Scope"}
            </div>
            <div className="mt-1 text-[var(--ink-secondary)]">
              {t(project.scope)}
            </div>
          </div>
          <div>
            <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "id" ? "Ringkasan Hasil" : "Key Outcome"}
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="font-tech text-[12px] text-[var(--accent)]">
                {t(project.highlightTag)}
              </span>
              {project.liveUrl && (
                <ExternalLink
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1 font-tech text-[11.5px] text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-4"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </ExternalLink>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Visual Screenshot Preview Gallery */}
      {project.screenshots.length > 0 && (
        <section className="py-8 border-b border-[var(--border)] animate-rise-delay-2">
          <div className="mb-3 font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {locale === "id" ? "PRATINJAU ANTARMUKA & TANGKAPAN LAYAR" : "VISUAL PREVIEW & SCREENSHOTS"}
          </div>
          <ScreenshotGallery
            screenshots={project.screenshots}
            projectTitle={t(project.title)}
            liveUrl={project.liveUrl}
          />
        </section>
      )}

      {/* Impact Metrics Strip */}
      <section className="py-8 border-b border-[var(--border)] animate-rise-delay-2">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {project.benefits.metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
            >
              <div className="font-editorial text-2xl sm:text-[26px] text-[var(--ink)] leading-tight">
                {metric.value}
              </div>
              <div className="mt-1 font-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {t(metric.label)}
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
                {t(metric.detail)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Blueprint */}
      <section className="py-8 border-b border-[var(--border)] animate-rise-delay-3">
        <SystemDiagram type={project.diagramType} />
      </section>

      {/* 01 · The Problem */}
      <section className="py-9 border-b border-[var(--border)]">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          01 / {locale === "id" ? "MASALAH DI LAPANGAN" : "THE PROBLEM"}
        </div>
        <h2 className="mt-2 font-editorial text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
          {t(project.problem.headline)}
        </h2>
        <p className="mt-3.5 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
          {t(project.problem.narrative)}
        </p>

        <ul className="mt-5 space-y-2.5">
          {project.problem.painPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/45 px-3.5 py-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]"
            >
              <span className="font-tech text-[11px] text-[var(--ink-muted)] mt-0.5">
                —
              </span>
              <span>{t(point)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 02 · The Solution */}
      <section className="py-9 border-b border-[var(--border)]">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          02 / {locale === "id" ? "PENDEKATAN & SOLUSI" : "THE SOLUTION"}
        </div>
        <h2 className="mt-2 font-editorial text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
          {t(project.solution.headline)}
        </h2>
        <p className="mt-3.5 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
          {t(project.solution.narrative)}
        </p>

        <div className="mt-5 space-y-3">
          {project.solution.keyDecisions.map((decision, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[var(--ink)]"
            >
              <span className="font-tech text-[11px] text-[var(--accent)] mt-1 shrink-0">
                0{idx + 1}
              </span>
              <span className="text-[var(--ink-secondary)]">{t(decision)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · Architecture & Stack */}
      <section className="py-9 border-b border-[var(--border)]">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          03 / {locale === "id" ? "ARSITEKTUR & TEKNOLOGI" : "ARCHITECTURE & STACK"}
        </div>

        <div className="mt-4 space-y-2.5">
          {project.architecture.map((layer) => (
            <div
              key={layer.layer}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div className="sm:w-5/12">
                <div className="font-tech text-[11px] text-[var(--ink-muted)]">
                  {layer.layer}
                </div>
                <div className="mt-0.5 text-[14px] font-semibold text-[var(--ink)]">
                  {layer.tech}
                </div>
              </div>
              <p className="sm:w-7/12 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                {t(layer.detail)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 font-tech text-[11px] text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 04 · Benefits & Real-World Impact */}
      <section className="py-9 border-b border-[var(--border)]">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          04 / {locale === "id" ? "MANFAAT & DAMPAK NYATA" : "BENEFITS & OUTCOMES"}
        </div>
        <h2 className="mt-2 font-editorial text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
          {t(project.benefits.headline)}
        </h2>
        <p className="mt-3.5 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
          {t(project.benefits.narrative)}
        </p>

        <ul className="mt-5 space-y-2.5">
          {project.benefits.outcomes.map((outcome, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--status-live)] shrink-0" />
              <span>{t(outcome)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Case study pagination"
        className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <Link
          href={`/work/${prevProject.slug}`}
          className="group rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 hover:border-[var(--border-strong)] transition-colors"
        >
          <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            {locale === "id" ? "Sebelumnya" : "Previous"}
          </div>
          <div className="mt-1 text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {prevProject.index} · {t(prevProject.title)}
          </div>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          className="group rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 text-left sm:text-right hover:border-[var(--border-strong)] transition-colors"
        >
          <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] flex items-center sm:justify-end gap-1">
            {locale === "id" ? "Berikutnya" : "Next"}
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </div>
          <div className="mt-1 text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {nextProject.index} · {t(nextProject.title)}
          </div>
        </Link>
      </nav>
    </article>
  );
}
