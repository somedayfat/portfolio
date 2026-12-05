"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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
    <article className="reveal space-y-12">
      {/* Quiet Back Link */}
      <div>
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {locale === "id" ? "Kembali ke daftar karya" : "Things I've done"}
        </Link>
      </div>

      {/* Case Study Header */}
      <header className="space-y-4">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {t(project.categoryLabel)} · {project.year}
        </div>

        <h1 className="font-display text-[25px] sm:text-[30px] font-medium leading-[1.2] text-[var(--ink)] tracking-[-0.025em]">
          {t(project.title)}
        </h1>

        <p className="text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
          {t(project.subtitle)}
        </p>

        {/* Clean boarding-pass metadata strip */}
        <div className="pt-5 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Peran" : "Role"}
            </div>
            <div className="mt-1 font-medium text-[var(--ink)]">
              {t(project.role)}
            </div>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Cakupan" : "Scope"}
            </div>
            <div className="mt-1 text-[var(--ink-secondary)]">
              {t(project.scope)}
            </div>
          </div>

          <div>
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Ringkasan" : "Outcome"}
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-[var(--ink)] font-medium">
                {t(project.highlightTag)}
              </span>
              {project.liveUrl && (
                <ExternalLink
                  href={project.liveUrl}
                  className="inline-flex items-center gap-0.5 text-[12.5px] text-[var(--accent)] hover:underline shrink-0"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </ExternalLink>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Visual Gallery */}
      {project.screenshots.length > 0 && (
        <section>
          <ScreenshotGallery
            key={project.slug}
            screenshots={project.screenshots}
            projectTitle={t(project.title)}
            liveUrl={project.liveUrl}
          />
        </section>
      )}

      {/* Clean Typographic Metrics Strip */}
      <section className="py-7 border-y border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-6">
        {project.benefits.metrics.map((metric) => (
          <div key={metric.value}>
            <div className="font-display text-[20px] font-medium text-[var(--ink)] leading-snug">
              {metric.value}
            </div>
            <div className="mt-1 font-editorial-label text-[var(--ink-muted)]">
              {t(metric.label)}
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
              {t(metric.detail)}
            </p>
          </div>
        ))}
      </section>

      {/* Clean factual blueprints only (network Before/After, CAPEX breakdown, studio pillars) */}
      {(project.diagramType === "network" ||
        project.diagramType === "upcycling" ||
        project.diagramType === "kalz") && (
        <section>
          <SystemDiagram type={project.diagramType} />
        </section>
      )}

      {/* S · SITUATION */}
      <section className="space-y-4">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id" ? "S · Situasi" : "S · Situation"}
        </div>
        <h2 className="font-display text-[20px] font-medium leading-snug text-[var(--ink)]">
          {t(project.problem.headline)}
        </h2>
        <p className="text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
          {t(project.problem.narrative)}
        </p>

        <ul className="pt-1 space-y-2.5">
          {project.problem.painPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[var(--ink-secondary)]"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] text-[8px] text-[var(--ink-muted)] shrink-0"
              >
                ◆
              </span>
              <span>{t(point)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* T · TASK */}
      <section className="pt-10 border-t border-[var(--border)] space-y-4">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id" ? "T · Tantangan & Target" : "T · Task"}
        </div>
        <h2 className="font-display text-[20px] font-medium leading-snug text-[var(--ink)]">
          {t(project.task.headline)}
        </h2>
        <p className="text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
          {t(project.task.narrative)}
        </p>

        <ul className="pt-1 space-y-2.5">
          {project.task.goals.map((goal, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[var(--ink-secondary)]"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] text-[8px] text-[var(--ink-muted)] shrink-0"
              >
                ◆
              </span>
              <span>{t(goal)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* A · ACTION */}
      <section className="pt-10 border-t border-[var(--border)] space-y-5">
        <div className="space-y-4">
          <div className="font-editorial-label text-[var(--ink-muted)]">
            {locale === "id" ? "A · Eksekusi" : "A · Action"}
          </div>
          <h2 className="font-display text-[20px] font-medium leading-snug text-[var(--ink)]">
            {t(project.solution.headline)}
          </h2>
          <p className="text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
            {t(project.solution.narrative)}
          </p>

          <ol className="pt-1 space-y-3">
            {project.solution.keyDecisions.map((decision, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[14px] leading-[1.65] text-[var(--ink-secondary)]"
              >
                <span className="font-code text-[12px] text-[var(--ink-muted)] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{t(decision)}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Architecture & Stack integrated cleanly under Action */}
        <div className="pt-4 space-y-4">
          <div className="font-editorial-label text-[var(--ink-muted)]">
            {locale === "id" ? "Arsitektur & stack" : "Architecture & stack"}
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {project.architecture.map((layer) => (
              <div
                key={layer.layer}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              >
                <div className="sm:col-span-5">
                  <div className="text-[14px] font-medium text-[var(--ink)]">
                    {layer.tech}
                  </div>
                  <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                    {layer.layer}
                  </div>
                </div>
                <p className="sm:col-span-7 text-[13.5px] leading-[1.62] text-[var(--ink-secondary)]">
                  {t(layer.detail)}
                </p>
              </div>
            ))}
          </div>

          <div className="text-[12.5px] text-[var(--ink-muted)] leading-relaxed">
            {project.stack.join(" · ")}
          </div>
        </div>
      </section>

      {/* R · RESULT */}
      <section className="pt-10 border-t border-[var(--border)] space-y-4">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id" ? "R · Hasil & Dampak" : "R · Result"}
        </div>
        <h2 className="font-display text-[20px] font-medium leading-snug text-[var(--ink)]">
          {t(project.benefits.headline)}
        </h2>
        <p className="text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
          {t(project.benefits.narrative)}
        </p>

        <ul className="pt-1 space-y-2.5">
          {project.benefits.outcomes.map((outcome, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[var(--ink-secondary)]"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] text-[8px] text-[var(--accent)] shrink-0"
              >
                ◆
              </span>
              <span>{t(outcome)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Case study pagination"
        className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        <Link
          href={`/work/${prevProject.slug}`}
          className="group block space-y-1"
        >
          <div className="inline-flex items-center gap-1 text-[12px] text-[var(--ink-muted)]">
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            {locale === "id" ? "Sebelumnya" : "Previous"}
          </div>
          <div className="font-display text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {t(prevProject.title)}
          </div>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          className="group block space-y-1 sm:text-right"
        >
          <div className="inline-flex items-center sm:justify-end gap-1 text-[12px] text-[var(--ink-muted)]">
            {locale === "id" ? "Berikutnya" : "Next"}
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </div>
          <div className="font-display text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {t(nextProject.title)}
          </div>
        </Link>
      </nav>
    </article>
  );
}
