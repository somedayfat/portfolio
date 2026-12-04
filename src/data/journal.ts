import type { LocalizedText } from "./profile";

// ============================================================================
// [EDIT DIARY, FOTO, DAN BUKU DI SINI]
// File ini menyimpan catatan harian IT Operations (/diary), galeri foto (/photos),
// dan rak buku interaktif (/books & beranda). Cukup ganti teks atau path gambar
// di bawah ini sesuai koleksi pribadi Anda.
// ============================================================================

export type DiaryCategory = "ops" | "network" | "systems" | "studio";

export interface DiaryBullet {
  category: DiaryCategory;
  text: LocalizedText;
}

export interface DiaryMonth {
  month: LocalizedText;
  bullets: DiaryBullet[];
}

export interface DiaryYear {
  year: string;
  folderLabel: string;
  folderPhotos: string[];
  months: DiaryMonth[];
}

export interface PhotoEntry {
  id: string;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  location: string;
  date: string;
  meta: string;
  aspect: "landscape" | "portrait" | "square";
}

export interface BookItem {
  id: string;
  title: string;
  spineTitle: string;
  author: string;
  publisherMark: string;
  year: string;
  status: "favorite" | "read" | "reading";
  note: LocalizedText;
  // Visual styling for realistic vertical book spines (inspired by tactile bookshelf)
  heightPx: number;
  widthPx: number;
  spineBg: string;
  spineText: string;
  spineSubText: string;
  accentColor: string;
  spineStyle: "minimal" | "band" | "circle" | "editorial" | "mono" | "split";
}

