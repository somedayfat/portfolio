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
      label: locale === "id" ? "Beranda" : "Home",
      active: pathname === "/",
    },
    {
      href: "/#work",
      label: locale === "id" ? "Yang dikerjakan" : "Things I've done",
      active: pathname.startsWith("/work"),
    },
    {
      href: "/diary",
      label: locale === "id" ? "Keseharian IT" : "Day-to-day",
      active: pathname === "/diary" || pathname === "/now",
    },
    {
      href: "/photos",
      label: locale === "id" ? "Foto & video" : "Photos",
      active: pathname === "/photos",
    },
    {
      href: "/books",
      label: locale === "id" ? "Rak buku" : "Bookshelf",
      active: pathname === "/books",
    },
    {
      href: "/resume",
      label: "Resume",
      active: pathname === "/resume",
    },
  ];

  return (
    <aside className="w-full md:w-[196px] shrink-0 md:sticky md:top-14">
      {/* Identity block with monochrome portrait */}
      <div className="flex items-start justify-between md:block">
        <div className="flex items-center gap-3 md:block">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.avatar}
              alt={PROFILE.displayName}
              className="h-9 w-9 rounded-full object-cover border border-[var(--border)] grayscale shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display text-[15px] font-semibold text-[var(--ink)] tracking-[-0.025em] leading-tight group-hover:opacity-75 transition-opacity">
                {PROFILE.displayName}
              </div>
              <div className="text-[12px] leading-snug text-[var(--ink-secondary)]">
                IT Specialist &amp; GA
              </div>
            </div>
          </Link>
          <p
            className="hidden md:block mt-2.5 text-[12px] text-[var(--ink-muted)] tabular-nums"
            suppressHydrationWarning
          >
            Cikarang–Bekasi{wibTime ? ` · ${wibTime} WIB` : ""}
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

      {/* Navigation list */}
      <nav
        aria-label="Primary"
        className="mt-5 md:mt-7 flex md:flex-col gap-1 overflow-x-auto no-scrollbar pb-1 md:pb-0 -mx-1 px-1 md:mx-0 md:px-0"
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

      {/* Desktop subtle status + language/theme switcher */}
      <div className="hidden md:block mt-7 pt-6 border-t border-[var(--border)] space-y-5">
        <div>
          <div className="font-editorial-label text-[var(--ink-muted)]">
            {locale === "id" ? "Lagi ngapain" : "Lately"}
          </div>
          <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--ink-secondary)]">
            {locale === "id"
              ? "Ngelola IT Ops & GA di PT Daelim Indonesia sambil ngembangin PT Kalz Digital Studio."
              : "Running IT Ops & GA at PT Daelim Indonesia and building on the side at Kalz Studio."}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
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
