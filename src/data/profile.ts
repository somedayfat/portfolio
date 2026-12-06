export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ExperienceItem {
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  location: string;
  url?: string;
  summary: LocalizedText;
}

export interface CapabilityGroup {
  id: string;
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

export interface EducationItem {
  degree: LocalizedText;
  institution: string;
  period: string;
  note: LocalizedText;
}

export interface SideProjectItem {
  name: string;
  url?: string;
  role: LocalizedText;
  description: LocalizedText;
}

// ============================================================================
// [EDIT BIODATA DI SINI]
// Profil utama Sutrisno — disinkronkan dengan CV terbaru.
// ============================================================================
export const PROFILE = {
  monogram: "s.",
  displayName: "Sutrisno (Emod)",
  fullName: "Sutrisno",
  handle: "somedayfat",
  siteUrl: "https://ohemood.cloud",
  siteDomain: "ohemood.cloud",
  avatar: "/avatar.png",
  resumePdfPath: "/Sutrisno-CV.pdf?v=2026-ats",
  primaryEmail: "sutrisnojunanta@gmail.com",
  role: {
    id: "IT Specialist & General Affairs",
    en: "IT Specialist & General Affairs",
  } satisfies LocalizedText,
  location: "Cikarang–Bekasi, Indonesia",
  timezone: "Asia/Jakarta",
  availability: {
    id: "Terbuka untuk peluang IT Specialist / Infrastructure & kolaborasi proyek web/sistem internal.",
    en: "Open for IT Specialist / Infrastructure opportunities and web or internal software engagements.",
  } satisfies LocalizedText,
  heroHeadline: {
    id: "Mengelola operasional IT manufaktur secara menyeluruh dan membangun sistem internal yang bekerja nyata.",
    en: "Running end-to-end manufacturing IT operations and building internal software that works.",
  } satisfies LocalizedText,
  heroLead: {
    id: "Saya Sutrisno — IT Specialist dengan pengalaman 5+ tahun mengelola seluruh infrastruktur IT di perusahaan manufaktur secara mandiri, mulai dari Windows & Linux Server, Virtual Machines, NAS, FortiGate 60F & IPsec/IKEv2 VPN, Huawei L2/L3 Switch ber-VLAN, Wi-Fi Mesh, CCTV & PABX, hingga service desk 60+ pengguna dan pengembangan aplikasi internal. Di luar kantor, saya mendirikan PT Kalz Digital Studio.",
    en: "I'm Sutrisno — an IT Specialist with 5+ years of hands-on experience independently running end-to-end IT operations in a manufacturing company: Windows & Linux Servers, Virtual Machines, NAS, FortiGate 60F & IPsec/IKEv2 VPN, Huawei L2/L3 VLAN Switches, unified Mesh Wi-Fi, CCTV & PABX, 60+ user service desk, and internal application development. Outside work, I founded PT Kalz Digital Studio.",
  } satisfies LocalizedText,
  venture: {
    name: "PT Kalz Digital Studio",
    domain: "kalzstudio.com",
    url: "https://kalzstudio.com",
    tagline: {
      id: "Agensi digital & layanan infrastruktur IT terdaftar (PT Perorangan, NIB aktif) berbasis di Cikarang.",
      en: "Registered digital agency & IT infrastructure services studio (PT Perorangan, active NIB) based in Cikarang.",
    } satisfies LocalizedText,
    description: {
      id: "Melayani pembuatan website berperforma tinggi (PageSpeed 99–100 via Cloudflare), SEO, Google Business Profile, branding, serta layanan infrastruktur IT lapangan (CCTV, Server, PABX, dan Networking) dari proposal hingga dokumentasi teknis penuh.",
      en: "Delivering high-performance websites (99–100 PageSpeed via Cloudflare), SEO, Google Business Profile, branding, and onsite IT infrastructure services (CCTV, Server, PABX, and Networking) from proposal to full technical handover.",
    } satisfies LocalizedText,
  },
  capabilities: [
    {
      id: "infrastructure",
      title: {
        id: "Server, Jaringan & Keamanan",
        en: "Servers, Networking & Security",
      },
      description: {
        id: "Mengelola infrastruktur end-to-end: Windows/Linux Server, VM, NAS, FortiGate 60F (IPS/AV/Filter), IPsec/IKEv2 VPN, Huawei L2/L3 Switch, 802.1Q VLAN, Wi-Fi Mesh, CCTV, dan PABX.",
        en: "End-to-end infrastructure ownership across Windows/Linux Servers, Virtual Machines, NAS, FortiGate 60F (IPS/AV/Filtering), IPsec/IKEv2 VPN, Huawei L2/L3 Switches, 802.1Q VLANs, unified Mesh Wi-Fi, CCTV, and PABX.",
      },
      skills: [
        "Windows Server",
        "Linux",
        "Virtual Machines (VM)",
        "NAS",
        "FortiGate 60F NGFW",
        "IPsec / IKEv2 VPN",
        "Huawei L2/L3 Switch & Mesh",
        "802.1Q VLAN",
        "CCTV & PABX",
      ],
    },
    {
      id: "software",
      title: {
        id: "Aplikasi Internal, Otomatisasi & IT Ops",
        en: "Internal Apps, Scripting & IT Management",
      },
      description: {
        id: "Membangun aplikasi web & mobile internal (Next.js, TypeScript, Node.js/Express, Laravel, Android), menjalankan Service Desk 60+ pengguna, backup/DR, dan manajemen ~600+ aset mesin.",
        en: "Building production internal web & mobile apps (Next.js, TypeScript, Node.js/Express, Laravel, Android), running a 60+ user SLA Service Desk, backup/DR checks, and ~600+ machine asset lifecycle management.",
      },
      skills: [
        "Next.js / TypeScript",
        "Node.js / Express",
        "Laravel & SQL",
        "Android Mobile Apps",
        "RFID Integration",
        "Service Desk & SLA",
        "Enterprise Asset Mgmt",
        "Backup & DR",
        "Cloudflare",
      ],
    },
  ] satisfies CapabilityGroup[],
  experience: [
    {
      period: {
        id: "Jan 2021 — Sekarang",
        en: "Jan 2021 — Present",
      },
      role: {
        id: "IT Specialist & General Affairs (GA)",
        en: "IT Specialist & General Affairs (GA)",
      },
      organization: "PT Daelim Indonesia",
      location: "Cikarang, Bekasi",
      summary: {
        id: "Bertanggung jawab penuh secara mandiri atas seluruh lingkungan IT manufaktur: Windows/Linux Server, NAS, VM, overhaul jaringan ke FortiGate 60F (filter 07.00–17.00, IPS/AV, VPN IPsec/IKEv2), Huawei L2/L3 Switch ber-VLAN & Wi-Fi Mesh menyatu, CCTV & PABX, service desk 60+ pengguna, backup/DR, serta membangun sistem internal (Kiosk Kupon RFID hemat ~IDR 87.400.000/thn, upcycling Zero-CAPEX ~IDR 30.900.000+, Approval Form Builder, dan Daelim EAM + Android Stock Opname ~600+ mesin).",
        en: "Solely responsible for end-to-end manufacturing IT operations: Windows/Linux Servers, NAS, Virtual Machines, plant network overhaul to FortiGate 60F NGFW (07:00–17:00 policy, IPS/AV, IPsec/IKEv2 VPN), Huawei L2/L3 VLAN Switches & unified Mesh Wi-Fi, CCTV & PABX, 60+ user service desk, backup/DR, and internal systems (RFID Meal Coupon Kiosk saving ~IDR 87,400,000/yr, ~IDR 30,900,000+ Zero-CAPEX upcycling, Dual-Panel Approval Form Builder, and Daelim EAM + Android Stock Opname for ~600+ machines).",
      },
    },
    {
      period: {
        id: "Mar 2026 — Sekarang",
        en: "Mar 2026 — Present",
      },
      role: {
        id: "Founder — Digital Agency & IT Services",
        en: "Founder — Digital Agency & IT Services",
      },
      organization: "PT Kalz Digital Studio (kalzstudio.com)",
      location: "Cikarang, Bekasi",
      url: "https://kalzstudio.com",
      summary: {
        id: "Mendirikan dan menjalankan agensi digital terdaftar (PT Perorangan, NIB aktif) yang menangani pengembangan website, SEO, Google Business Profile, branding, dan infrastruktur IT (CCTV, Server, PABX, Networking) — termasuk optimasi Cloudflare hingga skor PageSpeed 99–100.",
        en: "Founded and operate a registered digital agency (PT Perorangan, active NIB) delivering web development, SEO, Google Business Profile, branding, and IT infrastructure services (CCTV, Server, PABX, Networking) — owning full delivery from proposals to Cloudflare 99–100 PageSpeed optimization.",
      },
    },
    {
      period: {
        id: "Agu 2020 — Des 2020",
        en: "Aug 2020 — Dec 2020",
      },
      role: {
        id: "Digital Marketing",
        en: "Digital Marketing",
      },
      organization: "PT Daelim Indonesia",
      location: "Cikarang, Bekasi",
      summary: {
        id: "Memproduksi konten media sosial dan fotografi produk untuk Instagram, Facebook, dan e-commerce; memantau SEO serta engagement; berkolaborasi lintas tim Marketing, Sales, dan Produk.",
        en: "Produced social media content and product photography for Instagram, Facebook, and e-commerce; monitored SEO and engagement; collaborated across Marketing, Sales, and Product teams.",
      },
    },
  ] satisfies ExperienceItem[],
  sideProjects: [
    {
      name: "bekasisociety.com",
      url: "https://bekasisociety.com",
      role: {
        id: "Web Developer & Brand Designer",
        en: "Web Developer & Brand Designer",
      },
      description: {
        id: "Membangun portal berita berbasis WordPress, merancang identitas logo/branding, serta mengelola hosting dan pemeliharaan situs.",
        en: "Built a WordPress news portal, designed the logo and brand identity, and managed hosting operations.",
      },
    },
    {
      name: "The Bridal Mate",
      role: {
        id: "Founder & Photographer",
        en: "Founder & Photographer",
      },
      description: {
        id: "Inisiatif layanan undangan pernikahan digital dan fotografi pernikahan (wedding photography).",
        en: "Independent venture offering digital wedding invitations and wedding photography services.",
      },
    },
  ] satisfies SideProjectItem[],
  education: {
    degree: {
      id: "S1 Teknik Informatika (Informatics Engineering)",
      en: "Bachelor of Informatics Engineering",
    },
    institution: "Universitas Pelita Bangsa",
    period: "2015 — 2019",
    note: {
      id: "Asisten Dosen — membantu sesi perkuliahan, presensi mahasiswa, dan penilaian.",
      en: "Lecturer Assistant — supported teaching sessions, student attendance, and grading.",
    },
  } satisfies EducationItem,
  certifications: [
    "FortiGate Firewall Security (NSE 4) / Administrator (FCP) Training — ID-Networkers (Feb 2026)",
    "Technical Support Fundamentals — Google / Coursera (Nov 2021)",
    "Web Development Path (Node.js) — Progate (May 2020)",
    "Digital Talent Scholarship: HTML, CSS & JavaScript (98 Hours) — Kominfo × Progate (May 2020)",
    "Front-End Web Development Fundamentals & Web Basics — Dicoding Indonesia (2020)",
    "First Aid (P3K) Workplace Safety Training — PJK3 Citra Ardhita Medifarma (Nov 2024)",
  ],
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Intermediate (TOEFL ITP 496)" },
  ],
  interests: {
    id: ["Fotografi", "Berkuda (Horse Riding)"],
    en: ["Photography", "Horse Riding"],
  },
  contacts: [
    {
      label: "Email",
      value: "sutrisnojunanta@gmail.com",
      href: "mailto:sutrisnojunanta@gmail.com",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/iamsutrisno",
      href: "https://www.linkedin.com/in/iamsutrisno/",
      external: true,
    },
    {
      label: "WhatsApp",
      value: "+62 895-3501-36245",
      href: "https://wa.me/62895350136245",
      external: true,
    },
    {
      label: "GitHub",
      value: "@somedayfat",
      href: "https://github.com/somedayfat",
      external: true,
    },
    {
      label: "Kalz Studio",
      value: "kalzstudio.com",
      href: "https://kalzstudio.com",
      external: true,
    },
  ] satisfies ContactLink[],
};
