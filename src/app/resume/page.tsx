import type { Metadata } from "next";
import { ResumeClient } from "@/components/ResumeClient";

const title = "Resume";
const description =
  "Curriculum Vitae of Sutrisno — IT Specialist & General Affairs with 5+ years of manufacturing IT operations, FortiGate/Huawei networking, and internal software engineering.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title,
    description,
    url: "/resume",
  },
};

export default function ResumePage() {
  return <ResumeClient />;
}
