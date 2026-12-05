"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";
import { KoiPondFooter } from "./KoiPondFooter";

export function SiteFooter() {
  const { locale } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // noop
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--footer-bg)] transition-colors duration-200"
    >
      <div className="max-w-[940px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-14">
          {/* Left column aligning with sidebar */}
          <div className="w-full md:w-[196px] shrink-0">
            <div className="font-editorial-label text-[var(--ink-muted)]">
              {locale === "id" ? "Ngobrol yuk" : "Say hi"}
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
              {locale === "id"
                ? "Terbuka untuk peluang IT Specialist, obrolan infra, atau proyek web."
                : "Always up for chatting about IT Ops, infrastructure, or web builds."}
            </p>
          </div>

          {/* Right column aligning with main stream */}
          <div className="flex-1 max-w-[660px]">
            <p className="text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
              {locale === "id" ? (
                <>
                  Ingin berdiskusi soal peluang kerja, infrastruktur IT, atau
                  aplikasi internal? Kirim email ke{" "}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 font-medium text-[var(--ink)] link-quiet cursor-pointer"
                  >
                    {PROFILE.primaryEmail}
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                    ) : (
                      <Copy className="h-3 w-3 opacity-55" />
                    )}
                  </button>{" "}
                  <span className="text-[var(--accent)]">atau</span> hubungi
                  langsung lewat tautan di bawah.
                </>
              ) : (
                <>
                  Looking to collaborate on IT infrastructure, internal tools,
                  or a new role? Drop a note at{" "}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 font-medium text-[var(--ink)] link-quiet cursor-pointer"
                  >
                    {PROFILE.primaryEmail}
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                    ) : (
                      <Copy className="h-3 w-3 opacity-55" />
                    )}
                  </button>{" "}
                  <span className="text-[var(--accent)]">or</span> reach out
                  below.
                </>
              )}
            </p>

            {/* Minimal pill links inspired by thanhdatnguyen.com */}
            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE.contacts.map((contact) =>
                contact.external ? (
                  <ExternalLink
                    key={contact.label}
                    href={contact.href}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-[13px] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors duration-150"
                  >
                    <span>{contact.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
                  </ExternalLink>
                ) : (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-[13px] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors duration-150"
                  >
                    <span>{contact.value}</span>
                  </a>
                )
              )}
            </div>

            {/* Interactive pixel fish-feeding pond */}
            <div className="mt-8">
              <KoiPondFooter />
            </div>

            {/* Quiet colophon */}
            <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--ink-muted)]">
              <span suppressHydrationWarning>
                © 2026 {PROFILE.displayName} · Cikarang, Bekasi
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href="/resume"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  /resume
                </Link>
                <Link
                  href="/diary"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  /diary
                </Link>
                <Link
                  href="/photos"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  /photos
                </Link>
                <Link
                  href="/books"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  /books
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
