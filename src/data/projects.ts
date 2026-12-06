import type { LocalizedText } from "./profile";

export type ProjectCategory = "software" | "infrastructure" | "venture";
export type DiagramType =
  | "eform"
  | "coupon"
  | "upcycling"
  | "inventory"
  | "network"
  | "kalz"
  | "photobooth"
  | "clientWeb";

export interface ProjectScreenshot {
  src: string;
  label: LocalizedText;
  caption: LocalizedText;
  urlBar: string;
  kind: "live" | "interface";
  fit?: "cover" | "contain";
}

export interface ImpactMetric {
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ArchitectureLayer {
  layer: string;
  tech: string;
  detail: LocalizedText;
}

export interface CaseStudy {
  index: string;
  slug: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  diagramType: DiagramType;
  title: LocalizedText;
  subtitle: LocalizedText;
  oneLiner: LocalizedText;
  highlightTag: LocalizedText;
  role: LocalizedText;
  scope: LocalizedText;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  stack: string[];
  problem: {
    headline: LocalizedText;
    narrative: LocalizedText;
    painPoints: LocalizedText[];
  };
  task: {
    headline: LocalizedText;
    narrative: LocalizedText;
    goals: LocalizedText[];
  };
  solution: {
    headline: LocalizedText;
    narrative: LocalizedText;
    keyDecisions: LocalizedText[];
  };
  benefits: {
    headline: LocalizedText;
    narrative: LocalizedText;
    metrics: ImpactMetric[];
    outcomes: LocalizedText[];
  };
  architecture: ArchitectureLayer[];
}

export const PROJECTS: CaseStudy[] = [
  {
    index: "01",
    slug: "digital-coupon-system",
    year: "2026",
    category: "software",
    categoryLabel: {
      id: "Sistem Internal",
      en: "Internal System",
    },
    diagramType: "coupon",
    title: {
      id: "Sistem Kupon Makan Digital RFID (Kiosk Tap Mandiri)",
      en: "RFID Digital Meal Coupon Kiosk",
    },
    subtitle: {
      id: "Digitalisasi kupon makan kantin dengan tap ID Card RFID, validasi sesi real-time, dan optimasi PO katering berbasis data aktual",
      en: "Self-service RFID ID card meal tap kiosk with live session validation and data-driven catering PO control",
    },
    oneLiner: {
      id: "Mengganti kupon kertas HVS dan patokan PO katering tetap menjadi kiosk tap RFID mandiri — memangkas pemborosan PO ~14% dan menghemat sekitar IDR 87.400.000 per tahun.",
      en: "Replaced cut paper meal slips and flat daily catering POs with a self-service RFID tap kiosk — cutting PO waste by ~14% and saving ~IDR 87,400,000 per year.",
    },
    highlightTag: {
      id: "Hemat ~IDR 87.400.000/thn · 100% Running",
      en: "~IDR 87,400,000/yr Saved · 100% Running",
    },
    role: {
      id: "System Architect & Full-Stack Engineer",
      en: "System Architect & Full-Stack Engineer",
    },
    scope: {
      id: "Kiosk Tap RFID, Validasi Jam Sesi, Rekap Otomatis, Analisis PO Katering",
      en: "RFID Tap Kiosk, Session-Window Validation, Auto Recap, Catering PO Analytics",
    },
    screenshots: [
      {
        src: "/screenshots/coupon-after-kiosk.jpg",
        label: { id: "Sesudah · Kiosk Tap RFID", en: "After · RFID Tap Kiosk" },
        caption: {
          id: "Unit Kiosk Tap RFID Mandiri yang berdiri di kantin pabrik — monitor vertikal + pembaca ID Card RFID + box rakitan Carpenter internal.",
          en: "Self-service RFID tap kiosk running live in the factory canteen — vertical display, RFID card reader, and custom in-house carpenter housing.",
        },
        urlBar: "intranet/kupon-rfid/kiosk",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/coupon-before-paper.jpg",
        label: { id: "Sebelum · Kupon Kertas HVS", en: "Before · Cut Paper Coupon" },
        caption: {
          id: "Kupon makan kertas HVS lama yang anonim, mudah dioper, dan harus dipotong serta dihitung manual setiap bulan.",
          en: "Legacy cut HVS paper meal slip that was anonymous, easily passed around, and counted manually each month.",
        },
        urlBar: "before/paper-coupon",
        kind: "live",
        fit: "contain",
      },
    ],
    stack: [
      "Web App (Intranet)",
      "USB RFID Reader",
      "Session-Window Validation",
      "PostgreSQL / SQL",
      "Automated Dept Recap",
      "Internal Linux Server",
    ],
    problem: {
      headline: {
        id: "PO katering dipatok tanpa data kehadiran riil, kupon kertas mudah dioper, dan rekap sobekan menyita waktu admin.",
        en: "Catering POs ran blind without real attendance data, paper slips changed hands freely, and stub-counting burned admin hours.",
      },
      narrative: {
        id: "Di ruang makan khusus, PO katering Sesi 1 sebelumnya selalu dipatok pada angka tetap setiap hari tanpa data kehadiran aktual. Setiap bulan admin harus mencetak dan memotong ratusan lembar kertas HVS menjadi kupon, lalu tim Personalia dan PIC kantin menghitung manual tumpukan sobekan kertas untuk mencocokkan tagihan vendor.",
        en: "In the special dining room, Session 1 catering orders were placed at a fixed daily quota with no actual attendance baseline. Every month, admins printed and cut hundreds of paper vouchers, while HR and canteen staff manually counted torn paper stubs to verify vendor billing.",
      },
      painPoints: [
        {
          id: "PO katering harian dipatok tetap tanpa basis data konsumsi aktual sehingga rutin terjadi kelebihan porsi.",
          en: "Daily catering POs stayed fixed without an actual attendance baseline, creating recurring over-ordering.",
        },
        {
          id: "Kupon kertas bersifat anonim dan mudah dioper ke orang lain saat pemiliknya tidak makan.",
          en: "Anonymous paper vouchers were easily passed to others whenever the assigned employee skipped a meal.",
        },
        {
          id: "Proses cetak, potong, distribusi, dan hitung manual sobekan kupon menghabiskan ~20 jam kerja admin setiap bulan.",
          en: "Printing, cutting, distributing, and counting paper stubs burned ~20 hours of cross-department admin time every month.",
        },
      ],
    },
    task: {
      headline: {
        id: "Mengukur konsumsi makan secara akurat per ID Card, menghilangkan kupon kertas, dan memangkas pemborosan PO tanpa membuat karyawan kekurangan makanan.",
        en: "Measure actual meal attendance per personal ID card, eliminate paper vouchers, and trim PO waste without ever running short of meals.",
      },
      narrative: {
        id: "Targetnya membangun mekanisme tap mandiri yang cepat dipakai di jam makan siang, tidak menambah antrean, terikat langsung ke ID Card karyawan, serta menghasilkan data kehadiran akurat sebagai dasar revisi PO — lalu menyiapkan ekspansi ke ruang makan reguler (400+ karyawan).",
        en: "The goal was a fast self-service tap flow during lunch rushes that avoided queues, bound meal rights to each personal ID card, produced indisputable daily headcount data to right-size vendor POs, and scaled cleanly to the 400+ employee regular dining hall in Phase 2.",
      },
      goals: [
        {
          id: "Terapkan aturan ketat 1 tap/sesi per ID Card pribadi dengan validasi jam sesi otomatis.",
          en: "Enforce strict 1-tap-per-session rules tied to personal RFID ID cards with automatic session-window checks.",
        },
        {
          id: "Kumpulkan data tap aktual sebagai dasar objektif menurunkan kuota PO sambil tetap menjaga buffer aman di atas angka puncak.",
          en: "Collect live tap data to objectively right-size daily POs while keeping a comfortable safety buffer above peak demand.",
        },
        {
          id: "Sediakan rekap otomatis per departemen & sesi untuk menggantikan proses hitung kertas bulanan.",
          en: "Deliver automated per-department and per-session recaps to replace manual paper counting.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Kiosk tap mandiri pakai ID Card RFID pribadi — 1 tap per sesi, nol kertas, dan penyesuaian PO berbasis data aktual.",
        en: "Self-service RFID ID card tapping — 1 tap per session, zero paper, and PO sizing backed by live tap data.",
      },
      narrative: {
        id: "Saya membangun sistem Kiosk Tap RFID Mandiri yang berjalan di server intranet internal. Karyawan cukup menempelkan ID Card RFID pribadinya di titik makan; sistem memvalidasi jam sesi dan memastikan kuota hanya berlaku 1 tap/sesi per ID Card. Dari data tap riil periode observasi awal, terlihat selisih signifikan antara kuota PO lama dengan konsumsi puncak harian — menjadi dasar objektif memangkas PO harian ~14% sambil tetap menyisakan buffer aman di atas angka puncak.",
        en: "I built a self-service RFID tap kiosk hosted on our internal Linux server. Employees tap their personal RFID ID card at the dining entrance; the system validates the active meal window and enforces a strict 1-tap-per-session lock per card. Live observation data revealed a clear gap between legacy fixed orders and peak actual attendance — giving management hard evidence to trim daily POs by ~14% while preserving a safe buffer above peak demand.",
      },
      keyDecisions: [
        {
          id: "Validasi jam sesi otomatis dan kunci 1 tap/sesi yang melekat langsung ke ID Card pribadi untuk menutup celah oper kupon liar.",
          en: "Automatic session-time validation and 1-tap/session binding to each personal RFID ID card to eliminate unauthorized voucher hand-offs.",
        },
        {
          id: "Penyesuaian PO harian (~14% lebih ramping) berbasis data tap aktual sambil menjaga buffer aman di atas konsumsi puncak.",
          en: "Data-backed daily PO reduction (~14% leaner) based on live tap logs while preserving a safety buffer above peak demand.",
        },
        {
          id: "Rekapitulasi otomatis per divisi dan per sesi langsung siap untuk verifikasi tagihan katering tanpa kertas.",
          en: "Automated per-department and per-session summaries ready for instant vendor invoice checks with zero paper stubs.",
        },
        {
          id: "Roadmap Fase 2 disiapkan untuk ruang makan reguler (400+ karyawan) guna memetakan pola konsumsi harian dan optimasi lanjutan.",
          en: "Phase 2 roadmap designed for the regular dining hall (400+ employees) to map daily consumption patterns and unlock further savings.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Terbukti menghemat ~IDR 87.400.000/tahun pada Fase 1, dengan potensi tambahan > IDR 100.000.000/tahun di Fase 2.",
        en: "Proven ~IDR 87,400,000/year savings in Phase 1, with > IDR 100,000,000/year additional upside in Phase 2.",
      },
      narrative: {
        id: "Sistem berjalan 100% stabil di operasional harian. Gabungan efisiensi PO katering, eliminasi kertas & tinta kupon, serta penghematan ~20 jam/bulan waktu admin menghasilkan total dampak terukur sekitar IDR 87.400.000 per tahun hanya dari Fase 1.",
        en: "Running 100% live in daily plant operations. Combined savings from right-sized catering POs, eliminated paper/ink printing, and ~20 hours/month of reclaimed admin time deliver ~IDR 87,400,000 in verified annual value from Phase 1 alone.",
      },
      metrics: [
        {
          value: "~IDR 87,400,000",
          label: { id: "Penghematan / Tahun", en: "Annual Savings" },
          detail: {
            id: "Gabungan efisiensi PO katering, eliminasi kertas/tinta, dan penghematan ~20 jam/bln waktu admin.",
            en: "Combined catering PO optimization, paper/ink elimination, and ~20 hrs/mo reclaimed admin time.",
          },
        },
        {
          value: "~14% PO Cut",
          label: { id: "Optimasi PO Harian", en: "Daily PO Right-Sizing" },
          detail: {
            id: "Penyesuaian kuota harian berbasis data tap aktual sambil menjaga buffer aman di atas peak.",
            en: "Data-backed daily quota reduction while keeping a safety buffer above peak attendance.",
          },
        },
        {
          value: "> IDR 100,000,000",
          label: { id: "Potensi Fase 2 / Thn", en: "Phase 2 Annual Upside" },
          detail: {
            id: "Proyeksi ekspansi ke ruang makan reguler (400+ karyawan & eliminasi ribuan kupon kertas/bln).",
            en: "Projected rollout to the regular dining hall (400+ staff & thousands of monthly paper slips).",
          },
        },
      ],
      outcomes: [
        {
          id: "Penghematan langsung bulanan dari pemangkasan ~14% porsi PO berlebih tanpa pernah kekurangan makanan.",
          en: "Direct recurring monthly cash savings from trimming ~14% excess daily catering orders with zero meal shortages.",
        },
        {
          id: "Menghilangkan cetak & potong ribuan kupon kertas setiap bulan di ruang makan khusus.",
          en: "Eliminated printing and cutting thousands of paper vouchers every month in the special dining room.",
        },
        {
          id: "Menghemat ~20 jam kerja/bulan lintas tim Personalia, admin departemen, dan PIC kantin.",
          en: "Reclaimed ~20 work hours/month across HR, department admins, and canteen coordinators.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Self-Service RFID Kiosk",
        tech: "USB RFID Reader + Audio Feedback",
        detail: {
          id: "Terminal tap mandiri membaca UID ID Card karyawan dalam hitungan milidetik dengan umpan balik suara jelas.",
          en: "Self-service terminal reads employee RFID UIDs in milliseconds with instant audio confirmation.",
        },
      },
      {
        layer: "02 · Session & Anti-Duplicate Engine",
        tech: "Time-Window Rules + 1-Tap Lock",
        detail: {
          id: "Memvalidasi jam sesi makan aktif dan mengunci transaksi agar 1 kartu hanya bisa tap 1 kali per sesi.",
          en: "Enforces active session schedules and locks each card to strictly one meal tap per session.",
        },
      },
      {
        layer: "03 · Automated Catering Ledger",
        tech: "Intranet DB + Dept/Session Export",
        detail: {
          id: "Menyusun rekap otomatis per departemen dan tren harian untuk dasar penentuan PO katering.",
          en: "Compiles per-department summaries and daily attendance curves for accurate vendor PO planning.",
        },
      },
    ],
  },
  {
    index: "02",
    slug: "e-form-workflow",
    year: "2026",
    category: "software",
    categoryLabel: {
      id: "Sistem Internal",
      en: "Internal System",
    },
    diagramType: "eform",
    title: {
      id: "Standardisasi Formulir Persetujuan & Sentralisasi Arsip",
      en: "Approval Form Builder & Centralized Archive",
    },
    subtitle: {
      id: "Aplikasi web Dual-Panel untuk 18+ formulir resmi, hitung pajak otomatis, lampiran terpusat, dan cetak A4 siap tanda tangan basah",
      en: "Dual-panel web builder standardizing 18+ official forms with auto tax math, centralized attachments, and crisp A4 printing",
    },
    oneLiner: {
      id: "Menyeragamkan 18+ form (Approval, Kas Bon, PO, Surat Jalan, Lembur, Perbaikan GA) dengan preview A4 live, kalkulasi PPN 11%/PPh 23 otomatis, dan cari arsip audit < 10 detik.",
      en: "Standardized 18+ factory forms (Approval, Petty Cash, PO, Delivery Note, Overtime, GA Repair) with live A4 preview, auto PPN 11%/PPh 23 math, and < 10s audit search.",
    },
    highlightTag: {
      id: "18+ Template · Audit < 10 Detik · Trial 90%",
      en: "18+ Templates · < 10s Audit · 90% Trial",
    },
    role: {
      id: "System Architect & Full-Stack Developer",
      en: "System Architect & Full-Stack Developer",
    },
    scope: {
      id: "Dual-Panel Builder, Auto PPN 11%/PPh 23 & Terbilang, Arsip Lampiran, Cetak A4",
      en: "Dual-Panel Builder, Auto PPN 11%/PPh 23 & Words, Attachment Vault, A4 Print",
    },
    screenshots: [
      {
        src: "/screenshots/eform-after-builder.png",
        label: { id: "Sesudah · Dual-Panel Builder", en: "After · Dual-Panel Builder" },
        caption: {
          id: "Aplikasi Web Approval Form Builder: input terstruktur di kiri, preview cetak A4 presisi di kanan, log pengajuan, dan 1-klik Cetak / PDF.",
          en: "Live Dual-Panel Approval Form Builder: structured inputs on the left, exact A4 print layout on the right, submission logs, and 1-click Print / PDF.",
        },
        urlBar: "intranet/approval-form/builder",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/eform-before-excel.png",
        label: { id: "Sebelum · Cetak Excel Manual", en: "Before · Manual Excel Print" },
        caption: {
          id: "Formulir persetujuan lama di Excel yang rentan salah margin/skala cetak, rumus pajak tertimpa, dan lampiran tersimpan terpisah.",
          en: "Legacy Excel approval template prone to broken print scaling, overwritten tax formulas, and disconnected quotation attachments.",
        },
        urlBar: "before/excel-approval-form",
        kind: "live",
        fit: "contain",
      },
    ],
    stack: [
      "Next.js / React",
      "TypeScript",
      "Dual-Panel A4 Engine",
      "Auto PPN 11% & PPh 23",
      "Central Attachment DB",
      "Audit Submission Log",
    ],
    problem: {
      headline: {
        id: "Format Excel/Word beda-beda, tabel sering terpotong saat print, rumus pajak tertimpa, dan lampiran tercecer.",
        en: "Inconsistent Excel/Word layouts, clipped printouts, overwritten tax formulas, and scattered quotation attachments.",
      },
      narrative: {
        id: "Setiap departemen sebelumnya membuat formulir persetujuan secara manual di Excel atau Word. Layout sering berubah, tabel terpotong lintas halaman saat cetak A4, rumus total dan PPN/PPh rawan tertimpa, nomor dokumen sering ganda/loncat, dan lampiran quotation atau invoice disimpan terpisah di komputer masing-masing.",
        en: "Departments previously drafted approval forms manually in Excel and Word. Layouts drifted, tables clipped across printed A4 pages, overwritten spreadsheet formulas caused subtotal/tax errors, manual numbering produced duplicates or gaps, and supporting quotations/invoices sat scattered across personal folders.",
      },
      painPoints: [
        {
          id: "Format form manual di Excel/Word tidak seragam dan margin tabel sering terpotong saat dicetak ke kertas A4.",
          en: "Manual Excel/Word forms varied across staff and regularly broke margins when printed to A4.",
        },
        {
          id: "Rumus Excel mudah tertimpa sehingga memicu salah hitung total anggaran, PPN 11%, maupun PPh 23.",
          en: "Overwritten Excel formulas caused miscalculated subtotals, PPN 11%, and PPh 23 withholding amounts.",
        },
        {
          id: "Penomoran manual rawan ganda/loncat, dan lampiran quotation/invoice sulit dicari saat audit.",
          en: "Manual document numbering caused duplicates/gaps, while scattered attachments slowed down audits.",
        },
      ],
    },
    task: {
      headline: {
        id: "Menyeragamkan 18+ formulir resmi, mengunci perhitungan pajak, dan memusatkan arsip — tanpa memaksa perubahan tanda tangan basah di Fase 1.",
        en: "Standardize 18+ official forms, lock tax calculations, and centralize attachments — while preserving wet-signature A4 SOPs in Phase 1.",
      },
      narrative: {
        id: "Saya ditugaskan merancang aplikasi internal bersama tim GA yang bisa langsung dipakai sehari-hari tanpa mengganggu prosedur persetujuan direksi yang masih mewajibkan cetakan A4 bertanda tangan basah, sambil membangun fondasi log & arsip digital menuju Fase 2 paperless.",
        en: "Working alongside GA, I needed to ship an intranet tool staff could adopt immediately without breaking management's existing A4 wet-signature SOPs — while building a centralized archive and audit log ready for Phase 2 paperless approvals.",
      },
      goals: [
        {
          id: "Satukan 18+ template resmi (Approval, Kas Bon, PO, Surat Jalan, Lembur, Perbaikan GA, dll) dalam satu format cetak A4 presisi.",
          en: "Unify 18+ official templates (Approval, Petty Cash, PO, Delivery Note, Overtime, GA Repair, etc.) into crisp A4 layouts.",
        },
        {
          id: "Otomatiskan hitung subtotal, PPN 11%, PPh 23, terbilang, dan penomoran dokumen agar 0% salah rumus.",
          en: "Automate subtotals, PPN 11%, PPh 23, spelled-out totals (terbilang), and numbering for 0% math errors.",
        },
        {
          id: "Simpan lampiran quotation/invoice bersama record form di database agar pencarian dokumen audit selesai dalam < 10 detik.",
          en: "Store quotations and invoices alongside each form record so audit lookups take under 10 seconds.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Web Approval Form Builder Dual-Panel: input kiri, preview A4 kanan, hitung pajak otomatis, dan lampiran menyatu di database.",
        en: "A dual-panel web builder: structured input on the left, crisp A4 preview on the right, locked tax math, and unified attachment storage.",
      },
      narrative: {
        id: "Bersama tim GA, saya membangun Web Approval Form Builder yang menampung 18+ template resmi (Approval, Kas Bon, PO, Surat Jalan, Lembur, Perbaikan GA, dll). Pengguna mengisi data di panel kiri sambil melihat pratinjau cetak A4 persis aslinya di panel kanan — satu klik langsung tercetak rapi. Pada Fase 1 (sedang trial di GA & IT, progres 90%), dokumen tetap dicetak untuk tanda tangan basah agar adopsi lapangan mulus, sembari menyiapkan Fase 2 menuju alur paperless penuh.",
        en: "Working alongside GA, I built a Dual-Panel Approval Form Builder housing 18+ standardized templates (Approval, Petty Cash, PO, Delivery Note, Overtime, GA Repair, and more). Staff fill structured fields on the left while watching an exact live A4 preview on the right — ready for crisp 1-click printing. Phase 1 (90% complete, live trial in GA & IT) deliberately keeps printed A4 with wet signatures to match existing plant sign-off rules, paving a smooth path to full paperless approval in Phase 2.",
      },
      keyDecisions: [
        {
          id: "18+ template resmi terstandar (Approval, Kas Bon, PO, Surat Jalan, Lembur, Perbaikan GA, dll) dalam satu aplikasi intranet.",
          en: "18+ standardized official templates (Approval, Kas Bon, PO, Surat Jalan, Overtime, GA Repair, etc.) inside one intranet app.",
        },
        {
          id: "Desain Dual-Panel (input di kiri, live preview A4 di kanan) memastikan hasil print selalu presisi 1 klik tanpa atur ulang margin.",
          en: "Dual-panel UX (form inputs left, live A4 layout right) guaranteeing 1-click print fidelity with zero margin wrestling.",
        },
        {
          id: "Kalkulasi otomatis subtotal, PPN 11%, PPh 23, dan teks terbilang untuk menekan salah hitung anggaran dan pajak hingga 0%.",
          en: "Locked automatic calculation for subtotals, PPN 11%, PPh 23, and spelled-out words (terbilang) eliminating tax/total math mistakes.",
        },
        {
          id: "Lampiran quotation/invoice tersimpan langsung bersama record form di database — pencarian dokumen audit selesai dalam < 10 detik.",
          en: "Quotation and invoice attachments stored right alongside each form record in the database for sub-10-second audit lookups.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "0% salah hitung pajak/total, format cetak selalu seragam, dan arsip audit ketemu dalam hitungan detik.",
        en: "Zero tax/total formula errors, uniform print layouts, and audit documents retrieved in under 10 seconds.",
      },
      narrative: {
        id: "Saat ini sistem berada pada tahap Trial di divisi GA & IT (progres 90%). Manfaat kualitatif langsung terasa dari hilangnya revisi berulang akibat salah rumus atau format berantakan; perhitungan efisiensi nominal Rupiah sengaja ditunda hingga rollout penuh ke seluruh departemen agar berbasis data pemakaian riil.",
        en: "Currently running in live trial across GA & IT (90% completion). Qualitative gains showed up immediately through zero formula rework and clean printouts; monetary savings quantification is intentionally deferred until plant-wide rollout yields real usage data.",
      },
      metrics: [
        {
          value: "18+ Form",
          label: { id: "Template Resmi", en: "Standard Templates" },
          detail: {
            id: "Approval, Kas Bon, PO, Surat Jalan, Lembur, Perbaikan GA, dan formulir operasional lainnya.",
            en: "Approval, Petty Cash, PO, Delivery Note, Overtime, GA Repair, and core plant forms.",
          },
        },
        {
          value: "< 10 Detik",
          label: { id: "Pencarian Audit", en: "Audit Retrieval" },
          detail: {
            id: "Form, log pengajuan, dan lampiran quotation/invoice tersimpan terpusat dalam satu database.",
            en: "Forms, submission logs, and quotation/invoice files indexed together in one database.",
          },
        },
        {
          value: "0% Salah Rumus",
          label: { id: "Pajak & Total Otomatis", en: "Auto Tax & Totals" },
          detail: {
            id: "Subtotal, PPN 11%, PPh 23, dan terbilang dihitung otomatis tanpa risiko rumus tertimpa.",
            en: "Subtotals, PPN 11%, PPh 23, and terbilang computed automatically without formula drift.",
          },
        },
      ],
      outcomes: [
        {
          id: "Penomoran otomatis dan log pengajuan mencegah nomor dokumen ganda maupun loncat.",
          en: "Auto-numbering and submission logs eliminate duplicate or skipped form numbers.",
        },
        {
          id: "Strategi bertahap (Fase 1 tetap cetak A4 + tanda tangan basah → Fase 2 paperless) mempercepat adopsi tanpa gesekan prosedur.",
          en: "Phased rollout (Phase 1 A4 print + wet signature → Phase 2 paperless) ensures smooth adoption without disrupting plant SOPs.",
        },
        {
          id: "Tim GA & IT tidak perlu lagi memburu lampiran quotation di folder terpisah saat pemeriksaan internal.",
          en: "GA & IT teams no longer chase quotation attachments across disconnected folders during internal reviews.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Dual-Panel Template Engine",
        tech: "React + Live A4 Print Renderer",
        detail: {
          id: "Menyinkronkan form input kiri dengan dokumen A4 kanan secara real-time agar hasil cetak konsisten.",
          en: "Syncs left-side form fields with an exact A4 print layout on the right for consistent hardcopies.",
        },
      },
      {
        layer: "02 · Tax & Numbering Core",
        tech: "Auto Subtotal / PPN 11% / PPh 23 / Terbilang",
        detail: {
          id: "Mengunci logika perhitungan pajak, pembulatan, konversi terbilang, dan penomoran dokumen otomatis.",
          en: "Locks tax calculations, rounding, spelled-out currency conversion, and sequential document numbering.",
        },
      },
      {
        layer: "03 · Centralized Archive Vault",
        tech: "Relational DB + Attachment Storage",
        detail: {
          id: "Menyimpan riwayat form beserta lampiran quotation/invoice agar siap dicari dalam < 10 detik saat audit.",
          en: "Persists submission logs alongside attached quotations/invoices for sub-10-second audit lookup.",
        },
      },
    ],
  },
  {
    index: "03",
    slug: "inventory-asset-system",
    year: "2025",
    category: "software",
    categoryLabel: {
      id: "Aset & Kepatuhan",
      en: "Assets & Compliance",
    },
    diagramType: "inventory",
    title: {
      id: "Daelim EAM & Aplikasi Mobile Stock Opname Android",
      en: "Daelim EAM & Android Mobile Stock Opname",
    },
    subtitle: {
      id: "Integrasi data ~600 aset mesin lintas Exim, Accounting & Maintenance untuk kepatuhan Kawasan Berikat + aplikasi Android SO lapangan",
      en: "Unifying ~600 factory machine records across Exim, Accounting & Maintenance for Bonded Zone compliance plus an Android field Stock Opname app",
    },
    oneLiner: {
      id: "Menyatukan data aset 3 departemen (Exim, Accounting, Maintenance) ke satu database EAM + aplikasi Android tim 3 orang untuk foto fisik mesin langsung di lantai produksi.",
      en: "Unified machine asset records across Exim, Accounting, and Maintenance into one EAM database plus a 3-person Android app capturing live machine photos on the shop floor.",
    },
    highlightTag: {
      id: "Integrasi 3 Dept · Kawasan Berikat · 85% Dev",
      en: "3-Dept Sync · Bonded Zone · 85% In Dev",
    },
    role: {
      id: "Full-Stack Systems Engineer (IT & Dept PICs)",
      en: "Full-Stack Systems Engineer (IT & Dept PICs)",
    },
    scope: {
      id: "Web EAM (Exim/Acc/MTC), Dokumen BC & Depresiasi, QR Tagging, Android Mobile SO",
      en: "Web EAM (Exim/Acc/MTC), BC Docs & Depreciation, QR Tagging, Android Mobile SO",
    },
    screenshots: [
      {
        src: "/screenshots/eam-after-dashboard.png",
        label: { id: "Sesudah · Daelim EAM Live", en: "After · Daelim EAM Live" },
        caption: {
          id: "Dashboard Daelim EAM terpadu: 1.302 aset terdaftar (594 mesin, furnitur, perangkat IT), work order, log penyusutan, dan audit trail dalam satu sistem.",
          en: "Live Daelim EAM dashboard unifying 1,302 assets (594 machines, furniture, IT hardware), work orders, depreciation logs, and audit trails.",
        },
        urlBar: "intranet/eam/dashboard",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/eam-before-excel.png",
        label: { id: "Sebelum · Daftar Mesin Excel", en: "Before · Siloed Excel List" },
        caption: {
          id: "Pencatatan daftar mesin lama berbasis file Excel terpisah antar departemen yang rawan tidak sinkron saat audit Kawasan Berikat.",
          en: "Legacy static equipment spreadsheet tracked separately per department, drifting out of sync ahead of Bonded Zone audits.",
        },
        urlBar: "before/equipment-excel",
        kind: "live",
        fit: "contain",
      },
    ],
    stack: [
      "Web EAM",
      "Android Mobile SO App",
      "QR Code Tagging",
      "BC Customs Docs",
      "Work Order & Audit Trail",
      "Relational DB",
    ],
    problem: {
      headline: {
        id: "Data aset terpisah di 3 Excel departemen — rawan tidak sinkron dan berisiko sanksi audit Kawasan Berikat.",
        en: "Asset records lived in three separate departmental spreadsheets — drifting out of sync and creating Bonded Zone customs audit risk.",
      },
      narrative: {
        id: "Exim (dokumen BC), Accounting (invoice & depresiasi), dan Maintenance (fisik ~600 mesin) sebelumnya mencatat aset di file Excel masing-masing. Mesin baru, mutasi lokasi, perbaikan, atau scrap kerap tidak ter-update lintas divisi — berbahaya bagi status Kawasan Berikat saat audit Bea Cukai — sementara Stock Opname akhir tahun memakan waktu lama karena input ulang dari bundel kertas ke Excel.",
        en: "Exim (BC customs documents), Accounting (invoices and depreciation), and Maintenance (physical ~600 plant machines) each maintained siloed Excel files. New units, line moves, repairs, or scrap rarely synced across teams — exposing a Bonded Zone facility to Customs audit penalties — while annual Stock Opname dragged on due to paper clipboards and manual re-typing.",
      },
      painPoints: [
        {
          id: "Exim, Accounting, dan Maintenance menyimpan daftar aset di spreadsheet masing-masing dengan penamaan yang sering berbeda.",
          en: "Exim, Accounting, and Maintenance maintained separate spreadsheets with mismatched naming and counts.",
        },
        {
          id: "Sebagai Kawasan Berikat, selisih fisik mesin vs dokumen BC berisiko sanksi denda saat pemeriksaan Bea Cukai.",
          en: "As a Bonded Zone facility, physical-vs-BC discrepancies carry real penalty risks during Customs audits.",
        },
        {
          id: "Stock Opname akhir tahun lambat karena tim lapangan membawa bundel kertas lalu mengetik ulang ratusan baris ke Excel.",
          en: "Year-end Stock Opname was slow and error-prone due to paper sheets and manual spreadsheet re-entry.",
        },
      ],
    },
    task: {
      headline: {
        id: "Menyatukan satu sumber kebenaran aset untuk 3 departemen sekaligus mendigitalisasi Stock Opname langsung di lantai produksi.",
        en: "Establish one authoritative asset database across 3 departments and digitize physical Stock Opname right on the shop floor.",
      },
      narrative: {
        id: "Bersama PIC dari Exim, Accounting, dan Maintenance, target utamanya menjembatani tiga sudut pandang data yang berbeda (kepabeanan, keuangan, dan teknis lapangan) ke satu sistem EAM, serta melengkapinya dengan aplikasi Android agar tim SO 3 orang bisa memotret fisik mesin dan mencocokkan nama aset langsung di tempat.",
        en: "Working with PICs from Exim, Accounting, and Maintenance, the goal was to reconcile three distinct departmental views (customs, finance, and floor engineering) into one EAM database and equip a 3-person field team with an Android app for live photo capture and asset-name matching.",
      },
      goals: [
        {
          id: "Satukan kode BC, nomor invoice, depresiasi, work order, riwayat servis, dokumen pendukung, dan QR Code per aset dalam satu database.",
          en: "Combine BC codes, invoices, depreciation, work orders, repair logs, document uploads, and QR tags per asset.",
        },
        {
          id: "Hilangkan ketik ulang Stock Opname dari kertas ke Excel lewat aplikasi Android langsung di lantai produksi.",
          en: "Eliminate paper-to-Excel Stock Opname re-entry via an Android app built for the shop floor.",
        },
        {
          id: "Jaga kesiapan audit Bea Cukai Kawasan Berikat dengan audit trail dan bukti foto fisik setiap mesin.",
          en: "Maintain Bonded Zone Customs audit readiness with full audit trails and archived physical machine photos.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Satu Web EAM lintas 3 departemen ditambah aplikasi Android Stock Opname yang dipakai langsung tim 3 orang di lantai produksi.",
        en: "One cross-department Web EAM paired with an Android Stock Opname app used directly on the production floor by a 3-person team.",
      },
      narrative: {
        id: "Bersama PIC dari Exim, Accounting, dan Maintenance, saya membangun Daelim EAM (progres 85% pengembangan) sebagai satu sumber data aset terpadu: kode BC, nomor invoice, nilai depresiasi, work order, riwayat perbaikan, upload dokumen per aset, audit trail, hingga QR Code tagging otomatis. Untuk verifikasi lapangan, kami melengkapinya dengan aplikasi Android Mobile SO yang dipakai langsung oleh tim 3 orang berkeliling lantai produksi — mencocokkan penamaan Maintenance vs Accounting sekaligus memotret kondisi fisik mesin langsung ke sistem.",
        en: "Collaborating with PICs from Exim, Accounting, and Maintenance, I am building Daelim EAM (85% complete) as one authoritative asset database holding BC codes, invoice numbers, depreciation, work orders, repair logs, per-asset document uploads, audit trails, and automatic QR code generation. For shop-floor audits, I paired it with an Android Mobile Stock Opname app run by a 3-person field team walking the production floor to reconcile Maintenance vs. Accounting asset names and capture live physical machine photos straight into the database.",
      },
      keyDecisions: [
        {
          id: "Satu database EAM terpadu menghubungkan perspektif Exim (dokumen BC), Accounting (invoice & depresiasi), dan Maintenance (fisik & work order).",
          en: "Single unified EAM schema bridging Exim (BC filings), Accounting (invoices/depreciation), and Maintenance (physical state & work orders).",
        },
        {
          id: "Upload dokumen pendukung per aset dan generate QR Code tagging otomatis untuk identitas unik tiap mesin.",
          en: "Per-asset document attachment storage and automated QR code tagging giving every machine a verified physical ID.",
        },
        {
          id: "Aplikasi Mobile SO Android dipakai tim 3 orang langsung di lantai produksi untuk input lapangan, matching nama Maintenance vs Accounting, dan foto fisik mesin.",
          en: "Android Mobile SO app operated by a 3-person field team on the factory floor for live matching and direct physical machine photography.",
        },
        {
          id: "Eliminasi total re-entry manual dari kertas ke Excel sehingga konsolidasi laporan Stock Opname akhir tahun jauh lebih cepat dan akurat.",
          en: "Eliminated paper-to-Excel manual re-entry, drastically accelerating year-end Stock Opname consolidation.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Mitigasi risiko sanksi Bea Cukai, foto fisik mesin langsung terarsip, dan Stock Opname tanpa ketik ulang.",
        en: "Lower Bonded Zone audit exposure, live machine photo evidence archived on site, and zero manual SO re-entry.",
      },
      narrative: {
        id: "Pada uji pelaksanaan Stock Opname lapangan terakhir, tim 3 orang membawa ponsel/tablet langsung keliling line produksi untuk mencocokkan nama mesin dan mengambil foto fisik tanpa lagi menumpuk lembar kertas. Seluruh perubahan tercatat dalam satu audit trail yang menjaga keselarasan Exim, Accounting, dan Maintenance.",
        en: "During the latest floor Stock Opname run, a 3-person team walked production lines with phones/tablets matching machine names and snapping physical photos with zero paper stacks. Every record updates one shared audit trail keeping Exim, Accounting, and Maintenance aligned.",
      },
      metrics: [
        {
          value: "3 Dept → 1 DB",
          label: { id: "Integrasi Lintas Divisi", en: "Cross-Dept Unification" },
          detail: {
            id: "Menyatukan Exim (BC), Accounting (invoice/depresiasi), dan Maintenance (fisik/WO).",
            en: "Unites Exim (BC), Accounting (invoices/depreciation), and Maintenance (physical/WO).",
          },
        },
        {
          value: "Tim 3 Orang",
          label: { id: "Mobile SO Android", en: "Android Field SO" },
          detail: {
            id: "Keliling lantai produksi mencocokkan nama aset & memotret fisik mesin langsung ke sistem.",
            en: "Walks the shop floor matching asset names and saving physical photos directly to the DB.",
          },
        },
        {
          value: "85% Progres",
          label: { id: "Kepatuhan Kawasan Berikat", en: "Bonded Zone Readiness" },
          detail: {
            id: "Mitigasi risiko sanksi audit Bea Cukai melalui sinkronisasi fisik mesin vs dokumen BC.",
            en: "Mitigates Customs audit penalty risks by syncing physical machines against BC records.",
          },
        },
      ],
      outcomes: [
        {
          id: "Menghilangkan pekerjaan input ulang ratusan baris hasil Stock Opname dari kertas ke spreadsheet.",
          en: "Eliminated manual re-typing of hundreds of Stock Opname rows from paper into spreadsheets.",
        },
        {
          id: "Foto fisik mesin dan dokumen pendukung (BC, invoice, riwayat servis) tersimpan rapi per nomor aset.",
          en: "Physical machine photos and supporting docs (BC, invoices, service history) archived neatly per asset.",
        },
        {
          id: "Menjaga kesiapan audit kepabeanan Kawasan Berikat kapan pun pemeriksaan mendadak dilakukan.",
          en: "Maintains continuous Bonded Zone customs audit readiness whenever inspections occur.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Unified 3-Dept Asset Core",
        tech: "Web EAM + BC / Accounting / MTC Schema",
        detail: {
          id: "Relasi satu aset mencakup kode BC kepabeanan, invoice/depresiasi, work order, dan audit trail penuh.",
          en: "Unified asset model combining BC customs codes, accounting invoices/depreciation, work orders, and audit logs.",
        },
      },
      {
        layer: "02 · QR Identity & Document Vault",
        tech: "Auto QR Generator + Per-Asset Uploads",
        detail: {
          id: "Menghasilkan label QR per mesin serta menyimpan lampiran dokumen dan foto histori secara terpusat.",
          en: "Generates per-machine QR labels and centrally stores compliance documents and historical photos.",
        },
      },
      {
        layer: "03 · Android Field Stock Opname",
        tech: "Mobile SO App (Photo + Name Matching)",
        detail: {
          id: "Memungkinkan tim 3 orang memverifikasi fisik mesin, menyamakan nama MTC vs Acc, dan unggah foto di tempat.",
          en: "Enables the 3-person field team to verify physical assets, reconcile MTC vs. Acc naming, and upload photos on site.",
        },
      },
    ],
  },
  {
    index: "04",
    slug: "zero-capex-infra-upcycling",
    year: "2026",
    category: "infrastructure",
    categoryLabel: {
      id: "Infrastruktur & Upcycling",
      en: "Infrastructure & Upcycling",
    },
    diagramType: "upcycling",
    title: {
      id: "Server Mandiri, Kiosk RFID & Alarm CCTV Zero-CAPEX",
      en: "Zero-CAPEX Server, RFID Kiosk & Gate CCTV Alarm",
    },
    subtitle: {
      id: "Pemanfaatan PC/monitor bekas dan sparepart pabrik untuk membangun server intranet 24/7, kiosk kantin, dan alarm gerbang terintegrasi CCTV",
      en: "Upcycling retired PCs, monitors, and factory spare parts into a 24/7 intranet server, canteen kiosk, and CCTV-linked gate alarm",
    },
    oneLiner: {
      id: "Menghindari CAPEX sekitar IDR 30.900.000+ (server, kiosk fabrikasi, dan sistem alarm CCTV komersial) hanya dengan belanja riil IDR 81.000.",
      en: "Avoided ~IDR 30,900,000+ in hardware & security CAPEX (server, fabricated kiosk, and commercial CCTV alarm) with just IDR 81,000 in actual spend.",
    },
    highlightTag: {
      id: "Hemat ~IDR 30.900.000+ · Modal IDR 81.000",
      en: "~IDR 30,900,000+ Saved · IDR 81,000 Spend",
    },
    role: {
      id: "IT Infrastructure & Hardware Lead (with Carpenter & MTC)",
      en: "IT Infrastructure & Hardware Lead (with Carpenter & MTC)",
    },
    scope: {
      id: "Server Intranet Linux, Rakitan Kiosk Kantin, Alarm Gerbang CCTV",
      en: "Linux Intranet Server, In-House RFID Kiosk, CCTV Active Gate Alarm",
    },
    screenshots: [
      {
        src: "/screenshots/upcycle-after-serverdli.jpg",
        label: { id: "Sesudah · Server Linux 24/7", en: "After · 24/7 Linux Server" },
        caption: {
          id: "PC bekas yang dikonfigurasi ulang menjadi server intranet Linux di dalam rak — melayani aplikasi internal 24/7 (CPU ~2%, RAM ~1GB).",
          en: "Retired desktop upcycled into a Linux intranet server inside the rack — serving internal plant apps 24/7 (~2% CPU, ~1GB RAM).",
        },
        urlBar: "intranet/hardware/live",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/upcycle-before-pcs.jpg",
        label: { id: "Sebelum · PC Bekas Pabrik", en: "Before · Salvaged Factory PCs" },
        caption: {
          id: "Unit PC kantor bekas yang dibongkar dan dirakit ulang komponennya untuk membangun server intranet dan mesin kiosk tanpa beli baru.",
          en: "Retired office PCs opened up and salvaged on the workbench to assemble our intranet server and canteen kiosk with zero server CAPEX.",
        },
        urlBar: "before/retired-pcs",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/dls-alarm-active.jpg",
        label: { id: "Alarm Gerbang CCTV · Aktif", en: "CCTV Gate Alarm · Active" },
        caption: {
          id: "Alarm pencegahan aktif terintegrasi CCTV di kanopi gerbang fasilitas — dirakit mandiri dari sparepart pabrik (IDR 0 vs paket komersial).",
          en: "Active deterrence alarm wired to CCTV above the facility gate — built from factory spares at IDR 0 vs. commercial vendor packages.",
        },
        urlBar: "facility/gate-alarm/active",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/dls-alarm-install.jpg",
        label: { id: "Proses Pasang Alarm", en: "Gate Alarm Installation" },
        caption: {
          id: "Pemasangan dan penarikan kabel alarm gerbang secara swakelola bersama tim IT & Maintenance.",
          en: "In-house wiring and mounting of the recycled active gate alarm by IT & Maintenance.",
        },
        urlBar: "facility/gate-alarm/install",
        kind: "live",
        fit: "contain",
      },
    ],
    stack: [
      "Linux Intranet Server",
      "Hardware Upcycling",
      "USB RFID + Speaker",
      "In-House Carpenter Housing",
      "CCTV Active Gate Alarm",
    ],
    problem: {
      headline: {
        id: "Pengadaan server baru, mesin kiosk fabrikasi, dan sistem alarm CCTV vendor menyedot CAPEX besar dan approval panjang.",
        en: "Buying a new server, fabricated kiosk, and commercial vendor CCTV alarm demanded steep CAPEX and slow budget approvals.",
      },
      narrative: {
        id: "Untuk menjalankan aplikasi internal dan memperkuat pencegahan vandalisme di gerbang area fasilitas, jalur pengadaan standar membutuhkan anggaran CAPEX yang besar untuk 1 unit PC server baru, 1 unit kiosk fabrikasi (mini PC + monitor + casing), serta penawaran sistem CCTV active alarm dari vendor sekuriti eksternal.",
        en: "Hosting internal apps and adding active deterrence against gate vandalism via standard procurement required substantial capital outlays for a new server PC, a fabricated kiosk (mini PC + display + stand), and a commercial security vendor's active-alarm CCTV package.",
      },
      painPoints: [
        {
          id: "Siklus persetujuan CAPEX hardware baru menghambat kecepatan implementasi sistem di lapangan.",
          en: "CAPEX approval cycles for new hardware risked delaying urgent operational rollouts.",
        },
        {
          id: "Estimasi pengadaan baru server + unit kiosk fabrikasi mencapai sekitar IDR 15.000.000.",
          en: "Conservative market pricing for a new server plus a fabricated kiosk totaled ~IDR 15,000,000.",
        },
        {
          id: "Kebutuhan pencegahan aktif di area gerbang menghadapi penawaran vendor sekuriti komersial mulai IDR 16.000.000+.",
          en: "Active gate deterrence faced commercial security vendor quotes starting at IDR 16,000,000+.",
        },
      ],
    },
    task: {
      headline: {
        id: "Menghadirkan server intranet 24/7, kiosk kantin siap pakai, dan alarm gerbang CCTV secepat mungkin dengan belanja modal mendekati nol.",
        en: "Deliver a 24/7 intranet server, durable canteen kiosk, and CCTV-linked gate alarm rapidly with near-zero capital spend.",
      },
      narrative: {
        id: "Alih-alih menunggu anggaran CAPEX turun, tantangannya adalah memaksimalkan aset bekas dan komponen layak pakai di pabrik bersama tim Carpenter & Maintenance agar seluruh kebutuhan infrastruktur berjalan stabil di produksi tanpa mengorbankan keandalan.",
        en: "Rather than waiting on capital budgets, the challenge was turning idle factory hardware and spare components into production-reliable systems alongside our Carpenter and Maintenance teams without sacrificing uptime.",
      },
      goals: [
        {
          id: "Bangun server intranet Linux 24/7 dari PC kantor bekas tanpa beli server baru (IDR 0).",
          en: "Build a 24/7 Linux intranet server from retired office hardware with IDR 0 server spend.",
        },
        {
          id: "Rakit unit kiosk kantin mandiri tahan pakai dari PC/monitor bekas + box buatan Carpenter internal.",
          en: "Assemble a durable self-standing canteen kiosk using retired PC/monitor parts and an in-house carpenter housing.",
        },
        {
          id: "Rakit alarm pencegahan aktif terintegrasi CCTV untuk gerbang fasilitas dari sparepart bekas pabrik (IDR 0).",
          en: "Wire an active deterrence alarm linked to facility gate CCTV from retired plant spares at IDR 0 cost.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Rekayasa mandiri (in-house upcycling) bersama Carpenter & Maintenance: PC bekas jadi server 24/7, kiosk modal IDR 81.000, dan alarm CCTV IDR 0.",
        en: "In-house hardware upcycling with our Carpenter & Maintenance team: a retired PC turned 24/7 server, an IDR 81,000 kiosk, and an IDR 0 CCTV alarm.",
      },
      narrative: {
        id: "Alih-alih menunggu CAPEX, saya memanfaatkan perangkat bekas layak pakai di pabrik. Satu PC kantor bekas dikonfigurasi ulang dengan Linux ringan menjadi server intranet yang menopang seluruh aplikasi 24/7 dengan beban CPU ~2% dan RAM ~1GB. Untuk kantin, PC & monitor bekas dirakit ke dalam box housing buatan Carpenter internal dengan belanja riil hanya IDR 81.000 (USB RFID reader + speaker). Di area gerbang, bersama tim Maintenance kami merakit alarm pencegahan aktif terintegrasi CCTV dari sparepart bekas pabrik dengan biaya IDR 0.",
        en: "Instead of waiting on CAPEX budgets, I engineered solutions from idle factory hardware. A retired desktop was tuned with lightweight Linux into an intranet server hosting internal apps 24/7 at ~2% CPU and ~1GB RAM. For the canteen, a spare PC and monitor were mounted inside a custom housing crafted by our in-house carpenter, spending only IDR 81,000 total for a USB RFID reader and speaker. At the facility gate, IT and Maintenance wired an active deterrence alarm straight into CCTV using retired plant spare parts at IDR 0 cost.",
      },
      keyDecisions: [
        {
          id: "Server intranet Linux dari PC bekas — berjalan stabil 24/7 dengan CPU ~2% & RAM ~1GB (menghindari CAPEX ~IDR 7.000.000).",
          en: "Upcycled Linux intranet server running 24/7 at ~2% CPU & ~1GB RAM (~IDR 7,000,000 CAPEX avoided).",
        },
        {
          id: "Kiosk Tap RFID kantin dirakit dari PC/monitor bekas + box housing karya Carpenter internal — belanja riil hanya IDR 81.000 untuk USB RFID reader & speaker (menghindari ~IDR 7.919.000).",
          en: "Canteen RFID kiosk built from retired PC/monitor + custom in-house carpenter housing — IDR 81,000 total cash spent on USB RFID reader & speaker (~IDR 7,919,000 avoided).",
        },
        {
          id: "Alarm keamanan gerbang terintegrasi CCTV dirakit mandiri dari sparepart bekas pabrik dengan biaya IDR 0 (menghindari penawaran vendor komersial ~IDR 16.000.000+).",
          en: "Gate active alarm wired to CCTV using spare factory components at IDR 0 cost (~IDR 16,000,000+ avoided vs. commercial vendor quote).",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Sekitar IDR 30.900.000+ CAPEX berhasil dihindari — seluruh unit jalan 100% stabil dengan pengeluaran kas hanya IDR 81.000.",
        en: "~IDR 30,900,000+ in CAPEX avoided — every unit running 100% reliably for just IDR 81,000 in out-of-pocket cash.",
      },
      narrative: {
        id: "Pendekatan hardware upcycling membuktikan bahwa inovasi operasional tidak selalu harus menunggu anggaran mahal. Penghematan CAPEX dari Server, Kiosk, dan Alarm CCTV gerbang langsung dirasakan tanpa mengurangi kestabilan operasional harian.",
        en: "Practical hardware upcycling proved operational innovation doesn't have to stall behind capital budgets — avoiding ~IDR 30,900,000+ in combined server, kiosk, and security CAPEX with zero compromise on daily reliability.",
      },
      metrics: [
        {
          value: "~IDR 14,900,000",
          label: { id: "Hemat Server & Kiosk", en: "Server & Kiosk Saved" },
          detail: {
            id: "Estimasi pengadaan baru ~IDR 15.000.000 vs belanja riil hanya IDR 81.000.",
            en: "~IDR 15,000,000 new hardware estimate vs. just IDR 81,000 actual spend.",
          },
        },
        {
          value: "IDR 16,000,000+",
          label: { id: "Hemat Alarm CCTV", en: "CCTV Alarm Saved" },
          detail: {
            id: "Modal IDR 0 dari sparepart pabrik dibanding penawaran paket CCTV active alarm vendor komersial.",
            en: "IDR 0 build from factory spares compared against commercial active-alarm CCTV vendor quotes.",
          },
        },
        {
          value: "~2% CPU · 24/7",
          label: { id: "Stabilitas Server", en: "Server Stability" },
          detail: {
            id: "PC bekas berbasis Linux melayani aplikasi intranet harian secara stabil tanpa kendala.",
            en: "Upcycled Linux server running internal plant apps continuously with minimal resource load.",
          },
        },
      ],
      outcomes: [
        {
          id: "Total belanja riil hanya IDR 81.000 (USB RFID reader + speaker) untuk menggerakkan ekosistem digitalisasi kantin & intranet.",
          en: "Only IDR 81,000 actual cash outlay (USB RFID reader + speaker) to power the intranet and canteen ecosystem.",
        },
        {
          id: "Memberikan efek pencegahan aktif (active deterrence) terhadap vandalisme dan penyusupan di gerbang area fasilitas.",
          en: "Delivered active deterrence against vandalism and unauthorized intrusion at the facility gate.",
        },
        {
          id: "Mempercepat waktu implementasi dari hitungan bulan pengadaan menjadi hitungan hari lewat kolaborasi lintas tim IT, Carpenter, & Maintenance.",
          en: "Collapsed deployment lead time from months of procurement into days via hands-on IT, Carpenter, and Maintenance collaboration.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Intranet Linux Server",
        tech: "Upcycled Office PC · 5GB RAM · Linux",
        detail: {
          id: "Menjalankan layanan kupon RFID, EAM, dan form persetujuan 24/7 dengan footprint ringan (~2% CPU, ~1GB RAM).",
          en: "Hosts RFID coupon, EAM, and approval services 24/7 with a tiny footprint (~2% CPU, ~1GB RAM).",
        },
      },
      {
        layer: "02 · In-House Canteen RFID Kiosk",
        tech: "Retired PC + Monitor + Carpenter Box + IDR 81,000 Peripherals",
        detail: {
          id: "Unit kiosk berdiri mandiri tahan pakai untuk area kantin pabrik tanpa biaya fabrikasi vendor luar.",
          en: "Durable self-standing canteen kiosk assembled in-house with zero external fabrication fees.",
        },
      },
      {
        layer: "03 · CCTV-Linked Active Gate Alarm",
        tech: "Factory Spare Parts + CCTV Trigger Integration",
        detail: {
          id: "Alarm aktif terhubung ke pengawasan CCTV gerbang dengan biaya IDR 0 menggantikan paket vendor komersial.",
          en: "Active deterrence alarm tied to gate CCTV built at IDR 0 instead of a commercial vendor kit.",
        },
      },
    ],
  },
  {
    index: "05",
    slug: "enterprise-network-relayout",
    year: "2025—26",
    category: "infrastructure",
    categoryLabel: {
      id: "Jaringan & Keamanan",
      en: "Network & Security",
    },
    diagramType: "network",
    title: {
      id: "Relayout Jaringan Pabrik: FortiGate 60F, Switch Huawei VLAN & Wi-Fi Mesh",
      en: "Factory Network Overhaul: FortiGate 60F, Huawei L2/L3 VLAN & Unified Mesh",
    },
    subtitle: {
      id: "Migrasi dari MikroTik + switch unmanaged + Wi-Fi terpisah tiap router menjadi FortiGate NGFW, Huawei Managed Switch ber-VLAN, Wi-Fi Mesh terhubung penuh, serta SOP CCTV/PABX",
      en: "Migrating from MikroTik, unmanaged switches & fragmented per-router Wi-Fi to FortiGate 60F NGFW, VLAN-segmented Huawei Managed Switches, unified Mesh Wi-Fi & weekly CCTV/PABX SOP",
    },
    oneLiner: {
      id: "Merombak jaringan pabrik dari MikroTik, switch unmanaged, dan Wi-Fi beda-beda tiap router menjadi FortiGate 60F (filter jam kerja 07.00–17.00 + IPS/AV), switch managed Huawei ber-VLAN, dan Wi-Fi Mesh menyatu.",
      en: "Rebuilt the plant network from MikroTik, unmanaged switches & disconnected per-router Wi-Fi into FortiGate 60F NGFW (07:00–17:00 work-hours policy + IPS/AV), Huawei Managed VLAN switches, and unified Mesh Wi-Fi.",
    },
    highlightTag: {
      id: "FortiGate 60F · Huawei VLAN · Unified Mesh",
      en: "FortiGate 60F · Huawei VLAN · Unified Mesh",
    },
    role: {
      id: "Lead Network & Security Engineer",
      en: "Lead Network & Security Engineer",
    },
    scope: {
      id: "FortiGate 60F NGFW, Huawei L2/L3 VLAN, Mesh Wi-Fi, IPsec/IKEv2 VPN, CCTV/PABX SOP",
      en: "FortiGate 60F NGFW, Huawei L2/L3 VLANs, Unified Mesh Wi-Fi, IPsec/IKEv2 VPN, CCTV/PABX SOP",
    },
    screenshots: [
      {
        src: "/screenshots/security-after-fortigate-perimeter.jpg",
        label: { id: "Sesudah · FortiGate & Perimeter", en: "After · FortiGate & Perimeter" },
        caption: {
          id: "Penguatan perimeter belakang & halaman blokir FortiGate Application Control (07.00–17.00) otomatis menutup akses medsos saat jam kerja.",
          en: "Reinforced rear perimeter and branded FortiGate Application Control block screen enforcing 07:00–17:00 work-hours policy.",
        },
        urlBar: "fortigate/policy/application-control",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/security-before-perimeter-fb.jpg",
        label: { id: "Sebelum · Tanpa Filter & Perimeter Lama", en: "Before · Unfiltered Web & Legacy Perimeter" },
        caption: {
          id: "Kondisi sebelum hardening: perimeter belakang memerlukan peremajaan dan akses media sosial masih terbuka bebas di jam kerja.",
          en: "Before hardening: rear perimeter required reinforcement and social media access remained unrestricted during work hours.",
        },
        urlBar: "before/unfiltered-network",
        kind: "live",
        fit: "contain",
      },
      {
        src: "/screenshots/network-topology.png",
        label: { id: "Topologi FortiGate & Huawei VLAN", en: "FortiGate & Huawei VLAN Fabric" },
        caption: {
          id: "Topologi baru: Router + Firewall FortiGate 60F (Time-Based Filter, IPS, AV, VPN IKEv2) menuju Huawei L2/L3 Managed Switch ber-VLAN.",
          en: "Rebuilt topology: FortiGate 60F Router + NGFW (Time-Based Filter, IPS, AV, IKEv2 VPN) feeding VLAN-segmented Huawei L2/L3 Managed Switches.",
        },
        urlBar: "noc.internal/topology/fortigate-huawei-vlan",
        kind: "interface",
      },
      {
        src: "/screenshots/network-wireless.png",
        label: { id: "Jaringan Wi-Fi Mesh Terpadu", en: "Unified Mesh Wireless Fabric" },
        caption: {
          id: "Cakupan Wi-Fi Mesh menyatu lintas area pabrik — menggantikan router Wi-Fi terpisah sehingga perangkat berpindah titik tanpa putus.",
          en: "Unified Mesh wireless coverage across plant areas — replacing isolated per-router Wi-Fi so staff roam seamlessly without reconnecting.",
        },
        urlBar: "noc.internal/wireless/unified-mesh",
        kind: "interface",
      },
    ],
    stack: [
      "FortiGate 60F NGFW",
      "Time-Based Web/App Filter",
      "IPS / AV / DNS / SSL Inspection",
      "Huawei L2/L3 Managed Switches",
      "802.1Q VLAN",
      "Unified Mesh Wi-Fi",
      "IPsec / IKEv2 VPN",
      "CCTV & PABX Weekly SOP",
    ],
    problem: {
      headline: {
        id: "Router MikroTik + switch unmanaged + Wi-Fi beda-beda tiap router, tanpa proteksi NGFW dan kontrol jam kerja.",
        en: "MikroTik edge, unmanaged switches, and disconnected per-router Wi-Fi — with no NGFW defense or work-hours traffic control.",
      },
      narrative: {
        id: "Jaringan pabrik sebelumnya memakai router MikroTik dan switch unmanaged tanpa VLAN, sementara tiap ruangan memiliki router Wi-Fi sendiri dengan SSID berbeda-beda — setiap berpindah area, koneksi putus dan harus sambung ulang. Selain itu, perusahaan membutuhkan Next-Gen Firewall terpusat untuk proteksi siber dan penertiban medsos di jam kerja (07.00–17.00), penguatan keamanan perimeter belakang, serta kontrol rutin rekaman CCTV & telepon PABX.",
        en: "The plant previously ran a MikroTik router and unmanaged switches with zero VLANs, plus standalone Wi-Fi routers with different SSIDs per area — forcing manual reconnects whenever walking across buildings. The factory also needed centralized NGFW threat defense and 07:00–17:00 social media filtering, rear perimeter reinforcement, and routine CCTV/PABX health checks.",
      },
      painPoints: [
        {
          id: "Switch unmanaged tanpa VLAN mencampur server, staf, CCTV, dan tamu dalam satu jaringan flat yang rentan loop.",
          en: "Unmanaged switches without VLANs mixed servers, staff, CCTV, and guests in one loop-prone flat LAN.",
        },
        {
          id: "Wi-Fi beda-beda tiap router membuat koneksi selalu terputus saat pengguna berpindah ruangan atau gedung.",
          en: "Different Wi-Fi SSIDs on every router caused constant drops whenever staff moved between areas.",
        },
        {
          id: "Belum ada NGFW untuk blokir medsos/hiburan di jam kerja (07.00–17.00), serta belum adanya SOP checklist rutin untuk perekaman CCTV & jalur PABX.",
          en: "No NGFW for 07:00–17:00 distraction control, plus no weekly preventive checklist verifying CCTV recording & PABX lines.",
        },
      ],
    },
    task: {
      headline: {
        id: "Merombak jaringan pabrik menjadi aman, terisolasi VLAN, dan menyatu dalam satu Wi-Fi Mesh tanpa mengganggu jam operasional.",
        en: "Rebuild the factory network into a secure, VLAN-segmented, unified Mesh fabric — paired with physical & CCTV reliability SOPs.",
      },
      narrative: {
        id: "Targetnya memigrasikan seluruh infrastruktur dari arsitektur lama ke standar enterprise: mengganti gerbang ke NGFW dengan kebijakan berbasis waktu kerja, mengisolasi segmen jaringan dengan managed switch ber-VLAN, menyatukan Wi-Fi menjadi Mesh seamless, dan menstandarisasi pengecekan rutin keamanan fisik serta CCTV/PABX.",
        en: "The mission was an end-to-end upgrade from legacy hardware to enterprise standards: deploy a time-aware NGFW at the edge, enforce VLAN isolation on managed switches, unify Wi-Fi into seamless Mesh roaming, and standardize physical perimeter and CCTV/PABX reliability checks.",
      },
      goals: [
        {
          id: "Migrasikan edge ke FortiGate 60F dengan proteksi IPS/AV/DNS/SSL Inspection serta filter medsos otomatis khusus 07.00–17.00 (otomatis buka saat istirahat & > 17.00).",
          en: "Move edge security to FortiGate 60F with IPS/AV/DNS/SSL inspection plus automated 07:00–17:00 web/app filtering (auto-open on breaks & > 17:00).",
        },
        {
          id: "Ganti switch unmanaged ke Huawei L2/L3 Managed Switch ber-VLAN 802.1Q dan satukan Wi-Fi terpisah menjadi jaringan Mesh.",
          en: "Replace unmanaged switches with VLAN-segmented Huawei L2/L3 Managed Switches and unify siloed routers into Mesh Wi-Fi.",
        },
        {
          id: "Perkuat perimeter fisik belakang, pastikan rekaman NVR CCTV 100%, dan terapkan SOP checklist mingguan CCTV & PABX bersama vendor maintenance.",
          en: "Reinforce the rear physical perimeter, guarantee 100% NVR CCTV retention, and enforce a weekly CCTV/PABX checklist SOP with our maintenance partner.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Router + Firewall FortiGate 60F, Huawei Managed Switch ber-VLAN, Wi-Fi Mesh menyatu lintas area, dan SOP keamanan mingguan.",
        en: "FortiGate 60F Router + NGFW, VLAN-segmented Huawei Managed Switches, unified Mesh Wi-Fi across zones, and weekly security SOPs.",
      },
      narrative: {
        id: "Saya merombak penuh arsitektur jaringan pabrik dari hulu ke hilir. Gerbang utama dipindahkan dari MikroTik ke FortiGate 60F (Router + Next-Gen Firewall) dengan Time-Based Access Control dan proteksi ancaman berlapis. Seluruh switch unmanaged diganti menjadi Huawei L2/L3 Managed Switch dengan segmentasi 802.1Q VLAN, sementara jaringan nirkabel disatukan menjadi sistem Wi-Fi Mesh sehingga meski tersebar di banyak titik, seluruh area terhubung dalam satu jaringan seamless. Di lapisan fisik & operasional, perimeter belakang diperkuat, perekaman NVR/DVR CCTV dioptimalkan 100%, dan ditetapkan SOP checklist mingguan bersama vendor maintenance.",
        en: "I overhauled the factory network end to end. The edge transitioned from MikroTik to a FortiGate 60F (Router + NGFW) enforcing time-based policies and multi-layer threat inspection. Unmanaged switches were replaced with Huawei L2/L3 Managed Switches segmented via 802.1Q VLANs, and disconnected Wi-Fi routers were unified into a single Mesh wireless fabric so devices stay connected seamlessly across areas. On physical and operational reliability, the rear perimeter was reinforced, NVR/DVR CCTV recording was reconfigured to 100% retention, and a weekly preventive checklist SOP was instituted with our maintenance partner.",
      },
      keyDecisions: [
        {
          id: "Router + Firewall FortiGate 60F dengan Time-Based Access Control (Web & App Filter): otomatis memblokir medsos, streaming & hiburan saat jam kerja 07.00–17.00 dan membuka akses otomatis saat jam istirahat serta > 17.00.",
          en: "FortiGate 60F Router + NGFW with Time-Based Web & App Filtering: blocks social media, streaming & entertainment during 07:00–17:00 work hours and auto-opens during breaks and after 17:00.",
        },
        {
          id: "Proteksi siber berlapis di FortiGate: IPS (Intrusion Prevention), AntiVirus, DNS Filter, Application Control, SSL Inspection, serta IPsec/IKEv2 VPN (FortiClient).",
          en: "Multi-layer cyber hardening on FortiGate: IPS, AntiVirus, DNS Filter, App Control, SSL Inspection, and IPsec/IKEv2 FortiClient VPN.",
        },
        {
          id: "Migrasi switch unmanaged → Huawei L2/L3 Managed Switch dengan segmentasi 802.1Q VLAN (Management, Server, Office Staff, Ops/IoT, CCTV, dan Guest terisolasi penuh).",
          en: "Replaced unmanaged switches with Huawei L2/L3 Managed Switches enforcing 802.1Q VLANs (Management, Servers, Office Staff, Ops/IoT, CCTV, and isolated Guest).",
        },
        {
          id: "Penyatuan Wi-Fi terpisah menjadi jaringan Mesh terhubung penuh lintas area + penguatan perimeter belakang, perekaman CCTV NVR 100%, dan SOP Checklist Mingguan CCTV & PABX.",
          en: "Unified fragmented Wi-Fi routers into seamless cross-area Mesh Wi-Fi + rear perimeter reinforcement, 100% NVR CCTV recording, and weekly CCTV/PABX preventive checklists.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Jaringan menyatu & terisolasi rapi per VLAN, 0% distraksi medsos di jam kerja, dan 0% blind-spot rekaman CCTV/PABX.",
        en: "Unified Mesh & clean VLAN isolation, 0% work-hours social media distraction, and 0% CCTV/PABX blind spots.",
      },
      narrative: {
        id: "Perubahan langsung terasa di seluruh pabrik: kapasitas internet 100% terprioritaskan untuk sistem kerja saat 07.00–17.00, pengguna bebas berpindah gedung tanpa putus Wi-Fi, gangguan di satu segmen tidak lagi melumpuhkan jaringan lain berkat VLAN Huawei, dan keandalan CCTV serta telepon pabrik terverifikasi rutin setiap minggu.",
        en: "The upgrade immediately stabilized daily plant operations: internet bandwidth stays 100% dedicated to business workloads during 07:00–17:00, staff roam across buildings on one Mesh Wi-Fi without drops, Huawei VLANs contain local faults, and weekly vendor checklists guarantee active CCTV recording and PABX uptime.",
      },
      metrics: [
        {
          value: "07:00–17:00",
          label: { id: "Kontrol Akses Berbasis Jam", en: "Time-Based Policy" },
          detail: {
            id: "0% distraksi medsos/hiburan di jam kerja; otomatis terbuka saat istirahat & > 17.00.",
            en: "0% social/entertainment distraction during shift hours; auto-opens on breaks & after 17:00.",
          },
        },
        {
          value: "VLAN + Mesh",
          label: { id: "Huawei Switch & Wi-Fi", en: "Huawei Switching & Mesh" },
          detail: {
            id: "Dari unmanaged + Wi-Fi beda router menjadi 6 zona VLAN terkelola dan Wi-Fi Mesh menyatu.",
            en: "Upgraded from unmanaged switches & siloed routers to 6 managed VLANs and seamless Mesh Wi-Fi.",
          },
        },
        {
          value: "100% Terpantau",
          label: { id: "Keamanan & SOP Mingguan", en: "Security & Weekly SOP" },
          detail: {
            id: "IPS/AV/DNS/SSL Inspection aktif + 100% rekaman NVR CCTV & cek rutin mingguan PABX.",
            en: "Active IPS/AV/DNS/SSL inspection + 100% NVR CCTV retention & weekly PABX/CCTV checklist.",
          },
        },
      ],
      outcomes: [
        {
          id: "Bandwidth operasional terjaga penuh untuk aplikasi pabrik tanpa terbebani streaming atau trafik hiburan saat jam kerja.",
          en: "Operational bandwidth protected for plant systems without work-hours streaming or entertainment congestion.",
        },
        {
          id: "Proteksi berlapis menangkal ransomware, virus, situs phishing, dan pergerakan lateral antar zona VLAN secara real-time.",
          en: "Multi-layer firewall inspection blocks ransomware, malware, phishing, and cross-VLAN lateral movement in real time.",
        },
        {
          id: "0% blind-spot rekaman CCTV & PABX berkat audit checklist mingguan bersama vendor maintenance serta perimeter belakang yang terkendali.",
          en: "Zero CCTV recording or PABX blind spots via weekly vendor checklists alongside a reinforced rear perimeter.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Edge Router & Next-Gen Firewall",
        tech: "FortiGate 60F (Replaced MikroTik)",
        detail: {
          id: "Time-Based Web/App Filter (07.00–17.00), IPS, AntiVirus, DNS Filter, SSL Inspection, dan IPsec/IKEv2 VPN (FortiClient).",
          en: "Time-Based Web/App Filter (07:00–17:00), IPS, AntiVirus, DNS Filter, SSL Inspection, and IPsec/IKEv2 FortiClient VPN.",
        },
      },
      {
        layer: "02 · Managed VLAN Switching Fabric",
        tech: "Huawei L2/L3 Managed Switches (Replaced Unmanaged)",
        detail: {
          id: "Segmentasi 802.1Q VLAN terkelola penuh, 802.1Q trunking, proteksi loop STP, dan isolasi trafik server, staf, CCTV, serta tamu.",
          en: "Managed 802.1Q VLAN segmentation, clean trunks, STP loop protection, and traffic isolation across servers, staff, CCTV, and guests.",
        },
      },
      {
        layer: "03 · Unified Mesh Wi-Fi & Preventive Security",
        tech: "Huawei Mesh AP + 100% NVR CCTV + Weekly Preventive SOP",
        detail: {
          id: "Satu jaringan Wi-Fi Mesh menyatu lintas area menggantikan router terpisah, ditambah inspeksi mingguan CCTV & PABX.",
          en: "One unified Mesh Wi-Fi network replacing siloed per-router SSIDs, paired with weekly CCTV & PABX preventive checklists.",
        },
      },
    ],
  },
  {
    index: "06",
    slug: "kalz-studio",
    year: "Mar 2026",
    category: "venture",
    categoryLabel: {
      id: "Usaha & Studio",
      en: "Venture & Studio",
    },
    diagramType: "kalz",
    title: {
      id: "PT Kalz Digital Studio (kalzstudio.com)",
      en: "PT Kalz Digital Studio (kalzstudio.com)",
    },
    subtitle: {
      id: "Agensi digital terdaftar (PT Perorangan, NIB aktif) untuk pengembangan web, SEO, branding, dan infrastruktur IT",
      en: "Registered digital agency (PT Perorangan, active NIB) delivering web engineering, SEO, branding, and IT infrastructure",
    },
    oneLiner: {
      id: "Agensi digital & layanan IT terdaftar yang saya dirikan untuk web berperforma tinggi (PageSpeed 99–100 via Cloudflare), SEO, branding, hingga instalasi CCTV, Server, PABX, dan Networking.",
      en: "Registered digital agency & IT services studio delivering 99–100 PageSpeed websites via Cloudflare, SEO, branding, and onsite CCTV, Server, PABX, and Networking.",
    },
    highlightTag: {
      id: "PT Perorangan · PageSpeed 99–100",
      en: "PT Perorangan · 99–100 PageSpeed",
    },
    role: {
      id: "Founder, Principal Engineer & Delivery Lead",
      en: "Founder, Principal Engineer & Delivery Lead",
    },
    scope: {
      id: "Corporate Web, Custom Internal Apps, White-Label Next.js, Industrial IT",
      en: "Corporate Web, Custom Internal Apps, White-Label Next.js, Industrial IT",
    },
    liveUrl: "https://kalzstudio.com",
    screenshots: [
      {
        src: "/screenshots/kalz-live.png",
        label: { id: "Beranda Live", en: "Live Homepage" },
        caption: {
          id: "Tangkapan layar langsung kalzstudio.com — positioning studio engineer-led di Cikarang–Bekasi untuk website, ERP kustom, & SEO.",
          en: "Live screenshot of kalzstudio.com — engineer-led Cikarang studio positioning across web, custom ERP, and SEO.",
        },
        urlBar: "kalzstudio.com",
        kind: "live",
      },
      {
        src: "/screenshots/kalz-portofolio.png",
        label: { id: "Halaman Showcase", en: "Interactive Showcase" },
        caption: {
          id: "Halaman /portofolio Kalz Studio menampilkan 12 simulasi antarmuka produk interaktif (Dashboard KPI, Approval PO, Mobile Sales, Stok Gudang).",
          en: "Kalz Studio /portofolio showcasing 12 interactive product UI simulations (KPI Dashboards, PO Approval, Mobile Sales, Warehouse Stock).",
        },
        urlBar: "kalzstudio.com/portofolio",
        kind: "live",
      },
    ],
    stack: [
      "Next.js App Router",
      "React & TypeScript",
      "Edge / Vercel / Cloudflare",
      "Multilingual SEO",
      "Custom ERP / Internal Tools",
      "Onsite Industrial Support",
    ],
    problem: {
      headline: {
        id: "Bisnis industri dan agensi sering terjebak di antara template lambat atau vendor yang komunikasinya berlapis.",
        en: "Industrial firms and agencies are often stuck between bloated templates and slow, layered agency communication.",
      },
      narrative: {
        id: "Banyak perusahaan B2B dan manufaktur di koridor industri Cikarang–Bekasi (Jababeka, EJIP, MM2100, KIIC) memiliki website lambat yang gagal membangun kredibilitas di mata vendor/buyer, atau terpaksa membayar biaya langganan SaaS per-user yang mahal padahal butuh alur kerja spesifik. Di sisi lain, agensi desain butik di Australia & Malaysia sering kekurangan kapasitas engineer Next.js yang disiplin menjaga detail desain.",
        en: "Many B2B and manufacturing firms across the Cikarang–Bekasi corridor (Jababeka, EJIP, MM2100, KIIC) run sluggish template sites that hurt vendor credibility, or overpay for rigid per-seat SaaS tools that don't fit factory workflows. Meanwhile, boutique creative agencies in Australia and Malaysia frequently need dependable Next.js engineering partners who execute Figma craft faithfully.",
      },
      painPoints: [
        {
          id: "Website berbasis template berat membuat skor performa mobile buruk dan menghambat visibilitas SEO lokal/regional.",
          en: "Bloated page-builder templates tank mobile speed and hurt local/regional search credibility.",
        },
        {
          id: "Komunikasi klien sering terdistorsi karena harus melewati banyak perantara non-teknis.",
          en: "Requirements get lost in translation when passed through layers of non-technical account managers.",
        },
        {
          id: "Kebutuhan aplikasi internal (PO approval, inventory, maintenance log) terlalu spesifik untuk SaaS generik namun butuh biaya rasional.",
          en: "Custom internal tools (PO approval, inventory, maintenance logs) outgrow spreadsheets without justifying enterprise SaaS seat taxes.",
        },
      ],
    },
    task: {
      headline: {
        id: "Membangun agensi digital & layanan IT resmi yang menggabungkan eksekusi langsung oleh engineer dengan standar performa web 99–100.",
        en: "Build a registered, engineer-led digital studio and IT service partner delivering 99–100 PageSpeed web builds and bespoke plant apps.",
      },
      narrative: {
        id: "Fokus utamanya menghadirkan partner teknis langsung bagi perusahaan manufaktur Cikarang–Bekasi serta agensi APAC — tanpa perantara birokratis, tanpa biaya langganan per-seat, dan dengan kepemilikan kode penuh di tangan klien.",
        en: "The goal was to operate as a direct technical partner for Cikarang–Bekasi manufacturers and APAC agencies — zero account-manager layers, zero per-seat SaaS lock-in, and full repository ownership handed cleanly to clients.",
      },
      goals: [
        {
          id: "Hadirkan situs korporasi & multilingual berkecepatan PageSpeed 99–100 melalui Next.js + Cloudflare/Vercel Edge.",
          en: "Deliver 99–100 PageSpeed corporate and multilingual websites powered by Next.js and Cloudflare/Vercel Edge.",
        },
        {
          id: "Bangun aplikasi internal kustom sesuai alur kerja pabrik serta layanan onsite CCTV, Server, PABX, dan Networking.",
          en: "Ship bespoke factory internal tools alongside onsite CCTV, Server, PABX, and Networking support.",
        },
        {
          id: "Sediakan kolaborasi white-label Figma-to-Next.js di bawah NDA untuk agensi di Australia & Malaysia.",
          en: "Provide NDA-backed white-label Figma-to-Next.js engineering overflow for agencies in Australia and Malaysia.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Model studio engineer-led: komunikasi langsung ke pembuat kode, arsitektur modern, dan pengiriman terukur.",
        en: "An engineer-led studio model: direct builder communication, modern Edge architecture, and transparent milestones.",
      },
      narrative: {
        id: "Saya mendirikan Kalz Studio (kalzstudio.com) dengan pendekatan berbeda: klien berbicara langsung dengan engineer yang merancang arsitektur hingga men-deploy produksi. Setiap proyek dibangun dengan stack modern (Next.js App Router, React, TypeScript, Vercel/Cloudflare Edge), mendukung kebutuhan multilingual (ID/EN/MY/JP/KR) untuk perusahaan PMA, serta melayani kolaborasi white-label di bawah NDA untuk agensi APAC.",
        en: "I founded Kalz Studio (kalzstudio.com) around a lean principle: clients talk directly with the engineer writing and shipping production code. Builds use modern Next.js App Router, TypeScript, and Edge deployment (Vercel/Cloudflare), supporting multilingual PMA requirements (ID/EN/MY/JP/KR), bespoke factory internal software, and NDA-backed white-label engineering for APAC agencies.",
      },
      keyDecisions: [
        {
          id: "Fokus pada performa nyata (Lighthouse tinggi, mobile-first, arsitektur Edge) dan clean TypeScript tanpa ketergantungan plugin rapuh.",
          en: "Strict engineering standards: fast mobile-first Edge delivery and clean TypeScript without fragile plugin sprawl.",
        },
        {
          id: "Empat jalur layanan tajam: Corporate & Multilingual Web, Custom Internal Factory Apps, White-Label Figma-to-Next.js (APAC), dan Onsite Industrial Corridor Support.",
          en: "Four focused service pillars: Corporate/Multilingual Web, Custom Factory Apps, White-Label Figma-to-Next.js (APAC), and Onsite Industrial Corridor Support.",
        },
        {
          id: "Struktur milestone transparan (50% awal / 50% launch) dengan serah terima repositori GitHub bersih dan dokumentasi lengkap.",
          en: "Transparent milestone pricing (50% kickoff / 50% launch) with clean GitHub repository handover and documentation.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Klien mendapatkan sistem cepat yang mereka miliki sepenuhnya — tanpa drama perawatan.",
        en: "Clients own fast, durable digital assets built to last — with zero agency bloat.",
      },
      narrative: {
        id: "Kalz Studio beroperasi sebagai partner teknis langsung untuk perusahaan manufaktur dan bisnis B2B di koridor Cikarang–Bekasi, sekaligus mendukung agensi di Australia & Malaysia dengan overlap zona waktu 3–7 jam harian dari GMT+7.",
        en: "Kalz Studio operates as a direct engineering partner for manufacturing and B2B firms across the Cikarang–Bekasi corridor, alongside recurring overflow partnerships with agencies in Australia and Malaysia leveraging 3–7 hours of daily GMT+7 overlap.",
      },
      metrics: [
        {
          value: "Engineer-Led",
          label: { id: "Model Kolaborasi", en: "Delivery Model" },
          detail: {
            id: "Komunikasi langsung ke engineer tanpa lapisan middle-management.",
            en: "Direct engineer-to-client execution with zero middle-management lag.",
          },
        },
        {
          value: "ID · AU · MY",
          label: { id: "Jangkauan Klien", en: "Client Reach" },
          detail: {
            id: "Melayani koridor industri Cikarang–Bekasi sekaligus agensi regional APAC.",
            en: "Serving the Cikarang–Bekasi industrial belt alongside APAC partner agencies.",
          },
        },
        {
          value: "0 Biaya Per-Seat",
          label: { id: "Kepemilikan Sistem", en: "System Ownership" },
          detail: {
            id: "Aplikasi internal diserahkan dengan kode penuh tanpa jebakan langganan per pengguna.",
            en: "Custom internal apps delivered with full repository ownership and no per-seat SaaS tax.",
          },
        },
      ],
      outcomes: [
        {
          id: "Meningkatkan kredibilitas vendor dan perusahaan manufaktur lokal di pencarian Google serta evaluasi buyer.",
          en: "Elevated vendor credibility and search visibility for local manufacturing and B2B firms.",
        },
        {
          id: "Membantu agensi butik luar negeri menyelesaikan lonjakan proyek Figma-to-Next.js tepat waktu.",
          en: "Enabled boutique overseas agencies to deliver peak Figma-to-Next.js workloads on schedule.",
        },
        {
          id: "Menjadi wadah praktik nyata saya dalam memadukan kualitas desain editorial, rekayasa software, dan pemahaman operasional industri.",
          en: "Serves as my real-world studio combining editorial web craft, systems engineering, and industrial operations.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Web & Multilingual Edge",
        tech: "Next.js App Router + Vercel / Cloudflare",
        detail: {
          id: "Situs korporasi & B2B ultra-cepat dengan dukungan multi-bahasa dan SEO teknikal kuat.",
          en: "Ultra-fast corporate & B2B sites with multilingual routing and technical SEO baked in.",
        },
      },
      {
        layer: "02 · Bespoke Internal Software",
        tech: "React + TypeScript + Relational DB",
        detail: {
          id: "Aplikasi operasional kustom (inventory, PO approval, log maintenance) sesuai alur pabrik.",
          en: "Tailored internal operational tools (inventory, PO approvals, maintenance logs) matching exact plant flows.",
        },
      },
      {
        layer: "03 · Direct Delivery & Handover",
        tech: "GitHub + Slack + Onsite Corridor",
        detail: {
          id: "Alur pengiriman transparan, code review bersih, hingga dukungan onsite Cikarang–Bekasi.",
          en: "Transparent Git-driven delivery, clean handover, plus onsite availability across Cikarang–Bekasi.",
        },
      },
    ],
  },
  {
    index: "07",
    slug: "tbm-photobooth",
    year: "2026",
    category: "venture",
    categoryLabel: {
      id: "Freelance · Akhir Pekan",
      en: "Weekend Freelance",
    },
    diagramType: "photobooth",
    title: {
      id: "TBM Photobooth — Aplikasi Kiosk Photobooth Custom",
      en: "TBM Photobooth — Custom Kiosk App",
    },
    subtitle: {
      id: "Aplikasi desktop photobooth mandiri (Electron + Express + HTML5 Canvas) dengan kompensasi overspray cetak Canon G2730, Boomerang, dan QR sharing lokal — siap pakai untuk event panggilan maupun pop-up CFD/Pasar Pagi akhir pekan",
      en: "Custom Electron desktop photobooth kiosk with Canon G2730 borderless 4R overspray compensation, Boomerang capture, and local QR sharing — run as a flexible weekend freelance booth for on-call events and CFD/morning-market pop-ups",
    },
    oneLiner: {
      id: "Membangun software kiosk TBM Photobooth sendiri dari nol (Electron, LAN QR sharing, auto-crop 16:9, kalibrasi cetak 4R→2R Canon G2730) untuk layanan freelance akhir pekan — baik event panggilan maupun pop-up CFD/Pasar Pagi.",
      en: "Built the TBM Photobooth kiosk app from scratch (Electron, LAN QR sharing, 16:9 auto-crop, Canon G2730 4R-to-2R print calibration) for weekend freelance bookings — on-call events and CFD/morning-market pop-ups.",
    },
    highlightTag: {
      id: "Event Panggilan & Pop-Up CFD · Zero Lisensi SaaS",
      en: "On-Call Events & Weekend Pop-Up · Zero SaaS Fee",
    },
    role: {
      id: "Creator, Software Engineer & Weekend Operator",
      en: "Creator, Software Engineer & Weekend Operator",
    },
    scope: {
      id: "Electron Kiosk UI, DSLR/Webcam Capture, Canvas Customizer, Canon G2730 4R Print, Local QR Gallery",
      en: "Electron Kiosk UI, DSLR/Webcam Capture, Canvas Customizer, Canon G2730 4R Print, Local QR Gallery",
    },
    screenshots: [
      {
        src: "/screenshots/photobooth-01-welcome.jpg",
        label: { id: "01 · Layar Awal", en: "01 · Welcome" },
        caption: {
          id: "Sesi 01 — Layar pembuka kiosk TBM Photobooth layar penuh dengan tombol mulai cepat dan panel admin tersembunyi (PIN, pilih kamera, & editor posisi frame PNG).",
          en: "Session 01 — Fullscreen TBM Photobooth attract screen with instant start CTA and PIN-protected operator panel (camera selector, QR toggle, custom PNG overlay coordinate editor).",
        },
        urlBar: "kiosk/index.html",
        kind: "live",
      },
      {
        src: "/screenshots/photobooth-02-layout.jpg",
        label: { id: "02 · Pilih Layout", en: "02 · Choose Layout" },
        caption: {
          id: "Sesi 02 — Pengunjung memilih 4 format cetak: The Spotlight (3 pose), The Vibe (4 pose), Two of Us (2 pose), atau The Strip (6 pose 4R penuh).",
          en: "Session 02 — Guests choose from 4 print layouts: The Spotlight (3-pose), The Vibe (4-pose), Two of Us (2-pose), or The Strip (6-pose full 4R grid).",
        },
        urlBar: "kiosk/chooseLayout.html",
        kind: "live",
      },
      {
        src: "/screenshots/photobooth-03-capture.jpg",
        label: { id: "03 · Sesi Foto", en: "03 · Live Capture" },
        caption: {
          id: "Sesi 03 — Viewfinder 16:9 dengan penunjuk arah lensa, panduan audio countdown otomatis, auto center-crop, preview Polaroid real-time, serta modal review/retake.",
          en: "Session 03 — Live 16:9 viewfinder with lens-director prompt, automatic voice countdown, 16:9 center-crop, real-time Polaroid preview sidebar, and review/retake modal.",
        },
        urlBar: "kiosk/canvas.html",
        kind: "live",
      },
      {
        src: "/screenshots/photobooth-04-customize.jpg",
        label: { id: "04 · Kustomisasi", en: "04 · Customize Studio" },
        caption: {
          id: "Sesi 04 — Studio personalisasi strip: warna & pola bingkai, 16 filter warna, 11 bentuk frame, 22+ stiker, mode template PNG kustom, tanggal, dan 1-klik Cetak Foto.",
          en: "Session 04 — Real-time strip customizer: frame colors & patterns, 16 color filters, 11 frame shapes, 22+ stickers, custom PNG event overlays, date stamp, and 1-click Print.",
        },
        urlBar: "kiosk/customize.html",
        kind: "live",
      },
      {
        src: "/screenshots/photobooth-05-qr.jpg",
        label: { id: "05 · Cetak & QR", en: "05 · Print & QR Share" },
        caption: {
          id: "Sesi 05 — Cetak borderless 4R ke Canon G2730 dengan kompensasi overspray simetris, langsung memunculkan QR lokal (Express port 3000) agar pengunjung unduh strip, pose satuan, dan Boomerang ke HP.",
          en: "Session 05 — Borderless 4R printing on Canon G2730 with symmetric overspray compensation, immediately showing a local Express LAN QR code so guests save strips, solo poses, and Boomerangs to their phone.",
        },
        urlBar: "192.168.x.x:3000/gallery",
        kind: "live",
      },
    ],
    stack: [
      "Electron 28",
      "Express.js (LAN QR Server)",
      "HTML5 Canvas API",
      "MediaRecorder (Boomerang)",
      "digiCamControl (Canon DSLR)",
      "Canon G2730 Borderless 4R",
    ],
    problem: {
      headline: {
        id: "Software photobooth komersial mengikat biaya langganan, sementara cetak borderless Canon G2730 memotong tepi luar dan merusak simetri strip 2R.",
        en: "Commercial photobooth software adds recurring subscription drag, while borderless Canon G2730 overspray breaks 2R strip cut symmetry.",
      },
      narrative: {
        id: "Saat membangun TBM Photobooth sebagai unit freelance akhir pekan — fleksibel untuk event panggilan maupun buka pop-up di CFD dan Pasar Pagi — software komersial seperti DSLRBooth atau LumaBooth menuntut biaya langganan rutin padahal jadwal pemakaiannya fleksibel mengikuti pesanan. Di sisi hardware, dua masalah teknis langsung muncul saat uji lapangan: virtual webcam 4:3 (DroidCam) sering menyelipkan kotak hitam letterbox, dan mode borderless 4R pada printer Canon G2730 melakukan overspray (zoom ~3–4%) sehingga pinggiran luar foto terpotong sementara garis belah tengah tetap lebar.",
        en: "While setting up TBM Photobooth as a flexible weekend freelance rig — ready for on-call event bookings or casual pop-ups at Car Free Day (CFD) and weekend morning markets — commercial apps like DSLRBooth or LumaBooth required fixed recurring licenses that made little sense for flexible schedules. On real hardware, two engineering headaches surfaced immediately: 4:3 virtual webcam feeds (DroidCam) injected black letterbox bars, and borderless 4R printing on a Canon G2730 applied ~3–4% mechanical overspray that clipped outer edges while leaving the center seam untouched.",
      },
      painPoints: [
        {
          id: "Biaya langganan software photobooth global tidak efisien untuk operasional freelance yang fleksibel (event panggilan / pop-up akhir pekan) dan membatasi kustomisasi UI lokal.",
          en: "Recurring global photobooth subscriptions are wasteful for flexible on-call and weekend pop-up setups while restricting tailored Indonesian guest UX.",
        },
        {
          id: "Overspray 3–4% pada cetak borderless 4R Canon G2730 membuat margin luar strip 2R menyusut jauh lebih tipis daripada margin potongan tengah.",
          en: "Canon G2730's 3–4% borderless overspray shaved outer paper borders, leaving split 2R strips visibly asymmetric next to the wider center cut.",
        },
        {
          id: "Pengunjung di lokasi ramai (seperti CFD/Pasar Pagi atau event) ingin langsung mengunduh softcopy & Boomerang ke HP tanpa antre kabel atau menunggu sinyal internet stabil.",
          en: "Guests at crowded venues (like CFD, morning markets, or private events) wanted instant phone downloads and Boomerangs without cables or patchy cellular uploads.",
        },
      ],
    },
    task: {
      headline: {
        id: "Membangun kiosk photobooth layar penuh yang ringan, mudah dibawa ke lokasi event atau CFD, simetris saat dicetak di Canon G2730, dan instan lewat QR lokal.",
        en: "Build a portable, fullscreen photobooth kiosk easy to deploy at on-call events or CFD pop-ups, calibrated for symmetric Canon G2730 4R cuts and offline-ready QR sharing.",
      },
      narrative: {
        id: "Targetnya membuat satu aplikasi Electron portabel yang bisa dijalankan hanya dengan laptop, kamera, dan printer Canon G2730: tamu bisa langsung mengoperasikan sendiri dari pilih layout hingga cetak, potongan 2R selalu rapi simetris, dan file digital langsung terkirim lewat Wi-Fi lokal.",
        en: "The goal was one portable Electron app running cleanly on a laptop, camera, and Canon G2730 printer: self-service touch flow from layout pick to print, consistently symmetric 2R strip margins, and instant softcopy delivery over local Wi-Fi.",
      },
      goals: [
        {
          id: "Selesaikan alur 5 sesi lengkap (Welcome → Pilih Layout → Capture + Audio Guide → Customize Studio → Cetak + QR Sharing) dalam satu aplikasi Electron fullscreen.",
          en: "Deliver a clean 5-stage guest flow (Welcome → Layout → Audio-Guided Capture → Customize Studio → Print & QR Share) inside one fullscreen Electron app.",
        },
        {
          id: "Kalibrasi geometri tangkap 16:9 tanpa bar hitam dan kompensasi overspray borderless Canon G2730 agar hasil potong 4R→2R simetris.",
          en: "Eliminate virtual-cam letterboxing via 16:9 center-crop and calibrate Canon G2730 borderless overspray so 4R-to-2R cuts come out even.",
        },
        {
          id: "Tanamkan server lokal LAN untuk menyimpan strip ganda, single strip, pose satuan, dan Boomerang agar bisa diunduh instan via scan QR meski minim internet.",
          en: "Embed a local LAN server saving print sheets, single strips, solo poses, and Boomerangs for instant offline-capable QR phone downloads.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Kiosk Electron TBM Photobooth dengan 5 tahap sesi mulus, algoritma Shift + Texture Cloning khusus Canon G2730, dan server QR Express lokal.",
        en: "TBM Photobooth Electron kiosk uniting a 5-stage guest UX, a Canon G2730 Shift + Texture Cloning print engine, and an embedded Express QR server.",
      },
      narrative: {
        id: "Saya membangun TBM Photobooth di atas Electron 28 dengan pipeline HTML5 Canvas dan server Express.js tertanam di main process. Modul kamera menghitung center-crop 16:9 secara matematis untuk membuang area letterbox, dilengkapi keep-alive 25 menit via digiCamControl agar Canon 1200D tidak sleep di tengah sesi. Untuk mengatasi overspray Canon G2730, saya mengukur selisih margin fisik dengan kaliper lalu membangun kompensasi di print.js (geser 8px ke poros tengah + Texture Cloning pinggir tekstur tanpa stretch + clipping path X=600) serta margin luar asimetris (51px vs 21px) pada layout 4R penuh The Strip. Usai cetak, Express di port 3000 langsung menayangkan QR lokal untuk unduh foto & Boomerang.",
        en: "I built TBM Photobooth on Electron 28 with a custom HTML5 Canvas pipeline and an embedded Express.js server in the main process. Capture modules compute exact 16:9 center-crops to drop letterbox bars, paired with a 25-minute digiCamControl keep-alive loop so a Canon 1200D never sleeps mid-session. To counter Canon G2730 borderless overspray, I measured real printed margins with a caliper and coded a calibrated print pass (8px inward shift + non-stretching edge Texture Cloning + X=600 center clip wall) alongside asymmetric outer padding (51px vs. 21px gap) for the uncut 6-pose 4R layout. Right after printing, Express on port 3000 pops up a local LAN QR code for instant downloads.",
      },
      keyDecisions: [
        {
          id: "Kalibrasi anti-overspray Canon G2730 berbasis kaliper: pergeseran 8px ke tengah, Texture Cloning pinggir background tanpa peregangan, dan clipping wall X=600 untuk layout belah 2R; serta border luar 51px vs gap tengah 21px untuk layout 4R utuh.",
          en: "Caliper-tuned Canon G2730 overspray calibration: 8px inward shift, seamless non-stretching edge Texture Cloning, and an X=600 clip wall for split 2R strips; plus 51px outer border vs. 21px inner gap for uncut 4R grids.",
        },
        {
          id: "Auto Center-Crop 16:9 di seluruh modul capture (2/3/4/6 pose) + kamera keep-alive 25 menit untuk Canon 1200D via digiCamControl.",
          en: "Mathematical 16:9 center-crop across all capture layouts (2/3/4/6 poses) plus a 25-minute Canon 1200D keep-alive via digiCamControl.",
        },
        {
          id: "Studio kustomisasi lengkap (16 filter, 11 bentuk frame, 22+ stiker, pola bingkai) plus Admin Modal ber-PIN dengan drag-and-resize editor koordinat untuk template PNG acara.",
          en: "Full live customizer (16 filters, 11 shapes, 22+ stickers, frame patterns) plus a PIN-locked Admin Modal with a drag-and-resize coordinate editor for custom PNG event overlays.",
        },
        {
          id: "Server Express lokal (port 3000) dengan deteksi otomatis IP Wi-Fi (melewati interface VPN/virtual) agar pengunjung CFD/event tetap bisa scan QR tanpa bergantung internet.",
          en: "Embedded Express server (port 3000) with smart Wi-Fi IP detection (skipping VPN/virtual adapters) so CFD and event guests can scan QR codes reliably even offline.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Unit booth portabel siap jalan kapan pun di akhir pekan — baik untuk event panggilan maupun pop-up CFD/Pasar Pagi dengan nol biaya lisensi software.",
        en: "A portable weekend photobooth rig ready whenever booked — serving on-call events and CFD/morning-market pop-ups with zero software license fees.",
      },
      narrative: {
        id: "TBM Photobooth dijalankan secara fleksibel di akhir pekan di luar pekerjaan utama saya — siap dipanggil untuk acara ulang tahun, gathering, atau buka lapak pop-up santai di CFD dan Pasar Pagi. Karena 100% kode dan kalibrasi printer berada di kendali sendiri, template PNG kustom klien bisa dipasang dalam hitungan menit tanpa bayar langganan bulanan saat sedang tidak ada event.",
        en: "TBM Photobooth runs flexibly on weekends outside my weekday IT role — available for on-call private events, gatherings, or casual pop-up sessions at Car Free Day (CFD) and weekend morning markets. Owning 100% of the code and Canon G2730 calibration means zero idle subscription burn between gigs and fast custom frame setup per client.",
      },
      metrics: [
        {
          value: "On-Call & CFD",
          label: { id: "Mode Operasional", en: "Operating Mode" },
          detail: {
            id: "Fleksibel untuk freelance event panggilan dan pop-up santai CFD / Pasar Pagi di akhir pekan.",
            en: "Flexible weekend freelance rig for on-call private events and CFD / morning-market pop-ups.",
          },
        },
        {
          value: "IDR 0 / bln",
          label: { id: "Biaya Lisensi Software", en: "Software License Cost" },
          detail: {
            id: "100% dibangun sendiri tanpa langganan bulanan yang hangus saat sedang tidak ada event.",
            en: "100% custom-built with zero idle monthly software fees between bookings.",
          },
        },
        {
          value: "Canon G2730 + QR",
          label: { id: "Cetak & Distribusi", en: "Print & Sharing" },
          detail: {
            id: "Cetak 4R→2R terkalibrasi simetris + QR Wi-Fi lokal untuk strip, pose satuan, & Boomerang.",
            en: "Symmetric calibrated 4R-to-2R printing + local Wi-Fi QR for strips, solo poses, and Boomerangs.",
          },
        },
      ],
      outcomes: [
        {
          id: "Siap menerima booking event panggilan maupun buka pop-up akhir pekan (CFD/Pasar Pagi) tanpa beban biaya langganan software.",
          en: "Ready for on-call weekend event bookings or CFD/morning-market pop-ups with zero recurring software overhead.",
        },
        {
          id: "Margin potongan strip 2R di printer borderless Canon G2730 konsisten simetris tanpa membuang kertas uji coba.",
          en: "Consistent symmetric 2R strip margins off the borderless Canon G2730 without wasted calibration prints.",
        },
        {
          id: "Pengunjung langsung memindai QR di layar untuk menyimpan strip foto, pose satuan, dan Boomerang ke HP dalam hitungan detik.",
          en: "Guests scan the kiosk QR right after printing to save photo strips, solo shots, and Boomerangs to their phone within seconds.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Fullscreen Electron Kiosk & Admin",
        tech: "Electron 28 + HTML5 Canvas + Audio Guide",
        detail: {
          id: "Alur 5 sesi layar penuh (Welcome, 4 Layout, Capture + Countdown Audio, Customizer 16 Filter/Stiker, QR Modal) plus panel admin PIN & editor koordinat overlay PNG.",
          en: "5-stage fullscreen guest flow (Welcome, 4 Layouts, Audio-Guided Capture, 16-Filter/Sticker Customizer, QR Modal) plus PIN admin panel & PNG overlay coordinate editor.",
        },
      },
      {
        layer: "02 · Hardware Bridge & Canon G2730 Calibration",
        tech: "digiCamControl (Canon 1200D) + Canon G2730 4R Print",
        detail: {
          id: "Auto-crop 16:9 untuk virtual cam, keep-alive DSLR tiap 25 menit, serta kompensasi overspray Canon G2730 (shift 8px, Texture Cloning, & clip X=600).",
          en: "16:9 virtual-cam center-crop, 25-min Canon DSLR keep-alive, and Canon G2730 overspray compensation (8px shift, edge Texture Cloning, and X=600 clipping).",
        },
      },
      {
        layer: "03 · Embedded LAN QR Gallery Server",
        tech: "Express.js (Port 3000) + qrcode.js + MediaRecorder",
        detail: {
          id: "Menyimpan photo.jpg (4R ganda), photo_single.jpg, pose_1..4.jpg, dan boomerang.webm per timestamp lalu menyajikannya di /gallery/:timestamp via IP Wi-Fi lokal.",
          en: "Saves 4R print sheet, single strip, individual poses, and .webm Boomerang per session timestamp and serves /gallery/:timestamp over local Wi-Fi.",
        },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
