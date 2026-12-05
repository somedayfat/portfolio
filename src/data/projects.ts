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
      id: "Kontrol stok masuk-keluar, pelacakan ~600 aset mesin, dan konsep stock opname offline-first berbasis QR",
      en: "Transaction-backed stock ledger, ~600-machine asset custody, and offline-first QR stock-opname design",
    },
    oneLiner: {
      id: "Menghilangkan selisih stok antara catatan dan fisik gudang serta merancang stock opname offline-first untuk ~600 aset mesin & perangkat IT.",
      en: "Eliminated ghost inventory discrepancies and designed offline-first stock-opname workflows for ~600 factory machines and IT assets.",
    },
    highlightTag: {
      id: "~600 Aset Mesin · Offline-First QR",
      en: "~600 Machine Assets · Offline-First QR",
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
      id: "Enterprise Network Relayout: FortiGate 60F, IPsec/IKEv2 VPN, Huawei L2/L3 & SIEM",
      en: "Enterprise Network Relayout: FortiGate 60F, IPsec/IKEv2 VPN, Huawei L2/L3 & SIEM",
    },
    subtitle: {
      id: "Perancangan ulang topologi jaringan pabrik terisolasi VLAN, VPN IKEv2 FortiClient, dan monitoring Wazuh SIEM",
      en: "Re-architecting a manufacturing network with FortiGate 60F, IPsec/IKEv2 VPN, Huawei L2/L3 VLANs, and Wazuh SIEM",
    },
    oneLiner: {
      id: "Memigrasikan jaringan flat ke arsitektur FortiGate 60F + VPN IPsec/IKEv2 (FortiClient), Huawei L2/L3 Managed Switch ber-VLAN, Huawei Wireless AP, dan Wazuh SIEM.",
      en: "Migrated an unsegmented network onto FortiGate 60F + IPsec/IKEv2 FortiClient VPN, VLAN-segmented Huawei L2/L3 Switches, Huawei Wireless APs, and Wazuh SIEM.",
    },
    highlightTag: {
      id: "FortiGate 60F · IKEv2 · Huawei · Wazuh",
      en: "FortiGate 60F · IKEv2 · Huawei · Wazuh",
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
      "FortiGate 60F NGFW",
      "IPsec / IKEv2 (FortiClient)",
      "802.1Q VLAN",
      "Huawei L2/L3 Switches",
      "Huawei Wireless AP",
      "Wazuh SIEM",
      "MikroTik & QoS",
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
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
