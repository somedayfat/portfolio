import type { Metadata } from "next";
import { NowClient } from "@/components/NowClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Now & Playground — ${PROFILE.displayName}`,
  description:
    "Catatan fokus saat ini dan laboratorium langit interaktif berbasis ASCII & Pixel Canvas.",
};

export default function NowPage() {
  return <NowClient />;
}
