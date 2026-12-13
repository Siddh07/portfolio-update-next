"use client";

import Link from "next/link";
import { useState } from "react";
import { SELECTED_PROJECTS } from "@/lib/projects";

const ZOOM_STEPS = [85, 100, 115] as const;

export default function ResumeViewerClient() {
  const [zoomIndex, setZoomIndex] = useState<number>(1);
  const zoom = ZOOM_STEPS[zoomIndex];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F0F4F9] text-[#1F1F1F] flex flex-col print:bg-white">
      {/* Google Sheets / Workspace Top Bar — Title "Resume" only */}
      <header className="bg-[#F9FBFD] border-b border-[#E1E3E1] px-4 py-2.5 flex items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            aria-label="Back to Portfolio"
            className="h-9 w-9 rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-[#E9EEF6] transition-colors shrink-0"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
              <path
                d="M12.5 8h-9m0 0L7 4.5M3.5 8 7 11.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <span
            aria-hidden="true"
            className="h-8 w-8 rounded-md bg-[#188038] inline-flex items-center justify-center shrink-0 shadow-xs"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-white">
              <rect
                x="3.5"
                y="3.5"
                width="13"
                height="13"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M3.5 8h13M3.5 12h13M9.5 8v8.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </span>

          <h1 className="text-lg font-medium text-[#1F1F1F] truncate">
            Resume
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center rounded-full border border-[#747775]/40 bg-white hover:bg-[#EDF2FA] px-3.5 py-1.5 text-xs font-medium text-[#444746] transition-colors"
          >
            Projects Drive
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] text-[#001D35] px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path
                d="M8 2.5v7.25m0 0L5.25 7M8 9.75 10.75 7M3.25 11.5v1.25a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V11.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Print / Save PDF</span>
          </button>
        </div>
      </header>

      {/* Floating Google Workspace Pill Toolbar */}
      <div className="mx-3 sm:mx-4 mt-2.5 rounded-full bg-[#EDF2FA] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#444746] print:hidden">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={handlePrint}
            aria-label="Print resume"
            title="Print / Save as PDF"
            className="h-7 px-2.5 rounded-full inline-flex items-center gap-1.5 hover:bg-[#DDE5F3] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path
                d="M4.5 5.5V2.75h7V5.5M4.5 11.5H3a1 1 0 0 1-1-1V7a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 14 7v3.5a1 1 0 0 1-1 1h-1.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <rect
                x="4.5"
                y="9.25"
                width="7"
                height="4"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            <span className="hidden sm:inline">Print</span>
          </button>

          <span aria-hidden="true" className="h-4 w-px bg-[#C4C7C5]" />

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
              disabled={zoomIndex === 0}
              aria-label="Zoom out"
              className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[#DDE5F3] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              −
            </button>
            <span className="min-w-[3.2rem] text-center font-medium tabular-nums text-[#1F1F1F]">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() =>
                setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
              }
              disabled={zoomIndex === ZOOM_STEPS.length - 1}
              aria-label="Zoom in"
              className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[#DDE5F3] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              +
            </button>
          </div>

          {zoom !== 100 && (
            <button
              type="button"
              onClick={() => setZoomIndex(1)}
              className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[#0B57D0] hover:bg-[#E8F0FE] transition-colors cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/80 border border-[#DADCE0] px-2.5 py-0.5 text-[11px] font-medium text-[#1F1F1F]">
            Resume.pdf
          </span>
          <span className="hidden sm:inline text-[11px] text-[#5F6368]">
            Read-only
          </span>
        </div>
      </div>

      {/* Main A4 Sheet Viewer Canvas */}
      <main className="flex-1 overflow-auto py-6 sm:py-8 px-3 sm:px-6 flex justify-center items-start print:p-0 print:overflow-visible">
        <article
          style={{
            transform: zoom === 100 ? undefined : `scale(${zoom / 100})`,
          }}
          className="bg-white w-full max-w-[816px] shadow-[0_1px_4px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.06)] border border-[#DADCE0] px-7 sm:px-14 py-9 sm:py-12 origin-top transition-transform text-[#1F1F1F] print:shadow-none print:border-0 print:max-w-none print:p-0 print:transform-none!"
        >
          {/* Resume Document Header */}
          <header className="border-b-2 border-[#1F1F1F] pb-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#1F1F1F]">
              SIDDHANT SHRESTHA
            </h2>
            <p className="mt-1 text-xs sm:text-[13px] font-semibold tracking-[0.06em] text-[#444746]">
              SOFTWARE DEVELOPER | FRONTEND • BACKEND • FULL STACK
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#444746]">
              <span>Kathmandu, Nepal</span>
              <span aria-hidden="true">•</span>
              <a
                href="mailto:sidd.hant.1793@gmail.com"
                className="hover:underline text-[#1F1F1F]"
              >
                sidd.hant.1793@gmail.com
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="tel:+9779863423816"
                className="hover:underline text-[#1F1F1F]"
              >
                +977 9863423816
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="https://github.com/Siddh07"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-[#0B57D0]"
              >
                github.com/Siddh07
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="https://www.linkedin.com/in/siddhant-shrestha-341853198/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-[#0B57D0]"
              >
                linkedin.com/in/siddhant-shrestha-341853198
              </a>
            </div>
          </header>

          {/* Professional Profile */}
          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-[0.08em] text-[#188038] border-b border-[#E1E3E1] pb-1">
              PROFESSIONAL PROFILE
            </h3>
            <p className="mt-2.5 text-[13px] leading-6 text-[#303134]">
              JavaScript/TypeScript developer with experience contributing to
              live React/Next.js POS and CRM applications and independently
              launching a client website. Built and deployed a
              React–Express–PostgreSQL application and developed a tested
              Express product API.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-[0.08em] text-[#188038] border-b border-[#E1E3E1] pb-1">
              TECHNICAL SKILLS
            </h3>
            <div className="mt-2.5 space-y-1.5 text-[13px] leading-6 text-[#303134]">
              <p>
                <span className="font-semibold text-[#1F1F1F]">
                  Languages:{" "}
                </span>
                JavaScript, TypeScript, PHP, SQL, HTML, CSS/SCSS
              </p>
              <p>
                <span className="font-semibold text-[#1F1F1F]">
                  Frontend:{" "}
                </span>
                React, Next.js, Vue 3, Redux, React Hook Form, Tailwind CSS,
                MUI, Chart.js, Vuelidate
              </p>
              <p>
                <span className="font-semibold text-[#1F1F1F]">Backend: </span>
                Node.js, Express.js, Laravel, REST APIs, JWT authentication,
                bcrypt, Zod, MVC
              </p>
              <p>
                <span className="font-semibold text-[#1F1F1F]">
                  Databases &amp; testing:{" "}
                </span>
                PostgreSQL, MySQL, Prisma ORM, Eloquent ORM, Vitest, Supertest
              </p>
              <p>
                <span className="font-semibold text-[#1F1F1F]">Tools: </span>
                Git, GitHub, Postman, Render, Vite, Figma
              </p>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-[0.08em] text-[#188038] border-b border-[#E1E3E1] pb-1">
              PROFESSIONAL EXPERIENCE
            </h3>
            <div className="mt-3 space-y-4 text-[13px] leading-6 text-[#303134]">
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-[#1F1F1F]">
                    Full Stack Developer Intern | Kathmandu
                  </p>
                  <span className="text-xs font-medium text-[#5F6368]">
                    Apr – Jul 2026
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  <li>
                    Contributed to 2 core product areas (POS and CRM) in a
                    6-person engineering team, building and maintaining live
                    React/Next.js interfaces.
                  </li>
                  <li>
                    Integrated REST endpoints with asynchronous data fetching,
                    input validation, and error handling across client modules
                    to support dependable customer and sales workflows.
                  </li>
                  <li>
                    Implemented Redux/Context state flows, validated forms, and
                    dashboard visualizations to support consistent UI state,
                    customer data entry, and CRM reporting.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-[#1F1F1F]">
                    Freelance Frontend Developer | Spa &amp; Massage Business
                  </p>
                  <span className="text-xs font-medium text-[#5F6368]">
                    2025
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  <li>
                    Owned the end-to-end delivery of 1 production React
                    website—requirements, responsive UI, cross-browser QA, and
                    launch—without senior oversight.
                  </li>
                  <li>
                    Secured client sign-off with 0 post-launch revision
                    requests, minimizing corrective work after release.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-[#1F1F1F]">
                    Laravel Developer Intern | ICash Nepal
                  </p>
                  <span className="text-xs font-medium text-[#5F6368]">
                    Sep – Dec 2023
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  <li>
                    Developed database migrations and Eloquent ORM queries for
                    relational data used by Laravel REST API workflows.
                  </li>
                  <li>
                    Converted Figma screens into responsive Laravel MVC views
                    connected to controllers, bridging UI requirements and
                    server-side functionality.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-[#1F1F1F]">
                    Image Data Analyst | CloudFactory
                  </p>
                  <span className="text-xs font-medium text-[#5F6368]">
                    2023 – 2025
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  <li>
                    Completed a 2-year engagement producing quality-controlled
                    image data within a distributed international team and
                    structured review workflows.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Selected Projects */}
          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-[0.08em] text-[#188038] border-b border-[#E1E3E1] pb-1">
              SELECTED PROJECTS
            </h3>
            <div className="mt-3 space-y-4 text-[13px] leading-6 text-[#303134]">
              {SELECTED_PROJECTS.map((project) => {
                const cleanRepo = project.repoUrl.replace(/^https?:\/\//, "");
                const cleanDemo = project.demoUrl?.replace(/^https?:\/\//, "");
                return (
                  <div key={project.id}>
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-semibold text-[#1F1F1F]">
                        {project.name} | {project.stack.join(", ")}
                      </p>
                      <span className="text-xs font-medium text-[#5F6368]">
                        {project.updatedLabel}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc pl-5 space-y-1">
                      <li>{project.description}</li>
                    </ul>
                    <p className="mt-1 text-xs text-[#444746]">
                      {project.demoUrl && cleanDemo ? (
                        <>
                          Live:{" "}
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0B57D0] hover:underline"
                          >
                            {cleanDemo}
                          </a>{" "}
                          •{" "}
                        </>
                      ) : null}
                      Source:{" "}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B57D0] hover:underline"
                      >
                        {cleanRepo}
                      </a>
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Education & Certification */}
          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-[0.08em] text-[#188038] border-b border-[#E1E3E1] pb-1">
              EDUCATION &amp; CERTIFICATION
            </h3>
            <div className="mt-2.5 space-y-1.5 text-[13px] leading-6 text-[#303134]">
              <div className="flex flex-wrap justify-between gap-2">
                <p>
                  <span className="font-semibold text-[#1F1F1F]">
                    BSc (Hons) Computing
                  </span>{" "}
                  — Herald College (University of Wolverhampton)
                </p>
                <span className="text-xs font-medium text-[#5F6368]">2022</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <p>
                  <span className="font-semibold text-[#1F1F1F]">
                    MSc (in progress)
                  </span>{" "}
                  — NCIT, Kathmandu
                </p>
                <span className="text-xs font-medium text-[#5F6368]">
                  Present
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <p>
                  <a
                    href="https://www.hackerrank.com/certificates/6368d4c9d96b"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B57D0] hover:underline"
                  >
                    HackerRank Frontend Developer (React) ↗
                  </a>
                </p>
                <span className="text-xs font-medium text-[#5F6368]">
                  Dec 2025
                </span>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Google Sheets Bottom Sheet Tab Bar */}
      <footer className="sticky bottom-0 bg-[#F9FBFD] border-t border-[#E1E3E1] px-4 py-1.5 flex items-center justify-between gap-3 text-xs text-[#5F6368] print:hidden">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#E8F0FE] text-[#1967D2] font-medium px-3 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-xs bg-[#188038]"
            />
            <span>Resume.pdf</span>
          </span>
        </div>
        <span>1 page • A4 Print-Ready</span>
      </footer>
    </div>
  );
}
