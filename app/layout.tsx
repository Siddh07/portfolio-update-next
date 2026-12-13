import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siddhant Shrestha",
  description: "Portfolio of Siddhant Shrestha — Full-Stack Developer.",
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
