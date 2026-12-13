import type { Metadata } from "next";
import ResumeViewerClient from "@/components/ResumeViewerClient";

export const metadata: Metadata = {
  title: "Resume",
  description: "Curriculum Vitae of Siddhant Shrestha.",
  alternates: {
    canonical: "/resume",
  },
  robots: {
    index: false,
    follow: true,
    nocache: true,
    googleBot: {
      index: false,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function ResumePage() {
  return <ResumeViewerClient />;
}
