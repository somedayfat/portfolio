import type { Metadata } from "next";
import { PhotosClient } from "@/components/PhotosClient";

const title = "Photos & Clips";
const description =
  "Personal photographs and short reels captured between work and weekends — landscapes, monochrome studies, horse riding, and wedding frames.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/photos" },
  openGraph: {
    title,
    description,
    url: "/photos",
  },
};

export default function PhotosPage() {
  return <PhotosClient />;
}
