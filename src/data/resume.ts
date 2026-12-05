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
  dob: "May 24, 1996",
  email: "sutrisnojunanta@gmail.com",
  phoneDisplay: "+62 895-3501-36245",
  whatsappHref: "https://wa.me/62895350136245",
  linkedinDisplay: "linkedin.com/in/iamsutrisno",
  linkedinHref: "https://www.linkedin.com/in/iamsutrisno/",
  websiteDisplay: "kalzstudio.com",
  websiteHref: "https://kalzstudio.com",
  pdfPath: "/Sutrisno-CV.pdf",
  profile:
    "IT Specialist with 5+ years of hands-on experience independently managing end-to-end IT operations in a manufacturing company, covering Windows Server and Linux Servers, Virtual Machines (VM), FortiGate Firewall and VPN, Huawei L2/L3 Switching and Wireless, VLAN segmentation, NAS storage, CCTV, and PABX — alongside IT Service Desk, asset management, and internal application development. Self-driven, resilient problem solver and clear communicator who translates operational needs into reliable IT solutions, flexible for critical maintenance windows and project deployments.",
  experience: [
    {
      company: "PT Daelim Indonesia",
      role: "IT Specialist & General Affairs (GA)",
      period: "Jan 2021 – Present",
      location: "Cikarang, Bekasi",
      bullets: [
        "Independently manage the entire manufacturing IT environment as the sole IT Specialist — covering Windows Server and Linux Servers, NAS storage, Virtual Machines (VM), networking, CCTV, and PABX from design and installation to daily troubleshooting for consistent uptime.",
        "Administer the FortiGate 60F Next-Generation Firewall, including leading the IPsec/IKEv2 VPN migration with FortiClient; configure and maintain Huawei L2/L3 Managed Switches with 802.1Q VLAN segmentation, Huawei Wireless Access Points, and basic SIEM monitoring (Wazuh).",
        "Design and build internal applications to digitize factory workflows, including a multi-user survey web application (Node.js/Express) with Excel dashboard reporting, an offline-first mobile stock-opname app design for ~600-machine asset inventory, and internal E-Form/dashboard utilities.",
        "Operate the daily IT Service Desk for 60+ users covering hardware, software, printers, SMB file-sharing, and OS troubleshooting with rapid response and SLA discipline.",
        "Execute scheduled system backups and disaster-recovery (DR) verification checks to minimize downtime and prevent data loss.",
        "Manage IT asset inventory and lifecycle, vendor coordination (CCTV, telephony, network), and procurement support; write PowerShell scripts to automate recurring maintenance and troubleshooting tasks.",
        "Author and maintain IT Standard Operating Procedures (SOPs), incident reports, and technical documentation while supporting General Affairs (GA) operations alongside the core IT role.",
        "Research emerging infrastructure and security technologies to continuously recommend performance, reliability, and hardening improvements.",
      ],
    },
    {
      company: "PT Kalz Digital Studio (kalzstudio.com)",
      role: "Founder, Digital Agency & IT Services",
      period: "Mar 2026 – Present",
      location: "Cikarang, Bekasi",
      bullets: [
        "Founded and operate a registered digital agency (PT Perorangan with active NIB) delivering website development, SEO, Google Business Profile optimization, branding, and IT infrastructure services (CCTV, Server, PABX, and Networking) for business clients.",
        "Own the complete delivery lifecycle — client proposals, contracts, technical execution, documentation, and Cloudflare hosting/performance optimization (achieving 99–100 scores on Google PageSpeed Insights).",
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
      category: "Servers & OS",
      items: "Windows Server, Linux, Virtual Machines (VM), NAS Storage",
    },
    {
      category: "Networking",
      items:
        "TCP/IP, VLAN (802.1Q), DNS, DHCP, VPN (IPsec/IKEv2), FortiGate 60F, Huawei L2/L3 Managed Switches & Access Points, MikroTik",
    },
    {
      category: "Security",
      items:
        "Patch Management, User Access Control, Firewall & Network Security, Backup & Disaster Recovery, Endpoint Security, Basic SIEM (Wazuh)",
    },
    {
      category: "Infrastructure",
      items: "CCTV (DVR/NVR), PABX Telephony, Digital Signage, Hardware & Peripherals",
    },
    {
      category: "Scripting & Development",
      items:
        "PowerShell, JavaScript / Node.js, TypeScript, Next.js, Laravel, SQL, HTML, CSS, Git, WordPress, AI-Assisted Development",
    },
    {
      category: "IT Management",
      items:
        "IT Service Desk (60+ Users), SLA Management, Asset Inventory (~600 Machines), Procurement Support, Vendor Management, Technical Documentation",
    },
    {
      category: "Creative & Media",
      items: "Adobe Lightroom, Figma, Adobe Premiere Pro, Photography & Videography",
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
    "Problem Solving: Independently diagnoses and resolves issues across servers, networks, and endpoints.",
    "Communication: Translates technical issues clearly for end users, external vendors, and management.",
    "Work Ethic: Independent, resilient, adaptable, and strongly customer-service oriented.",
  ],
  interests: ["Photography", "Horse Riding"],
};
