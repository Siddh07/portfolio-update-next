"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_SOCIALS,
  CONTACT_TIMEZONE,
} from "@/lib/contact";
import avatarImg from "@/public/Images/Headshot-avatar.webp";

const NPT_TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: CONTACT_TIMEZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function subscribeMinuteClock(onStoreChange: () => void): () => void {
  const id = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(id);
}

function getMinuteSnapshot(): number {
  return Math.floor(Date.now() / 30_000);
}

function getMinuteServerSnapshot(): null {
  return null;
}

function useKathmanduTimeLabel(): string | null {
  const tick = useSyncExternalStore(
    subscribeMinuteClock,
    getMinuteSnapshot,
    getMinuteServerSnapshot
  );

  return useMemo(() => {
    if (tick === null) return null;
    return `${NPT_TIME_FORMATTER.format(new Date(tick * 30_000))} NPT`;
  }, [tick]);
}

interface ContactDetailsPanelProps {
  id?: string;
}

export default function ContactDetailsPanel({
  id = "direct-details",
}: ContactDetailsPanelProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const localTime = useKathmanduTimeLabel();

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  return (
    <aside
      id={id}
      aria-label="Direct contact details"
      className="w-full lg:w-[320px] shrink-0 bg-white rounded-2xl border border-[#E1E3E1] p-5 flex flex-col gap-4 h-fit lg:sticky lg:top-4"
    >
      {/* Profile & Availability Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#E1E3E1]">
        <Image
          src={avatarImg}
          alt="Siddhant Shrestha"
          sizes="48px"
          className="h-12 w-12 rounded-full object-cover border border-[#E1E3E1] shrink-0"
        />
        <div className="min-w-0">
          <h2 className="text-base font-medium text-[#1F1F1F] truncate">
            Siddhant Shrestha
          </h2>
          <p className="text-xs text-[#5F6368] truncate">
            Full-Stack Developer
          </p>
          <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] text-[#137333] px-2.5 py-0.5 text-[11px] font-medium">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1E8E3E]" />
            Available for new projects
          </span>
        </div>
      </div>

      {/* Primary Email Card */}
      <div className="rounded-xl bg-[#F8FAFD] border border-[#E1E3E1] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[#5F6368]">
            Primary Email
          </span>
          <button
            type="button"
            onClick={() => handleCopy("email", CONTACT_EMAIL)}
            className="rounded-full bg-white hover:bg-[#EDF2FA] border border-[#E1E3E1] px-2.5 py-0.5 text-[11px] font-medium text-[#1F1F1F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
          >
            {copiedField === "email" ? "Copied" : "Copy"}
          </button>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-1.5 block text-sm font-medium text-[#0B57D0] hover:underline break-all"
        >
          {CONTACT_EMAIL}
        </a>
      </div>

      {/* Phone & Location Card */}
      <div className="rounded-xl bg-[#F8FAFD] border border-[#E1E3E1] p-3.5 space-y-2.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#5F6368]">
              Phone
            </span>
            <button
              type="button"
              onClick={() => handleCopy("phone", CONTACT_PHONE_DISPLAY)}
              className="rounded-full bg-white hover:bg-[#EDF2FA] border border-[#E1E3E1] px-2.5 py-0.5 text-[11px] font-medium text-[#1F1F1F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
            >
              {copiedField === "phone" ? "Copied" : "Copy"}
            </button>
          </div>
          <a
            href={CONTACT_PHONE_HREF}
            className="mt-1 block text-sm font-medium text-[#1F1F1F] hover:text-[#0B57D0] hover:underline"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
        </div>

        <div className="pt-2.5 border-t border-[#E1E3E1] flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-[#5F6368]">Location</p>
            <p className="mt-0.5 text-xs font-medium text-[#1F1F1F]">
              {CONTACT_LOCATION}
            </p>
          </div>
          {localTime && (
            <span className="shrink-0 rounded-full bg-white border border-[#E1E3E1] px-2.5 py-1 text-[11px] font-medium text-[#444746] tabular-nums">
              {localTime}
            </span>
          )}
        </div>
      </div>

      {/* Social & Developer Profiles */}
      <div>
        <p className="text-xs font-medium text-[#444746] mb-2">
          Social &amp; Developer Profiles
        </p>
        <div className="flex flex-col gap-1.5">
          {CONTACT_SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E1E3E1] bg-white hover:bg-[#F0F4F9] px-3.5 py-2 text-xs transition-colors"
            >
              <span className="font-medium text-[#1F1F1F]">{social.label}</span>
              <span className="text-[#5F6368] truncate">{social.handle} ↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Portfolio Shortcuts */}
      <div className="pt-3 border-t border-[#E1E3E1] grid grid-cols-2 gap-2">
        <Link
          href="/resume"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C2E7FF] hover:bg-[#B2DFFC] text-[#001D35] px-3 py-2 text-xs font-medium transition-colors"
        >
          <span>View Resume</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F0F4F9] hover:bg-[#E1E9F4] text-[#1F1F1F] px-3 py-2 text-xs font-medium transition-colors"
        >
          <span>Projects</span>
        </Link>
      </div>
    </aside>
  );
}
