import type { LocalizedText } from "./profile";

export type ProjectCategory = "software" | "infrastructure" | "venture";
export type DiagramType =
  | "eform"
  | "coupon"
  | "dashboard"
  | "inventory"
  | "network"
  | "kalz"
  | "clientWeb";

export interface ProjectScreenshot {
  src: string;
  label: LocalizedText;
  caption: LocalizedText;
  urlBar: string;
  kind: "live" | "interface";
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
    slug: "e-form-workflow",
    year: "2025",
    category: "software",
    categoryLabel: {
      id: "Sistem Internal",
      en: "Internal System",
    },
    diagramType: "eform",
    title: {
      id: "E-Form & Digital Approval Engine",
      en: "E-Form & Digital Approval Engine",
    },
    subtitle: {
      id: "Digitalisasi pengajuan operasional dan persetujuan berjenjang tanpa kertas",
      en: "Paperless operational requests and multi-tier approval automation",
    },
    oneLiner: {
      id: "Mengganti tumpukan formulir kertas dan follow-up chat manual menjadi alur persetujuan digital yang terlacak penuh.",
      en: "Replaced paper request forms and ad-hoc chat follow-ups with a fully auditable multi-stage approval workflow.",
    },
    highlightTag: {
      id: "100% Paperless · Approval Real-Time",
      en: "100% Paperless · Real-Time Tracking",
    },
    role: {
      id: "System Architect & Full-Stack Developer",
      en: "System Architect & Full-Stack Developer",
    },
    scope: {
      id: "Workflow Engine, RBAC, Audit Trail, PDF Generator",
      en: "Workflow Engine, RBAC, Audit Trail, PDF Generator",
    },
    screenshots: [
      {
        src: "/screenshots/eform-main.png",
        label: { id: "Portal Pengajuan", en: "Requests Portal" },
        caption: {
          id: "Antrean pengajuan lintas divisi lengkap dengan indikator progres approval berjenjang dan SLA real-time.",
          en: "Cross-department submission queue with live multi-tier approval progress and SLA visibility.",
        },
        urlBar: "intranet.internal/eform",
        kind: "interface",
      },
      {
        src: "/screenshots/eform-detail.png",
        label: { id: "Detail & Audit Trail", en: "Detail & Audit Trail" },
        caption: {
          id: "Detail dokumen bernomor otomatis beserta riwayat persetujuan permanen (timestamp & aktor) dan ekspor PDF terverifikasi.",
          en: "Auto-numbered request detail with immutable actor/timestamp approval history and verified PDF export.",
        },
        urlBar: "intranet.internal/eform/EF-2025-0412",
        kind: "interface",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Role-Based Access",
      "PostgreSQL",
      "Workflow State Machine",
      "PDF Export",
    ],
    problem: {
      headline: {
        id: "Formulir tercecer, tanda tangan menumpuk di meja, dan tidak ada yang tahu status pengajuan.",
        en: "Lost paper slips, signatures stalled on desks, and zero visibility into request status.",
      },
      narrative: {
        id: "Pengajuan rutin antar divisi — mulai dari permintaan barang, izin kerja/lembur, permintaan support IT, hingga persetujuan GA & Finance — sebelumnya mengandalkan formulir cetak atau pesan chat yang tidak terstruktur. Pemohon sering harus mengejar tanda tangan secara fisik dari satu ruangan ke ruangan lain, sementara saat audit internal tim harus membongkar ordner manual satu per satu.",
        en: "Cross-departmental requests — equipment requisitions, overtime/leave permits, IT tickets, and GA/Finance sign-offs — relied on printed forms and scattered chat threads. Requesters chased physical signatures across rooms, approvals stalled whenever a manager was offsite, and internal audits meant digging through physical binders.",
      },
      painPoints: [
        {
          id: "Siklus persetujuan memakan waktu 2–4 hari kerja karena approver sering di lapangan atau beda shift.",
          en: "Approval turnaround took 2–4 business days when approvers were onsite or across shifts.",
        },
        {
          id: "Formulir fisik rentan hilang, tidak terbaca, atau terisi tidak lengkap sebelum masuk ke bagian eksekusi.",
          en: "Physical forms were frequently misplaced, illegible, or submitted with missing mandatory fields.",
        },
        {
          id: "Tidak ada riwayat timestamp siapa menyetujui, menolak, atau merevisi dokumen pada jam berapa.",
          en: "No reliable audit history showing who approved, rejected, or revised a document and when.",
        },
        {
          id: "Rekap bulanan harus diketik ulang secara manual ke Excel oleh admin.",
          en: "Monthly summaries had to be manually re-keyed into Excel by administrative staff.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Satu portal E-Form dengan validasi ketat, routing persetujuan otomatis, dan rekam jejak permanen.",
        en: "A unified E-Form portal with strict schema validation, automated routing, and immutable audit logs.",
      },
      narrative: {
        id: "Saya merancang platform E-Form berbasis web yang memodelkan setiap jenis pengajuan sebagai state machine yang terukur. Saat pengguna mengisi form, sistem memvalidasi kelengkapan input dan lampiran sejak awal, lalu meneruskannya otomatis ke rantai approver sesuai departemen dan batas wewenang (Requester → Supervisor → Manager → Eksekutor).",
        en: "I designed a web-based E-Form platform modeling every request type as a deterministic state machine. Submissions validate required fields and attachments up front, then automatically route through the configured authority chain (Requester → Supervisor → Manager → Fulfillment).",
      },
      keyDecisions: [
        {
          id: "Routing berbasis peran & departemen sehingga approver cukup membuka tautan di ponsel atau desktop untuk menyetujui atau meminta revisi dengan catatan.",
          en: "Department- and role-based routing allowing approvers to review, approve, or request revisions from desktop or mobile.",
        },
        {
          id: "Timeline status transparan (Draft → Submitted → Reviewed → Approved → Completed) disertai cap waktu dan identitas approver.",
          en: "Transparent status timeline (Draft → Submitted → Reviewed → Approved → Completed) with timestamps and actor logs.",
        },
        {
          id: "Penomoran dokumen otomatis (auto-numbering) dan cetak PDF terstandar untuk kebutuhan arsip atau lampiran eksternal.",
          en: "Automatic document numbering and standardized PDF export for external compliance or archiving.",
        },
        {
          id: "Hak akses granular (RBAC) memastikan setiap divisi hanya melihat dokumen yang relevan dengan wewenangnya.",
          en: "Granular RBAC ensuring each department only views records within its authorization boundary.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Alur birokrasi internal berubah dari hambatan menjadi mesin yang bisa diaudit dalam detik.",
        en: "Internal paperwork shifted from an operational bottleneck into an auditable workflow.",
      },
      narrative: {
        id: "Setelah diadopsi, waktu tunggu tanda tangan turun tajam karena tidak lagi bergantung pada kehadiran fisik di meja. Tim operasional bisa melacak antrean secara mandiri tanpa harus menanyakan status berulang kali, dan pencarian dokumen saat audit cukup lewat filter nomor atau tanggal.",
        en: "Once deployed, signature wait times dropped sharply because sign-offs no longer waited for physical desk presence. Staff track request progress independently, and audit retrieval became a 5-second search instead of an afternoon binder hunt.",
      },
      metrics: [
        {
          value: "Menit, bukan hari",
          label: { id: "Kecepatan Approval", en: "Approval Turnaround" },
          detail: {
            id: "Persetujuan lintas level bisa diproses langsung dari desktop maupun mobile.",
            en: "Cross-tier approvals completed directly from desktop or mobile.",
          },
        },
        {
          value: "0 Dokumen Hilang",
          label: { id: "Integritas Arsip", en: "Record Integrity" },
          detail: {
            id: "Setiap pengajuan tersimpan terpusat lengkap dengan lampiran dan histori revisi.",
            en: "Every submission is centrally archived with attachments and revision history.",
          },
        },
        {
          value: "1-Klik Rekap",
          label: { id: "Efisiensi Admin", en: "Admin Overhead" },
          detail: {
            id: "Menghilangkan input ulang manual ke spreadsheet untuk laporan bulanan.",
            en: "Eliminated manual re-entry into spreadsheets for monthly reporting.",
          },
        },
      ],
      outcomes: [
        {
          id: "Pengurangan signifikan penggunaan kertas cetak dan biaya penyimpanan arsip fisik.",
          en: "Substantial reduction in paper printing and physical archive storage.",
        },
        {
          id: "Transparansi penuh terhadap titik macet (bottleneck) pada tahapan persetujuan tertentu.",
          en: "Full visibility into where requests stall across approval stages.",
        },
        {
          id: "Siap audit kapan saja berkat audit trail yang mencatat waktu, aktor, dan alasan penolakan/revisi.",
          en: "Always audit-ready with complete actor, timestamp, and revision reason logs.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Form & Validation Layer",
        tech: "React / TypeScript Schema",
        detail: {
          id: "Validasi sisi klien & server mencegah pengajuan setengah jadi masuk ke antrean approver.",
          en: "Client and server schema validation prevents incomplete requests from entering the approval queue.",
        },
      },
      {
        layer: "02 · Approval State Machine",
        tech: "RBAC + Escalation Rules",
        detail: {
          id: "Menentukan rantai persetujuan otomatis berdasarkan jenis form, divisi, dan threshold nilai.",
          en: "Automatically resolves approval chains by form type, department, and value thresholds.",
        },
      },
      {
        layer: "03 · Audit & Document Vault",
        tech: "Relational DB + PDF Engine",
        detail: {
          id: "Menyimpan log perubahan status yang tidak dapat dimodifikasi serta ekspor PDF terverifikasi.",
          en: "Stores immutable status transition logs and generates verified PDF records on demand.",
        },
      },
    ],
  },
  {
    index: "02",
    slug: "digital-coupon-system",
    year: "2025",
    category: "software",
    categoryLabel: {
      id: "Kontrol Operasional",
      en: "Operational Control",
    },
    diagramType: "coupon",
    title: {
      id: "Digital Coupon & Voucher Platform",
      en: "Digital Coupon & Voucher Platform",
    },
    subtitle: {
      id: "Distribusi, validasi QR sekali pakai, dan rekonsiliasi kupon operasional otomatis",
      en: "Controlled voucher issuance, single-use QR redemption, and automated reconciliation",
    },
    oneLiner: {
      id: "Menutup kebocoran kupon fisik dengan validasi QR real-time, pembatasan kuota otomatis, dan settlement vendor tanpa hitung manual.",
      en: "Closed physical coupon leakage with real-time QR redemption, automated quota enforcement, and instant vendor settlement.",
    },
    highlightTag: {
      id: "Anti-Duplikasi · Rekonsiliasi Instan",
      en: "Zero-Duplicate · Instant Settlement",
    },
    role: {
      id: "Full-Stack Engineer",
      en: "Full-Stack Engineer",
    },
    scope: {
      id: "Token Issuance, QR Scanner Redemption, Quota Rules, Finance Report",
      en: "Token Issuance, QR Scanner Redemption, Quota Rules, Finance Report",
    },
    screenshots: [
      {
        src: "/screenshots/coupon-main.png",
        label: { id: "Konsol Distribusi & Shift", en: "Issuance & Shift Control" },
        caption: {
          id: "Pemantauan kuota kupon per shift, feed penukaran langsung, dan ringkasan settlement vendor tanpa selisih.",
          en: "Live shift quota monitoring, real-time redemption ledger, and zero-variance vendor settlement.",
        },
        urlBar: "intranet.internal/coupon/console",
        kind: "interface",
      },
      {
        src: "/screenshots/coupon-scanner.png",
        label: { id: "QR Pass & Atomic Lock", en: "QR Pass & Atomic Lock" },
        caption: {
          id: "Tampilan kartu kupon QR digital dan terminal operator yang memblokir scan ulang secara atomik (< 2 detik).",
          en: "Digital QR voucher pass paired with operator scanner terminal rejecting duplicate redemptions atomically.",
        },
        urlBar: "intranet.internal/coupon/verify",
        kind: "interface",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Unique QR / Token",
      "Atomic Redemption",
      "PostgreSQL",
      "CSV / Report Export",
    ],
    problem: {
      headline: {
        id: "Kupon kertas mudah digandakan, kuota sulit dikontrol, dan hitung rekonsiliasi akhir bulan melelahkan.",
        en: "Paper coupons invited duplication, blurred quota control, and turned month-end reconciliation into manual counting.",
      },
      narrative: {
        id: "Pengelolaan kupon fisik (seperti kupon makan karyawan, kupon operasional shift, atau voucher layanan) sering menghadapi masalah klasik: kertas sobek atau tercecer, risiko klaim ganda, ketidaksinkronan antara jumlah kupon yang dicetak dengan yang ditagihkan vendor, serta proses hitung manual tumpukan sobekan kupon setiap akhir periode.",
        en: "Managing physical coupons (employee meal vouchers, shift allowances, or promotional passes) suffered from recurring leakage: lost or damaged slips, duplicate claims, mismatches between issued counts and vendor invoices, and tedious manual counting of paper stubs at period close.",
      },
      painPoints: [
        {
          id: "Rentan pemalsuan, fotokopi, atau penukaran ganda karena tidak ada verifikasi status secara langsung.",
          en: "Vulnerable to photocopying or double redemption with no live validation check.",
        },
        {
          id: "Sulit menerapkan batas kuota harian/per-shift atau tanggal kedaluwarsa secara disiplin.",
          en: "Hard to enforce strict daily/shift quotas or automatic expiration rules.",
        },
        {
          id: "Selisih angka antara catatan HR/GA dan tagihan vendor memicu pengecekan ulang manual yang lama.",
          en: "Discrepancies between internal records and vendor billing triggered slow manual recounts.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Kupon berbasis token unik & QR yang dikunci secara atomik saat pemindaian pertama.",
        en: "Unique token & QR vouchers locked atomically on the very first scan.",
      },
      narrative: {
        id: "Saya membangun sistem penerbitan dan penukaran kupon digital. Setiap kupon dibuat sebagai token unik dengan aturan masa berlaku, kategori, dan penerima/departemen. Saat ditukarkan di titik layanan, petugas cukup memindai QR — transaksi dikunci secara atomik di database sehingga pemindaian kedua otomatis ditolak dengan alasan yang jelas.",
        en: "I engineered a digital issuance and redemption platform. Each voucher carries a unique token bound to validity windows, category, and recipient/department rules. At redemption, staff scan the QR code and an atomic database transaction marks it consumed — immediately rejecting any replay or expired token.",
      },
      keyDecisions: [
        {
          id: "Validasi atomik (single-use lock) di level database untuk mencegah race condition atau penukaran ganda.",
          en: "Database-level atomic single-use locks preventing race conditions and double redemptions.",
        },
        {
          id: "Alokasi kuota otomatis per periode/shift serta kadaluwarsa otomatis tanpa perlu penarikan kertas fisik.",
          en: "Automated per-shift/period quota allocation and expiration without physical collection.",
        },
        {
          id: "Dashboard rekonsiliasi real-time yang memisahkan kupon diterbitkan, terpakai, dan kedaluwarsa untuk Finance & Vendor.",
          en: "Real-time reconciliation ledger separating issued, redeemed, and expired counts for Finance and Vendors.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Biaya operasional lebih terjaga dan tutup buku vendor selesai tanpa drama selisih.",
        en: "Tighter operational spend control and dispute-free vendor billing.",
      },
      narrative: {
        id: "Klaim fiktif dan duplikasi berhenti total karena setiap penukaran tercatat dengan stempel waktu dan lokasi/operator. Finance dan vendor melihat angka yang sama persis secara langsung, mengubah proses rekonsiliasi bulanan yang biasanya memakan waktu berjam-jam menjadi ekspor laporan satu klik.",
        en: "Duplicate and ghost redemptions dropped to zero because every scan logs timestamp and operator identity. Finance and vendors share one source of truth, collapsing hours of stub-counting into a single verified export.",
      },
      metrics: [
        {
          value: "0% Duplikasi",
          label: { id: "Validasi Atomik", en: "Atomic Validation" },
          detail: {
            id: "Setiap kode hanya dapat ditebus satu kali dan langsung terkunci secara real-time.",
            en: "Every token can only be redeemed once and locks instantly in real time.",
          },
        },
        {
          value: "< 2 Detik",
          label: { id: "Waktu Verifikasi", en: "Scan Verification" },
          detail: {
            id: "Pemindaian QR cepat di titik penukaran tanpa antrean panjang.",
            en: "Instant QR verification at redemption desks without queue buildup.",
          },
        },
        {
          value: "100% Sinkron",
          label: { id: "Rekonsiliasi Finance", en: "Finance Reconciliation" },
          detail: {
            id: "Angka pemakaian antara operasional dan tagihan vendor tercatat dari sumber yang sama.",
            en: "Operational usage and vendor billing pull from the exact same immutable ledger.",
          },
        },
      ],
      outcomes: [
        {
          id: "Menghilangkan biaya cetak kupon berkala serta risiko kehilangan stok kupon fisik.",
          en: "Eliminated recurring printing costs and physical coupon stock loss.",
        },
        {
          id: "Pola pemakaian kupon per jam/shift terlihat jelas sehingga perencanaan stok vendor lebih akurat.",
          en: "Clear hourly/shift redemption curves enable accurate vendor supply planning.",
        },
        {
          id: "Penerbitan massal untuk ratusan penerima cukup dilakukan sekali klik berdasarkan daftar aktif.",
          en: "Batch issuance for hundreds of recipients executes in seconds from active rosters.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Quota & Issuance Engine",
        tech: "Batch Generator + Expiry Rules",
        detail: {
          id: "Membuat token unik berdasarkan eligibility departemen, shift, dan tanggal aktif.",
          en: "Generates unique tokens governed by department eligibility, shift windows, and expiry dates.",
        },
      },
      {
        layer: "02 · Atomic Redemption API",
        tech: "Transactional Lock + QR Verify",
        detail: {
          id: "Memverifikasi validitas dan mengunci status kupon dalam satu transaksi database.",
          en: "Verifies token validity and commits redemption state inside a single database transaction.",
        },
      },
      {
        layer: "03 · Settlement Ledger",
        tech: "Real-Time Aggregation & Export",
        detail: {
          id: "Menyajikan laporan pemakaian siap rekonsiliasi bagi tim internal maupun vendor.",
          en: "Produces settlement-ready summaries shared cleanly across internal finance and vendors.",
        },
      },
    ],
  },
  {
    index: "03",
    slug: "operational-dashboard",
    year: "2025",
    category: "software",
    categoryLabel: {
      id: "Data & Monitoring",
      en: "Data & Monitoring",
    },
    diagramType: "dashboard",
    title: {
      id: "Executive & Operational Dashboard",
      en: "Executive & Operational Dashboard",
    },
    subtitle: {
      id: "Konsolidasi KPI lintas divisi dari spreadsheet terpisah ke satu layar monitoring live",
      en: "Consolidating fragmented spreadsheets into a single live operational command surface",
    },
    oneLiner: {
      id: "Menyatukan metrik operasional, tiket, dan performa harian dalam antarmuka ringkas yang mempercepat pengambilan keputusan.",
      en: "Unified daily operational KPIs, SLA metrics, and anomaly alerts into a focused decision-making workspace.",
    },
    highlightTag: {
      id: "Live KPI · Zero Rekap Manual",
      en: "Live KPIs · Zero Manual Rollups",
    },
    role: {
      id: "Product Engineer & Data UI Architect",
      en: "Product Engineer & Data UI Architect",
    },
    scope: {
      id: "Data Aggregation, Interactive Charts, Drill-Down Filters, Alerting",
      en: "Data Aggregation, Interactive Charts, Drill-Down Filters, Alerting",
    },
    screenshots: [
      {
        src: "/screenshots/dashboard-main.png",
        label: { id: "Ringkasan Eksekutif", en: "Executive Overview" },
        caption: {
          id: "Layar komando KPI live yang menggabungkan E-Form SLA, akurasi stok, rekonsiliasi kupon, dan uptime jaringan.",
          en: "Unified KPI command screen consolidating E-Form SLA, stock accuracy, coupon settlement, and network uptime.",
        },
        urlBar: "intranet.internal/ops-dashboard",
        kind: "interface",
      },
      {
        src: "/screenshots/dashboard-dept.png",
        label: { id: "Drill-Down Divisi", en: "Department SLA Drill-Down" },
        caption: {
          id: "Perbandingan SLA antar divisi dengan ekspor PDF rapat otomatis dan penghematan waktu rekap mingguan.",
          en: "Cross-department SLA breakdown with automated management PDF export and saved weekly reporting hours.",
        },
        urlBar: "intranet.internal/ops-dashboard/departments",
        kind: "interface",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "SQL Views",
      "Interactive Telemetry",
      "Role-Scoped Views",
    ],
    problem: {
      headline: {
        id: "Keputusan manajemen selalu terlambat seminggu karena menunggu rekap Excel manual.",
        en: "Leadership decisions lagged by a week while teams compiled manual Excel rollups.",
      },
      narrative: {
        id: "Data penting perusahaan tersebar di berbagai file spreadsheet, log aplikasi internal, dan laporan harian tiap bagian. Setiap menjelang rapat evaluasi, staf harus menyalin dan menggabungkan data secara manual — proses yang bukan hanya menyita waktu berjam-jam, tetapi juga rawan salah rumus dan membuat anomali lapangan baru diketahui setelah dampaknya membesar.",
        en: "Operational metrics lived across isolated Excel workbooks, internal logs, and daily shift reports. Before every review meeting, staff spent hours copy-pasting tables together — introducing formula drift and surfacing operational bottlenecks days after they had already compounded.",
      },
      painPoints: [
        {
          id: "Keterlambatan informasi (reporting lag) membuat tindakan korektif selalu bersifat reaktif.",
          en: "Reporting lag forced management into reactive firefighting instead of early intervention.",
        },
        {
          id: "Versi angka antar departemen sering berbeda karena definisi rumus manual tidak seragam.",
          en: "Conflicting numbers across departments caused by inconsistent manual spreadsheet formulas.",
        },
        {
          id: "Sulit melakukan drill-down dari ringkasan eksekutif ke transaksi detail saat rapat berlangsung.",
          en: "Impossible to drill down from high-level totals into underlying operational records during reviews.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Satu sumber kebenaran real-time dengan hierarki metrik yang jernih dan bisa ditelusuri.",
        en: "One live source of truth with calm visual hierarchy and instant drill-down.",
      },
      narrative: {
        id: "Saya merancang dashboard terpusat yang menarik data langsung dari sumber transaksional (E-Form, Inventaris, Kupon, & log operasional) melalui lapisan agregasi yang terstandar. Alih-alih menjejali layar dengan puluhan grafik hiasan, setiap panel didesain menjawab pertanyaan spesifik: apa yang sehat, apa yang melewati ambang batas, dan item mana yang butuh tindakan hari ini.",
        en: "I designed a centralized dashboard pulling directly from transactional sources (E-Forms, Inventory, Coupons, and operational logs) through standardized aggregation queries. Instead of vanity charts, each view answers three direct questions: what is healthy, what crossed a threshold, and what needs action today.",
      },
      keyDecisions: [
        {
          id: "Hirarki tiga lapis: Ringkasan Eksekutif (KPI utama) → Tren Perbandingan Periode → Tabel Drill-Down item bermasalah.",
          en: "Three-tier visual hierarchy: Executive KPIs → Period-over-Period Trends → Actionable Exception Tables.",
        },
        {
          id: "Filter cepat lintas rentang tanggal, departemen, dan status tanpa reload halaman yang berat.",
          en: "Instant filtering across date windows, departments, and status states without clunky page reloads.",
        },
        {
          id: "Penanda ambang batas otomatis (threshold indicator) untuk mendeteksi antrean menumpuk, stok menipis, atau penurunan SLA.",
          en: "Automated threshold indicators highlighting backlog spikes, low-stock items, or SLA drift.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Rapat operasional lebih singkat, fokus pada solusi, bukan lagi berdebat soal angka siapa yang benar.",
        en: "Shorter operational reviews focused on action rather than debating whose spreadsheet is right.",
      },
      narrative: {
        id: "Manajemen kini memantau denyut operasional kapan saja tanpa menunggu akhir minggu. Jam kerja yang sebelumnya habis untuk membuat laporan berulang dialihkan ke perbaikan proses di lapangan.",
        en: "Leadership monitors operational health anytime without waiting for Friday reports. Hours previously burned assembling slides and spreadsheets are reclaimed for actual process improvement.",
      },
      metrics: [
        {
          value: "Real-Time",
          label: { id: "Visibilitas Data", en: "Data Freshness" },
          detail: {
            id: "Data operasional tersinkronisasi langsung tanpa jeda rekap mingguan.",
            en: "Operational metrics reflect live system activity without weekly manual lags.",
          },
        },
        {
          value: "1 Sumber",
          label: { id: "Konsistensi Metrik", en: "Metric Alignment" },
          detail: {
            id: "Definisi KPI seragam di seluruh divisi sehingga tidak ada lagi perbedaan versi angka.",
            en: "Single formula definition shared across departments — zero conflicting numbers.",
          },
        },
        {
          value: "Deteksi Dini",
          label: { id: "Respons Anomali", en: "Anomaly Response" },
          detail: {
            id: "Indikator status menyorot bottleneck sebelum mengganggu target operasional.",
            en: "Threshold alerts surface bottlenecks before they impact operational targets.",
          },
        },
      ],
      outcomes: [
        {
          id: "Menghemat jam kerja rutin staf admin dan supervisor dalam menyiapkan laporan evaluasi.",
          en: "Saved recurring weekly reporting hours for admins and operational supervisors.",
        },
        {
          id: "Memungkinkan ekspor ringkasan manajemen dalam format rapi untuk dokumentasi rapat.",
          en: "Clean one-click reporting exports ready for management meetings.",
        },
        {
          id: "Tampilan tetap cepat dan nyaman dibaca di layar lebar ruang kontrol maupun laptop manajer.",
          en: "Fast, uncluttered readability across control-room monitors and executive laptops alike.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Unified Data Aggregation",
        tech: "Parameterized SQL / Indexed Views",
        detail: {
          id: "Menyatukan metrik lintas modul internal menjadi skema KPI yang konsisten dan cepat di-query.",
          en: "Normalizes metrics from internal modules into fast, indexed KPI queries.",
        },
      },
      {
        layer: "02 · Threshold & Signal Engine",
        tech: "Server-Computed Status Rules",
        detail: {
          id: "Menghitung deviasi SLA, antrean macet, dan anomali secara otomatis di sisi server.",
          en: "Evaluates SLA drift, queue bottlenecks, and threshold breaches server-side.",
        },
      },
      {
        layer: "03 · High-Clarity UI Layer",
        tech: "Next.js + Modular Telemetry Cards",
        detail: {
          id: "Antarmuka minimalis bebas clutter dengan filter interaktif dan drill-down instan.",
          en: "Clutter-free interface with instant cross-filtering and record-level drill-down.",
        },
      },
    ],
  },
  {
    index: "04",
    slug: "inventory-asset-system",
    year: "2024",
    category: "software",
    categoryLabel: {
      id: "Inventaris & Aset",
      en: "Inventory & Assets",
    },
    diagramType: "inventory",
    title: {
      id: "Inventory & IT Asset Management",
      en: "Inventory & IT Asset Management",
    },
    subtitle: {
      id: "Kontrol stok masuk-keluar, pelacakan pemegang aset, dan stock opname cepat berbasis QR",
      en: "Transaction-backed stock ledger, asset custody tracking, and rapid QR stock-takes",
    },
    oneLiner: {
      id: "Menghilangkan selisih stok antara catatan dan fisik gudang serta mendokumentasikan siklus hidup setiap aset perangkat.",
      en: "Eliminated ghost inventory discrepancies and established clear chain-of-custody across IT and warehouse assets.",
    },
    highlightTag: {
      id: "Ledger Transaksi · Low-Stock Alert",
      en: "Immutable Ledger · Low-Stock Alerts",
    },
    role: {
      id: "Full-Stack Systems Engineer",
      en: "Full-Stack Systems Engineer",
    },
    scope: {
      id: "Stock Ledger, Asset Custody, Minimum Threshold Alerts, Opname Mode",
      en: "Stock Ledger, Asset Custody, Minimum Threshold Alerts, Opname Mode",
    },
    screenshots: [
      {
        src: "/screenshots/inventory-main.png",
        label: { id: "Buku Besar Stok", en: "Stock Ledger" },
        caption: {
          id: "Saldo SKU yang diturunkan otomatis dari mutasi masuk/keluar, lengkap dengan peringatan safety stock.",
          en: "SKU balances derived automatically from append-only inbound/outbound movements with safety-stock alerts.",
        },
        urlBar: "intranet.internal/inventory/ledger",
        kind: "interface",
      },
      {
        src: "/screenshots/inventory-custody.png",
        label: { id: "QR Asset & Opname", en: "QR Asset & Opname" },
        caption: {
          id: "Identitas label QR untuk perangkat jaringan/IT, chain-of-custody pemegang aset, dan hasil verifikasi opname.",
          en: "QR hardware label tagging, digital chain-of-custody records, and zero-variance physical stock-take verification.",
        },
        urlBar: "intranet.internal/inventory/opname-qr",
        kind: "interface",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "QR Asset Tagging",
      "Stock Ledger",
      "Audit History",
    ],
    problem: {
      headline: {
        id: "Catatan stok di spreadsheet selalu meleset dari fisik gudang, dan perangkat sering tak jelas posisinya.",
        en: "Spreadsheet stock counts drifted from warehouse reality, and company hardware vanished into untracked handoffs.",
      },
      narrative: {
        id: "Ketika keluar-masuk spare part, consumable, dan perangkat IT (laptop, switch, access point, printer) hanya dicatat pada lembar Excel terpisah, satu kali lupa update langsung membuat angka saldo tidak bisa dipercaya. Akibatnya, barang kritis mendadak habis saat dibutuhkan, pembelian ganda sering terjadi, dan proses stock opname tahunan selalu penuh selisih.",
        en: "When spare parts, consumables, and IT hardware (laptops, switches, APs, printers) were tracked in ad-hoc spreadsheets, a single missed update broke trust in the numbers. Critical consumables ran out unannounced, duplicate purchases occurred, and physical audits always surfaced unexplained variances.",
      },
      painPoints: [
        {
          id: "Angka stok di file sering berbeda dari rak fisik karena perubahan saldo ditimpa langsung tanpa histori mutasi.",
          en: "Stock balances drifted from shelves because numbers were overwritten directly without movement logs.",
        },
        {
          id: "Tidak ada peringatan dini ketika stok suku cadang atau consumable turun di bawah batas aman.",
          en: "No proactive warning when critical spares or consumables fell below safety thresholds.",
        },
        {
          id: "Serah terima aset IT antar karyawan atau perpindahan lokasi perangkat tidak terdokumentasi rapi.",
          en: "IT hardware handoffs between staff or site relocations lacked traceable custody records.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Arsitektur buku besar mutasi (stock ledger) ditambah pelabelan QR dan rantai serah terima aset.",
        en: "An append-only movement ledger paired with QR asset tags and digital custody handoffs.",
      },
      narrative: {
        id: "Alih-alih mengizinkan angka stok diedit sembarangan, saya menerapkan model buku besar transaksi: setiap barang masuk (inbound), keluar (outbound), penyesuaian (adjustment), atau mutasi pemegang aset tercatat sebagai transaksi permanen yang otomatis menghitung saldo terkini. Setiap perangkat diberi label QR unik agar pemeriksaan lapangan tinggal pindai.",
        en: "Instead of allowing direct overwrites to stock counts, I implemented an append-only ledger model: every inbound receipt, outbound issue, adjustment, and custody transfer creates an immutable movement entry that derives current stock automatically. Assets receive unique QR labels for instant field verification.",
      },
      keyDecisions: [
        {
          id: "Saldo stok selalu diturunkan dari riwayat transaksi masuk/keluar sehingga setiap selisih bisa ditelusuri siapa dan kapan terjadinya.",
          en: "Balances derived strictly from inbound/outbound movements so every discrepancy traces back to an exact event.",
        },
        {
          id: "Aturan batas minimum stok (reorder point) per item yang memunculkan penanda otomatis sebelum barang benar-benar kosong.",
          en: "Per-SKU minimum stock thresholds triggering automatic reorder alerts before stockouts happen.",
        },
        {
          id: "Profil siklus hidup aset (Procurement → Assigned → Maintenance → Retired) lengkap dengan histori pemegang.",
          en: "Full asset lifecycle tracking (Procurement → Assigned → Maintenance → Retired) with custody timeline.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Akurasi stok konsisten, tidak ada lagi pembelian panik, dan audit aset jauh lebih singkat.",
        en: "Consistent stock accuracy, no more panic purchasing, and dramatically faster asset audits.",
      },
      narrative: {
        id: "Tim operasional dan IT kini memiliki visibilitas penuh terhadap barang yang tersedia, lokasi penyimpanan, dan siapa pemegang tiap perangkat. Stock opname yang sebelumnya melelahkan kini tinggal mencocokkan hasil pindai QR dengan buku besar sistem.",
        en: "Operations and IT gained immediate clarity on available spares, shelf locations, and hardware ownership. Stock-takes transformed from manual clipboard reconciliations into quick QR scans verified against the live ledger.",
      },
      metrics: [
        {
          value: "100% Terlacak",
          label: { id: "Riwayat Mutasi", en: "Movement Traceability" },
          detail: {
            id: "Setiap perubahan stok dan serah terima aset tercatat lengkap dengan aktor dan alasan.",
            en: "Every stock delta and hardware transfer logs actor, timestamp, and reason.",
          },
        },
        {
          value: "Auto-Alert",
          label: { id: "Pencegahan Stockout", en: "Stockout Prevention" },
          detail: {
            id: "Notifikasi batas aman memicu restock tepat waktu sebelum operasional terganggu.",
            en: "Reorder alerts trigger timely replenishment before operations stall.",
          },
        },
        {
          value: "Scan & Cocok",
          label: { id: "Kecepatan Opname", en: "Audit Speed" },
          detail: {
            id: "Label QR mempercepat verifikasi fisik aset di gudang maupun ruang kerja.",
            en: "QR asset tags accelerate physical audits across warehouses and offices.",
          },
        },
      ],
      outcomes: [
        {
          id: "Mencegah pembelian barang duplikat karena stok aktual mudah dicek sebelum menerbitkan PO.",
          en: "Prevented duplicate purchasing by making actual available stock verifiable before issuing POs.",
        },
        {
          id: "Memperjelas akuntabilitas perangkat kerja saat onboarding maupun offboarding karyawan.",
          en: "Clear hardware accountability during employee onboarding and offboarding.",
        },
        {
          id: "Terintegrasi mulus dengan modul E-Form permintaan barang dan Dashboard eksekutif.",
          en: "Integrates cleanly with the E-Form requisition workflow and executive monitoring dashboard.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Immutable Stock Ledger",
        tech: "Append-Only Transactions",
        detail: {
          id: "Menghindari overwrite angka manual; semua saldo adalah akumulasi transaksi terverifikasi.",
          en: "Prevents silent edits; current balances are always calculated from verified movements.",
        },
      },
      {
        layer: "02 · Asset Custody & QR Identity",
        tech: "QR Code + Lifecycle State",
        detail: {
          id: "Mengikat perangkat fisik ke identitas digital, lokasi, kondisi, dan penanggung jawab.",
          en: "Binds physical hardware to digital identity, location, condition, and current custodian.",
        },
      },
      {
        layer: "03 · Reorder & Opname Engine",
        tech: "Threshold Rules + Variance Diff",
        detail: {
          id: "Mendeteksi item di bawah safety stock serta menghitung selisih opname otomatis.",
          en: "Flags items below safety thresholds and computes physical-vs-system audit variances automatically.",
        },
      },
    ],
  },
  {
    index: "05",
    slug: "enterprise-network-relayout",
    year: "2025",
    category: "infrastructure",
    categoryLabel: {
      id: "Jaringan & Keamanan",
      en: "Network & Security",
    },
    diagramType: "network",
    title: {
      id: "Enterprise Network Relayout: FortiGate, VLAN, L2/L3 Switch & Huawei Mesh AP",
      en: "Enterprise Network Relayout: FortiGate, VLAN, L2/L3 Switch & Huawei Mesh AP",
    },
    subtitle: {
      id: "Perancangan ulang topologi jaringan terisolasi, aman, dan wireless seamless roaming",
      en: "Re-architecting a flat office/plant network into a segmented, resilient enterprise fabric",
    },
    oneLiner: {
      id: "Memigrasikan jaringan flat yang sering putus & rawan konflik IP ke arsitektur FortiGate NGFW, segmentasi VLAN, L2/L3 Switch, dan Huawei Mesh AP.",
      en: "Migrated an unstable flat network into a segmented FortiGate NGFW, L3/L2 managed switching, VLAN, and Huawei Mesh wireless architecture.",
    },
    highlightTag: {
      id: "FortiGate · VLAN · L2/L3 · Huawei Mesh",
      en: "FortiGate · VLAN · L2/L3 · Huawei Mesh",
    },
    role: {
      id: "Lead Network & Infrastructure Engineer",
      en: "Lead Network & Infrastructure Engineer",
    },
    scope: {
      id: "Firewall Architecture, VLAN Design, Switching Backbone, Wireless Mesh & Cutover",
      en: "Firewall Architecture, VLAN Design, Switching Backbone, Wireless Mesh & Cutover",
    },
    screenshots: [
      {
        src: "/screenshots/network-topology.png",
        label: { id: "Topologi FortiGate & VLAN", en: "FortiGate & VLAN Fabric" },
        caption: {
          id: "Blueprint produksi: Dual-WAN SD-WAN FortiGate NGFW, L3 Core Switch, L2 Access PoE+, dan isolasi 6 zona 802.1Q VLAN.",
          en: "Production topology: Dual-WAN SD-WAN FortiGate NGFW, L3 Core Switch, L2 PoE+ Access Switches, and 6 isolated VLAN zones.",
        },
        urlBar: "noc.internal/topology/production-fabric",
        kind: "interface",
      },
      {
        src: "/screenshots/network-wireless.png",
        label: { id: "RF Survey Huawei Mesh AP", en: "Huawei Mesh RF Survey" },
        caption: {
          id: "Pemetaan sinyal floorplan 5 titik Huawei Enterprise AP (Mesh) dengan seamless roaming dan binding Multi-SSID ke VLAN.",
          en: "Floorplan RF coverage across 5 Huawei Enterprise Mesh APs with seamless roaming and Multi-SSID to VLAN mapping.",
        },
        urlBar: "noc.internal/wireless/huawei-mesh-survey",
        kind: "interface",
      },
    ],
    stack: [
      "FortiGate NGFW",
      "802.1Q VLAN",
      "L3 Core Switch",
      "L2 Access Switch",
      "Huawei Enterprise AP (Mesh)",
      "Dual-WAN SD-WAN",
      "Traffic Shaping",
    ],
    problem: {
      headline: {
        id: "Jaringan flat tanpa sekat: Wi-Fi penuh dead zone, koneksi sering melambat massal, dan risiko keamanan tinggi.",
        en: "A flat, unsegmented network plagued by Wi-Fi dead zones, broadcast storms, and wide-open lateral exposure.",
      },
      narrative: {
        id: "Kondisi infrastruktur jaringan sebelumnya tumbuh secara organik tanpa desain topologi yang terstruktur: seluruh perangkat (server internal, PC staf, mesin/IoT, CCTV, hingga ponsel tamu) berada dalam satu broadcast domain yang sama. Switch unmanaged bertumpuk berantai (daisy-chain), router konsumer kewalahan menangani trafik, dan titik Wi-Fi saling bertabrakan kanal sambil menyisakan banyak area kosong sinyal.",
        en: "The legacy network had grown organically without a structured topology: internal servers, staff workstations, operational IoT/printers, CCTV, and guest phones all shared a single flat broadcast domain. Daisy-chained unmanaged switches caused loops and storms, consumer routers choked under peak traffic, and ad-hoc Wi-Fi routers caused channel interference alongside major dead zones.",
      },
      painPoints: [
        {
          id: "Satu gangguan lokal (loop kabel, broadcast storm, atau perangkat bermasalah) langsung melumpuhkan satu gedung.",
          en: "A single localized fault (cable loop or noisy client) cascaded across the entire site.",
        },
        {
          id: "Tidak ada isolasi keamanan antara perangkat tamu, staf, CCTV, dan server aplikasi internal.",
          en: "Zero security isolation between guest devices, office staff, CCTV streams, and internal servers.",
        },
        {
          id: "Koneksi Wi-Fi terputus saat berpindah ruangan dan banyak area kerja mengalami sinyal lemah (dead zone).",
          en: "Frequent Wi-Fi drops while moving between zones and severe coverage dead zones.",
        },
        {
          id: "Bandwidth tidak terkendali — satu aktivitas unduhan besar atau streaming mengganggu aplikasi kerja & meeting.",
          en: "Uncontrolled bandwidth — heavy downloads or streaming degraded business apps and calls.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Arsitektur jaringan berjenjang: FortiGate NGFW di gerbang, L3/L2 Managed Switch ber-VLAN, dan Huawei Mesh AP merata.",
        en: "Tiered enterprise fabric: FortiGate NGFW at the edge, VLAN-segmented L3/L2 switching, and surveyed Huawei Mesh APs.",
      },
      narrative: {
        id: "Saya melaksanakan audit menyeluruh, pemetaan ulang jalur kabel, dan migrasi bertahap tanpa mengganggu jam kerja utama. Gerbang internet dipusatkan pada FortiGate NGFW dengan kebijakan keamanan & QoS/SD-WAN, tulang punggung menggunakan L3 Core Switch untuk routing inter-VLAN berkecepatan tinggi yang terhubung ke L2 Managed Access Switch per zona, dan jangkauan nirkabel dibangun memakai Huawei Enterprise AP dengan topologi Mesh dan multi-SSID terikat VLAN.",
        en: "I ran a full physical and logical audit, re-mapped structured uplinks, and executed a staged cutover with minimal downtime. Edge routing and inspection moved onto a FortiGate NGFW with SD-WAN failover and traffic shaping; backbone routing runs on an L3 Core Switch feeding L2 Managed Access Switches per zone; wireless coverage was rebuilt using Huawei Enterprise APs in a surveyed Mesh + seamless roaming topology mapped to dedicated VLAN SSIDs.",
      },
      keyDecisions: [
        {
          id: "FortiGate NGFW sebagai pusat keamanan: Dual-WAN failover (SD-WAN), IPS/Web Filtering, Traffic Shaping prioritas aplikasi kerja, dan VPN aman untuk akses remote.",
          en: "FortiGate NGFW edge security: Dual-WAN SD-WAN failover, IPS/Web Filtering, QoS shaping prioritizing business apps, and secure remote VPN.",
        },
        {
          id: "Segmentasi VLAN 802.1Q ketat: VLAN 10 (Management), VLAN 20 (Server & Internal Apps), VLAN 30 (Staff Office), VLAN 40 (Operasional/IoT & Printer), VLAN 50 (CCTV), dan VLAN 99 (Guest terisolasi total).",
          en: "Strict 802.1Q VLAN isolation: VLAN 10 (Mgmt), VLAN 20 (Servers/Internal Apps), VLAN 30 (Office Staff), VLAN 40 (Ops/IoT & Printers), VLAN 50 (CCTV), and VLAN 99 (Isolated Guest).",
        },
        {
          id: "Hierarki L3 Core Switch + L2 Access Switch dengan trunking rapi, STP loop-guard, dan port security untuk menghentikan broadcast storm.",
          en: "L3 Core + L2 Access hierarchy with clean 802.1Q trunks, STP loop-protection, and port security eliminating broadcast storms.",
        },
        {
          id: "Penempatan Huawei Enterprise AP (Mesh & PoE) berdasarkan pemetaan sinyal ruangan sehingga roaming antar area mulus tanpa putus koneksi.",
          en: "Survey-driven Huawei Enterprise AP deployment (PoE + Mesh uplink resilience) delivering smooth roaming without drop-offs.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Jaringan menjadi tenang, terukur, aman per zona, dan tidak lagi menjadi sumber keluhan harian.",
        en: "A calm, predictable, zone-isolated network that stopped generating daily IT fire drills.",
      },
      narrative: {
        id: "Hasil relayout langsung terasa di operasional harian: video conference dan akses aplikasi internal tetap stabil meski trafik sedang padat, perangkat tamu terisolasi penuh dari aset perusahaan, dan ketika ada gangguan di satu segmen, teknisi bisa mengidentifikasi port atau VLAN bermasalah dalam hitungan menit tanpa mengganggu divisi lain.",
        en: "The overhaul immediately paid off in daily operations: video calls and internal apps stay smooth under peak load, guest traffic is completely fenced off from corporate resources, and any port or segment fault can be pinpointed in minutes without collateral downtime.",
      },
      metrics: [
        {
          value: "6 Zona VLAN",
          label: { id: "Isolasi Keamanan", en: "Zone Segmentation" },
          detail: {
            id: "Pemisahan tegas antara Management, Server, Staff, Operasional, CCTV, dan Guest.",
            en: "Strict policy boundaries separating Mgmt, Servers, Staff, Ops/IoT, CCTV, and Guests.",
          },
        },
        {
          value: "Seamless Mesh",
          label: { id: "Cakupan Huawei AP", en: "Huawei AP Coverage" },
          detail: {
            id: "Menghilangkan dead zone serta menjaga roaming mulus saat berpindah area kerja.",
            en: "Eliminated dead zones and enabled smooth handoffs across work areas.",
          },
        },
        {
          value: "Zero Loop-Down",
          label: { id: "Stabilitas Backbone", en: "Backbone Stability" },
          detail: {
            id: "Managed L2/L3 switch dengan proteksi loop & failover WAN menjaga uptime konsisten.",
            en: "Managed L2/L3 switching with loop protection and WAN failover sustaining high uptime.",
          },
        },
      ],
      outcomes: [
        {
          id: "Kualitas internet dan akses aplikasi internal stabil berkat QoS & SD-WAN di FortiGate.",
          en: "Consistent internet and internal app responsiveness via FortiGate QoS & SD-WAN.",
        },
        {
          id: "Risiko penyebaran malware atau akses ilegal antar segmen ditekan drastis lewat firewall policy inter-VLAN.",
          en: "Lateral movement and unauthorized cross-segment access curbed through strict inter-VLAN policies.",
        },
        {
          id: "Dokumentasi topologi, daftar IP/VLAN, dan label kabel memudahkan ekspansi perangkat maupun perawatan tim IT ke depan.",
          en: "Clean topology diagrams, IP/VLAN sheets, and labeled patching simplify future expansion and maintenance.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Edge Security & WAN",
        tech: "FortiGate NGFW (Dual-WAN SD-WAN)",
        detail: {
          id: "Firewall inspeksi paket, failover dua ISP otomatis, QoS bandwidth, dan akses VPN terenkripsi.",
          en: "Next-gen firewall inspection, automated Dual-WAN failover, QoS shaping, and encrypted VPN.",
        },
      },
      {
        layer: "02 · Core & Access Switching",
        tech: "L3 Core Switch + L2 Managed Access",
        detail: {
          id: "Inter-VLAN routing kecepatan wire-speed, 802.1Q trunking, STP protection, dan port-level visibility.",
          en: "Wire-speed inter-VLAN routing, clean 802.1Q trunks, STP loop-guard, and per-port diagnostics.",
        },
      },
      {
        layer: "03 · Wireless Mesh Fabric",
        tech: "Huawei Enterprise AP (Mesh + Multi-SSID)",
        detail: {
          id: "SSID Staff, Operasional, dan Guest dipetakan langsung ke VLAN masing-masing dengan roaming mulus.",
          en: "Dedicated Staff, Ops, and Guest SSIDs bound directly to respective VLANs with seamless roaming.",
        },
      },
    ],
  },
  {
    index: "06",
    slug: "kalz-studio",
    year: "2023—26",
    category: "venture",
    categoryLabel: {
      id: "Usaha & Studio",
      en: "Venture & Studio",
    },
    diagramType: "kalz",
    title: {
      id: "Kalz Studio — Engineer-Led Web & Software Studio",
      en: "Kalz Studio — Engineer-Led Web & Software Studio",
    },
    subtitle: {
      id: "Usaha pengembangan web performa tinggi dan sistem internal bisnis berbasis di Cikarang",
      en: "My independent web systems & custom internal software studio based in Cikarang",
    },
    oneLiner: {
      id: "Studio rekayasa perangkat lunak yang saya kelola untuk membantu perusahaan industri, UMKM, dan agensi APAC membangun web serta aplikasi internal tanpa birokrasi berbelit.",
      en: "An engineer-led studio I operate to build fast web platforms, bespoke internal factory apps, and white-label Next.js systems for APAC clients.",
    },
    highlightTag: {
      id: "kalzstudio.com · Live",
      en: "kalzstudio.com · Live",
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
        id: "Kalz Studio telah dipercaya oleh klien lokal dan korporasi industri seperti PT Adiyasra Utama Solution, PT Anugerah Ladang Sejahtera, PT Selaras Mitra Utama, dan Zahra Stationary, sekaligus menjadi partner teknis terpercaya bagi agensi di Australia & Malaysia dengan overlap zona waktu 3–7 jam harian dari GMT+7.",
        en: "Kalz Studio has earned the trust of local businesses and industrial B2B clients — including PT Adiyasra Utama Solution, PT Anugerah Ladang Sejahtera, PT Selaras Mitra Utama, and Zahra Stationary — alongside recurring overflow partnerships with agencies in Australia and Malaysia leveraging 3–7 hours of daily GMT+7 overlap.",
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
    slug: "pt-selaras-mitra-utama",
    year: "2025",
    category: "venture",
    categoryLabel: {
      id: "Klien Kalz Studio",
      en: "Kalz Studio Client",
    },
    diagramType: "clientWeb",
    title: {
      id: "PT Selaras Mitra Utama — B2B Industrial Supply Portal",
      en: "PT Selaras Mitra Utama — B2B Industrial Supply Portal",
    },
    subtitle: {
      id: "Platform katalog pengadaan material industri, PPE/K3, dan permintaan penawaran (RFQ) B2B",
      en: "Industrial procurement catalog for PPE/K3 safety gear, MRO tools, and direct B2B RFQs",
    },
    oneLiner: {
      id: "Website katalog B2B dan alur RFQ cepat untuk perusahaan general trading & supplier material pabrik di bawah bendera Kalz Studio.",
      en: "Fast B2B product catalog and direct WhatsApp RFQ workflow built via Kalz Studio for an industrial trading & safety supplier.",
    },
    highlightTag: {
      id: "smuindustrial.com · Live",
      en: "smuindustrial.com · Live",
    },
    role: {
      id: "Lead Web Engineer (Kalz Studio)",
      en: "Lead Web Engineer (Kalz Studio)",
    },
    scope: {
      id: "B2B Catalog Architecture, Search & Filter, RFQ Funnel, Technical SEO",
      en: "B2B Catalog Architecture, Search & Filter, RFQ Funnel, Technical SEO",
    },
    liveUrl: "https://smuindustrial.com",
    screenshots: [
      {
        src: "/screenshots/selaras-live.png",
        label: { id: "Tampilan Live Website", en: "Live Production Site" },
        caption: {
          id: "Tangkapan layar langsung smuindustrial.com — katalog produk K3/PPE, fire safety, mechanical spare parts, dan RFQ cepat.",
          en: "Live screenshot of smuindustrial.com — industrial PPE/K3, fire safety, spare parts catalog, and direct RFQ funnel.",
        },
        urlBar: "smuindustrial.com",
        kind: "live",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "B2B Product Catalog",
      "RFQ / WhatsApp Funnel",
      "Technical SEO",
      "Edge Hosting",
    ],
    problem: {
      headline: {
        id: "Tim purchasing pabrik kesulitan menelusuri katalog material K3 & spare part secara cepat sebelum meminta penawaran.",
        en: "Factory procurement teams lacked a fast, credible online catalog to verify SNI-certified safety gear and request quotes.",
      },
      narrative: {
        id: "Sebagai penyedia general trading, APD/PPE berstandar SNI, fire safety, hingga mechanical & electrical supplies, PT Selaras Mitra Utama sebelumnya mengandalkan brosur PDF statis dan perkenalan manual. Saat buyer atau kontraktor proyek mengecek kredibilitas vendor secara daring, belum ada katalog terstruktur yang mudah dicari dan langsung terhubung ke alur Request for Quotation (RFQ).",
        en: "Supplying SNI-certified PPE, fire safety equipment, industrial tools, and mechanical/electrical parts, PT Selaras Mitra Utama relied on static PDF catalogs and manual outreach. Corporate buyers vetting suppliers online had no searchable catalog or streamlined RFQ workflow.",
      },
      painPoints: [
        {
          id: "Katalog PDF besar lambat dibuka di ponsel staf purchasing lapangan dan sulit diindeks mesin pencari.",
          en: "Heavy PDF catalogs loaded poorly on mobile and stayed invisible to search engines.",
        },
        {
          id: "Proses verifikasi legalitas serta kelengkapan lini produk oleh buyer B2B memakan waktu tanya-jawab berulang.",
          en: "Vendor vetting required repetitive back-and-forth messaging to confirm product lines.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Portal katalog B2B berkecepatan tinggi dengan pencarian instan, kategori industri jelas, dan keranjang RFQ langsung ke sales.",
        en: "A high-speed B2B catalog with instant product search, clear industrial taxonomy, and direct RFQ quote routing.",
      },
      narrative: {
        id: "Melalui Kalz Studio, saya membangun smuindustrial.com dengan arsitektur web modern yang langsung menampilkan pencarian produk di bilah atas, kategorisasi lengkap (PPE, Fire Safety, Industrial Tools, Mechanical Spare Parts, Electrical Supplies), serta tombol Request Penawaran dan Chat WhatsApp yang mengurangi friksi buyer industri.",
        en: "Through Kalz Studio, I built smuindustrial.com around industrial buyer speed: prominent header search, structured categories (PPE, Fire Safety, Tools, Spare Parts, Electrical), and low-friction RFQ & WhatsApp quote triggers.",
      },
      keyDecisions: [
        {
          id: "Navigasi berorientasi pencarian langsung agar tim procurement cepat menemukan spesifikasi barang K3/spare part.",
          en: "Search-first header navigation tailored for procurement officers hunting exact K3/MRO SKUs.",
        },
        {
          id: "Identitas visual korporat tegas (deep navy + safety amber) yang memancarkan kredibilitas supplier industri.",
          en: "Authoritative industrial color hierarchy (deep navy + safety amber) reinforcing corporate trust.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Kredibilitas vendor meningkat dan permintaan penawaran masuk lebih terstruktur sejak hari pertama.",
        en: "Stronger B2B vendor credibility and structured quote inquiries from day one.",
      },
      narrative: {
        id: "Klien kini memiliki etalase digital profesional yang siap ditautkan pada company profile tender maupun profil vendor pabrik, mempermudah tim sales melayani permintaan penawaran proyek secara cepat.",
        en: "The company now shares a fast, credible digital catalog during factory vendor onboarding and tenders, helping sales respond faster with clearer inquiry context.",
      },
      metrics: [
        {
          value: "Live B2B",
          label: { id: "Katalog Terindeks", en: "Indexed Catalog" },
          detail: {
            id: "Seluruh kategori K3, fire safety, dan spare part dapat ditemukan cepat via web & Google.",
            en: "Full PPE, fire safety, and spare-part lines searchable on web and Google.",
          },
        },
        {
          value: "1-Klik RFQ",
          label: { id: "Alur Penawaran", en: "Quote Funnel" },
          detail: {
            id: "Memangkas jalur dari pencarian barang hingga permintaan penawaran ke tim sales.",
            en: "Shortened the path from product discovery to sales quotation.",
          },
        },
        {
          value: "Edge Fast",
          label: { id: "Performa Mobile", en: "Mobile Speed" },
          detail: {
            id: "Ringan diakses langsung oleh tim purchasing dan proyek dari lapangan.",
            en: "Lightweight load performance for field procurement and project teams.",
          },
        },
      ],
      outcomes: [
        {
          id: "Meningkatkan kepercayaan calon klien manufaktur dan kontraktor saat proses evaluasi vendor.",
          en: "Boosted buyer confidence during manufacturing and contractor vendor evaluations.",
        },
        {
          id: "Menggantikan pengiriman file brosur PDF statis yang cepat usang.",
          en: "Replaced outdated static PDF brochures with a maintainable live catalog.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · B2B Catalog & Taxonomy",
        tech: "Next.js + Structured Categories",
        detail: {
          id: "Pengelompokan rapi untuk PPE, Fire Safety, Tools, Mechanical & Electrical supplies.",
          en: "Structured catalog grouping PPE, Fire Safety, Tools, Mechanical & Electrical supplies.",
        },
      },
      {
        layer: "02 · Direct RFQ Conversion",
        tech: "Cart / Quote Inquiry + WhatsApp",
        detail: {
          id: "Menghubungkan item yang dicari buyer langsung ke saluran respons cepat tim penjualan.",
          en: "Routes buyer product interest directly into rapid sales quote channels.",
        },
      },
    ],
  },
  {
    index: "08",
    slug: "zahra-stationary",
    year: "2025",
    category: "venture",
    categoryLabel: {
      id: "Klien Kalz Studio",
      en: "Kalz Studio Client",
    },
    diagramType: "clientWeb",
    title: {
      id: "Zahra Stationary — Grosir Tinta, Toner & ATK B2B Cikarang",
      en: "Zahra Stationary — Corporate Ink, Toner & Stationery Portal",
    },
    subtitle: {
      id: "Katalog pengadaan toner original & ATK korporasi dengan optimasi SEO lokal Cikarang–Bekasi",
      en: "Original printer toner & corporate stationery catalog engineered for Cikarang–Bekasi local SEO",
    },
    oneLiner: {
      id: "Membangun katalog B2B dan mesin akuisisi pencarian lokal untuk supplier tinta/toner original di kawasan Lippo Cikarang, Jababeka, & MM2100.",
      en: "Built a fast B2B catalog and local search engine presence for a corporate ink, toner & stationery supplier serving Lippo Cikarang, Jababeka & MM2100.",
    },
    highlightTag: {
      id: "grosirtintacikarang.com · Live",
      en: "grosirtintacikarang.com · Live",
    },
    role: {
      id: "Lead Web & Local SEO Engineer (Kalz Studio)",
      en: "Lead Web & Local SEO Engineer (Kalz Studio)",
    },
    scope: {
      id: "B2B Storefront, Local SEO Architecture, Fast Quote Flow, Brand Trust",
      en: "B2B Storefront, Local SEO Architecture, Fast Quote Flow, Brand Trust",
    },
    liveUrl: "https://www.grosirtintacikarang.com",
    screenshots: [
      {
        src: "/screenshots/zahra-live.png",
        label: { id: "Tampilan Live Website", en: "Live Production Site" },
        caption: {
          id: "Tangkapan layar langsung grosirtintacikarang.com — katalog tinta, toner LaserJet, printer & ATK untuk perusahaan area Cikarang–Bekasi.",
          en: "Live screenshot of grosirtintacikarang.com — original LaserJet toner, printer ink, and corporate stationery catalog for Cikarang–Bekasi.",
        },
        urlBar: "grosirtintacikarang.com",
        kind: "live",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Local SEO Cikarang",
      "Product Search UX",
      "WhatsApp B2B Quote",
      "Edge CDN",
    ],
    problem: {
      headline: {
        id: "Perusahaan di kawasan industri mencari supplier toner original lokal via Google, namun katalog toko belum terstruktur online.",
        en: "Industrial offices searched Google for reliable local original-toner suppliers, but product stock wasn't structured online.",
      },
      narrative: {
        id: "Kantor dan pabrik di Lippo Cikarang, Jababeka, dan MM2100 membutuhkan suplai rutin cartridge & toner original (HP, Canon, Brother) serta ATK dengan pengiriman cepat dan garansi resmi. Tanpa website katalog yang teroptimasi secara lokal, banyak permintaan B2B potensial lepas ke marketplace generik atau supplier luar kota.",
        en: "Offices and factories across Lippo Cikarang, Jababeka, and MM2100 need dependable original toner/ink supply (HP, Canon, Brother) with fast local delivery. Without a locally optimized B2B web catalog, recurring corporate demand leaked to out-of-town marketplaces.",
      },
      painPoints: [
        {
          id: "Calon buyer perusahaan kesulitan mengecek ketersediaan seri cartridge/toner tertentu tanpa menelepon satu per satu.",
          en: "Corporate buyers couldn't quickly verify exact cartridge/toner SKUs before calling.",
        },
        {
          id: "Belum memanfaatkan pencarian lokal berintent tinggi seperti grosir tinta & toner Cikarang/Bekasi.",
          en: "High-intent local search queries in Cikarang/Bekasi were previously untapped.",
        },
      ],
    },
    solution: {
      headline: {
        id: "Website katalog cepat berfokus B2B lokal dengan pencarian SKU instan, sinyal garansi original, dan tombol penawaran langsung.",
        en: "A fast local B2B storefront combining instant SKU search, original-warranty trust cues, and direct quotation flows.",
      },
      narrative: {
        id: "Melalui Kalz Studio, saya membangun grosirtintacikarang.com dengan struktur SEO lokal yang menargetkan kawasan industri Cikarang–Bekasi, bilah pencarian produk yang dominan untuk mencari kode toner/cartridge, serta CTA Minta Penawaran & WhatsApp yang disesuaikan dengan pola belanja tim GA/Purchasing.",
        en: "Through Kalz Studio, I engineered grosirtintacikarang.com with local SEO targeting Cikarang–Bekasi industrial estates, a prominent SKU search bar for exact toner models, and direct GA/Purchasing quotation CTAs.",
      },
      keyDecisions: [
        {
          id: "Pesan kepercayaan jelas di atas lipatan (100% produk original garansi resmi + pengantaran langsung kawasan industri).",
          en: "Above-the-fold trust signals emphasizing 100% original distributor warranty and direct industrial-zone delivery.",
        },
        {
          id: "Arsitektur halaman kategori & metadata SEO lokal yang terindeks rapi di Google.",
          en: "Clean category architecture and local SEO metadata built to rank on regional B2B search.",
        },
      ],
    },
    benefits: {
      headline: {
        id: "Menangkap permintaan B2B lokal secara organik dan mempercepat repeat order dari kantor & pabrik sekitar.",
        en: "Capturing high-intent local B2B demand organically and accelerating corporate repeat orders.",
      },
      narrative: {
        id: "Zahra Stationary kini hadir secara profesional di hasil pencarian Google kawasan Cikarang–Bekasi, memudahkan divisi GA & Purchasing memverifikasi produk original serta meminta penawaran pengadaan berkala.",
        en: "Zahra Stationary now stands out professionally in Cikarang–Bekasi Google searches, making it effortless for GA and purchasing teams to verify original supplies and request recurring quotes.",
      },
      metrics: [
        {
          value: "Local SEO",
          label: { id: "Jangkauan Industri", en: "Industrial Reach" },
          detail: {
            id: "Menargetkan kawasan Lippo Cikarang, Jababeka, MM2100 & Bekasi secara organik.",
            en: "Organically targeting Lippo Cikarang, Jababeka, MM2100, and Bekasi corporate demand.",
          },
        },
        {
          value: "SKU Search",
          label: { id: "Akses Katalog", en: "Catalog Discovery" },
          detail: {
            id: "Pembeli langsung menemukan tipe tinta, toner, printer, maupun ATK dalam detik.",
            en: "Buyers locate exact ink, toner, printer, or stationery models in seconds.",
          },
        },
        {
          value: "Direct B2B",
          label: { id: "Konversi Penawaran", en: "Quote Conversion" },
          detail: {
            id: "Terhubung langsung ke tombol Minta Penawaran & WhatsApp tanpa perantara.",
            en: "Direct quote request and WhatsApp triggers without marketplace friction.",
          },
        },
      ],
      outcomes: [
        {
          id: "Meningkatkan kepercayaan buyer korporasi terhadap keaslian produk toner & cartridge.",
          en: "Reinforced corporate buyer confidence in genuine distributor-backed toner supplies.",
        },
        {
          id: "Memperkuat saluran akuisisi klien B2B mandiri di luar ketergantungan marketplace.",
          en: "Established an owned B2B client acquisition channel independent of marketplace fees.",
        },
      ],
    },
    architecture: [
      {
        layer: "01 · Local SEO & Storefront",
        tech: "Next.js + Semantic Metadata",
        detail: {
          id: "Struktur halaman ringan dengan sinyal geografis Cikarang–Bekasi untuk intent B2B.",
          en: "Lightweight pages with Cikarang–Bekasi geographic signals tuned for B2B search.",
        },
      },
      {
        layer: "02 · Instant Quotation Flow",
        tech: "SKU Search + Direct WhatsApp / RFQ",
        detail: {
          id: "Memudahkan staf GA & Purchasing mengirim daftar kebutuhan rutin dalam satu klik.",
          en: "Lets GA and purchasing staff send recurring supply lists in one click.",
        },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