export const DIARY_YEARS: DiaryYear[] = [
  {
    year: "2026",
    folderLabel: "2026",
    folderPhotos: [
      "/photos/rack-patch.jpg",
      "/photos/desk-morning.jpg",
      "/photos/cikarang-dusk.jpg",
    ],
    months: [
      {
        month: { id: "November", en: "November" },
        bullets: [
          {
            category: "network",
            text: {
              id: "simulasi failover Dual-WAN di FortiGate pas jam istirahat — perpindahan ke ISP backup tembus di bawah 3 detik tanpa putus meeting atau koneksi ke aplikasi internal.",
              en: "ran a midday Dual-WAN failover drill on FortiGate — switchover to backup ISP completed under 3 seconds without dropping calls or internal app sessions.",
            },
          },
          {
            category: "systems",
            text: {
              id: "merapikan integrasi antara E-Form pengadaan barang dan saldo stok di modul Inventory, jadi begitu approval manager beres, tim gudang langsung dapat antrean keluar.",
              en: "connected E-Form equipment requests directly to the Inventory stock ledger so once a manager approves, warehouse fulfillment gets queued automatically.",
            },
          },
          {
            category: "ops",
            text: {
              id: "audit ulang label kabel patch di rak server lantai 2 dan dokumentasi port VLAN per switch — kelihatan sepele, tapi ini yang paling menyelamatkan waktu pas ada troubleshooting mendadak.",
              en: "re-labeled patch cables in the 2nd-floor server rack and updated port-to-VLAN sheets — unglamorous work, but it saves hours during urgent troubleshooting.",
            },
          },
        ],
      },
      {
        month: { id: "Oktober", en: "October" },
        bullets: [
          {
            category: "ops",
            text: {
              id: "rutinitas pagi di kantor: cek log kesehatan FortiGate, cek antrean tiket support, pastikan printer gudang dan scanner barcode aman sebelum shift produksi jalan.",
              en: "usual office morning loop: scan FortiGate health logs, clear pending support tickets, and verify warehouse printers and barcode scanners before production shift starts.",
            },
          },
          {
            category: "network",
            text: {
              id: "tuning roaming threshold pada 5 titik Huawei Mesh AP di area operasional supaya perpindahan sinyal saat bawa laptop keliling gedung lebih mulus.",
              en: "tuned roaming thresholds across 5 Huawei Mesh APs in the operational wing so walking room-to-room with a laptop no longer clings to weak nodes.",
            },
          },
          {
            category: "studio",
            text: {
              id: "di luar jam kantor, kirim update katalog B2B dan optimasi SEO lokal untuk klien Kalz Studio di koridor Cikarang.",
              en: "after office hours, shipped a B2B catalog update and local SEO polish for a Cikarang industrial client through Kalz Studio.",
            },
          },
        ],
      },
      {
        month: { id: "September", en: "September" },
        bullets: [
          {
            category: "systems",
            text: {
              id: "merilis ekspor laporan settlement satu klik di sistem Kupon Digital — Finance dan vendor kantin tidak perlu lagi hitung manual tumpukan sobekan kertas tiap akhir bulan.",
              en: "shipped one-click settlement exports on the Digital Coupon platform — Finance and canteen vendors finally stopped hand-counting paper stubs at month-end.",
            },
          },
          {
            category: "ops",
            text: {
              id: "onboarding 4 karyawan baru: setup workstation, kebijakan akses RBAC, akun VPN FortiClient, dan pencatatan serah terima aset pakai tag QR.",
              en: "onboarded 4 new hires: workstation provisioning, RBAC policies, FortiClient SSL-VPN setup, and QR-tagged hardware custody sign-off.",
            },
          },
        ],
      },
    ],
  },
  {
    year: "2025",
    folderLabel: "2025",
    folderPhotos: [
      "/photos/coffee-read.jpg",
      "/photos/rack-patch.jpg",
      "/photos/desk-morning.jpg",
    ],
    months: [
      {
        month: { id: "Desember", en: "December" },
        bullets: [
          {
            category: "network",
            text: {
              id: "cutover akhir pekan untuk relayout jaringan penuh: migrasi dari jaringan flat ke 6 zona VLAN 802.1Q di L3 Core + L2 PoE Access Switch. hari senin pagi kantor jalan normal tanpa drama.",
              en: "weekend cutover for the full network relayout: migrated off a flat network onto 6 isolated 802.1Q VLANs across L3 Core + L2 PoE Access Switches. Monday morning ran without a hitch.",
            },
          },
          {
            category: "systems",
            text: {
              id: "peluncuran versi produksi Executive & Operational Dashboard untuk menyatukan metrik E-Form, stok gudang, kupon, dan uptime WAN dalam satu layar.",
              en: "launched the production Executive & Operational Dashboard unifying E-Form SLAs, stock alerts, coupon settlement, and WAN uptime on one quiet screen.",
            },
          },
        ],
      },
      {
        month: { id: "Agustus", en: "August" },
        bullets: [
          {
            category: "studio",
            text: {
              id: "merilis beberapa situs katalog B2B produksi dengan optimasi kecepatan Edge dan SEO lokal di bawah bendera Kalz Studio.",
              en: "shipped production B2B catalog builds with Edge caching and local SEO optimization under Kalz Studio.",
            },
          },
          {
            category: "ops",
            text: {
              id: "stock opname aset IT tahunan selesai dalam setengah hari sejak semua perangkat jaringan dan laptop ditempel stiker QR terhubung ke buku besar stok.",
              en: "completed annual IT hardware stock-take in half a day now that every switch, AP, and laptop carries a QR label tied to the ledger.",
            },
          },
        ],
      },
    ],
  },
];

