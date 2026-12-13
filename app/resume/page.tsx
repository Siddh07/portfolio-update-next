import type { Metadata } from "next";
import ResumeViewerClient from "@/components/ResumeViewerClient";

export const metadata: Metadata = {
  title: "Resume — Siddhant Shrestha",
  description: "Resume of Siddhant Shrestha.",
};

export default function ResumePage() {
  return <ResumeViewerClient />;
}
