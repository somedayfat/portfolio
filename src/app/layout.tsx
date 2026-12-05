import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { SidebarNav } from "@/components/SidebarNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ViceAsciiSky } from "@/components/ViceAsciiSky";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `${PROFILE.displayName} — IT Specialist & General Affairs`,
  description: PROFILE.heroLead.en,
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <AppProvider>
          <div className="relative min-h-screen flex flex-col">
            <ViceAsciiSky />
            <div className="relative z-10 flex-1 w-full max-w-[940px] mx-auto px-5 sm:px-8 pt-8 sm:pt-14 pb-20">
              <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-14">
                <SidebarNav />
                <main className="flex-1 min-w-0 max-w-[660px]">
                  {children}
                </main>
              </div>
            </div>
            <div className="relative z-10">
              <SiteFooter />
            </div>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