export const PHOTOS: PhotoEntry[] = [
  {
    id: "desk-morning",
    src: "/photos/desk-morning.jpg",
    title: { id: "Meja pagi sebelum shift", en: "Morning desk before standup" },
    caption: {
      id: "cahaya pagi sebelum buka terminal, kopi hitam, dan catatan kecil untuk daftar kerja hari ini.",
      en: "quiet morning light before opening the terminal — black coffee and a short paper list for the day.",
    },
    location: "Cikarang, Bekasi",
    date: "Nov 2026",
    meta: "35mm · f/2.8",
    aspect: "landscape",
  },
  {
    id: "rack-patch",
    src: "/photos/rack-patch.jpg",
    title: { id: "Setelah rapih-rapih rak server", en: "Post-relayout server rack" },
    caption: {
      id: "momen paling memuaskan sebagai IT Ops: kabel patch sudah rapi per VLAN dan lampu port berkedip tenang.",
      en: "the calmest sight in IT Ops: neatly dressed patch cables mapped by VLAN and steady link LEDs.",
    },
    location: "Server Room · Lt. 2",
    date: "Oct 2026",
    meta: "50mm · f/2.0",
    aspect: "landscape",
  },
  {
    id: "cikarang-dusk",
    src: "/photos/cikarang-dusk.jpg",
    title: { id: "Langit pulang kantor", en: "Commute sky at dusk" },
    caption: {
      id: "langit sore di koridor Cikarang waktu pulang agak cepat setelah maintenance berjalan mulus.",
      en: "golden hour over the Cikarang corridor heading home early after a smooth maintenance window.",
    },
    location: "Cikarang Corridor",
    date: "Sep 2026",
    meta: "28mm · f/4.0",
    aspect: "landscape",
  },
  {
    id: "coffee-read",
    src: "/photos/coffee-read.jpg",
    title: { id: "Kopi & bacaan akhir pekan", en: "Weekend coffee & reading" },
    caption: {
      id: "rehat sejenak dari layar monitor — es americano dan beberapa bab buku di sudut kafe yang sepi.",
      en: "stepping away from screens for an afternoon — iced americano and a few quiet chapters by the window.",
    },
    location: "Bekasi",
    date: "Aug 2026",
    meta: "35mm · f/2.4",
    aspect: "landscape",
  },
];

