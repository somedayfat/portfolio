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
    name: "Servers & Internal Apps",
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
    name: "Ops / IoT & Printers",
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
    name: "CCTV & Security",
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
    name: "Guest (Isolated)",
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
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id"
            ? "TOPOLOGI INTERAKTIF · KLIK ZONA VLAN"
            : "INTERACTIVE TOPOLOGY · SELECT A VLAN ZONE"}
        </span>
        <span className="font-tech text-[11px] text-[var(--status-live)] flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)] pulse-dot" />
          SD-WAN + 802.1Q ACTIVE
        </span>
      </div>

      {/* Tiered Architecture Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-left">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-3">
          <div className="flex items-center gap-1.5 font-tech text-[10px] text-[var(--ink-muted)] mb-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
            TIER 01 · EDGE
          </div>
          <div className="text-[13px] font-semibold">FortiGate NGFW</div>
          <p className="mt-1 text-[11px] text-[var(--ink-secondary)] leading-relaxed">
            Dual-WAN Failover · IPS · QoS Policy · VPN
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-3">
          <div className="flex items-center gap-1.5 font-tech text-[10px] text-[var(--ink-muted)] mb-1">
            <Server className="h-3.5 w-3.5 text-[var(--accent)]" />
            TIER 02 · CORE
          </div>
          <div className="text-[13px] font-semibold">L3 Core Switch</div>
          <p className="mt-1 text-[11px] text-[var(--ink-secondary)] leading-relaxed">
            Inter-VLAN Routing · 802.1Q Backbone Trunk
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-3">
          <div className="flex items-center gap-1.5 font-tech text-[10px] text-[var(--ink-muted)] mb-1">
            <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
            TIER 03 · ACCESS
          </div>
          <div className="text-[13px] font-semibold">L2 Managed Switch</div>
          <p className="mt-1 text-[11px] text-[var(--ink-secondary)] leading-relaxed">
            STP Loop-Guard · PoE · Port VLAN Tagging
          </p>
        </div>

        <div
          className={`rounded-lg border p-3 transition-colors ${
            selectedVlan.wireless
              ? "border-[var(--accent)] bg-[var(--accent-soft)]/50"
              : "border-[var(--border)] bg-[var(--bg-elevated)]/40 opacity-70"
          }`}
        >
          <div className="flex items-center gap-1.5 font-tech text-[10px] text-[var(--ink-muted)] mb-1">
            <Wifi className="h-3.5 w-3.5 text-[var(--accent)]" />
            TIER 04 · WIRELESS
          </div>
          <div className="text-[13px] font-semibold">Huawei AP (Mesh)</div>
          <p className="mt-1 text-[11px] text-[var(--ink-secondary)] leading-relaxed">
            {selectedVlan.wireless
              ? locale === "id"
                ? `SSID aktif untuk ${selectedVlan.code} · Seamless Roaming`
                : `SSID active for ${selectedVlan.code} · Seamless Roaming`
              : locale === "id"
                ? "Wired-only VLAN (tidak disiarkan di Wi-Fi)"
                : "Wired-only VLAN (not broadcast on Wi-Fi)"}
          </p>
        </div>
      </div>

      {/* VLAN Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {VLAN_ZONES.map((z) => {
          const active = z.id === selectedVlan.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedVlan(z)}
              className={`rounded-md px-2.5 py-1 font-tech text-[11px] border transition-all cursor-pointer ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {z.code} · {z.name}
            </button>
          );
        })}
      </div>

      {/* Selected VLAN Policy Inspector */}
      <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 font-tech text-[11px]">
            <span className="font-semibold text-[var(--accent)]">
              {selectedVlan.code}
            </span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span className="text-[var(--ink-muted)]">{selectedVlan.subnet}</span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span className="text-[var(--ink-secondary)]">
              {selectedVlan.wireless ? "Wired + Huawei Mesh" : "Wired Only"}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] text-[var(--ink-secondary)] leading-relaxed">
            {locale === "id" ? selectedVlan.policy.id : selectedVlan.policy.en}
          </p>
        </div>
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
      actor: "Dept. Supervisor",
      note: {
        id: "Notifikasi masuk via web/mobile; supervisor menyetujui atau meminta revisi dalam 1 klik.",
        en: "Notified via web/mobile; supervisor approves or requests revision with notes in 1 click.",
      },
    },
    {
      code: "03",
      name: { id: "Approval Manager", en: "Manager" },
      actor: "Ops / GA Manager",
      note: {
        id: "Routing otomatis berdasarkan threshold wewenang dengan timestamp & log identitas permanen.",
        en: "Threshold-based routing with immutable actor identity and timestamp audit log.",
      },
    },
    {
      code: "04",
      name: { id: "Eksekusi & Arsip", en: "Fulfilled" },
      actor: "System + PDF Vault",
      note: {
        id: "Eksekutor memproses permintaan; PDF terverifikasi dan histori audit siap diunduh kapan saja.",
        en: "Fulfillment team executes; verified PDF and complete audit trail stored permanently.",
      },
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id"
            ? "SIMULASI STATE MACHINE E-FORM · KLIK TAHAPAN"
            : "E-FORM APPROVAL STATE MACHINE · CLICK ANY STAGE"}
        </span>
        <span className="font-tech text-[11px] text-[var(--accent)]">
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
              className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                isCurrent
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]/60"
                  : isDone
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/60"
                    : "border-[var(--border)] bg-[var(--bg)] opacity-75 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between font-tech text-[10px] text-[var(--ink-muted)]">
                <span>STEP {st.code}</span>
                {isDone && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-live)]" />
                )}
              </div>
              <div className="mt-1 text-[13px] font-semibold">
                {locale === "id" ? st.name.id : st.name.en}
              </div>
              <div className="mt-0.5 font-tech text-[10px] text-[var(--ink-muted)]">
                {st.actor}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[12.5px] text-[var(--ink-secondary)] flex items-start gap-2">
        <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent)]" />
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
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id"
            ? "SIMULASI VALIDASI ATOMIK KUPON QR"
            : "ATOMIC QR REDEMPTION SIMULATOR"}
        </span>
        <button
          type="button"
          onClick={() => setScanCount(0)}
          className="inline-flex items-center gap-1 font-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-tech text-[12px] text-[var(--ink-muted)]">
            TOKEN: <span className="text-[var(--ink)] font-semibold">CPN-SHIFT1-884A</span>
          </div>
          <div className="text-[12.5px] text-[var(--ink-secondary)]">
            {scanCount === 0 &&
              (locale === "id"
                ? "Status: ACTIVE · Siap dipindai satu kali pada periode shift aktif."
                : "Status: ACTIVE · Ready for single-use redemption within active shift.")}
            {scanCount === 1 &&
              (locale === "id"
                ? "Scan #1 DITERIMA (200 OK) · Token terkunci permanen & langsung masuk ledger rekonsiliasi."
                : "Scan #1 ACCEPTED (200 OK) · Token atomically locked and logged to settlement ledger.")}
            {scanCount >= 2 &&
              (locale === "id"
                ? `Scan #${scanCount} DITOLAK (409 Conflict) · Kupon sudah ditebus sebelumnya — duplikasi dicegah.`
                : `Scan #${scanCount} REJECTED (409 Conflict) · Already redeemed — duplicate claim blocked.`)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setScanCount((c) => c + 1)}
          className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-tech text-[11.5px] font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          {scanCount === 0 ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-live)]" />
              {locale === "id" ? "Uji Scan #1" : "Simulate Scan #1"}
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5 text-[var(--status-warn)]" />
              {locale === "id" ? "Uji Scan Ulang" : "Test Duplicate Scan"}
            </>
          )}
        </button>
      </div>

      {scanCount > 0 && (
        <div
          className={`mt-3 rounded-lg border px-3.5 py-2.5 font-tech text-[11.5px] flex items-center gap-2 ${
            scanCount === 1
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-300"
          }`}
        >
          {scanCount === 1 ? (
            <ShieldCheck className="h-4 w-4 shrink-0" />
          ) : (
            <ShieldAlert className="h-4 w-4 shrink-0" />
          )}
          <span>
            {scanCount === 1
              ? "COMMIT TX: status='REDEEMED' · ledger_synced=true · latency=42ms"
              : "ROLLBACK TX: ERR_ALREADY_REDEEMED · duplicate_attempt_logged=true"}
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
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id"
            ? "CONTOH KOMPOSISI TELEMETRI DASHBOARD"
            : "OPERATIONAL TELEMETRY PREVIEW"}
        </span>
        <div className="flex items-center gap-1 font-tech text-[11px]">
          {(["today", "7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded px-2 py-0.5 cursor-pointer transition-colors ${
                range === r
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {r === "today" ? (locale === "id" ? "Hari Ini" : "Today") : r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { label: locale === "id" ? "E-Form Selesai" : "E-Forms Cleared", val: data.forms },
          { label: "Approval SLA", val: data.sla },
          { label: locale === "id" ? "Threshold Stok" : "Stock Signals", val: data.stock },
          { label: "WAN / LAN Uptime", val: data.uptime },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
          >
            <div className="font-tech text-[10px] text-[var(--ink-muted)] uppercase">
              {item.label}
            </div>
            <div className="mt-1 text-lg font-semibold tracking-tight">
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
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "id"
            ? "SIMULASI STOCK LEDGER & THRESHOLD ALERT"
            : "APPEND-ONLY STOCK LEDGER & THRESHOLD ALERT"}
        </span>
        <span
          className={`font-tech text-[11px] px-2 py-0.5 rounded-full ${
            isLow
              ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {isLow
            ? locale === "id"
              ? "LOW STOCK · REORDER"
              : "LOW STOCK · REORDER"
            : locale === "id"
              ? "STOK AMAN"
              : "HEALTHY"}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-tech text-[11px] text-[var(--ink-muted)]">
            SKU: IT-SFP-10G-SR · Min. Safety Stock: {minThreshold} pcs
          </div>
          <div className="mt-1 text-xl font-semibold">
            {currentQty} <span className="text-sm font-normal text-[var(--ink-muted)]">pcs</span>
          </div>
        </div>
        <div className="flex items-center gap-2 font-tech text-[11.5px]">
          <button
            type="button"
            onClick={() => setDelta((d) => d - 2)}
            className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 hover:border-[var(--accent)] cursor-pointer"
          >
            -2 Outbound
          </button>
          <button
            type="button"
            onClick={() => setDelta((d) => d + 3)}
            className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 hover:border-[var(--accent)] cursor-pointer"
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
      title: { id: "Corporate & Multilingual Web", en: "Corporate & Multilingual Web" },
      meta: "Next.js · Edge · ID/EN/JP/KR",
    },
    {
      num: "02",
      title: { id: "Custom Factory Internal Apps", en: "Custom Factory Internal Apps" },
      meta: "PO · Inventory · Maintenance",
    },
    {
      num: "03",
      title: { id: "White-Label APAC Agencies", en: "White-Label APAC Agencies" },
      meta: "Figma → TypeScript · AU & MY",
    },
    {
      num: "04",
      title: { id: "Industrial Corridor Support", en: "Industrial Corridor Support" },
      meta: "Cikarang · Jababeka · MM2100",
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          KALZ STUDIO · SERVICE ARCHITECTURE
        </span>
        <ExternalLink
          href="https://kalzstudio.com"
          className="font-tech text-[11px] text-[var(--accent)] hover:underline"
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
            <div className="font-tech text-[10px] text-[var(--ink-muted)]">
              {p.num}
            </div>
            <div className="mt-0.5 text-[13.5px] font-semibold">
              {locale === "id" ? p.title.id : p.title.en}
            </div>
            <div className="mt-1 font-tech text-[11px] text-[var(--ink-secondary)]">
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
      title: { id: "Arsitektur Edge & Speed", en: "Edge Speed & Core Web Vitals" },
      detail: {
        id: "Static/SSR Next.js di Edge CDN sehingga halaman katalog terbuka cepat di jaringan seluler lapangan.",
        en: "Edge-cached Next.js rendering keeping product catalogs fast on mobile field connections.",
      },
    },
    {
      code: "02",
      title: { id: "Pencarian Katalog & SEO Lokal", en: "Catalog Discovery & Local SEO" },
      detail: {
        id: "Struktur kategori B2B, metadata geografis Cikarang–Bekasi, dan pencarian SKU langsung di header.",
        en: "B2B product taxonomy, Cikarang–Bekasi geographic metadata, and prominent SKU search.",
      },
    },
    {
      code: "03",
      title: { id: "Konversi RFQ / WhatsApp", en: "Direct RFQ / WhatsApp Funnel" },
      detail: {
        id: "Jalur permintaan penawaran 1-klik yang cocok dengan alur belanja divisi GA & Purchasing.",
        en: "One-click quotation and WhatsApp flows tailored for GA & Purchasing teams.",
      },
    },
    {
      code: "04",
      title: { id: "Kepemilikan Penuh & Maintainable", en: "Full Ownership & Maintainability" },
      detail: {
        id: "Kode bersih TypeScript tanpa plugin berat, mudah diperluas seiring bertambahnya lini produk klien.",
        en: "Clean TypeScript architecture free of plugin bloat, ready to scale with client inventory.",
      },
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          B2B WEB DELIVERY BLUEPRINT · KALZ STUDIO
        </span>
        <span className="font-tech text-[11px] text-[var(--status-live)]">
          PRODUCTION LIVE
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {checks.map((c) => (
          <div
            key={c.code}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
          >
            <div className="font-tech text-[10px] text-[var(--accent)]">
              {c.code}
            </div>
            <div className="mt-0.5 text-[13.5px] font-semibold">
              {locale === "id" ? c.title.id : c.title.en}
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-secondary)]">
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
