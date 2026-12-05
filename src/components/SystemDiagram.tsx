"use client";

import React, { useState } from "react";
import type { DiagramType } from "@/data/projects";
import { useApp } from "./AppProvider";
import { ExternalLink } from "./ExternalLink";
import {
  ShieldCheck,
  Wifi,
  Server,
  Layers,
  Cpu,
} from "lucide-react";

interface SystemDiagramProps {
  type: DiagramType;
}

const VLAN_ZONES = [
  {
    id: "vlan10",
    code: "VLAN 10",
    name: "Management",
    zoneType: "Restricted Admin Plane",
    wireless: false,
    policy: {
      id: "Akses admin FortiGate 60F, Huawei L2/L3 Switch & Controller Mesh. Dibatasi khusus workstation IT & IPsec/IKEv2 VPN.",
      en: "Admin plane for FortiGate 60F, Huawei L2/L3 Switches & Mesh controller. Restricted to IT workstations and IPsec/IKEv2 VPN.",
    },
  },
  {
    id: "vlan20",
    code: "VLAN 20",
    name: "Servers & Apps",
    zoneType: "Isolated Intranet Zone",
    wireless: false,
    policy: {
      id: "Hosting server intranet Linux (Kupon RFID, Daelim EAM, Approval Form) & Wazuh SIEM. Hanya menerima port layanan terverifikasi dari VLAN Staff.",
      en: "Hosts internal Linux servers (RFID Coupon, Daelim EAM, Approval Builder) & Wazuh SIEM. Accepts only explicit service ports from Staff VLAN.",
    },
  },
  {
    id: "vlan30",
    code: "VLAN 30",
    name: "Office Staff",
    zoneType: "Corporate Wired + Mesh",
    wireless: true,
    policy: {
      id: "PC kantor & Wi-Fi Mesh menyatu. FortiGate Time-Based Filter memblokir medsos/hiburan saat 07.00–17.00 dan membuka otomatis saat istirahat & > 17.00.",
      en: "Office PCs & unified Mesh Wi-Fi. FortiGate Time-Based Filter blocks social/entertainment during 07:00–17:00 and auto-opens during breaks & > 17:00.",
    },
  },
  {
    id: "vlan40",
    code: "VLAN 40",
    name: "Ops / Kiosk",
    zoneType: "Scoped Operational Zone",
    wireless: true,
    policy: {
      id: "Kiosk Tap RFID kantin, perangkat Android Stock Opname lapangan, dan printer jaringan dengan akses terbatas ke server intranet.",
      en: "Canteen RFID kiosk, Android Stock Opname devices, and shop-floor printers scoped strictly to intranet endpoints.",
    },
  },
  {
    id: "vlan50",
    code: "VLAN 50",
    name: "CCTV & Security",
    zoneType: "Isolated Surveillance Plane",
    wireless: false,
    policy: {
      id: "Trafik NVR/DVR CCTV (100% aktif terekam) & alarm gerbang terisolasi penuh agar tidak membebani LAN kantor.",
      en: "100%-recording NVR/DVR CCTV streams & active gate alarm fully isolated so video traffic never slows office LAN.",
    },
  },
  {
    id: "vlan99",
    code: "VLAN 99",
    name: "Guest",
    zoneType: "Zero Internal Access",
    wireless: true,
    policy: {
      id: "SSID Guest di jaringan Mesh dengan batas bandwidth dan blokir total menuju seluruh jaringan internal.",
      en: "Guest SSID on the unified Mesh with bandwidth limits and strict deny policies toward all internal networks.",
    },
  },
];

