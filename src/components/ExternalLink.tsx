"use client";

import React, { useEffect, useState } from "react";

type ExternalLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * External anchor wrapper resilient to browser extensions (e.g. Liner/Grammarly/tab tools)
 * that strip `target="_blank"` from SSR HTML before React hydrates.
 * Applies `target="_blank"` immediately after hydration so SSR and client trees match 1:1.
 */
export function ExternalLink({
  href,
  rel = "noopener noreferrer",
  target = "_blank",
  children,
  ...rest
}: ExternalLinkProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <a
      href={href}
      target={mounted ? target : undefined}
      rel={rel}
      suppressHydrationWarning
      {...rest}
    >
      {children}
    </a>
  );
}
