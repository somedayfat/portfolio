import type { Metadata } from "next";
import { ResumeClient } from "@/components/ResumeClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.displayName}`,
  description:
    "Curriculum Vitae Sutrisno — IT Specialist & General Affairs, Founder of PT Kalz Digital Studio.",
};

export default function ResumePage() {
  return <ResumeClient />;
}