export const BOOKS: BookItem[] = [
  {
    id: "phoenix-project",
    title: "The Phoenix Project",
    spineTitle: "THE PHOENIX PROJECT",
    author: "Gene Kim, Kevin Behr & George Spafford",
    publisherMark: "ITR",
    year: "2013",
    status: "favorite",
    note: {
      id: "buku paling relevan buat siapa pun yang pernah jadi IT Ops di perusahaan — cara melihat bottleneck, WIP, dan kenapa kerjaan dadakan terus muncul.",
      en: "the most relatable novel for anyone who has ever run IT Operations — changed how I spot bottlenecks, unplanned work, and flow.",
    },
    heightPx: 210,
    widthPx: 38,
    spineBg: "#18181b",
    spineText: "#f4f4f5",
    spineSubText: "#a1a1aa",
    accentColor: "#e44619",
    spineStyle: "minimal",
  },
  {
    id: "design-everyday-things",
    title: "The Design of Everyday Things",
    spineTitle: "Design of Everyday Things",
    author: "Don Norman",
    publisherMark: "BB",
    year: "2013",
    status: "favorite",
    note: {
      id: "mengingatkan bahwa kalau pengguna salah klik di E-Form atau dashboard, biasanya bukan salah penggunanya — tapi desain alurnya yang belum jernih.",
      en: "a constant reminder that when staff misclick an internal E-Form or dashboard, it's rarely user error — it's unclear signifiers.",
    },
    heightPx: 204,
    widthPx: 36,
    spineBg: "#2c5f8a",
    spineText: "#f8fafc",
    spineSubText: "#cbd5e1",
    accentColor: "#93c5fd",
    spineStyle: "band",
  },
  {
    id: "steve-jobs",
    title: "Steve Jobs",
    spineTitle: "Steve Jobs  by Walter Isaacson",
    author: "Walter Isaacson",
    publisherMark: "S&S",
    year: "2011",
    status: "favorite",
    note: {
      id: "bagian favorit saya bukan dramanya, melainkan obsesinya pada detail di balik layar yang bahkan tidak dilihat pengguna — seperti merapikan bagian dalam rak server.",
      en: "my favorite takeaway isn't the drama — it's caring about the craft behind the fence even when nobody opens the cabinet to look.",
    },
    heightPx: 214,
    widthPx: 44,
    spineBg: "#fafafa",
    spineText: "#18181b",
    spineSubText: "#71717a",
    accentColor: "#18181b",
    spineStyle: "editorial",
  },
  {
    id: "ddia",
    title: "Designing Data-Intensive Applications",
    spineTitle: "DATA-INTENSIVE APPS",
    author: "Martin Kleppmann",
    publisherMark: "O'R",
    year: "2017",
    status: "favorite",
    note: {
      id: "referensi utama waktu merancang transaksi atomik kupon QR dan append-only stock ledger supaya saldo tidak pernah bentrok.",
      en: "my go-to reference when designing atomic QR coupon locks and append-only stock ledgers so balances never drift.",
    },
    heightPx: 216,
    widthPx: 46,
    spineBg: "#d6cdb8",
    spineText: "#1c1917",
    spineSubText: "#57534e",
    accentColor: "#b91c1c",
    spineStyle: "circle",
  },
  {
    id: "pragmatic-programmer",
    title: "The Pragmatic Programmer",
    spineTitle: "PRAGMATIC PROGRAMMER",
    author: "David Thomas & Andrew Hunt",
    publisherMark: "AW",
    year: "2019",
    status: "read",
    note: {
      id: "buku yang tenang tapi tajam: jangan tinggalkan jendela pecah, otomatisasi hal yang berulang, dan bangun sistem yang mudah dirawat orang lain.",
      en: "quietly sharp engineering craft: fix broken windows early, automate repetitive toil, and leave codebases calmer than you found them.",
    },
    heightPx: 202,
    widthPx: 34,
    spineBg: "#5e1217",
    spineText: "#fef2f2",
    spineSubText: "#fca5a5",
    accentColor: "#dc2626",
    spineStyle: "minimal",
  },
  {
    id: "deep-work",
    title: "Deep Work",
    spineTitle: "DEEP WORK",
    author: "Cal Newport",
    publisherMark: "GCP",
    year: "2016",
    status: "read",
    note: {
      id: "penting banget di peran IT yang sering kebanjiran chat ping — belajar memisahkan blok waktu buat coding arsitektur dari waktu support harian.",
      en: "essential when working in IT where chat pings never stop — taught me to carve protected blocks for deep architecture work.",
    },
    heightPx: 198,
    widthPx: 34,
    spineBg: "#1e3a4c",
    spineText: "#f1f5f9",
    spineSubText: "#94a3b8",
    accentColor: "#eab308",
    spineStyle: "band",
  },
  {
    id: "refactoring-ui",
    title: "Refactoring UI",
    spineTitle: "REFACTORING UI",
    author: "Adam Wathan & Steve Schoger",
    publisherMark: "TW",
    year: "2018",
    status: "favorite",
    note: {
      id: "panduan paling praktis untuk bikin antarmuka bersih tanpa teori warna yang ribet — hierarki teks, whitespace, dan mengurangi border berlebih.",
      en: "the most practical manual for clean interfaces — visual hierarchy, generous whitespace, and resisting unnecessary borders.",
    },
    heightPx: 194,
    widthPx: 32,
    spineBg: "#cbb17c",
    spineText: "#1c1917",
    spineSubText: "#44403c",
    accentColor: "#1c1917",
    spineStyle: "mono",
  },
  {
    id: "show-your-work",
    title: "Show Your Work!",
    spineTitle: "SHOW YOUR WORK!",
    author: "Austin Kleon",
    publisherMark: "WP",
    year: "2014",
    status: "read",
    note: {
      id: "alasan kenapa halaman diary IT Ops ini ada: mendokumentasikan proses sehari-hari jauh lebih jujur daripada cuma memajang hasil akhir.",
      en: "the reason this IT Ops diary exists — sharing daily process notes feels far more honest than only polishing finished trophies.",
    },
    heightPx: 190,
    widthPx: 32,
    spineBg: "#f2efe9",
    spineText: "#1d4ed8",
    spineSubText: "#475569",
    accentColor: "#1e293b",
    spineStyle: "split",
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    spineTitle: "ZERO TO ONE",
    author: "Peter Thiel",
    publisherMark: "CB",
    year: "2014",
    status: "reading",
    note: {
      id: "bacaan ulang sambil mengembangkan Kalz Studio — fokus membangun layanan yang spesifik dan bernilai tinggi dibanding ikut-ikutan perang harga.",
      en: "re-reading while growing Kalz Studio — staying focused on sharp, high-craft positioning instead of competing on generic templates.",
    },
    heightPx: 200,
    widthPx: 34,
    spineBg: "#7fa4ba",
    spineText: "#0f172a",
    spineSubText: "#334155",
    accentColor: "#dc2626",
    spineStyle: "band",
  },
];
