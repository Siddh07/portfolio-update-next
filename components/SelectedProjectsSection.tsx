"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SELECTED_PROJECTS } from "@/lib/projects";

export default function SelectedProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = SELECTED_PROJECTS[activeIndex] ?? SELECTED_PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative z-20 min-h-[100svh] bg-[#F7F6F4] py-24 sm:py-32 px-6 sm:px-10 flex flex-col justify-center"
    >
      <div className="w-full max-w-6xl mx-auto">
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#1A1816]">
            Selected Projects
          </h2>
          <p className="mt-4 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#4A4640]">
            Below are a few of my most recent projects. To view all of my work,
            head over to the{" "}
            <Link
              href="/projects"
              className="text-[#DC2626] font-medium hover:underline inline-flex items-center group"
            >
              <span>projects page.</span>
              <span
                aria-hidden="true"
                className="bg-[#1A1816] text-white h-5 w-5 rounded-full inline-flex items-center justify-center align-middle ml-1.5 transition-transform group-hover:translate-x-0.5"
              >
                <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                  <path
                    d="M2.5 6h7M6.5 3l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[minmax(320px,480px)_1fr] gap-10 lg:gap-16 items-center">
          {/* Left Column: Dark Showcase Frame with clickable repo preview */}
          <div className="bg-[#352F32] p-5 sm:p-7 rounded-md shadow-[0_18px_40px_rgba(26,24,22,0.12)]">
            <a
              href={activeProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${activeProject.name} repository on GitHub`}
              className="group block relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#231F21] shadow-[0_14px_30px_rgba(0,0,0,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              {SELECTED_PROJECTS.map((project, index) =>
                project.image ? (
                  <Image
                    key={project.id}
                    src={project.image}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 460px"
                    className={`object-cover object-top transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform] ${
                      index === activeIndex
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.02] pointer-events-none"
                    }`}
                  />
                ) : null
              )}
            </a>

            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[#E4DED6]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-white truncate">
                  {activeProject.name}
                </span>
                <span aria-hidden="true" className="text-[#8E8589]">
                  •
                </span>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C8C0B8] hover:text-white transition-colors whitespace-nowrap"
                >
                  GitHub Repo ↗
                </a>
              </div>

              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-[11px] font-medium text-white transition-colors"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>

          {/* Right Column: 5-Row Editorial List (01..05) */}
          <ul className="flex flex-col">
            {SELECTED_PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <li
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? "border-b-[1.5px] border-[#1A1816]"
                      : "border-b border-[#E7E5E2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="flex-1 min-w-0 text-left flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6 focus:outline-none"
                    >
                      <span
                        className={`transition-colors duration-200 truncate ${
                          isActive
                            ? "text-[#1A1816] font-medium"
                            : "text-[#C2BFBB] font-normal"
                        }`}
                      >
                        <sup className="text-[11px] font-medium mr-2 tabular-nums">
                          {numLabel}
                        </sup>
                        <span className="text-base sm:text-lg">
                          {project.name}
                        </span>
                      </span>

                      <span
                        className={`text-xs sm:text-sm truncate transition-colors duration-200 ${
                          isActive ? "text-[#4A4640]" : "text-[#C2BFBB]"
                        }`}
                      >
                        {project.stack.join(" / ")}
                      </span>
                    </button>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {isActive && project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden sm:inline-flex items-center rounded-full border border-[#D4D0CA] hover:border-[#1A1816] px-2.5 py-0.5 text-[11px] font-medium text-[#1A1816] transition-colors"
                        >
                          Demo ↗
                        </a>
                      )}

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.name} GitHub repository`}
                        className={`h-7 w-7 rounded-full inline-flex items-center justify-center transition-[background-color,transform] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                          isActive
                            ? "bg-[#DC2626] text-white scale-100"
                            : "bg-[#C8C5C1] text-white hover:bg-[#9C9893]"
                        }`}
                      >
                        <svg viewBox="0 0 12 12" fill="none" className="h-3.5 w-3.5">
                          <path
                            d="M2.5 6h7M6.5 3l3 3-3 3"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
