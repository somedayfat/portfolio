import type { LocalizedText } from "./profile";

export interface NowEntry {
  tag: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const NOW_DATA = {
  updatedAt: {
    id: "Diperbarui November 2026 · Cikarang, Bekasi",
    en: "Updated November 2026 · Cikarang, Bekasi",
  } satisfies LocalizedText,
  intro: {
    id: "Halaman ini terinspirasi dari kultur halaman /now — catatan ringkas mengenai apa yang sedang saya bangun, rapikan, dan pelajari hari ini.",
    en: "Inspired by the /now page tradition — a calm snapshot of what I'm currently building, tightening, and exploring.",
  } satisfies LocalizedText,
  entries: [
    {
      tag: "BUILDING",
      title: {
        id: "Menyatukan ekosistem sistem internal agar saling terhubung",
        en: "Connecting internal apps into one cohesive operational loop",
      },
      body: {
        id: "Menyempurnakan integrasi antar modul E-Form, kupon digital, inventaris aset, dan dashboard monitoring supaya tim tidak perlu berpindah-pindah banyak tab atau mengulang input yang sama.",
        en: "Tightening integration across E-Form workflows, digital coupons, asset inventory, and operational dashboards so teams stop hopping tabs or duplicating data entry.",
      },
    },
    {
      tag: "INFRASTRUCTURE",
      title: {
        id: "Observabilitas jaringan & hardening kebijakan FortiGate",
        en: "Network observability & FortiGate policy hardening",
      },
      body: {
        id: "Merapikan pemantauan traffic antar VLAN, menyetel aturan SD-WAN dan QoS, serta mendokumentasikan baseline konfigurasi L2/L3 switch & Huawei Mesh AP supaya siap diaudit dan mudah direplikasi.",
        en: "Refining inter-VLAN telemetry, tuning SD-WAN and QoS profiles, and documenting L2/L3 switch + Huawei Mesh AP baselines for clean replication and rapid recovery.",
      },
    },
    {
      tag: "STUDIO",
      title: {
        id: "Mengembangkan Kalz Studio untuk bisnis industri & agensi APAC",
        en: "Growing Kalz Studio for industrial firms & APAC agencies",
      },
      body: {
        id: "Mengerjakan situs korporasi Next.js berkecepatan tinggi, aplikasi internal kustom untuk perusahaan di sekitar Cikarang–Bekasi, serta menjaga kualitas pengiriman white-label bersama agensi mitra.",
        en: "Shipping high-speed Next.js corporate platforms and bespoke internal apps around Cikarang–Bekasi while maintaining tight white-label engineering standards for APAC partner agencies.",
      },
    },
    {
      tag: "PLAYGROUND",
      title: {
        id: "Eksperimen visual generatif berbasis ASCII & pixel canvas",
        en: "Generative ASCII & pixel canvas visual experiments",
      },
      body: {
        id: "Menjelajahi procedural noise (fBm) di HTML5 Canvas tanpa library berat — hasilnya bisa Anda coba langsung di laboratorium langit interaktif di bawah ini.",
        en: "Exploring zero-dependency procedural fBm noise on HTML5 Canvas — play with the interactive sky lab right below.",
      },
    },
  ] satisfies NowEntry[],
};
