import Link from "next/link";

export default function NotFound() {
  return (
    <div className="editorial-container py-24">
      <div className="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        404 / NOT FOUND
      </div>
      <h1 className="mt-3 font-editorial text-4xl sm:text-5xl text-[var(--ink)]">
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-3 text-[15px] text-[var(--ink-secondary)]">
        Tautan yang Anda buka mungkin sudah dipindahkan atau belum tersedia.
      </p>
      <div className="mt-6">
        <Link href="/" className="link-editorial text-[14px] font-medium">
          Kembali ke beranda →
        </Link>
      </div>
    </div>
  );
}
