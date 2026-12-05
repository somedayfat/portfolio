import type { LocalizedText } from "./profile";

// ============================================================================
// [EDIT DIARY, FOTO/VIDEO, DAN BUKU DI SINI]
// Catatan kerja harian IT Specialist & GA (PT Daelim Indonesia), galeri foto
// & video pribadi, dan rak buku interaktif Sutrisno.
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

export interface MediaEntry {
  id: string;
  kind: "photo" | "video";
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  tag: string;
  aspect: "landscape" | "portrait" | "square";
}

export interface BookItem {
  id: string;
  title: string;
  spineTitle: string;
  author: string;
  publisherMark: string;
  coverImage?: string;
  spineImage: string;
  coverAspect: number;
  note: LocalizedText;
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
      "/photos/photo-12.jpg",
      "/photos/photo-01.jpg",
      "/photos/photo-10.jpg",
    ],
    months: [
      {
        month: { id: "November", en: "November" },
        bullets: [
          {
            category: "network",
            text: {
              id: "verifikasi ulang tunnel IPsec VPN (IKEv2 + FortiClient) di FortiGate 60F serta cek alert log harian di Wazuh SIEM biar trafik lintas VLAN tetap bersih dan terpantau.",
              en: "verified FortiGate 60F IPsec/IKEv2 VPN tunnels with FortiClient and reviewed daily Wazuh SIEM alerts to keep inter-VLAN traffic clean and observable.",
            },
          },
          {
            category: "systems",
            text: {
              id: "menyempurnakan skema aplikasi mobile stock-opname offline-first untuk pendataan ~600 aset mesin pabrik supaya tim bisa scan langsung di area produksi tanpa khawatir sinyal putus.",
              en: "refined the offline-first mobile stock-opname architecture for ~600 factory machines so staff can audit assets on the shop floor even without steady Wi-Fi.",
            },
          },
          {
            category: "ops",
            text: {
              id: "jalankan skrip PowerShell rutin untuk cek kesehatan backup Windows Server, ruang NAS, dan status VM — sekaligus cek titik CCTV NVR & line PABX sebelum shift pagi penuh.",
              en: "ran PowerShell automation checks across Windows Server backups, NAS capacity, and Virtual Machine health — plus routine CCTV NVR and PABX line verification before peak shift.",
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
              id: "rutinitas service desk untuk 60+ pengguna di PT Daelim Indonesia: selesaikan tiket printer jaringan, akses SMB file-sharing, pembaruan patch OS, hingga dukungan General Affairs (GA).",
              en: "daily service desk loop for 60+ users at PT Daelim Indonesia: resolved network printers, SMB file-sharing permissions, OS patching, alongside General Affairs (GA) coordination.",
            },
          },
          {
            category: "network",
            text: {
              id: "audit port VLAN pada Huawei L2/L3 Managed Switch dan fine-tuning roaming Huawei Wireless Access Points di area kantor & gudang biar koneksi stabil sepanjang hari.",
              en: "audited 802.1Q VLAN port mappings on Huawei L2/L3 Managed Switches and fine-tuned Huawei Wireless AP roaming across office and warehouse zones.",
            },
          },
          {
            category: "studio",
            text: {
              id: "di luar jam kantor, rapikan optimasi Cloudflare & dokumentasi teknis proyek web PT Kalz Digital Studio (kalzstudio.com menjaga skor PageSpeed 99–100).",
              en: "after office hours, tightened Cloudflare caching and handover docs for PT Kalz Digital Studio builds (keeping kalzstudio.com at 99–100 PageSpeed).",
            },
          },
        ],
      },
      {
        month: { id: "Maret", en: "March" },
        bullets: [
          {
            category: "studio",
            text: {
              id: "resmi mendirikan PT Kalz Digital Studio (PT Perorangan, NIB aktif) — menangani pengembangan web, SEO, Google Business Profile, branding, dan infrastruktur IT (CCTV, Server, PABX, Networking).",
              en: "officially launched PT Kalz Digital Studio (registered PT Perorangan, active NIB) covering web development, SEO, Google Business Profile, branding, and IT infrastructure services.",
            },
          },
          {
            category: "network",
            text: {
              id: "menyelesaikan pelatihan FortiGate Firewall Security (NSE 4) / FortiGate Administrator (FCP) di ID-Networkers Jakarta dan langsung menerapkan kebijakan hardening tambahan di produksi.",
              en: "completed FortiGate Firewall Security (NSE 4) / FortiGate Administrator (FCP) training at ID-Networkers Jakarta and applied additional hardening policies in production.",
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
      "/photos/photo-06.jpg",
      "/photos/photo-03.jpg",
      "/photos/photo-05.jpg",
    ],
    months: [
      {
        month: { id: "Desember", en: "December" },
        bullets: [
          {
            category: "network",
            text: {
              id: "cutover akhir pekan untuk relayout jaringan penuh: FortiGate 60F di edge, migrasi VPN ke IPsec IKEv2, segmentasi 6 zona VLAN pada Huawei L2/L3 Switch, dan Huawei AP.",
              en: "weekend cutover for the full network relayout: FortiGate 60F edge firewall, IPsec IKEv2 VPN migration, 6-zone VLAN segmentation on Huawei L2/L3 Switches, and Huawei APs.",
            },
          },
          {
            category: "systems",
            text: {
              id: "merilis aplikasi survei web multi-user (Node.js/Express) dengan dashboard Excel otomatis serta menghubungkan modul E-Form & dashboard operasional internal.",
              en: "shipped an internal multi-user survey web app (Node.js/Express) with automated Excel dashboard exports alongside E-Form & operational dashboard tools.",
            },
          },
        ],
      },
      {
        month: { id: "Agustus", en: "August" },
        bullets: [
          {
            category: "ops",
            text: {
              id: "simulasi disaster-recovery (DR), pengecekan restore backup NAS/Linux Server, serta perapian SOP IT dan koordinasi vendor CCTV, PABX, & pengadaan perangkat tahunan.",
              en: "executed disaster-recovery (DR) restore drills on NAS/Linux Servers, standardized IT SOPs, and managed CCTV, PABX, and annual hardware vendors.",
            },
          },
        ],
      },
    ],
  },
];

// Personal photography & short video clips from C:\Users\Lenovo\Downloads\assets
export const PHOTOS: MediaEntry[] = [
  {
    id: "photo-12",
    kind: "photo",
    src: "/photos/photo-12.jpg",
    title: { id: "Perahu kuning & burung melintas", en: "Yellow canoe & passing bird" },
    caption: {
      id: "hening di tepi air — satu perahu kuning, pelampung jingga, dan burung yang kebetulan melintas di frame.",
      en: "still morning water — a lone yellow canoe, an orange buoy, and a bird crossing at the exact second.",
    },
    tag: "Minimalist",
    aspect: "square",
  },
  {
    id: "photo-01",
    kind: "photo",
    src: "/photos/photo-01.jpg",
    title: { id: "Senja di atas tanggul batu", en: "Sunset over the stone embankment" },
    caption: {
      id: "siluet pengendara melintas tepat di depan matahari terbenam di atas hamparan batu kali.",
      en: "a rider passing right across the setting sun above a wall of river stones.",
    },
    tag: "Sunset",
    aspect: "landscape",
  },
  {
    id: "photo-10",
    kind: "photo",
    src: "/photos/photo-10.jpg",
    title: { id: "Kuda di kandang — monokrom", en: "Stable portrait in monochrome" },
    caption: {
      id: "potret hitam-putih kuda sebelum sesi berkuda — kontras cahaya pagi dari celah kayu kandang.",
      en: "high-contrast B&W portrait before a weekend riding session, lit by morning light through the barn.",
    },
    tag: "Horse Riding · B&W",
    aspect: "landscape",
  },
  {
    id: "photo-06",
    kind: "photo",
    src: "/photos/photo-06.jpg",
    title: { id: "Haluan kuning di air biru", en: "Yellow bow on calm blue water" },
    caption: {
      id: "pantulan matahari di air tenang yang kontras dengan tekstur kayu dan fiberglass kuning.",
      en: "sunlight shimmer across glassy water against weathered wood and bright yellow fiberglass.",
    },
    tag: "Color Study",
    aspect: "portrait",
  },
  {
    id: "photo-03",
    kind: "photo",
    src: "/photos/photo-03.jpg",
    title: { id: "Mendung sebelum hujan di pantai", en: "Storm clouds gathering offshore" },
    caption: {
      id: "awan gelap rendah menyapu garis cakrawala laut — tenang tapi penuh tekanan.",
      en: "heavy indigo storm clouds rolling low over the ocean horizon right before rain.",
    },
    tag: "Seascape",
    aspect: "landscape",
  },
  {
    id: "photo-05",
    kind: "photo",
    src: "/photos/photo-05.jpg",
    title: { id: "Krom & lampu mobil klasik", en: "Classic chrome & twin headlamps" },
    caption: {
      id: "studi detail lampu ganda dan kilau bumper mobil klasik dalam hitam-putih.",
      en: "close-up B&W study of weathered patina, twin headlights, and vintage chrome reflections.",
    },
    tag: "B&W · Detail",
    aspect: "portrait",
  },
  {
    id: "photo-08",
    kind: "photo",
    src: "/photos/photo-08.jpg",
    title: { id: "Blue hour menatap lampu kota", en: "Blue hour overlooking distant lights" },
    caption: {
      id: "menjelang malam di pinggiran kota — siluet menara sutet dan langit biru pekat.",
      en: "deep twilight blue hour facing transmission towers and warm city lights on the horizon.",
    },
    tag: "Blue Hour",
    aspect: "landscape",
  },
  {
    id: "photo-07",
    kind: "photo",
    src: "/photos/photo-07.jpg",
    title: { id: "Sepak bola sore di tepi waduk", en: "Afternoon football by the reservoir" },
    caption: {
      id: "anak-anak bermain bola di padang rumput tepi danau berlatar perbukitan senja.",
      en: "local kids playing barefoot football along the reservoir shore under soft hills.",
    },
    tag: "Documentary",
    aspect: "landscape",
  },
  {
    id: "photo-11",
    kind: "photo",
    src: "/photos/photo-11.jpg",
    title: { id: "Malam resepsi & kembang api", en: "Evening reception & sparklers" },
    caption: {
      id: "momen hangat pengantin di bawah lampu gantung emas — arsip The Bridal Mate.",
      en: "warm chandelier light and celebratory sparklers — from The Bridal Mate wedding archive.",
    },
    tag: "Wedding",
    aspect: "landscape",
  },
  {
    id: "photo-09",
    kind: "photo",
    src: "/photos/photo-09.jpg",
    title: { id: "Buket putih & kebaya", en: "White bouquet & kebaya detail" },
    caption: {
      id: "cahaya jendela lembut jatuh di atas buket bunga dan detail bordir — arsip The Bridal Mate.",
      en: "soft window light across bridal florals and intricate embroidery — The Bridal Mate archive.",
    },
    tag: "Wedding",
    aspect: "landscape",
  },
  {
    id: "photo-02",
    kind: "photo",
    src: "/photos/photo-02.jpg",
    title: { id: "Pola daun palem tropis", en: "Tropical fan palm geometry" },
    caption: {
      id: "ritme garis dan bayangan pekat di antara rimbun daun palem.",
      en: "repeating botanical geometry and deep green shadows across fan palm fronds.",
    },
    tag: "Nature",
    aspect: "landscape",
  },
  {
    id: "photo-04",
    kind: "photo",
    src: "/photos/photo-04.jpg",
    title: { id: "Pohon besar di cahaya pagi", en: "Morning canopy in open field" },
    caption: {
      id: "cahaya matahari pagi menembus cabang pohon tua di tepi padang rumput hijau.",
      en: "crisp morning sunlight catching textured bark and sprawling branches in a quiet clearing.",
    },
    tag: "Nature",
    aspect: "landscape",
  },
  {
    id: "photo-13",
    kind: "photo",
    src: "/photos/photo-13.jpg",
    title: { id: "Buah menggantung di balik rimbun", en: "Hanging pod beneath sunlit leaves" },
    caption: {
      id: "depth of field tipis menyorot buah terbuka di tengah bokeh dedaunan.",
      en: "shallow depth of field isolating an open seed pod framed by sunlit foliage bokeh.",
    },
    tag: "Macro",
    aspect: "landscape",
  },
  {
    id: "clip-01",
    kind: "video",
    src: "/photos/clip-01.mp4",
    title: { id: "Klip visual #01", en: "Visual reel #01" },
    caption: {
      id: "potongan video singkat dari arsip pribadi — klik untuk putar dengan suara & kontrol penuh.",
      en: "short handheld reel from my personal archive — click to open fullscreen with audio and controls.",
    },
    tag: "Video",
    aspect: "portrait",
  },
  {
    id: "clip-02",
    kind: "video",
    src: "/photos/clip-02.mp4",
    title: { id: "Klip visual #02", en: "Visual reel #02" },
    caption: {
      id: "momen bergerak singkat yang tersimpan di arsip kamera.",
      en: "a brief moving frame saved from my camera roll.",
    },
    tag: "Video",
    aspect: "portrait",
  },
  {
    id: "clip-03",
    kind: "video",
    src: "/photos/clip-03.mp4",
    title: { id: "Klip visual #03", en: "Visual reel #03" },
    caption: {
      id: "rekaman suasana singkat — klik untuk menonton penuh.",
      en: "short atmospheric clip — click for fullscreen playback.",
    },
    tag: "Video",
    aspect: "portrait",
  },
  {
    id: "clip-04",
    kind: "video",
    src: "/photos/clip-04.mp4",
    title: { id: "Klip visual #04", en: "Visual reel #04" },
    caption: {
      id: "cuplikan video harian dari arsip kamera pribadi.",
      en: "everyday motion snippet from my personal video archive.",
    },
    tag: "Video",
    aspect: "portrait",
  },
  {
    id: "clip-05",
    kind: "video",
    src: "/photos/clip-05.mp4",
    title: { id: "Klip visual #05", en: "Visual reel #05" },
    caption: {
      id: "klip pendek penutup — klik untuk kontrol pemutaran penuh.",
      en: "closing short reel — click to play fullscreen with controls.",
    },
    tag: "Video",
    aspect: "portrait",
  },
];

// Sutrisno's 12 personal favorite books (spine palettes matched to each book's real cover)
export const BOOKS: BookItem[] = [
  {
    id: "sapiens",
    title: "Sapiens: A Brief History of Humankind",
    spineTitle: "SAPIENS",
    author: "Yuval Noah Harari",
    publisherMark: "HR",
    coverImage: "/books/sapiens.jpg",
    spineImage: "/books/spines/sapiens.png",
    coverAspect: 0.6333,
    note: {
      id: "membuka cara pandang besar tentang bagaimana cerita, kerja sama, dan sistem organisasi manusia bisa bertahan ribuan tahun.",
      en: "zoomed out my perspective on how shared stories, cooperation, and human systems scale across millennia.",
    },
    heightPx: 222,
    widthPx: 36,
    spineBg: "#fbf9f3",
    spineText: "#b91c1c",
    spineSubText: "#44403c",
    accentColor: "#b91c1c",
    spineStyle: "circle",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    spineTitle: "ATOMIC HABITS",
    author: "James Clear",
    publisherMark: "AV",
    coverImage: "/books/atomic-habits.jpg",
    spineImage: "/books/spines/atomic-habits.png",
    coverAspect: 0.662,
    note: {
      id: "prinsip perbaikan 1% setiap hari terasa banget di kerja IT Ops — dokumentasi kecil, backup rutin, dan skrip otomasi pelan-pelan berdampak besar.",
      en: "the 1% compounding principle maps directly to IT Ops — small daily habits like clean docs, backups, and scripts add up fast.",
    },
    heightPx: 222,
    widthPx: 34,
    spineBg: "#fbfbf5",
    spineText: "#18181b",
    spineSubText: "#71717a",
    accentColor: "#d4a017",
    spineStyle: "band",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    spineTitle: "The Psychology of Money",
    author: "Morgan Housel",
    publisherMark: "HH",
    coverImage: "/books/psychology-of-money.jpg",
    spineImage: "/books/spines/psychology-of-money.png",
    coverAspect: 0.614,
    note: {
      id: "mengajarkan bahwa keputusan finansial bukan cuma soal rumus pintar, tapi soal ketenangan, kesabaran, dan tahu arti kata 'cukup'.",
      en: "good financial decisions are less about clever spreadsheets and more about temperament, patience, and knowing what's enough.",
    },
    heightPx: 222,
    widthPx: 34,
    spineBg: "#ecede8",
    spineText: "#5c8066",
    spineSubText: "#52525b",
    accentColor: "#16a34a",
    spineStyle: "editorial",
  },
  {
    id: "building-a-ship",
    title: "Building a Ship While Sailing",
    spineTitle: "BUILDING A SHIP",
    author: "S.D. Darmono",
    publisherMark: "KPG",
    coverImage: "/books/building-a-ship.jpg",
    spineImage: "/books/spines/building-a-ship.png",
    coverAspect: 0.6531,
    note: {
      id: "relatable banget waktu harus merombak jaringan atau membangun aplikasi internal sambil operasional pabrik tetap berjalan setiap hari.",
      en: "hits close to home whenever you have to rebuild infrastructure or internal apps while factory operations keep running.",
    },
    heightPx: 222,
    widthPx: 34,
    spineBg: "#111d24",
    spineText: "#eab308",
    spineSubText: "#cbd5e1",
    accentColor: "#eab308",
    spineStyle: "band",
  },
  {
    id: "filosofi-teras",
    title: "Filosofi Teras",
    spineTitle: "FILOSOFI TERAS",
    author: "Henry Manampiring",
    publisherMark: "KP",
    coverImage: "/books/filosofi-teras.jpg",
    spineImage: "/books/spines/filosofi-teras.png",
    coverAspect: 0.684,
    note: {
      id: "dikotomi kendali dari Stoisisme sangat membantu tetap kepala dingin waktu ada insiden server atau jaringan mendadak di kantor.",
      en: "Stoic dichotomy of control is genuinely helpful for staying calm when a server or switch goes sideways at work.",
    },
    heightPx: 222,
    widthPx: 34,
    spineBg: "#fefefc",
    spineText: "#0d8a81",
    spineSubText: "#115e59",
    accentColor: "#fce844",
    spineStyle: "minimal",
  },
  {
    id: "how-to-win-friends",
    title: "How to Win Friends and Influence People",
    spineTitle: "HOW TO WIN FRIENDS",
    author: "Dale Carnegie",
    publisherMark: "S&S",
    coverImage: "/books/how-to-win-friends.jpg",
    spineImage: "/books/spines/how-to-win-friends.png",
    coverAspect: 0.618,
    note: {
      id: "skill teknis penting, tapi mendengarkan dengan tulus dan berkomunikasi jelas dengan user, vendor, dan manajemen jauh lebih menentukan.",
      en: "technical skills matter, yet genuine listening and clear empathy with users, vendors, and management matter even more.",
    },
    heightPx: 222,
    widthPx: 35,
    spineBg: "#d9d2c5",
    spineText: "#141c48",
    spineSubText: "#800a16",
    accentColor: "#800a16",
    spineStyle: "band",
  },
  {
    id: "winning",
    title: "Winning",
    spineTitle: "WINNING",
    author: "Tim S. Grover",
    publisherMark: "AT",
    coverImage: "/books/winning.jpg",
    spineImage: "/books/spines/winning.png",
    coverAspect: 0.648,
    note: {
      id: "dorongan disiplin dan mental tangguh untuk menyelesaikan target tanpa banyak alasan, terutama saat bekerja mandiri.",
      en: "a sharp push on discipline, resilience, and owning outcomes without excuses — especially when running things solo.",
    },
    heightPx: 222,
    widthPx: 33,
    spineBg: "#0a0a0c",
    spineText: "#d0b25c",
    spineSubText: "#a1a1aa",
    accentColor: "#d0b25c",
    spineStyle: "minimal",
  },
  {
    id: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    spineTitle: "MAN'S SEARCH FOR MEANING",
    author: "Viktor E. Frankl",
    publisherMark: "BP",
    coverImage: "/books/mans-search-for-meaning.jpg",
    spineImage: "/books/spines/mans-search-for-meaning.png",
    coverAspect: 0.604,
    note: {
      id: "buku pendek yang membekas lama — di antara stimulus dan respons, selalu ada ruang bagi kita untuk memilih sikap.",
      en: "a short book that stays with you — between stimulus and response there is always room to choose your response.",
    },
    heightPx: 222,
    widthPx: 31,
    spineBg: "#070709",
    spineText: "#b09254",
    spineSubText: "#f4f4f6",
    accentColor: "#b09254",
    spineStyle: "editorial",
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    spineTitle: "ZERO TO ONE",
    author: "Peter Thiel",
    publisherMark: "CB",
    coverImage: "/books/zero-to-one.jpg",
    spineImage: "/books/spines/zero-to-one.png",
    coverAspect: 0.664,
    note: {
      id: "jadi pengingat saat membangun PT Kalz Digital Studio: fokus menciptakan nilai yang unik ketimbang terjebak perang harga.",
      en: "a grounding reminder while growing PT Kalz Digital Studio: build distinct value rather than racing to the bottom.",
    },
    heightPx: 222,
    widthPx: 32,
    spineBg: "#7596b8",
    spineText: "#0e1014",
    spineSubText: "#ebeff4",
    accentColor: "#ffffff",
    spineStyle: "split",
  },
  {
    id: "copywriting",
    title: "Copywriting",
    spineTitle: "COPYWRITING",
    author: "Asti Musman",
    publisherMark: "AHI",
    coverImage: "/books/copywriting.jpg",
    spineImage: "/books/spines/copywriting.png",
    coverAspect: 0.6919,
    note: {
      id: "membantu menyusun pesan website klien, landing page, dan profil bisnis agar langsung kena ke kebutuhan pembaca.",
      en: "sharpens how I frame landing pages, websites, and business copy so visitors grasp the value immediately.",
    },
    heightPx: 222,
    widthPx: 33,
    spineBg: "#4e2e9a",
    spineText: "#fee03e",
    spineSubText: "#f5f0ff",
    accentColor: "#fee03e",
    spineStyle: "band",
  },
  {
    id: "pengasuhan",
    title: "Pengasuhan: Teori dan Prinsip serta Aplikasinya di Indonesia",
    spineTitle: "PENGASUHAN",
    author: "Dr. Ir. Dwi Hastuti, M.Sc. (IPB Press)",
    publisherMark: "IPB",
    spineImage: "/books/spines/pengasuhan.png",
    coverAspect: 0.66,
    note: {
      id: "bacaan penting di luar dunia teknologi — panduan yang ilmiah sekaligus hangat tentang prinsip pengasuhan dan membangun fondasi keluarga.",
      en: "an essential read outside tech — a grounded, research-backed guide to thoughtful parenting and family foundations.",
    },
    heightPx: 222,
    widthPx: 36,
    spineBg: "#2c4e39",
    spineText: "#f7faee",
    spineSubText: "#d4eed4",
    accentColor: "#d6ac2e",
    spineStyle: "band",
  },
  {
    id: "subtle-art",
    title: "The Subtle Art of Not Giving a F*ck",
    spineTitle: "THE SUBTLE ART...",
    author: "Mark Manson",
    publisherMark: "HO",
    coverImage: "/books/subtle-art.jpg",
    spineImage: "/books/spines/subtle-art.png",
    coverAspect: 0.618,
    note: {
      id: "blak-blakan tapi masuk akal: energi kita terbatas, jadi pilih baik-baik hal mana yang memang layak diperjuangkan dan dipedulikan.",
      en: "blunt yet refreshing: energy is finite, so be selective about which problems actually deserve your care.",
    },
    heightPx: 222,
    widthPx: 34,
    spineBg: "#e23e06",
    spineText: "#12100e",
    spineSubText: "#fff0e1",
    accentColor: "#12100e",
    spineStyle: "minimal",
  },
];
