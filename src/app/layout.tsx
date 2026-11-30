import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `${PROFILE.displayName} — IT Systems, Network Engineer & Founder of Kalz Studio`,
  description: PROFILE.heroLead.id,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('porto-theme');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <AppProvider>
          <div className="min-h-screen flex flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
