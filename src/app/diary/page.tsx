import type { Metadata } from "next";
import { DiaryClient } from "@/components/DiaryClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `IT Ops Diary — ${PROFILE.displayName}`,
  description:
    "Catatan keseharian sebagai IT Systems & Network Engineer: jaringan, rak server, aplikasi internal, dan Kalz Studio.",
};

export default function DiaryPage() {
  return <DiaryClient />;
}
