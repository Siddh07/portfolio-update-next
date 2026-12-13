"use client";

import { useState } from "react";

type JourneyTab = "experience" | "education" | "certifications";
type CertIssuer = "All" | "Coursera" | "HackerRank" | "Udemy";

const CERT_ISSUERS: readonly CertIssuer[] = [
  "All",
  "Coursera",
  "HackerRank",
  "Udemy",
];

interface ExperienceEntry {
  role: string;
  company?: string;
  companyUrl?: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
}

const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    role: "Full-Stack Developer",
    location: "Kathmandu, Nepal",
    period: "April 2026 – Present",
    current: true,
    summary:
      "Engineering production web applications, scalable REST APIs, and responsive interface systems using modern TypeScript ecosystems.",
    bullets: [
      "Architect and develop full-stack web applications utilizing React, TypeScript, Next.js, and Node.js.",
      "Design RESTful backend services, database schemas, and structured API contracts for performant client consumption.",
      "Collaborate across cross-functional engineering and design workflows to deliver production-ready software solutions.",
    ],
    tags: ["React", "TypeScript", "Next.js", "Node.js", "REST APIs", "SQL"],
  },
  {
    role: "Image & Data Analyst",
    company: "CloudFactory",
    companyUrl: "https://www.cloudfactory.com/",
    location: "Kathmandu, Nepal",
    period: "Nov 2023 – May 2024",
    summary:
      "Executed quantitative data extraction, computer vision labeling analysis, and structured reporting pipelines for large datasets.",
    bullets: [
      "Applied image processing pipelines and statistical analysis to extract high-accuracy datasets from raw image inputs.",
      "Built automated data validation workflows using Python (Pandas) and SQL to streamline reporting precision.",
      "Assisted in algorithmic classification refinement, improving dataset processing throughput.",
    ],
    tags: ["Python", "SQL", "Pandas", "Data Visualization", "Image Processing"],
  },
  {
    role: "Laravel Developer Intern",
    company: "iCash Nepal",
    companyUrl: "https://www.facebook.com/icash.np/",
    location: "Kathmandu, Nepal",
    period: "May 2023 – Jun 2023",
    summary:
      "Contributed to web service maintenance, database query optimizations, and backend endpoint features in a fintech environment.",
    bullets: [
      "Developed and maintained backend modules in PHP and Laravel, ensuring secure data processing.",
      "Optimized MySQL queries and assisted in debugging REST endpoints for payment application flows.",
      "Collaborated with senior engineers to diagnose and resolve production bugs.",
    ],
    tags: ["Laravel", "PHP", "MySQL", "JavaScript", "REST APIs"],
  },
  {
    role: "Research & Engagement Analyst",
    company: "We Inspire Nepal",
    companyUrl: "https://weinspire.org.np/",
    location: "Kathmandu, Nepal",
    period: "Jun 2019 – Aug 2019",
    summary:
      "Conducted field research, demographic trends analysis, and event coordination for civic engagement programs.",
    bullets: [
      "Researched demographic engagement patterns to inform programmatic initiatives and outreach strategies.",
      "Analyzed participant feedback data to synthesize actionable findings for program coordinators.",
      "Coordinated technical logistics and operations for public relations events.",
    ],
    tags: [
      "Research",
      "Data Synthesis",
      "Event Operations",
      "Technical Communication",
    ],
  },
];

const EDUCATION_LIST = [
  {
    degree: "M.Sc. in Information Technology",
    institution: "Nepal College of Information Technology (NCIT)",
    location: "Kathmandu, Nepal",
    period: "Present",
    status: "In Progress",
    description:
      "Graduate coursework and applied research spanning distributed systems, software engineering, and data modeling.",
  },
  {
    degree: "B.Sc. (Hons) Computing",
    institution: "Herald College Kathmandu (University of Wolverhampton)",
    location: "Kathmandu, Nepal",
    period: "2022",
    description:
      "Undergraduate honours degree grounded in algorithms, web application development, databases, and collaborative software delivery.",
  },
] as const;

interface CertificationEntry {
  title: string;
  issuer: Exclude<CertIssuer, "All">;
  displayId: string;
  verifyUrl: string;
}

