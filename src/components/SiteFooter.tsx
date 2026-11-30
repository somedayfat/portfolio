"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useApp } from "./AppProvider";
import { AsciiSkyCanvas } from "./AsciiSkyCanvas";
import { ExternalLink } from "./ExternalLink";

export function SiteFooter() {
  const { locale, t } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@kalzstudio.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback noop
    }
  };

  return (
    <footer id="contact" className="editorial-container pt-14 pb-12">
      <div className="border-t border-[var(--border)] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "id" ? "TERHUBUNG" : "GET IN TOUCH"}
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-[30px] leading-snug text-[var(--ink)]">
              {locale === "id"
                ? "Ada sistem atau jaringan yang perlu dirapikan?"
                : "Have a system or network worth untangling?"}
            </h2>
            <p className="mt-2 max-w-[540px] text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              {t(PROFILE.availability)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="self-start sm:self-end inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 font-tech text-[11.5px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--status-live)]" />
                {locale === "id" ? "Email disalin" : "Email copied"}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                hello@kalzstudio.com
              </>
            )}
          </button>
        </div>

        {/* Contact links grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[var(--border)] py-5 text-[13.5px]">
          {PROFILE.contacts.map((contact) =>
            contact.external ? (
              <ExternalLink
                key={contact.label}
                href={contact.href}
                className="group flex items-center justify-between py-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                <span className="font-tech text-[11.5px] text-[var(--ink-muted)]">
                  {contact.label}
                </span>
                <span className="inline-flex items-center gap-1 font-medium group-hover:text-[var(--accent)] transition-colors">
                  {contact.value}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </ExternalLink>
            ) : (
              <a
                key={contact.label}
                href={contact.href}
                className="group flex items-center justify-between py-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                <span className="font-tech text-[11.5px] text-[var(--ink-muted)]">
                  {contact.label}
                </span>
                <span className="inline-flex items-center gap-1 font-medium group-hover:text-[var(--accent)] transition-colors">
                  {contact.value}
                </span>
              </a>
            )
          )}
        </div>

        {/* Living Footer Horizon Canvas */}
        <div className="mt-8">
          <AsciiSkyCanvas variant="footer" showControls={false} />
        </div>

        {/* Colophon */}
        <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-tech text-[11px] text-[var(--ink-muted)]">
          <span suppressHydrationWarning>
            © 2026 {PROFILE.displayName} · {PROFILE.location}
          </span>
          <span>
            {locale === "id"
              ? "Dibangun dengan Next.js & procedural ASCII/Pixel sky"
              : "Built with Next.js & procedural ASCII/Pixel sky"}
          </span>
        </div>
      </div>
    </footer>
  );
}
