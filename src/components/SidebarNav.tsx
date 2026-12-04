"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";

function useWibTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        const str = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(str);
      } catch {
        setTime("");
      }
    };
    format();
    const id = setInterval(format, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function SidebarNav() {
  const pathname = usePathname();
  const { locale, toggleLocale, theme, toggleTheme } = useApp();
  const wibTime = useWibTime();

  const navItems = [
    {
      href: "/",
      label: locale === "id" ? "Ringkasan" : "Overview",
      active: pathname === "/",
    },
    {
      href: "/diary",
      label: locale === "id" ? "Diary IT Ops" : "IT Ops Diary",
      active: pathname === "/diary" || pathname === "/now",
    },
    {
      href: "/photos",
      label: locale === "id" ? "Foto" : "Photos",
      active: pathname === "/photos",
    },
    {
      href: "/books",
      label: locale === "id" ? "Rak Buku" : "Bookshelf",
      active: pathname === "/books",
    },
    {
      href: "/#work",
      label: locale === "id" ? "Karya" : "Projects",
      active: pathname.startsWith("/work"),
    },
  ];

  return (
    <aside className="w-full md:w-[186px] shrink-0 md:sticky md:top-14">
      {/* Top identity block */}
      <div className="flex items-start justify-between md:block">
        <div>
          <Link
            href="/"
            className="inline-block font-display text-[17px] font-semibold text-[var(--ink)] tracking-[-0.025em] hover:opacity-75 transition-opacity"
          >
            {PROFILE.displayName}
          </Link>
          <p className="mt-0.5 text-[13px] leading-snug text-[var(--ink-secondary)]">
            IT Systems &amp; Network
          </p>
          <p
            className="mt-1.5 text-[12px] text-[var(--ink-muted)] tabular-nums"
            suppressHydrationWarning
          >
            Cikarang{wibTime ? ` · ${wibTime} WIB` : ""}
          </p>
        </div>

        {/* Mobile-only compact theme & language controls */}
        <div className="flex md:hidden items-center gap-1 pt-0.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "id"
                ? "Switch language to English"
                : "Ubah bahasa ke Indonesia"
            }
            className="rounded-lg px-2 py-1 text-[12px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {locale === "id" ? "ID" : "EN"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="rounded-lg p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation list (horizontal scrollable pills on mobile, calm vertical list on desktop) */}
      <nav
        aria-label="Primary"
        className="mt-5 md:mt-8 flex md:flex-col gap-1 overflow-x-auto no-scrollbar pb-1 md:pb-0 -mx-1 px-1 md:mx-0 md:px-0"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`shrink-0 flex items-center gap-2 rounded-[10px] px-3 py-1.5 md:px-3.5 md:py-2 text-[14px] leading-[1.35] transition-colors duration-150 ${
              item.active
                ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/55 font-normal"
            }`}
          >
            {item.active && (
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
              />
            )}
            <span>{item.label}</span>
          </Link>
        ))}

        <ExternalLink
          href={PROFILE.venture.url}
          className="shrink-0 flex items-center justify-between gap-1.5 rounded-[10px] px-3 py-1.5 md:px-3.5 md:py-2 text-[14px] leading-[1.35] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/55 transition-colors duration-150 md:mt-1"
        >
          <span>Kalz Studio</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
        </ExternalLink>
      </nav>

      {/* Quiet current focus blurb (desktop only — gives sidebar personal warmth) */}
      <div className="hidden md:block mt-8 pt-6 border-t border-[var(--border)]">
        <div className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id" ? "Sedang fokus" : "Currently"}
        </div>
        <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--ink-secondary)]">
          {locale === "id"
            ? "Merapikan ekosistem aplikasi internal, hardening FortiGate & VLAN, serta mengelola Kalz Studio."
            : "Connecting internal factory apps, hardening FortiGate & VLANs, and running Kalz Studio."}
        </p>

        {/* Desktop controls */}
        <div className="mt-6 flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "id"
                ? "Switch language to English"
                : "Ubah bahasa ke Indonesia"
            }
            className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {locale === "id" ? "ID / EN" : "EN / ID"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="rounded-lg border border-[var(--border)] p-1.5 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
