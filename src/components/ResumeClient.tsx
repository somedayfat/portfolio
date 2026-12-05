"use client";

import React from "react";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";

export function ResumeClient() {
  const { locale } = useApp();

  return (
    <div className="reveal space-y-11">
      {/* Header + Download Bar */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avatar.png"
              alt={RESUME_DATA.name}
              className="h-12 w-12 rounded-full object-cover border border-[var(--border)] grayscale"
            />
            <div>
              <h1 className="font-display text-[22px] font-semibold tracking-[-0.025em] text-[var(--ink)] leading-tight">
                Sutrisno
              </h1>
              <p className="text-[13.5px] text-[var(--ink-secondary)]">
                {RESUME_DATA.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_DATA.pdfPath}
              download="Sutrisno-CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] px-4 py-2 text-[13px] font-medium hover:opacity-85 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{locale === "id" ? "Unduh PDF" : "Download PDF"}</span>
            </a>
            <ExternalLink
              href={RESUME_DATA.pdfPath}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-[13px] text-[var(--ink)] hover:bg-[var(--surface)] transition-colors"
            >
              <FileText className="h-3.5 w-3.5 opacity-65" />
              <span>{locale === "id" ? "Buka PDF" : "View PDF"}</span>
            </ExternalLink>
          </div>
        </div>

        {/* Contact metadata line */}
        <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-[var(--ink-secondary)]">
          <span>{RESUME_DATA.location}</span>
          <span className="text-[var(--border-strong)]">·</span>
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="hover:text-[var(--ink)] link-quiet"
          >
            {RESUME_DATA.email}
          </a>
          <span className="text-[var(--border-strong)]">·</span>
          <ExternalLink
            href={RESUME_DATA.whatsappHref}
            className="hover:text-[var(--ink)] link-quiet tabular-nums"
          >
            {RESUME_DATA.phoneDisplay}
          </ExternalLink>
          <span className="text-[var(--border-strong)]">·</span>
          <ExternalLink
            href={RESUME_DATA.linkedinHref}
            className="inline-flex items-center gap-0.5 hover:text-[var(--ink)] link-quiet"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </ExternalLink>
          <span className="text-[var(--border-strong)]">·</span>
          <ExternalLink
            href={RESUME_DATA.websiteHref}
            className="inline-flex items-center gap-0.5 hover:text-[var(--ink)] link-quiet"
          >
            {RESUME_DATA.websiteDisplay}
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </ExternalLink>
        </div>
      </header>

      {/* Profile Summary */}
      <section className="space-y-2.5">
        <h2 className="font-editorial-label text-[var(--ink-muted)]">
          Profile
        </h2>
        <p className="text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
          {RESUME_DATA.profile}
        </p>
      </section>

      {/* Professional Experience */}
      <section className="pt-8 border-t border-[var(--border)] space-y-7">
        <h2 className="font-editorial-label text-[var(--ink-muted)]">
          Professional Experience
        </h2>

        <div className="space-y-8">
          {RESUME_DATA.experience.map((exp, idx) => (
            <div key={idx} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display text-[15.5px] font-medium text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <div className="text-[13.5px] text-[var(--ink-secondary)]">
                    {exp.company} · {exp.location}
                  </div>
                </div>
                <span className="text-[13px] text-[var(--ink-muted)] tabular-nums shrink-0">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 pt-0.5">
                {exp.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.66] text-[var(--ink-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] text-[8px] text-[var(--ink-muted)] shrink-0"
                    >
                      ◆
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="pt-8 border-t border-[var(--border)] space-y-4">
        <h2 className="font-editorial-label text-[var(--ink-muted)]">
          Technical Skills
        </h2>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {RESUME_DATA.skills.map((group) => (
            <div
              key={group.category}
              className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-[13.5px]"
            >
              <div className="sm:col-span-4 font-medium text-[var(--ink)]">
                {group.category}
              </div>
              <div className="sm:col-span-8 text-[var(--ink-secondary)] leading-relaxed">
                {group.items}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Independent Projects */}
      <section className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="font-editorial-label text-[var(--ink-muted)]">
            Education
          </h2>
          <div>
            <div className="font-display text-[14.5px] font-medium text-[var(--ink)]">
              {RESUME_DATA.education.degree}
            </div>
            <div className="text-[13px] text-[var(--ink-secondary)] mt-0.5">
              {RESUME_DATA.education.institution} ·{" "}
              <span className="tabular-nums">
                {RESUME_DATA.education.period}
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
              {RESUME_DATA.education.note}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-editorial-label text-[var(--ink-muted)]">
            Additional Projects
          </h2>
          <ul className="space-y-3">
            {RESUME_DATA.projects.map((proj) => (
              <li key={proj.name}>
                <div className="text-[14px] font-medium text-[var(--ink)]">
                  {proj.name}
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
                  {proj.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certifications, Languages, Soft Skills & Interests */}
      <section className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="font-editorial-label text-[var(--ink-muted)]">
            Certifications &amp; Training
          </h2>
          <ul className="space-y-1.5 text-[13.5px] text-[var(--ink-secondary)]">
            {RESUME_DATA.certifications.map((cert) => (
              <li key={cert} className="flex items-start gap-2">
                <span className="mt-[6px] text-[8px] text-[var(--ink-muted)]">
                  ◆
                </span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <h2 className="font-editorial-label text-[var(--ink-muted)]">
              Languages
            </h2>
            <ul className="space-y-1 text-[13.5px] text-[var(--ink-secondary)]">
              {RESUME_DATA.languages.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial-label text-[var(--ink-muted)]">
              Interests
            </h2>
            <p className="text-[13.5px] text-[var(--ink-secondary)]">
              {RESUME_DATA.interests.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="pt-8 border-t border-[var(--border)] space-y-2.5">
        <h2 className="font-editorial-label text-[var(--ink-muted)]">
          Soft Skills
        </h2>
        <ul className="space-y-1.5 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
          {RESUME_DATA.softSkills.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-[6px] text-[8px] text-[var(--ink-muted)]">
                ◆
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
