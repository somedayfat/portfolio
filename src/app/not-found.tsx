import Link from "next/link";

export default function NotFound() {
  return (
    <div className="reveal py-12 space-y-4">
      <div className="font-editorial-label text-[var(--ink-muted)]">
        404 · Not found
      </div>
      <h1 className="font-display text-[24px] font-medium text-[var(--ink)]">
        Halaman tidak ditemukan.
      </h1>
      <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
        Tautan yang Anda buka mungkin sudah dipindahkan atau belum tersedia.
      </p>
      <div className="pt-2">
        <Link href="/" className="link-quiet text-[14px] text-[var(--ink)]">
          Kembali ke ringkasan →
        </Link>
      </div>
    </div>
  );
}
