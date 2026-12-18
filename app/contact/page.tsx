import type { Metadata } from "next";
import ContactMailClient from "@/components/ContactMailClient";

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Siddhant Shrestha — Full-Stack Developer in Kathmandu, Nepal. Send a message or reach out via email, phone, GitHub, or LinkedIn.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Siddhant Shrestha",
    description:
      "Send a message or reach Siddhant Shrestha directly via email, phone, GitHub, or LinkedIn.",
    url: "https://www.siddhant-shrestha.com.np/contact",
    images: ["/Images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Siddhant Shrestha",
    description:
      "Send a message or reach Siddhant Shrestha directly via email, phone, GitHub, or LinkedIn.",
    images: ["/Images/og-image.png"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function ContactPage() {
  return <ContactMailClient />;
}
