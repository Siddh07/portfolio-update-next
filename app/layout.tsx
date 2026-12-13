import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const SITE_URL = "https://www.siddhant-shrestha.com.np";
const isPreview = process.env.VERCEL_ENV === "preview";

export const viewport: Viewport = {
  themeColor: "#26221E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Siddhant Shrestha | Full-Stack Developer",
    template: "%s | Siddhant Shrestha",
  },
  description:
    "Full-Stack Software Developer based in Kathmandu, Nepal specializing in Next.js, React, TypeScript, Node.js, and modern web architecture.",
  keywords: [
    "Siddhant Shrestha",
    "Full-Stack Developer",
    "Software Engineer Nepal",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Kathmandu",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Siddhant Shrestha", url: SITE_URL }],
  creator: "Siddhant Shrestha",
  publisher: "Siddhant Shrestha",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Siddhant Shrestha",
    title: "Siddhant Shrestha | Full-Stack Developer",
    description:
      "Full-Stack Software Developer based in Kathmandu, Nepal specializing in Next.js, React, TypeScript, and Node.js.",
    images: [
      {
        url: "/Images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Siddhant Shrestha — Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhant Shrestha | Full-Stack Developer",
    description:
      "Full-Stack Software Developer based in Kathmandu, Nepal specializing in Next.js, React, TypeScript, and Node.js.",
    images: ["/Images/og-image.png"],
  },
  robots: isPreview
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
  facebook: process.env.NEXT_PUBLIC_FB_APP_ID
    ? {
        appId: process.env.NEXT_PUBLIC_FB_APP_ID,
      }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} antialiased`}>
      <body className="min-h-full bg-[#BEB6A7] text-[#1E1B18] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
