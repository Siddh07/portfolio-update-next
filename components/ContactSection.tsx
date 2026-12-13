"use client";

import { useState } from "react";

const EMAIL = "sidd.hant.1793@gmail.com";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Siddh07",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/siddhant-shrestha-341853198/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/siddhant_shrestha_07/",
  },
] as const;

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`;
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      "",
      message.trim(),
    ]
      .filter((line, idx, arr) => line !== "" || (idx > 0 && idx < arr.length - 1))
      .join("\n");

    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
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
                  href={`mailto:${EMAIL}`}
                  className="mt-1 block text-sm sm:text-base font-medium text-[#1E1B18] hover:underline truncate"
                >
                  {EMAIL}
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
                href="tel:+9779863423816"
                className="mt-1 block text-sm sm:text-base font-medium text-[#1E1B18] hover:underline"
              >
                +977 9863423816
              </a>
              <p className="mt-1 text-xs text-[#6E675C]">
                Kathmandu / Bhaktapur, Nepal
              </p>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs font-medium text-[#9C9383]">
              Social &amp; Developer Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((item) => (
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

        {/* Right Column: Warm Editorial Message Composer */}
        <div className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#EAE5DC]">
            <h3 className="text-lg font-semibold text-[#1E1B18]">
              Send a Message
            </h3>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#6E675C]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#4F772D]"
              />
              Available for new projects
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
              <button
                type="submit"
                className="rounded-full bg-[#26221E] hover:bg-[#3A342E] text-[#F5F2EC] px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
              >
                Prepare Message
              </button>

              <span className="text-xs text-[#8F877A]">
                Opens your default mail client
              </span>
            </div>

            {preparedMailto && (
              <p className="rounded-xl bg-white border border-[#EAE5DC] px-4 py-3 text-xs text-[#575046]">
                Email draft prepared. If your mail app didn&apos;t open
                automatically,{" "}
                <a
                  href={preparedMailto}
                  className="font-medium text-[#1E1B18] underline"
                >
                  click here to compose directly
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
