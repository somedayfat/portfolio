"use client";

import React, { useState } from "react";
import type { DiagramType } from "@/data/projects";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";
import {
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Wifi,
  Server,
  Layers,
  RefreshCw,
  ArrowRight,
  Lock,
} from "lucide-react";

interface SystemDiagramProps {
  type: DiagramType;
}

const VLAN_ZONES = [
  {
    id: "vlan10",
    code: "VLAN 10",
    name: "Management",
    subnet: "10.10.10.0/24",
    wireless: false,
    policy: {
      id: "Akses admin FortiGate, L3/L2 Switch & Huawei Controller. Dibatasi khusus workstation IT & VPN terenkripsi.",
      en: "Admin plane for FortiGate, L3/L2 Switches & Huawei Controller. Restricted to IT workstations and encrypted VPN.",
    },
  },
  {
    id: "vlan20",
    code: "VLAN 20",
    name: "Servers & Apps",
    subnet: "10.10.20.0/24",
    wireless: false,
    policy: {
      id: "Hosting E-Form, Inventory, Kupon & Dashboard internal. Hanya menerima port HTTPS/API terverifikasi dari VLAN Staff.",
      en: "Hosts E-Form, Inventory, Coupon & Dashboard services. Accepts only explicit HTTPS/API ports from Staff VLAN.",
    },
  },
  {
    id: "vlan30",
    code: "VLAN 30",
    name: "Office Staff",
    subnet: "10.10.30.0/24",
    wireless: true,
    policy: {
      id: "PC kantor & SSID Corp-Staff pada Huawei Mesh AP. Prioritas QoS tinggi untuk meeting, ERP & aplikasi kerja.",
      en: "Office PCs & Corp-Staff SSID on Huawei Mesh APs. High QoS priority for calls, ERP, and daily work apps.",
    },
  },
  {
    id: "vlan40",
    code: "VLAN 40",
    name: "Ops / IoT",
    subnet: "10.10.40.0/24",
    wireless: true,
    policy: {
      id: "Perangkat operasional gudang, scanner barcode, dan printer jaringan. Trafik dibatasi hanya ke server aplikasi terkait.",
      en: "Warehouse scanners, printers, and operational terminals. Traffic scoped strictly to required internal endpoints.",
    },
  },
  {
    id: "vlan50",
    code: "VLAN 50",
    name: "CCTV",
    subnet: "10.10.50.0/24",
    wireless: false,
    policy: {
      id: "Trafik multicast/video NVR terisolasi penuh agar tidak membebani broadcast domain staf kantor.",
      en: "High-bandwidth NVR/camera streams fully isolated so video traffic never degrades office LAN throughput.",
    },
  },
  {
    id: "vlan99",
    code: "VLAN 99",
    name: "Guest",
    subnet: "10.10.99.0/24",
    wireless: true,
    policy: {
      id: "SSID Guest pada Huawei AP dengan bandwidth cap otomatis dan blokir total ke seluruh subnet internal RFC1918.",
      en: "Guest SSID on Huawei APs with automatic bandwidth capping and complete deny rules toward all RFC1918 subnets.",
    },
  },
];

