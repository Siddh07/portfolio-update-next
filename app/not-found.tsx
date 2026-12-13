import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F8FAFD] text-[#1F1F1F] flex flex-col items-center justify-center px-4 sm:px-6 py-16">
      <div className="bg-white border border-[#E6EAF0] rounded-3xl max-w-3xl w-full p-8 sm:p-12 shadow-[0_2px_12px_rgba(31,31,31,0.06)]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-10 items-center">
          {/* Left Column: Classic Google 404 Copy & Workspace Actions */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-semibold tracking-[-0.03em] text-[#1F1F1F]">
                Siddhant
              </span>
              <span aria-hidden="true" className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B57D0]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4B400]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#188038]" />
              </span>
              <span className="text-xs text-[#5F6368]">
                siddhant-shrestha.com.np
              </span>
            </div>

            <h1 className="mt-6 text-xl sm:text-2xl leading-snug">
              <span className="font-bold text-[#1F1F1F]">404.</span>{" "}
              <span className="font-normal text-[#5F6368]">
                That&apos;s an error.
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#303134]">
              The requested URL was not found on this server.{" "}
              <span className="text-[#5F6368]">That&apos;s all we know.</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] text-[#001D35] px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                  <path
                    d="M12.5 8h-9m0 0L7 4.5M3.5 8 7 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Return to Portfolio</span>
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center rounded-full bg-[#F0F4F9] hover:bg-[#E1E9F4] text-[#1F1F1F] px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors"
              >
                Projects Drive
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center rounded-full border border-[#DADCE0] hover:bg-[#F0F4F9] text-[#444746] px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors"
              >
                Resume
              </Link>
            </div>
          </div>

          {/* Right Column: Minimalist Google Drive / Disconnected Document Illustration */}
          <div
            aria-hidden="true"
            className="flex justify-center md:justify-end"
          >
            <svg
              viewBox="0 0 220 200"
              fill="none"
              className="w-44 sm:w-52 h-auto select-none"
            >
              {/* Soft Workspace backdrop circle */}
              <circle cx="112" cy="100" r="82" fill="#E9EEF6" />

              {/* Subtle Google Drive folder silhouette behind */}
              <path
                d="M44 74a10 10 0 0 1 10-10h30l10 12h62a10 10 0 0 1 10 10v62a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10V74Z"
                fill="#FFFFFF"
                stroke="#DADCE0"
                strokeWidth="2"
              />

              {/* Missing document card with folded corner */}
              <path
                d="M78 48h46l24 24v66a8 8 0 0 1-8 8H78a8 8 0 0 1-8-8V56a8 8 0 0 1 8-8Z"
                fill="#FFFFFF"
                stroke="#5F6368"
                strokeWidth="2"
              />
              <path
                d="M124 48v20a4 4 0 0 0 4 4h20"
                fill="#F0F4F9"
                stroke="#5F6368"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Subtle placeholder lines */}
              <rect x="86" y="88" width="44" height="6" rx="3" fill="#E9EEF6" />
              <rect x="86" y="102" width="32" height="6" rx="3" fill="#BEB6A7" fillOpacity="0.65" />

              {/* Disconnected cord / plug accent */}
              <path
                d="M42 154c14 0 22-8 28-18"
                stroke="#5F6368"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="66"
                y="124"
                width="14"
                height="12"
                rx="3"
                transform="rotate(-32 66 124)"
                fill="#C2E7FF"
                stroke="#0B57D0"
                strokeWidth="1.8"
              />

              {/* Magnifying glass searching missing corner */}
              <circle
                cx="146"
                cy="126"
                r="22"
                fill="#C2E7FF"
                fillOpacity="0.55"
                stroke="#0B57D0"
                strokeWidth="2.4"
              />
              <path
                d="M139 120l14 14M153 120l-14 14"
                stroke="#0B57D0"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M162 142l18 18"
                stroke="#0B57D0"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-[#5F6368]">
        siddhant-shrestha.com.np • Error 404
      </p>
    </main>
  );
}
