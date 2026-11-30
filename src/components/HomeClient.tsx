"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { useApp } from "./AppProvider";
import { AsciiSkyCanvas } from "./AsciiSkyCanvas";
import { ExternalLink } from "./ExternalLink";

type FilterOption = "all" | ProjectCategory;

export function HomeClient() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<FilterOption>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    "enterprise-network-relayout"
  );

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const filterLabels: { id: FilterOption; label: string; count: number }[] = [
    {
      id: "all",
      label: locale === "id" ? "Semua" : "All",
      count: PROJECTS.length,
    },
    {
      id: "software",
      label: locale === "id" ? "Sistem Internal" : "Internal Apps",
      count: PROJECTS.filter((p) => p.category === "software").length,
    },
    {
      id: "infrastructure",
      label: locale === "id" ? "Jaringan & Infra" : "Network & Infra",
      count: PROJECTS.filter((p) => p.category === "infrastructure").length,
    },
    {
      id: "venture",
      label: locale === "id" ? "Usaha" : "Venture",
      count: PROJECTS.filter((p) => p.category === "venture").length,
    },
  ];

  return (
    <div className="editorial-container">
      {/* ================================================================
          HERO SECTION
         ================================================================ */}
      <section className="pt-12 sm:pt-16 pb-12">
        <div className="animate-rise flex flex-wrap items-center gap-2 font-tech text-[11.5px] text-[var(--ink-muted)]">
          <span>{t(PROFILE.role)}</span>
        </div>

        <h1 className="animate-rise-delay-1 mt-4 font-editorial text-[32px] sm:text-[42px] leading-[1.12] text-[var(--ink)]">
          {t(PROFILE.heroHeadline)}
        </h1>

        <p className="animate-rise-delay-2 mt-5 text-[15.5px] sm:text-[16px] leading-[1.75] text-[var(--ink-secondary)]">
          {t(PROFILE.heroLead)}
        </p>

        {/* Subtle editorial action links */}
        <div className="animate-rise-delay-2 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium">
          <a href="#work" className="link-editorial text-[var(--ink)]">
            {locale === "id" ? "Lihat studi kasus" : "Browse case studies"}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <ExternalLink
            href={PROFILE.venture.url}
            className="link-editorial text-[var(--ink-secondary)]"
          >
            kalzstudio.com
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ExternalLink>
          <Link href="/now" className="link-editorial text-[var(--ink-secondary)]">
            /now {locale === "id" ? "& playground" : "& playground"}
          </Link>
        </div>

        {/* Signature Living ASCII / Pixel Sky Window */}
        <div className="animate-rise-delay-3 mt-9">
          <AsciiSkyCanvas variant="hero" showControls />
          <div className="mt-2.5 flex items-center justify-between font-tech text-[10.5px] text-[var(--ink-muted)]">
            <span>
              {locale === "id"
                ? "Kanvas langit prosedural · klik langit untuk burung/bintang jatuh, geser kursor untuk angin"
                : "Procedural sky canvas · click to spawn birds/shooting stars, hover for wind"}
            </span>
            <Link
              href="/now#sky-lab"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
            >
              Sky Lab
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SELECTED WORK / CASE STUDIES (Problem -> Solution -> Impact)
         ================================================================ */}
      <section id="work" className="border-t border-[var(--border)] py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "id" ? "01 / STUDI KASUS & REKAM KARYA" : "01 / SELECTED CASE STUDIES"}
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-[30px] leading-snug text-[var(--ink)]">
              {locale === "id"
                ? "Masalah nyata, arsitektur jernih, dampak terukur."
                : "Real bottlenecks, clear architecture, measurable outcomes."}
            </h2>
          </div>
        </div>

        {/* Minimal Category Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          {filterLabels.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-3 py-1 font-tech text-[11.5px] transition-colors cursor-pointer border ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
                <span className={`ml-1.5 ${active ? "opacity-75" : "text-[var(--ink-muted)]"}`}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Project Index */}
        <div className="mt-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {visibleProjects.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            return (
              <div key={project.slug} className="py-5 sm:py-6 transition-colors">
                <div className="flex flex-col gap-3">
                  {/* Top row: index, category, year */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-tech text-[11px] text-[var(--ink-muted)]">
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--ink)] font-medium">
                        {project.index}
                      </span>
                      <span>·</span>
                      <span className="uppercase tracking-wider">
                        {t(project.categoryLabel)}
                      </span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                    <span className="text-[var(--accent)]">
                      {t(project.highlightTag)}
                    </span>
                  </div>

                  {/* Title & One-liner */}
                  <div>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group inline-flex items-baseline gap-2"
                    >
                      <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {t(project.title)}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {t(project.oneLiner)}
                    </p>
                  </div>

                  {/* Action bar: quick peek Problem/Solution/Benefits OR Full Case Study */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--border)] bg-[var(--bg-elevated)]/55 px-2 py-0.5 font-tech text-[10.5px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 font-tech text-[11.5px]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSlug(isExpanded ? null : project.slug)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                      >
                        {isExpanded
                          ? locale === "id"
                            ? "Tutup ringkasan"
                            : "Hide brief"
                          : locale === "id"
                            ? "Masalah & solusi"
                            : "Problem & impact"}
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                      >
                        {locale === "id" ? "Detail penuh" : "Full case study"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Inline Expandable Problem -> Solution -> Benefit Brief */}
                {isExpanded && (
                  <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px] leading-relaxed">
                    <div>
                      <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                        {locale === "id" ? "Masalah" : "Problem"}
                      </div>
                      <p className="text-[var(--ink-secondary)]">
                        {t(project.problem.headline)}
                      </p>
                    </div>

                    <div>
                      <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                        {locale === "id" ? "Solusi" : "Solution"}
                      </div>
                      <p className="text-[var(--ink-secondary)]">
                        {t(project.solution.headline)}
                      </p>
                    </div>

                    <div>
                      <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--status-live)] mb-1.5">
                        {locale === "id" ? "Manfaat & Dampak" : "Impact & Benefits"}
                      </div>
                      <p className="text-[var(--ink-secondary)]">
                        {t(project.benefits.headline)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          VENTURE SPOTLIGHT: KALZ STUDIO
         ================================================================ */}
      <section className="py-12">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
              {locale === "id" ? "USAHA YANG SAYA KELOLA" : "INDEPENDENT VENTURE"}
            </span>
            <ExternalLink
              href={PROFILE.venture.url}
              className="inline-flex items-center gap-1 font-tech text-[12px] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              {PROFILE.venture.domain}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ExternalLink>
          </div>

          <h2 className="mt-3 font-editorial text-2xl sm:text-[30px] leading-snug text-[var(--ink)]">
            {PROFILE.venture.name} —{" "}
            <span className="font-normal text-[var(--ink-secondary)]">
              {t(PROFILE.venture.tagline)}
            </span>
          </h2>

          <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-secondary)]">
            {t(PROFILE.venture.description)}
          </p>

          <div className="mt-5 pt-5 border-t border-[var(--border)]">
            <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
              {locale === "id"
                ? "Dipercaya klien lokal, industri & mitra regional"
                : "Trusted by local B2B, industrial & regional partners"}
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.venture.clients.map((client) => (
                <span
                  key={client}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[12px] text-[var(--ink-secondary)]"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-[13.5px] font-medium">
            <ExternalLink
              href={PROFILE.venture.url}
              className="link-editorial text-[var(--ink)]"
            >
              {locale === "id" ? "Kunjungi kalzstudio.com" : "Visit kalzstudio.com"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ExternalLink>
            <Link
              href="/work/kalz-studio"
              className="link-editorial text-[var(--ink-secondary)]"
            >
              {locale === "id" ? "Pelajari arsitektur layanan" : "Read the studio case study"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          ABOUT, CAPABILITIES & EXPERIENCE
         ================================================================ */}
      <section id="about" className="border-t border-[var(--border)] py-14">
        <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id" ? "02 / PROFIL & KAPABILITAS" : "02 / BACKGROUND & CAPABILITIES"}
        </div>

        <h2 className="mt-2 font-editorial text-2xl sm:text-[30px] leading-snug text-[var(--ink)]">
          {locale === "id"
            ? "Satu meja untuk kode aplikasi dan rak perangkat jaringan."
            : "One craft across application code and physical network racks."}
        </h2>

        <p className="mt-4 text-[15px] leading-[1.78] text-[var(--ink-secondary)]">
          {t(PROFILE.aboutExtended)}
        </p>

        {/* Two-pillar Capabilities */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROFILE.capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5"
            >
              <div className="font-tech text-[10.5px] uppercase tracking-wider text-[var(--accent)]">
                {cap.code}
              </div>
              <h3 className="mt-2 text-[17px] font-semibold text-[var(--ink)]">
                {t(cap.title)}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                {t(cap.description)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cap.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-tech text-[10.5px] text-[var(--ink-secondary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="mt-12">
          <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-5">
            {locale === "id" ? "RINGKASAN PENGALAMAN" : "EXPERIENCE"}
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {PROFILE.experience.map((exp, idx) => (
              <div
                key={idx}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              >
                <div className="sm:col-span-4">
                  <div className="font-tech text-[11.5px] text-[var(--ink-muted)]">
                    {exp.period}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                    {exp.location}
                  </div>
                </div>
                <div className="sm:col-span-8">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[15.5px] font-semibold text-[var(--ink)]">
                      {t(exp.role)}
                    </span>
                    <span className="text-[13.5px] text-[var(--ink-muted)]">
                      ·{" "}
                      {exp.url ? (
                        <ExternalLink
                          href={exp.url}
                          className="hover:text-[var(--accent)] underline underline-offset-4"
                        >
                          {exp.organization}
                        </ExternalLink>
                      ) : (
                        exp.organization
                      )}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {t(exp.summary)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          NOW & PLAYGROUND TEASER (inspired by manjusha.space/now)
         ================================================================ */}
      <section className="border-t border-[var(--border)] pt-12 pb-4">
        <Link
          href="/now"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/45 p-5 hover:border-[var(--border-strong)] transition-colors"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              /NOW & PLAYGROUND
            </div>
            <p className="mt-1.5 text-[14.5px] text-[var(--ink)] font-medium">
              {locale === "id"
                ? "Apa yang sedang saya kerjakan saat ini + Laboratorium Langit ASCII & Pixel"
                : "What I’m focused on right now + Interactive ASCII & Pixel Sky Lab"}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-tech text-[12px] text-[var(--ink-secondary)] group-hover:text-[var(--accent)] shrink-0">
            {locale === "id" ? "Buka halaman /now" : "Open /now"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>
    </div>
  );
}