function NetworkTopologyBlueprint() {
  const { locale } = useApp();
  const [selectedVlan, setSelectedVlan] = useState(VLAN_ZONES[2]);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Topologi interaktif · pilih zona VLAN"
            : "Interactive topology · select a VLAN"}
        </span>
        <span className="font-code text-[11px] text-[var(--ink-muted)]">
          SD-WAN + 802.1Q
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--ink)]" />
            Edge
          </div>
          <div className="text-[13px] font-medium text-[var(--ink)]">
            FortiGate NGFW
          </div>
          <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
            Dual-WAN · IPS · QoS · VPN
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
            <Server className="h-3.5 w-3.5 text-[var(--ink)]" />
            Core
          </div>
          <div className="text-[13px] font-medium text-[var(--ink)]">
            L3 Core Switch
          </div>
          <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
            Inter-VLAN · 802.1Q Trunk
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
            <Layers className="h-3.5 w-3.5 text-[var(--ink)]" />
            Access
          </div>
          <div className="text-[13px] font-medium text-[var(--ink)]">
            L2 Managed Switch
          </div>
          <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
            STP Guard · PoE · Port Tag
          </p>
        </div>

        <div
          className={`rounded-lg border p-3 transition-colors ${
            selectedVlan.wireless
              ? "border-[var(--ink)] bg-[var(--bg)]"
              : "border-[var(--border)] bg-[var(--bg)]/60 opacity-65"
          }`}
        >
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
            <Wifi className="h-3.5 w-3.5 text-[var(--ink)]" />
            Wireless
          </div>
          <div className="text-[13px] font-medium text-[var(--ink)]">
            Huawei Mesh AP
          </div>
          <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
            {selectedVlan.wireless
              ? `SSID ${selectedVlan.code} · Roaming`
              : locale === "id"
                ? "Wired-only VLAN"
                : "Wired-only VLAN"}
          </p>
        </div>
      </div>

      {/* VLAN selectors */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {VLAN_ZONES.map((z) => {
          const active = z.id === selectedVlan.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedVlan(z)}
              className={`rounded-lg px-2.5 py-1 text-[12px] border transition-colors cursor-pointer ${
                active
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] font-medium"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {z.code} · {z.name}
            </button>
          );
        })}
      </div>

      {/* Policy details */}
      <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3">
        <div className="flex flex-wrap items-center gap-2 font-code text-[11.5px]">
          <span className="font-medium text-[var(--ink)]">
            {selectedVlan.code}
          </span>
          <span className="text-[var(--ink-muted)]">·</span>
          <span className="text-[var(--ink-muted)]">{selectedVlan.subnet}</span>
          <span className="text-[var(--ink-muted)]">·</span>
          <span className="text-[var(--ink-secondary)]">
            {selectedVlan.wireless ? "Wired + Huawei Mesh" : "Wired Only"}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] text-[var(--ink-secondary)] leading-relaxed">
          {locale === "id" ? selectedVlan.policy.id : selectedVlan.policy.en}
        </p>
      </div>
    </div>
  );
}

function EformBlueprint() {
  const { locale } = useApp();
  const [step, setStep] = useState(2);

  const stages = [
    {
      code: "01",
      name: { id: "Pengajuan", en: "Submitted" },
      actor: "Requester",
      note: {
        id: "Validasi skema & lampiran lengkap — nomor dokumen terbit otomatis (#EF-2025-0412).",
        en: "Schema & attachment validated — document ID auto-issued (#EF-2025-0412).",
      },
    },
    {
      code: "02",
      name: { id: "Review Atasan", en: "Supervisor" },
      actor: "Supervisor",
      note: {
        id: "Notifikasi masuk via web/mobile; supervisor menyetujui atau meminta revisi dalam 1 klik.",
        en: "Notified via web/mobile; supervisor approves or requests revision with notes in 1 click.",
      },
    },
    {
      code: "03",
      name: { id: "Approval", en: "Manager" },
      actor: "Manager",
      note: {
        id: "Routing otomatis berdasarkan threshold wewenang dengan timestamp & log identitas permanen.",
        en: "Threshold-based routing with immutable actor identity and timestamp audit log.",
      },
    },
    {
      code: "04",
      name: { id: "Eksekusi", en: "Fulfilled" },
      actor: "PDF Vault",
      note: {
        id: "Eksekutor memproses permintaan; PDF terverifikasi dan histori audit siap diunduh kapan saja.",
        en: "Fulfillment team executes; verified PDF and complete audit trail stored permanently.",
      },
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Simulasi alur E-Form · klik tahapan"
            : "Approval state machine · click any stage"}
        </span>
        <span className="font-code text-[11.5px] text-[var(--ink-muted)]">
          #EF-2025-0412
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {stages.map((st, idx) => {
          const isDone = idx < step;
          const isCurrent = idx === step;
          return (
            <button
              key={st.code}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                isCurrent
                  ? "border-[var(--ink)] bg-[var(--bg)]"
                  : isDone
                    ? "border-[var(--border-strong)] bg-[var(--bg)]/80"
                    : "border-[var(--border)] bg-[var(--bg)]/50 opacity-70 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between font-code text-[10.5px] text-[var(--ink-muted)]">
                <span>{st.code}</span>
                {isDone && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                )}
              </div>
              <div className="mt-1 text-[13px] font-medium text-[var(--ink)]">
                {locale === "id" ? st.name.id : st.name.en}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                {st.actor}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[13px] text-[var(--ink-secondary)] flex items-start gap-2">
        <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-[var(--ink-muted)]" />
        <span>
          {locale === "id" ? stages[step].note.id : stages[step].note.en}
        </span>
      </div>
    </div>
  );
}

function CouponBlueprint() {
  const { locale } = useApp();
  const [scanCount, setScanCount] = useState(0);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Simulasi validasi atomik kupon QR"
            : "Atomic QR redemption simulator"}
        </span>
        <button
          type="button"
          onClick={() => setScanCount(0)}
          className="inline-flex items-center gap-1 text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-code text-[12px] text-[var(--ink-muted)]">
            TOKEN:{" "}
            <span className="text-[var(--ink)] font-medium">
              CPN-SHIFT1-884A
            </span>
          </div>
          <div className="text-[13px] text-[var(--ink-secondary)]">
            {scanCount === 0 &&
              (locale === "id"
                ? "Status: ACTIVE · Siap dipindai satu kali pada shift aktif."
                : "Status: ACTIVE · Ready for single-use redemption.")}
            {scanCount === 1 &&
              (locale === "id"
                ? "Scan #1 DITERIMA (200 OK) · Token terkunci permanen & masuk ledger rekonsiliasi."
                : "Scan #1 ACCEPTED (200 OK) · Token locked and logged to settlement ledger.")}
            {scanCount >= 2 &&
              (locale === "id"
                ? `Scan #${scanCount} DITOLAK (409 Conflict) · Kupon sudah dipakai — duplikasi diblokir.`
                : `Scan #${scanCount} REJECTED (409 Conflict) · Already redeemed — duplicate blocked.`)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setScanCount((c) => c + 1)}
          className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] px-3.5 py-2 text-[12.5px] font-medium hover:opacity-85 transition-opacity cursor-pointer"
        >
          {scanCount === 0 ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              {locale === "id" ? "Uji Scan #1" : "Simulate Scan #1"}
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" />
              {locale === "id" ? "Uji Scan Ulang" : "Test Duplicate Scan"}
            </>
          )}
        </button>
      </div>

      {scanCount > 0 && (
        <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 font-code text-[11.5px] text-[var(--ink-secondary)] flex items-center gap-2">
          {scanCount === 1 ? (
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--status-ok)]" />
          ) : (
            <ShieldAlert className="h-4 w-4 shrink-0 text-[var(--status-warn)]" />
          )}
          <span>
            {scanCount === 1
              ? "COMMIT TX: status='REDEEMED' · ledger_synced=true · 42ms"
              : "ROLLBACK TX: ERR_ALREADY_REDEEMED · duplicate_logged=true"}
          </span>
        </div>
      )}
    </div>
  );
}

