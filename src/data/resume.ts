// ============================================================================
// Proofread & ATS-polished Resume Data for Sutrisno
// Used on /resume and mirrored cleanly into public/Sutrisno-CV.pdf
// ============================================================================

export interface ResumeExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string;
}

export interface ResumeProject {
  name: string;
  detail: string;
}

export const RESUME_DATA = {
  name: "SUTRISNO",
  title: "IT Specialist & General Affairs",
  location: "Cikarang–Bekasi, Indonesia",
  email: "sutrisnojunanta@gmail.com",
  phoneDisplay: "+62 895-3501-36245",
  whatsappHref: "https://wa.me/62895350136245",
  linkedinDisplay: "linkedin.com/in/iamsutrisno",
  linkedinHref: "https://www.linkedin.com/in/iamsutrisno/",
  websiteDisplay: "ohemood.cloud",
  websiteHref: "https://ohemood.cloud",
  pdfPath: "/Sutrisno-CV.pdf",
  profile:
    "IT Specialist with 5+ years of hands-on experience independently owning end-to-end manufacturing IT operations — covering Windows & Linux Servers, Virtual Machines, NAS, FortiGate 60F NGFW & IPsec/IKEv2 VPN, Huawei L2/L3 VLAN Switching, unified Mesh Wi-Fi, CCTV, and PABX — while building production internal applications and zero-CAPEX infrastructure solutions that delivered ~IDR 87,400,000/year in recurring savings and ~IDR 30,900,000+ in CAPEX avoidance.",
  experience: [
    {
      company: "PT Daelim Indonesia",
      role: "IT Specialist & General Affairs (GA)",
      period: "Jan 2021 – Present",
      location: "Cikarang, Bekasi",
      bullets: [
        "Solely own and maintain end-to-end manufacturing IT infrastructure — Windows & Linux Servers, Virtual Machines (VM), NAS storage, CCTV NVR/DVR (100% recording retention), and PABX telephony — alongside a 60+ user IT Service Desk, scheduled backup/DR verification, and weekly preventive checklists.",
        "Re-architected factory networking from MikroTik, unmanaged switches, and disconnected per-router Wi-Fi to a FortiGate 60F NGFW (IPS, AntiVirus, DNS/App Control, SSL Inspection, 07:00–17:00 time-based policy, IPsec/IKEv2 FortiClient VPN), Huawei L2/L3 Managed Switches (802.1Q VLANs), and unified Mesh Wi-Fi.",
        "Engineered and deployed a self-service RFID Digital Meal Coupon Kiosk on an internal Linux server, cutting daily catering PO waste by ~14% and delivering ~IDR 87,400,000/year in verified recurring savings across catering, paper elimination, and ~20 hrs/month of admin time.",
        "Upcycled retired office PCs, monitors, and factory spare parts with internal Carpenter & Maintenance teams into a 24/7 Linux intranet server (~2% CPU load), custom canteen RFID kiosk, and CCTV-linked active gate alarm — avoiding ~IDR 30,900,000+ in CAPEX for just IDR 81,000 in actual cash spend.",
        "Built Daelim EAM + Android Mobile Stock Opname unifying ~600+ machine records across Exim, Accounting, and Maintenance for Bonded Zone Customs compliance, plus a Dual-Panel Approval Form Builder (18+ official templates, automated PPN 11%/PPh 23 tax math, <10s audit search).",
        "Lead technical vendor management (network, CCTV, telephony), hardware procurement, IT SOP & audit documentation, physical perimeter hardening, and General Affairs (GA) operational execution.",
      ],
    },
    {
      company: "PT Kalz Digital Studio (kalzstudio.com)",
      role: "Founder, Digital Agency & IT Services",
      period: "Mar 2026 – Present",
      location: "Cikarang, Bekasi",
      bullets: [
        "Founded and lead a registered digital agency (PT Perorangan, active NIB) delivering corporate websites, custom internal web apps, SEO, Google Business Profile optimization, branding, and onsite IT infrastructure services (CCTV, Server, PABX, and Networking).",
        "Own the complete delivery lifecycle — client proposals, Next.js/TypeScript architecture, documentation, and Cloudflare Edge tuning consistently achieving 99–100 Google PageSpeed Insights scores.",
      ],
    },
    {
      company: "PT Daelim Indonesia",
      role: "Digital Marketing",
      period: "Aug 2020 – Dec 2020",
      location: "Cikarang, Bekasi",
      bullets: [
        "Produced social media content and product photography for Instagram, Facebook, and e-commerce channels; monitored SEO and audience engagement in close collaboration with Marketing, Sales, and Product teams.",
      ],
    },
  ] satisfies ResumeExperience[],
  projects: [
    {
      name: "ohemood.cloud",
      detail:
        "Personal IT operations & engineering portfolio featuring STAR case studies, live network topology documentation, and interactive bookshelf.",
    },
    {
      name: "BekasiSociety (bekasisociety.com)",
      detail:
        "Built a WordPress news portal, designed the logo and brand identity, and managed hosting operations.",
    },
    {
      name: "The Bridal Mate",
      detail:
        "Founder — delivered digital wedding invitation websites and wedding photography services.",
    },
  ] satisfies ResumeProject[],
  education: {
    degree: "Bachelor of Informatics Engineering (S1 Teknik Informatika)",
    institution: "Universitas Pelita Bangsa",
    period: "2015 – 2019",
    note: "Lecturer Assistant — supported classroom sessions, student attendance tracking, and grading.",
  },
  skills: [
    {
      category: "Servers & Infrastructure",
      items:
        "Windows Server, Linux Server Administration, Virtual Machines (VM), NAS Storage, CCTV (NVR/DVR), PABX Telephony, Hardware Upcycling",
    },
    {
      category: "Networking & Security",
      items:
        "FortiGate 60F NGFW, IPsec/IKEv2 VPN (FortiClient), IPS / AntiVirus / DNS & App Control / SSL Inspection, Huawei L2/L3 Managed Switches, 802.1Q VLAN, Unified Mesh Wi-Fi, MikroTik, Backup & DR",
    },
    {
      category: "Full-Stack & Internal Systems",
      items:
        "TypeScript, JavaScript, Next.js, React, Node.js/Express, Laravel, SQL, Android Mobile Apps, RFID Integration, Git, Cloudflare, WordPress",
    },
    {
      category: "IT Operations & Management",
      items:
        "IT Service Desk (60+ Users), SLA Management, Enterprise Asset Management (~600+ Machines), Vendor & Procurement Management, IT SOP & Audit Documentation",
    },
  ] satisfies ResumeSkillGroup[],
  certifications: [
    "FortiGate Firewall Security (NSE 4) / Administrator (FCP) Training — ID-Networkers (Feb 2026)",
    "Technical Support Fundamentals — Google / Coursera (Nov 2021)",
    "Web Development Path (Node.js) — Progate (May 2020)",
    "Digital Talent Scholarship: HTML, CSS & JavaScript (98 hrs) — Kominfo × Progate (May 2020)",
    "Front-End Web Development Fundamentals & Web Basics — Dicoding Indonesia (2020)",
    "First Aid (P3K) Workplace Safety Training — PJK3 Citra Ardhita Medifarma (Nov 2024)",
  ],
  languages: [
    "Indonesian — Native",
    "English — Intermediate (TOEFL ITP 496)",
  ],
  softSkills: [
    "End-to-End Ownership: Independently diagnoses, builds, and sustains servers, enterprise networks, and production internal apps.",
    "Clear Communication: Translates complex IT, compliance, and cost-saving impact cleanly for end users, vendors, and executive leadership.",
    "Pragmatic Execution: Delivers measurable operational efficiency quickly under tight budget and zero-downtime plant constraints.",
  ],
  interests: ["Photography", "Horse Riding"],
};
