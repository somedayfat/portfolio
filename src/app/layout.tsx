import type { Metadata, Viewport } from "next";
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

const defaultTitle = `${PROFILE.displayName} — IT Specialist & General Affairs`;
const defaultDescription =
  "IT Specialist with 5+ years managing end-to-end manufacturing IT operations — FortiGate 60F NGFW, Huawei L2/L3 VLAN & Mesh Wi-Fi, internal web systems, and PT Kalz Digital Studio.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${PROFILE.displayName}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: PROFILE.siteUrl,
    siteName: PROFILE.displayName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.displayName} — IT Specialist & General Affairs (${PROFILE.siteDomain})`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  alternateName: "Emod",
  jobTitle: PROFILE.role.en,
  url: PROFILE.siteUrl,
  image: `${PROFILE.siteUrl}${PROFILE.avatar}`,
  email: `mailto:${PROFILE.primaryEmail}`,
  worksFor: {
    "@type": "Organization",
    name: "PT Daelim Indonesia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cikarang, Bekasi",
    addressCountry: "ID",
  },
  sameAs: [
    "https://www.linkedin.com/in/iamsutrisno/",
    "https://github.com/somedayfat",
    "https://kalzstudio.com",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
