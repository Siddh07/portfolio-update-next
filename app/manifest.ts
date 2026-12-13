import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Siddhant Shrestha — Portfolio",
    short_name: "Siddhant",
    description:
      "Full-Stack Developer based in Kathmandu, Nepal specializing in Next.js, React, TypeScript, and Node.js.",
    start_url: "/",
    display: "standalone",
    background_color: "#BEB6A7",
    theme_color: "#26221E",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
