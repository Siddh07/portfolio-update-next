import type { Metadata } from "next";
import ResumeViewerClient from "@/components/ResumeViewerClient";

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  title: "Resume",
  description: "Curriculum Vitae of Siddhant Shrestha — Full-Stack Developer.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Siddhant Shrestha",
    description: "Curriculum Vitae of Siddhant Shrestha — Full-Stack Developer.",
    url: "https://www.siddhant-shrestha.com.np/resume",
    images: ["/Images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Siddhant Shrestha",
    description: "Curriculum Vitae of Siddhant Shrestha — Full-Stack Developer.",
    images: ["/Images/og-image.png"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function ResumePage() {
  return <ResumeViewerClient />;
}
