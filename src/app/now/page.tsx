import type { Metadata } from "next";
import { DiaryClient } from "@/components/DiaryClient";

const title = "Now & IT Ops Diary";
const description =
  "Current focus and day-to-day notes from Sutrisno (Emod) — IT Specialist & General Affairs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/diary" },
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    url: "/diary",
  },
};

export default function NowPage() {
  return <DiaryClient />;
}
