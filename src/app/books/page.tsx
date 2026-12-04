import type { Metadata } from "next";
import { BooksClient } from "@/components/BooksClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Bookshelf — ${PROFILE.displayName}`,
  description:
    "Rak buku interaktif dan catatan bacaan singkat seputar sistem, jaringan, desain, dan pengembangan produk.",
};

export default function BooksPage() {
  return <BooksClient />;
}
