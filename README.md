# Portfolio — IT Systems, Network Engineer & Kalz Studio

Personal minimalist portfolio and case-study index built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and a zero-dependency **HTML5 Canvas2D ASCII & Pixel Sky** engine inspired by `unvalley/ascii-sky`, `manjusha.space/now`, `thanhdatnguyen.com`, and `daoho.dev`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Cara Edit Biodata & Konten

Seluruh konten dipusatkan pada folder `src/data/` agar mudah diperbarui kapan saja tanpa menyentuh kode komponen:

- **Biodata, peran, lokasi, pengalaman, & kontak**: [`src/data/profile.ts`](src/data/profile.ts)
- **Daftar studi kasus (Masalah, Solusi, Arsitektur, Manfaat)**: [`src/data/projects.ts`](src/data/projects.ts)
- **Catatan halaman `/now`**: [`src/data/now.ts`](src/data/now.ts)

## Fitur Utama

- **Studi Kasus Lengkap (Masalah → Solusi → Arsitektur → Manfaat)** untuk:
  1. E-Form & Digital Approval Engine (`/work/e-form-workflow`)
  2. Digital Coupon & Voucher Platform (`/work/digital-coupon-system`)
  3. Executive & Operational Dashboard (`/work/operational-dashboard`)
  4. Inventory & IT Asset Management (`/work/inventory-asset-system`)
  5. Enterprise Network Relayout: FortiGate, VLAN, L2/L3 Switch & Huawei Mesh AP (`/work/enterprise-network-relayout`)
  6. Kalz Studio — `kalzstudio.com` (`/work/kalz-studio`)
- **Interactive System Blueprints** di setiap halaman studi kasus (termasuk peta topologi interaktif VLAN + FortiGate + L2/L3 Switch + Huawei AP Mesh, simulasi state machine E-Form, uji atomic QR scan Kupon, dan stock ledger Inventory).
- **Procedural ASCII & Pixel Sky Canvas** di hero, footer, dan laboratorium interaktif `/now` dengan pilihan atmosfer (**Siang / Senja / Malam**), mode render (**ASCII / Pixel**), angin kursor, dan klik-langit (burung / bintang jatuh).
- **Bilingual (`ID` / `EN`)** & **Light / Dark Mode**.
