"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, theme, toggleTheme } = useApp();

  const navItems = [
    { href: "/#work", label: locale === "id" ? "Karya" : "Work", active: pathname.startsWith("/work") },
    { href: "/#about", label: locale === "id" ? "Profil" : "About", active: false },
    { href: "/now", label: "Now", active: pathname === "/now" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]/75">
      <div className="editorial-container h-14 flex items-center justify-between gap-3">
        {/* Left: Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-[var(--ink)]"
        >
          <span className="font-editorial text-[19px] leading-none">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-tech text-[10.5px] text-[var(--ink-muted)] border-l border-[var(--border)] pl-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)] pulse-dot" />
            {PROFILE.location}
          </span>
        </Link>

        {/* Right: Minimal Navigation + Controls */}
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4 text-[13px]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  item.active
                    ? "text-[var(--ink)] font-medium"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <ExternalLink
              href={PROFILE.venture.url}
              className="hidden sm:inline-flex items-center gap-0.5 text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              Kalz Studio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ExternalLink>
          </div>

          <div className="h-3.5 w-px bg-[var(--border)]" />

          {/* Controls: Language & Theme */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "id" ? "Switch language to English" : "Ubah bahasa ke Indonesia"}
              className="rounded-md px-1.5 py-1 font-tech text-[11px] uppercase text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
            >
              {locale === "id" ? "ID" : "EN"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="rounded-md p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
