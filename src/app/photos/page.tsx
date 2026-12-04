import type { Metadata } from "next";
import { PhotosClient } from "@/components/PhotosClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Photos — ${PROFILE.displayName}`,
  description:
    "Arsip visual kecil dari meja kerja, ruang server, dan keseharian di Cikarang–Bekasi.",
};

export default function PhotosPage() {
  return <PhotosClient />;
}
