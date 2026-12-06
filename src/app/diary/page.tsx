import type { Metadata } from "next";
import { DiaryClient } from "@/components/DiaryClient";

const title = "Day-to-day in IT Ops";
const description =
  "Field notes from running manufacturing IT operations — FortiGate security checks, Huawei VLAN switching, internal apps, and Kalz Studio builds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/diary" },
  openGraph: {
    title,
    description,
    url: "/diary",
  },
};

export default function DiaryPage() {
  return <DiaryClient />;
}
