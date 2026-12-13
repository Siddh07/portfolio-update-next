import type { Metadata } from "next";
import ProjectsDriveClient from "@/components/ProjectsDriveClient";

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse open-source and web engineering projects by Siddhant Shrestha across React, Next.js, TypeScript, Node.js, and Python.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Siddhant Shrestha",
    description:
      "Browse open-source and web engineering projects by Siddhant Shrestha.",
    url: "https://www.siddhant-shrestha.com.np/projects",
    images: ["/Images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Siddhant Shrestha",
    description:
      "Browse open-source and web engineering projects by Siddhant Shrestha.",
    images: ["/Images/og-image.png"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function ProjectsPage() {
  return <ProjectsDriveClient />;
}
