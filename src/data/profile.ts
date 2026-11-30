export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ExperienceItem {
  period: string;
  role: LocalizedText;
  organization: string;
  location: string;
  url?: string;
  summary: LocalizedText;
}

export interface CapabilityGroup {
  id: string;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

// ============================================================================
// [EDIT BIODATA DI SINI]
// Semua data profil pribadi, kontak, pengalaman, dan keahlian terpusat di file ini.
// Cukup ubah nilai di bawah ini untuk menyesuaikan nama lengkap, bio, atau tautan Anda.
// ============================================================================
export const PROFILE = {
  // Ganti `displayName` dan `fullName` dengan nama asli Anda jika ingin ditampilkan penuh
  monogram: "emod.",
  displayName: "Emod",
  fullName: "Emod (Kalz Studio)",
  handle: "somedayfat",
  role: {
    id: "IT Systems & Network Engineer · Founder Kalz Studio",
    en: "IT Systems & Network Engineer · Founder of Kalz Studio",
  } satisfies LocalizedText,
  location: "Cikarang, Bekasi · ID",
  coordinates: "6°17'S 107°09'E",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB · GMT+7",
  availability: {
    id: "Terbuka untuk kolaborasi sistem internal, relayout jaringan, & proyek web",
    en: "Open for internal systems, enterprise network architecture, & web engineering",
  } satisfies LocalizedText,
  heroHeadline: {
    id: "Merancang sistem internal yang rapi dan infrastruktur jaringan yang tenang.",
    en: "Building quiet internal software and resilient enterprise networks.",
  } satisfies LocalizedText,
  heroLead: {
    id: "Saya membantu operasional bisnis dan industri keluar dari proses manual serta jaringan yang rapuh — mulai dari E-Form, sistem kupon, dashboard operasional, inventaris aset, hingga relayout jaringan berbasis FortiGate, VLAN, L2/L3 Switch, dan Huawei Mesh AP. Di luar pekerjaan internal, saya mengelola Kalz Studio.",
    en: "I help industrial and enterprise teams leave fragile spreadsheets and unstable networks behind — shipping E-Forms, digital coupon systems, live operational dashboards, asset inventories, and full FortiGate + VLAN + L2/L3 + Huawei Mesh network overhauls. Independently, I run Kalz Studio.",
  } satisfies LocalizedText,
  aboutExtended: {
    id: "Berbasis di koridor industri Cikarang–Bekasi, saya terbiasa berdiri di persimpangan antara software engineering dan infrastruktur lapangan. Ketika sebuah proses tersendat, saya tidak berhenti di tampilan antarmuka — saya menelusuri alur kerjanya dari kabel switch dan segmentasi VLAN hingga logika database, audit trail, dan pengalaman pengguna di lantai operasional.",
    en: "Based in the Cikarang–Bekasi industrial corridor, I work at the intersection of software engineering and physical network infrastructure. When an operation slows down, I look past the surface UI — tracing the problem from switch uplinks and VLAN boundaries up through database design, audit trails, and day-to-day usability.",
  } satisfies LocalizedText,
  venture: {
    name: "Kalz Studio",
    domain: "kalzstudio.com",
    url: "https://kalzstudio.com",
    tagline: {
      id: "Engineer-led web & custom internal software studio berbasis di Cikarang, Bekasi.",
      en: "Engineer-led web systems & custom internal software studio based in Cikarang, Bekasi.",
    } satisfies LocalizedText,
    description: {
      id: "Melayani pembuatan website korporasi/multilingual berkecepatan tinggi (Next.js, React, Edge), aplikasi internal pabrik pengganti spreadsheet tanpa jebakan biaya per-user, serta kolaborasi white-label Figma-to-Next.js bagi agensi digital di kawasan APAC (Australia & Malaysia).",
      en: "Delivering high-speed corporate & multilingual websites (Next.js, React, Edge), bespoke factory internal apps that replace spreadsheets without per-seat SaaS lock-in, and white-label Figma-to-Next.js overflow builds for APAC agencies (Australia & Malaysia).",
    } satisfies LocalizedText,
    clients: [
      "PT Adiyasra Utama Solution",
      "PT Anugerah Ladang Sejahtera",
      "PT Selaras Mitra Utama",
      "Zahra Stationary",
      "APAC Partner Agencies (AU & MY)",
    ],
  },
  capabilities: [
    {
      id: "software",
      code: "01 / SOFTWARE & INTERNAL SYSTEMS",
      title: {
        id: "Aplikasi Internal & Web Modern",
        en: "Internal Apps & Modern Web",
      },
      description: {
        id: "Mengubah formulir kertas, rekap spreadsheet, dan alur approval manual menjadi sistem web cepat dengan kontrol akses, validasi, dan jejak audit.",
        en: "Turning paper forms, scattered spreadsheets, and manual approvals into fast web systems with role control, validation, and audit trails.",
      },
      skills: [
        "Next.js / React",
        "TypeScript",
        "Workflow & E-Form",
        "Operational Dashboards",
        "Inventory & QR Systems",
        "REST API & SQL",
        "Edge / Vercel / Cloudflare",
      ],
    },
    {
      id: "infrastructure",
      code: "02 / NETWORK & INFRASTRUCTURE",
      title: {
        id: "Arsitektur Jaringan & Keamanan",
        en: "Network Architecture & Security",
      },
      description: {
        id: "Merancang ulang topologi jaringan kantor dan pabrik agar terisolasi, tahan gangguan, bebas dead zone Wi-Fi, dan mudah ditelusuri saat troubleshooting.",
        en: "Re-architecting office and plant networks for clean isolation, high uptime, seamless roaming without Wi-Fi dead zones, and rapid troubleshooting.",
      },
      skills: [
        "FortiGate NGFW",
        "VLAN Segmentation",
        "L2 / L3 Managed Switch",
        "Huawei AP (Mesh)",
        "Dual-WAN Failover",
        "VPN & Firewall Policy",
        "RF Site Survey",
      ],
    },
  ] satisfies CapabilityGroup[],
  experience: [
    {
      period: "2023 — Sekarang",
      role: {
        id: "Founder & Lead Engineer",
        en: "Founder & Lead Engineer",
      },
      organization: "Kalz Studio",
      location: "Cikarang, Bekasi",
      url: "https://kalzstudio.com",
      summary: {
        id: "Memimpin arsitektur dan pengembangan website korporasi, aplikasi internal manufaktur/UMKM, dukungan IT koridor industri, serta kerja sama white-label Next.js untuk agensi luar negeri.",
        en: "Leading architecture and engineering for corporate web systems, custom factory apps, onsite industrial IT support, and white-label Next.js builds for APAC agencies.",
      },
    },
    {
      period: "2022 — Sekarang",
      role: {
        id: "IT Systems & Network Engineer",
        en: "IT Systems & Network Engineer",
      },
      organization: "Enterprise & Industrial Operations",
      location: "Koridor Industri Cikarang",
      summary: {
        id: "Membangun ekosistem aplikasi internal (E-Form, Kupon Digital, Dashboard Operasional, Inventory) serta memimpin relayout total jaringan berbasis FortiGate, VLAN, L2/L3 Switch, dan Huawei Mesh AP.",
        en: "Built internal operational software (E-Form, Digital Coupons, Live Dashboards, Inventory) and led a full network relayout with FortiGate, VLANs, L2/L3 Switches, and Huawei Mesh APs.",
      },
    },
    {
      period: "2020 — 2022",
      role: {
        id: "Full-Stack Web & IT Support Specialist",
        en: "Full-Stack Web & IT Support Specialist",
      },
      organization: "Independent & Contract Projects",
      location: "Bekasi — Jakarta",
      summary: {
        id: "Menangani digitalisasi proses operasional, pemeliharaan perangkat jaringan dan workstation, hingga implementasi website bisnis yang cepat dan mudah dikelola.",
        en: "Delivered operational digitization tools, network & workstation administration, and fast maintainable business websites.",
      },
    },
  ] satisfies ExperienceItem[],
  contacts: [
    {
      label: "Studio",
      value: "kalzstudio.com",
      href: "https://kalzstudio.com",
      external: true,
    },
    {
      label: "Email (Studio)",
      value: "hello@kalzstudio.com",
      href: "mailto:hello@kalzstudio.com",
    },
    {
      label: "Email (Personal)",
      value: "somedayfat@gmail.com",
      href: "mailto:somedayfat@gmail.com",
    },
    {
      label: "WhatsApp",
      value: "+62 882-9138-8653",
      href: "https://wa.me/6288291388653",
      external: true,
    },
    {
      label: "Instagram",
      value: "@kalzstudio",
      href: "https://instagram.com/kalzstudio",
      external: true,
    },
  ] satisfies ContactLink[],
};
