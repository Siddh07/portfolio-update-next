"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "/resume" },
] as const;

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function subscribeClock(onStoreChange: () => void): () => void {
  const id = window.setInterval(onStoreChange, 1000);
  return () => window.clearInterval(id);
}

function getClockSnapshot(): number {
  return Math.floor(Date.now() / 1000);
}

function getClockServerSnapshot(): null {
  return null;
}

function useKathmanduClock() {
  const epochSeconds = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );

  return useMemo(() => {
    if (epochSeconds === null) {
      return { dateLabel: "", timeLabel: "" };
    }
    const now = new Date(epochSeconds * 1000);
    return {
      dateLabel: DATE_FORMATTER.format(now),
      timeLabel: `${TIME_FORMATTER.format(now)} NPT`,
    };
  }, [epochSeconds]);
}

export default function Footer() {
  const { dateLabel, timeLabel } = useKathmanduClock();

  return (
    <footer className="relative z-20 bg-[#26221E] text-[#F5F2EC] border-t border-[#EAE5DC]/20 pt-16 sm:pt-24 pb-8 px-6 sm:px-10 overflow-x-clip">
      {/* Top 2-Column Nav Links + Email & Social Icons */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10">
        <nav aria-label="Footer navigation" className="sm:pl-[12%]">
          <ul className="flex flex-col gap-1.5 text-sm sm:text-[15px] font-medium text-[#C8C0B4]">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className="inline-block hover:text-[#F5F2EC] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="inline-block hover:text-[#F5F2EC] transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:pl-[18%] flex flex-col items-start">
          <a
            href="mailto:sidd.hant.1793@gmail.com"
            className="text-sm sm:text-[15px] font-medium text-[#F5F2EC] hover:text-[#E4C79E] transition-colors"
          >
            sidd.hant.1793@gmail.com
          </a>

          <div className="mt-3 flex items-center gap-4 text-[#C8C0B4]">
            <a
              href="https://github.com/Siddh07"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#E4C79E] hover:-translate-y-0.5 transition-[color,transform]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/siddhant-shrestha-341853198/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#E4C79E] hover:-translate-y-0.5 transition-[color,transform]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/siddhant_shrestha_07/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#E4C79E] hover:-translate-y-0.5 transition-[color,transform]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.25" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>

            <a
              href="tel:+9779863423816"
              aria-label="Phone"
              className="hover:text-[#E4C79E] hover:-translate-y-0.5 transition-[color,transform]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M5.4 3.5h3.1c.6 0 1.1.4 1.2 1l.7 3.2c.1.5-.1 1-.5 1.3L8.2 10.4a14.5 14.5 0 0 0 5.4 5.4l1.4-1.7c.3-.4.8-.6 1.3-.5l3.2.7c.6.1 1 .6 1 1.2v3.1c0 .8-.7 1.4-1.5 1.4C10.5 20 4 13.5 4 5c0-.8.6-1.5 1.4-1.5Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Live Kathmandu Date & Time Row */}
      <div className="max-w-6xl mx-auto mt-16 sm:mt-24 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <p className="text-2xl sm:text-4xl md:text-[2.75rem] font-light tracking-[-0.025em] text-[#E4C79E] tabular-nums min-h-[1.2em]">
          {dateLabel}
        </p>
        <p className="text-2xl sm:text-4xl md:text-[2.75rem] font-light tracking-[-0.025em] text-[#F5F2EC] tabular-nums min-h-[1.2em]">
          {timeLabel}
        </p>
      </div>

      {/* Giant Upside-Down Wordmark */}
      <div className="max-w-6xl mx-auto mt-6 sm:mt-8 overflow-hidden">
        <p
          aria-label="Siddhant"
          className="w-full text-center font-extrabold text-[#BEB6A7] leading-[0.84] tracking-[-0.04em] text-[clamp(4.25rem,19.5vw,16rem)] rotate-180 select-none"
        >
          Siddhant
        </p>
      </div>

      {/* Bottom Credits Bar */}
      <div className="max-w-6xl mx-auto mt-8 sm:mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A9A196]">
        <p>
          Made by{" "}
          <a
            href="https://pujan-joshi.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#E4C79E] underline decoration-[#E4C79E]/45 underline-offset-4 hover:decoration-[#E4C79E] transition-colors"
          >
            Pujan Joshi
          </a>
        </p>
        <p>© 2026 Siddhant Shrestha</p>
      </div>
    </footer>
  );
}