function NetworkTopologyBlueprint() {
  const { locale } = useApp();
  const [view, setView] = useState<"after" | "before">("after");
  const [selectedVlan, setSelectedVlan] = useState(VLAN_ZONES[2]);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Perbandingan arsitektur jaringan pabrik"
            : "Factory network before vs. after"}
        </span>
        <div className="flex items-center gap-1 text-[12px]">
          <button
            type="button"
            onClick={() => setView("before")}
            className={`rounded-md px-2.5 py-0.5 cursor-pointer transition-colors ${
              view === "before"
                ? "bg-[var(--ink)] text-[var(--bg)] font-medium"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {locale === "id" ? "Sebelum" : "Before"}
          </button>
          <button
            type="button"
            onClick={() => setView("after")}
            className={`rounded-md px-2.5 py-0.5 cursor-pointer transition-colors ${
              view === "after"
                ? "bg-[var(--ink)] text-[var(--bg)] font-medium"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {locale === "id" ? "Sesudah (Live)" : "After (Live)"}
          </button>
        </div>
      </div>

      {view === "before" ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <div className="text-[11px] text-[var(--status-warn)] font-medium mb-1">
                {locale === "id" ? "Router Lama" : "Legacy Edge"}
              </div>
              <div className="text-[13px] font-medium text-[var(--ink)]">
                MikroTik Router
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                {locale === "id"
                  ? "Belum ada NGFW, IPS/AV, maupun filter medsos jam kerja 07.00–17.00."
                  : "No centralized NGFW, IPS/AV inspection, or 07:00–17:00 web/app filtering."}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <div className="text-[11px] text-[var(--status-warn)] font-medium mb-1">
                {locale === "id" ? "Switching Lama" : "Legacy Switching"}
              </div>
              <div className="text-[13px] font-medium text-[var(--ink)]">
                Unmanaged Switches
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                {locale === "id"
                  ? "Jaringan flat tanpa VLAN — server, staf, CCTV & tamu campur di satu domain."
                  : "Flat LAN with zero VLANs — servers, staff, CCTV & guests in one broadcast domain."}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <div className="text-[11px] text-[var(--status-warn)] font-medium mb-1">
                {locale === "id" ? "Wi-Fi Lama" : "Legacy Wi-Fi"}
              </div>
              <div className="text-[13px] font-medium text-[var(--ink)]">
                {locale === "id" ? "Beda-Beda Tiap Router" : "Isolated Per-Router SSIDs"}
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                {locale === "id"
                  ? "Tiap ruangan beda nama Wi-Fi; pindah area harus putus & sambung manual."
                  : "Different Wi-Fi network on each router; walking between areas dropped connections."}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[12.5px] text-[var(--ink-secondary)]">
            {locale === "id"
              ? "Klik tab 'Sesudah (Live)' untuk melihat topologi baru FortiGate 60F + Huawei Managed VLAN + Unified Mesh Wi-Fi."
              : "Switch to 'After (Live)' to inspect the rebuilt FortiGate 60F + Huawei Managed VLAN + Unified Mesh Wi-Fi fabric."}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--ink)]" />
                Edge + NGFW
              </div>
              <div className="text-[13px] font-medium text-[var(--ink)]">
                FortiGate 60F
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                07:00–17:00 Filter · IPS · AV · VPN
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] mb-1">
                <Server className="h-3.5 w-3.5 text-[var(--ink)]" />
                Core
              </div>
              <div className="text-[13px] font-medium text-[var(--ink)]">
                Huawei L3 Switch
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
                Huawei L2 Managed
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                STP Guard · VLAN Port Tag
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
                Unified Mesh Wi-Fi
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)] leading-relaxed">
                {selectedVlan.wireless
                  ? `${selectedVlan.code} · Seamless Roaming`
                  : "Wired-only VLAN"}
              </p>
            </div>
          </div>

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

          <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3">
            <div className="flex flex-wrap items-center gap-2 font-code text-[11.5px]">
              <span className="font-medium text-[var(--ink)]">
                {selectedVlan.code}
              </span>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-muted)]">
                {selectedVlan.zoneType}
              </span>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-secondary)]">
                {selectedVlan.wireless ? "Wired + Unified Mesh" : "Wired Only"}
              </span>
            </div>
            <p className="mt-1.5 text-[13px] text-[var(--ink-secondary)] leading-relaxed">
              {locale === "id" ? selectedVlan.policy.id : selectedVlan.policy.en}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

