import type { Metadata } from "next";
import ProjectsDriveClient from "@/components/ProjectsDriveClient";

export const metadata: Metadata = {
  title: "Projects — Siddhant Shrestha",
  description:
    "Browse all open-source and web engineering projects by Siddhant Shrestha.",
};

export default function ProjectsPage() {
  return <ProjectsDriveClient />;
}
