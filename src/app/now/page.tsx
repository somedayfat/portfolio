import type { Metadata } from "next";
import { DiaryClient } from "@/components/DiaryClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Now & IT Ops Diary — ${PROFILE.displayName}`,
  description:
    "Catatan keseharian dan fokus terkini sebagai IT Systems & Network Engineer.",
};

export default function NowPage() {
  return <DiaryClient />;
}