function DashboardBlueprint() {
  const { locale } = useApp();
  const [range, setRange] = useState<"today" | "7d" | "30d">("7d");

  const data = {
    today: { forms: "28", sla: "98.4%", stock: "3 Alert", uptime: "99.98%" },
    "7d": { forms: "184", sla: "97.9%", stock: "5 Alert", uptime: "99.96%" },
    "30d": { forms: "742", sla: "98.2%", stock: "12 Restocked", uptime: "99.94%" },
  }[range];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Contoh telemetri dashboard"
            : "Operational telemetry preview"}
        </span>
        <div className="flex items-center gap-1 text-[12px]">
          {(["today", "7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-md px-2 py-0.5 cursor-pointer transition-colors ${
                range === r
                  ? "bg-[var(--ink)] text-[var(--bg)] font-medium"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {r === "today"
                ? locale === "id"
                  ? "Hari Ini"
                  : "Today"
                : r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          {
            label: locale === "id" ? "E-Form Selesai" : "E-Forms",
            val: data.forms,
          },
          { label: "Approval SLA", val: data.sla },
          {
            label: locale === "id" ? "Threshold Stok" : "Stock Signals",
            val: data.stock,
          },
          { label: "WAN Uptime", val: data.uptime },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
          >
            <div className="text-[11px] text-[var(--ink-muted)]">
              {item.label}
            </div>
            <div className="mt-1 font-display text-[17px] font-medium text-[var(--ink)] tabular-nums">
              {item.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InventoryBlueprint() {
  const { locale } = useApp();
  const [delta, setDelta] = useState<number>(0);
  const baseQty = 14;
  const currentQty = Math.max(0, baseQty + delta);
  const minThreshold = 10;
  const isLow = currentQty <= minThreshold;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Simulasi stock ledger & threshold"
            : "Append-only stock ledger simulator"}
        </span>
        <span
          className={`text-[11.5px] font-medium ${
            isLow ? "text-[var(--status-warn)]" : "text-[var(--status-ok)]"
          }`}
        >
          {isLow
            ? locale === "id"
              ? "Low Stock · Reorder"
              : "Low Stock · Reorder"
            : locale === "id"
              ? "Stok Aman"
              : "Healthy"}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-code text-[11.5px] text-[var(--ink-muted)]">
            SKU: IT-SFP-10G-SR · Min: {minThreshold} pcs
          </div>
          <div className="mt-1 font-display text-[20px] font-medium text-[var(--ink)] tabular-nums">
            {currentQty}{" "}
            <span className="text-[13px] font-normal text-[var(--ink-muted)]">
              pcs
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[12.5px]">
          <button
            type="button"
            onClick={() => setDelta((d) => d - 2)}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            -2 Outbound
          </button>
          <button
            type="button"
            onClick={() => setDelta((d) => d + 3)}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            +3 Inbound
          </button>
        </div>
      </div>
    </div>
  );
}

function KalzStudioBlueprint() {
  const { locale } = useApp();
  const pillars = [
    {
      num: "01",
      title: {
        id: "Corporate & Multilingual Web",
        en: "Corporate & Multilingual Web",
      },
      meta: "Next.js · Edge · ID/EN/JP/KR",
    },
    {
      num: "02",
      title: {
        id: "Custom Factory Internal Apps",
        en: "Custom Factory Internal Apps",
      },
      meta: "PO · Inventory · Maintenance",
    },
    {
      num: "03",
      title: {
        id: "White-Label APAC Agencies",
        en: "White-Label APAC Agencies",
      },
      meta: "Figma → TypeScript · AU & MY",
    },
    {
      num: "04",
      title: {
        id: "Industrial Corridor Support",
        en: "Industrial Corridor Support",
      },
      meta: "Cikarang · Jababeka · MM2100",
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          Kalz Studio · Service pillars
        </span>
        <ExternalLink
          href="https://kalzstudio.com"
          className="text-[12px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
        >
          kalzstudio.com ↗
        </ExternalLink>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {pillars.map((p) => (
          <div
            key={p.num}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
          >
            <div className="font-code text-[10.5px] text-[var(--ink-muted)]">
              {p.num}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[var(--ink)]">
              {locale === "id" ? p.title.id : p.title.en}
            </div>
            <div className="mt-1 text-[12px] text-[var(--ink-secondary)]">
              {p.meta}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientWebBlueprint() {
  const { locale } = useApp();
  const checks = [
    {
      code: "01",
      title: {
        id: "Arsitektur Edge & Speed",
        en: "Edge Speed & Core Web Vitals",
      },
      detail: {
        id: "Static/SSR Next.js di Edge CDN sehingga halaman katalog terbuka cepat di jaringan seluler lapangan.",
        en: "Edge-cached Next.js rendering keeping product catalogs fast on mobile field connections.",
      },
    },
    {
      code: "02",
      title: {
        id: "Pencarian Katalog & SEO Lokal",
        en: "Catalog Discovery & Local SEO",
      },
      detail: {
        id: "Struktur kategori B2B, metadata geografis Cikarang–Bekasi, dan pencarian SKU langsung di header.",
        en: "B2B product taxonomy, Cikarang–Bekasi geographic metadata, and prominent SKU search.",
      },
    },
    {
      code: "03",
      title: { id: "Konversi RFQ / WhatsApp", en: "Direct RFQ / WhatsApp" },
      detail: {
        id: "Jalur permintaan penawaran 1-klik yang cocok dengan alur belanja divisi GA & Purchasing.",
        en: "One-click quotation and WhatsApp flows tailored for GA & Purchasing teams.",
      },
    },
    {
      code: "04",
      title: {
        id: "Kepemilikan Penuh & Maintainable",
        en: "Full Ownership & Maintainability",
      },
      detail: {
        id: "Kode bersih TypeScript tanpa plugin berat, mudah diperluas seiring bertambahnya lini produk klien.",
        en: "Clean TypeScript architecture free of plugin bloat, ready to scale with client inventory.",
      },
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          B2B Web Delivery · Kalz Studio
        </span>
        <span className="text-[11.5px] text-[var(--status-ok)] font-medium">
          Production Live
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {checks.map((c) => (
          <div
            key={c.code}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
          >
            <div className="font-code text-[10.5px] text-[var(--ink-muted)]">
              {c.code}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[var(--ink)]">
              {locale === "id" ? c.title.id : c.title.en}
            </div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
              {locale === "id" ? c.detail.id : c.detail.en}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SystemDiagram({ type }: SystemDiagramProps) {
  switch (type) {
    case "network":
      return <NetworkTopologyBlueprint />;
    case "eform":
      return <EformBlueprint />;
    case "coupon":
      return <CouponBlueprint />;
    case "dashboard":
      return <DashboardBlueprint />;
    case "inventory":
      return <InventoryBlueprint />;
    case "kalz":
      return <KalzStudioBlueprint />;
    case "clientWeb":
      return <ClientWebBlueprint />;
  }
}
