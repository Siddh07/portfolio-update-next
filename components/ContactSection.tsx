"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  buildMailtoUrl,
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_SOCIALS,
  sendWeb3FormsMessage,
} from "@/lib/contact";
import avatarImg from "@/public/Images/Headshot-avatar.webp";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    text: string;
    fallbackMailto?: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleCopyMessage = async () => {
    try {
      const { plainText } = buildMailtoUrl({ name, email, subject, message });
      await navigator.clipboard.writeText(plainText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setSubmitResult(null);

    try {
      const res = await sendWeb3FormsMessage({
        name,
        email,
        subject,
        message,
        botcheck,
      });

      if (res.ok) {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setBotcheck(false);
        setSubmitResult({
          type: "success",
          text: "Message sent! Thank you for reaching out.",
        });
      } else {
        const { mailtoUrl } = buildMailtoUrl({ name, email, subject, message });
        setSubmitResult({
          type: "error",
          text: res.error ?? "Could not send message right now.",
          fallbackMailto: mailtoUrl,
        });
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 bg-white py-24 sm:py-32 px-6 sm:px-10 border-t border-[#ECE7DF]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(300px,420px)_1fr] gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Contact Details & Social Profiles */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-[#1E1B18]">
            Get in Touch
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#6E675C]">
            Available for full-stack engineering roles, technical consultations,
            or collaborative web projects.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#9C9383]">
                  Primary Email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 block text-sm sm:text-base font-medium text-[#1E1B18] hover:underline truncate"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 rounded-full bg-white hover:bg-[#EFECE6] border border-[#EAE5DC] px-3.5 py-1.5 text-xs font-medium text-[#1E1B18] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-5">
              <p className="text-xs font-medium text-[#9C9383]">
                Phone &amp; Location
              </p>
              <a
                href={CONTACT_PHONE_HREF}
                className="mt-1 block text-sm sm:text-base font-medium text-[#1E1B18] hover:underline"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
              <p className="mt-1 text-xs text-[#6E675C]">
                {CONTACT_LOCATION}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs font-medium text-[#9C9383]">
              Social &amp; Developer Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {CONTACT_SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#EFECE6] border border-[#EAE5DC] px-4 py-2 text-xs font-medium text-[#1E1B18] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#8F877A]">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Warm Editorial Mail-Preview Composer */}
        <div className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE5DC]">
            <h3 className="text-lg font-semibold text-[#1E1B18]">
              Want to send a message
            </h3>

            <Link
              href="/contact"
              className="rounded-full bg-white hover:bg-[#EFECE6] border border-[#EAE5DC] px-3.5 py-1.5 text-xs font-medium text-[#1E1B18] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
            >
              Contact Page
            </Link>
          </div>

          <div className="py-3 border-b border-[#EAE5DC] flex items-center gap-2.5 text-xs">
            <span className="font-medium text-[#9C9383] shrink-0">To</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE5DC] pl-1 pr-3 py-1 text-[#1E1B18] min-w-0">
              <Image
                src={avatarImg}
                alt="Siddhant Shrestha"
                sizes="20px"
                className="h-5 w-5 rounded-full object-cover shrink-0"
              />
              <span className="truncate font-medium">{CONTACT_EMAIL}</span>
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#575046] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl bg-white border border-[#E3DDD3] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder:text-[#A9A196] focus:outline-none focus:border-[#26221E] focus:ring-2 focus:ring-[#BEB6A7]/50"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#575046] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full rounded-xl bg-white border border-[#E3DDD3] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder:text-[#A9A196] focus:outline-none focus:border-[#26221E] focus:ring-2 focus:ring-[#BEB6A7]/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-[#575046] mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration or engineering inquiry"
                className="w-full rounded-xl bg-white border border-[#E3DDD3] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder:text-[#A9A196] focus:outline-none focus:border-[#26221E] focus:ring-2 focus:ring-[#BEB6A7]/50"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#575046] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about your project or role..."
                className="w-full rounded-xl bg-white border border-[#E3DDD3] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder:text-[#A9A196] focus:outline-none focus:border-[#26221E] focus:ring-2 focus:ring-[#BEB6A7]/50 resize-y"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  disabled={isSending}
                  className="rounded-full bg-[#26221E] hover:bg-[#3A342E] disabled:opacity-60 disabled:cursor-not-allowed text-[#F5F2EC] px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="rounded-full bg-white hover:bg-[#EFECE6] border border-[#EAE5DC] px-4 py-3 text-xs font-medium text-[#1E1B18] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
                >
                  {copiedText ? "Copied Text" : "Copy Text"}
                </button>
              </div>
            </div>

            {submitResult && (
              <p
                className={`rounded-xl border px-4 py-3 text-xs ${
                  submitResult.type === "success"
                    ? "bg-white border-[#4F772D]/35 text-[#2F4B19]"
                    : "bg-white border-[#B91C1C]/35 text-[#991B1B]"
                }`}
              >
                {submitResult.text}
                {submitResult.fallbackMailto && (
                  <>
                    {" "}
                    <a
                      href={submitResult.fallbackMailto}
                      className="font-medium text-[#1E1B18] underline"
                    >
                      Click here to send via your mail app instead
                    </a>
                    .
                  </>
                )}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