const CERTIFICATIONS_LIST: readonly CertificationEntry[] = [
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    displayId: "6828d0daf2c2...",
    verifyUrl: "https://www.hackerrank.com/certificates/6828d0daf2c2",
  },
  {
    title: "Comprehensive React Developer Course",
    issuer: "Udemy",
    displayId: "UC-a2cf7e03-ae26...",
    verifyUrl:
      "https://www.udemy.com/certificate/UC-a2cf7e03-ae26-4640-885f-5b922fbcb7af/",
  },
  {
    title: "React Fundamentals & Component Architecture",
    issuer: "Udemy",
    displayId: "UC-bf888c85-29fe...",
    verifyUrl:
      "https://www.udemy.com/certificate/UC-bf888c85-29fe-4a57-b39c-0c5b16d0a950/",
  },
  {
    title: "CSS3, Modern JavaScript & Bootstrap",
    issuer: "Udemy",
    displayId: "UC-6db6cff0-98ca...",
    verifyUrl:
      "https://www.udemy.com/certificate/UC-6db6cff0-98ca-4679-a248-cb9c4db22cc8/",
  },
  {
    title: "Data Analysis with Python",
    issuer: "Coursera",
    displayId: "VBDSHNDFQT2T...",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/VBDSHNDFQT2T",
  },
  {
    title: "AWS S3 Cloud Object Storage",
    issuer: "Coursera",
    displayId: "a49f7570c0ce...",
    verifyUrl:
      "https://coursera.org/share/a49f7570c0cebf51c4bcc09f3e75f48e",
  },
  {
    title: "Computer Vision & Image Classification",
    issuer: "Coursera",
    displayId: "5LSK7BJHACBV...",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/5LSK7BJHACBV",
  },
  {
    title: "UI/UX Interface Design with Figma",
    issuer: "Coursera",
    displayId: "6VGSFJ3ZYPDJ...",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/6VGSFJ3ZYPDJ",
  },
  {
    title: "Vector Graphics & Asset Design (Adobe Illustrator)",
    issuer: "Coursera",
    displayId: "8YGAWBHWBFYY...",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/8YGAWBHWBFYY",
  },
];

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>("experience");
  const [certFilter, setCertFilter] = useState<CertIssuer>("All");

  const filteredCerts =
    certFilter === "All"
      ? CERTIFICATIONS_LIST
      : CERTIFICATIONS_LIST.filter((cert) => cert.issuer === certFilter);

  return (
    <section
      id="experience"
      className="relative z-20 bg-white py-24 sm:py-32 px-6 sm:px-10 border-t border-[#ECE7DF]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-[#1E1B18]">
              Experience &amp; Education
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#6E675C]">
              Professional engineering roles, academic degrees, and verified
              credentials.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Experience, Education, and Certifications"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#F4F1EC] border border-[#EAE5DC] p-1 w-fit"
          >
            {(
              [
                { id: "experience", label: "Experience" },
                { id: "education", label: "Education" },
                { id: "certifications", label: "Certifications" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7] ${
                    isActive
                      ? "bg-[#26221E] text-[#F5F2EC]"
                      : "text-[#6E675C] hover:text-[#1E1B18]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          {activeTab === "experience" && (
            <div className="relative pl-6 sm:pl-8 border-l border-[#E6DFD3] space-y-6">
              {EXPERIENCE_LIST.map((item) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className="relative rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-6 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] sm:-left-[39px] top-8 h-3 w-3 rounded-full border-2 border-white ${
                      item.current ? "bg-[#26221E]" : "bg-[#BEB6A7]"
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#1E1B18]">
                          {item.role}
                        </h3>
                        {item.current && (
                          <span className="inline-flex items-center rounded-full bg-[#26221E] text-[#E4C79E] px-2.5 py-0.5 text-[11px] font-medium">
                            Current
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-[#6E675C]">
                        {item.company && item.companyUrl ? (
                          <>
                            <a
                              href={item.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#1E1B18] hover:underline"
                            >
                              {item.company} ↗
                            </a>
                            <span aria-hidden="true"> • </span>
                          </>
                        ) : null}
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <span className="text-xs sm:text-[13px] font-medium text-[#9C9383] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4A443C]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-6 text-[#6E675C]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BEB6A7] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white border border-[#EAE5DC] px-3 py-1 text-xs font-medium text-[#575046]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "education" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EDUCATION_LIST.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] p-6 sm:p-8 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#9C9383]">
                        {edu.period}
                      </span>
                      {"status" in edu && edu.status && (
                        <span className="inline-flex items-center rounded-full bg-[#26221E] text-[#E4C79E] px-2.5 py-0.5 text-[11px] font-medium">
                          {edu.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg sm:text-xl font-semibold text-[#1E1B18]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#575046]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-[#8F877A]">
                      {edu.location}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#6E675C]">
                      {edu.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "certifications" && (
            <div>
              <div
                role="group"
                aria-label="Filter certifications by issuer"
                className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#F4F1EC] border border-[#EAE5DC] p-1"
              >
                {CERT_ISSUERS.map((issuer) => {
                  const isActive = certFilter === issuer;
                  return (
                    <button
                      key={issuer}
                      type="button"
                      onClick={() => setCertFilter(issuer)}
                      aria-pressed={isActive}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7] ${
                        isActive
                          ? "bg-[#26221E] text-[#F5F2EC]"
                          : "text-[#6E675C] hover:text-[#1E1B18]"
                      }`}
                    >
                      {issuer}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredCerts.map((cert) => (
                  <article
                    key={cert.verifyUrl}
                    className="rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#BEB6A7] p-6 flex flex-col justify-between gap-5 transition-colors"
                  >
                    <div>
                      <span className="inline-flex items-center rounded-full bg-white border border-[#EAE5DC] px-3 py-0.5 text-xs font-medium text-[#575046]">
                        {cert.issuer}
                      </span>

                      <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#1E1B18]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#6E675C]">
                        Issuer: {cert.issuer}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EAE5DC] flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-[#8F877A] truncate">
                        ID: {cert.displayId}
                      </span>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#26221E] hover:underline shrink-0"
                      >
                        <span>Verify</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 14 14"
                          fill="none"
                          className="h-3.5 w-3.5"
                        >
                          <path
                            d="M10.5 7.5v3.25a1 1 0 0 1-1 1H3.25a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1H6.5M8.25 2.25h3.5m0 0v3.5m0-3.5L6.5 7.5"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