const UPCYCLING_ITEMS = [
  {
    id: "server",
    label: "Intranet Linux Server",
    marketQuote: "~IDR 7,000,000",
    actualSpend: "IDR 0",
    saved: "~IDR 7,000,000",
    spec: {
      id: "PC kantor bekas dikonfigurasi ulang dengan Linux ringan — beban CPU ~2%, RAM ~1GB, stabil 24/7.",
      en: "Retired office desktop tuned with lightweight Linux — ~2% CPU, ~1GB RAM, running stably 24/7.",
    },
  },
  {
    id: "kiosk",
    label: "Kiosk Kantin RFID",
    marketQuote: "~IDR 8,000,000",
    actualSpend: "IDR 81,000",
    saved: "~IDR 7,919,000",
    spec: {
      id: "PC & monitor bekas + box housing rakitan Carpenter internal. Belanja riil hanya USB RFID reader + speaker.",
      en: "Retired PC & monitor inside an in-house carpenter housing. Only actual spend: USB RFID reader + speaker.",
    },
  },
  {
    id: "alarm",
    label: "CCTV Gate Alarm",
    marketQuote: "IDR 16,000,000+",
    actualSpend: "IDR 0",
    saved: "IDR 16,000,000+",
    spec: {
      id: "Dirakit mandiri dari sparepart bekas pabrik terhubung ke CCTV gerbang fasilitas dibanding penawaran paket active alarm vendor komersial.",
      en: "Built from factory spare parts wired into facility gate CCTV compared against commercial active-alarm vendor quotes.",
    },
  },
];

function UpcyclingBlueprint() {
  const { locale } = useApp();
  const [activeId, setActiveId] = useState(UPCYCLING_ITEMS[0].id);
  const item =
    UPCYCLING_ITEMS.find((u) => u.id === activeId) ?? UPCYCLING_ITEMS[0];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)]">
        <span className="font-editorial-label text-[var(--ink-muted)]">
          {locale === "id"
            ? "Rincian CAPEX Avoidance · ~IDR 30.900.000+"
            : "Zero-CAPEX breakdown · ~IDR 30,900,000+ avoided"}
        </span>
        <span className="font-code text-[11.5px] text-[var(--status-ok)]">
          {locale === "id" ? "Belanja riil: IDR 81.000" : "Actual spend: IDR 81,000"}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3.5">
        {UPCYCLING_ITEMS.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => setActiveId(u.id)}
            className={`rounded-lg px-2.5 py-1 text-[12px] border transition-colors cursor-pointer ${
              u.id === item.id
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] font-medium"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="text-[11px] text-[var(--ink-muted)]">
            {locale === "id" ? "Estimasi Beli Baru / Vendor" : "New / Vendor Quote"}
          </div>
          <div className="mt-1 font-code text-[15px] font-medium text-[var(--ink)] tabular-nums">
            {item.marketQuote}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="text-[11px] text-[var(--ink-muted)]">
            {locale === "id" ? "Belanja Riil In-House" : "Actual Cash Spent"}
          </div>
          <div className="mt-1 font-code text-[15px] font-medium text-[var(--ink)] tabular-nums">
            {item.actualSpend}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="text-[11px] text-[var(--ink-muted)]">
            CAPEX Avoidance
          </div>
          <div className="mt-1 font-code text-[15px] font-medium text-[var(--status-ok)] tabular-nums">
            {item.saved}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[13px] text-[var(--ink-secondary)] flex items-start gap-2">
        <Cpu className="h-4 w-4 shrink-0 mt-0.5 text-[var(--ink-muted)]" />
        <span>{locale === "id" ? item.spec.id : item.spec.en}</span>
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
    case "upcycling":
      return <UpcyclingBlueprint />;
    case "kalz":
      return <KalzStudioBlueprint />;
    case "clientWeb":
      return <ClientWebBlueprint />;
    default:
      return null;
  }
}
