"use client";

import Image from "next/image";
import type { ProjectItem } from "@/lib/projects";

export const LANGUAGE_STYLES: Record<
  ProjectItem["language"],
  { bg: string; text: string; bar: string }
> = {
  TypeScript: { bg: "bg-[#E8F0FE]", text: "text-[#1967D2]", bar: "bg-[#1A73E8]" },
  JavaScript: { bg: "bg-[#FEF7E0]", text: "text-[#B06000]", bar: "bg-[#F9AB00]" },
  Python: { bg: "bg-[#E6F4EA]", text: "text-[#137333]", bar: "bg-[#1E8E3E]" },
  Vue: { bg: "bg-[#E4F7FB]", text: "text-[#007B83]", bar: "bg-[#12B5CB]" },
  PHP: { bg: "bg-[#F3E8FD]", text: "text-[#7627BB]", bar: "bg-[#9334E6]" },
  CSS: { bg: "bg-[#FCE8E6]", text: "text-[#C5221F]", bar: "bg-[#D93025]" },
};

function formatRepoSize(kb: number): string {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  if (kb > 0) return `${kb} KB`;
  return "Lightweight";
}

interface DriveProjectInspectorProps {
  project: ProjectItem | null;
  isStarred: boolean;
  onToggleStar: (id: string) => void;
  onClose: () => void;
}

export default function DriveProjectInspector({
  project,
  isStarred,
  onToggleStar,
  onClose,
}: DriveProjectInspectorProps) {
  if (!project) return null;

  const langStyle = LANGUAGE_STYLES[project.language];

  return (
    <aside
      aria-label="Project details"
      className="w-full lg:w-[320px] shrink-0 bg-white rounded-2xl border border-[#E1E3E1] p-5 flex flex-col gap-4 h-fit lg:sticky lg:top-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#5F6368]">
            Repository details
          </p>
          <h2 className="text-base font-medium text-[#1F1F1F] truncate">
            {project.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close details panel"
          className="h-8 w-8 rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-[#F0F4F9] transition-colors shrink-0"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {project.image ? (
        <div className="overflow-hidden rounded-xl border border-[#E1E3E1] bg-[#F8FAFD]">
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            sizes="300px"
            className="block w-full h-auto"
          />
        </div>
      ) : (
        <div
          className={`rounded-xl border border-[#E1E3E1] px-4 py-6 flex flex-col items-center justify-center gap-2 ${langStyle.bg}`}
        >
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-white/85 ${langStyle.text}`}
          >
            {project.language}
          </span>
          <span className="text-xs font-mono text-[#444746] truncate max-w-full">
            Siddh07/{project.repoName}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        {project.selected ? (
          <span className="inline-flex items-center rounded-full bg-[#C2E7FF] text-[#001D35] px-2.5 py-0.5 text-[11px] font-medium">
            Selected Project
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-[#F0F4F9] text-[#444746] px-2.5 py-0.5 text-[11px] font-medium">
            GitHub Repository
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleStar(project.id)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
            isStarred
              ? "border-[#F4B400]/50 bg-[#FEF7E0] text-[#7A5900]"
              : "border-[#E1E3E1] bg-white text-[#444746] hover:bg-[#F0F4F9]"
          }`}
        >
          <svg
            viewBox="0 0 20 20"
            fill={isStarred ? "#F4B400" : "none"}
            stroke={isStarred ? "#F4B400" : "currentColor"}
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
          >
            <path d="M10 2.5l2.32 4.7 5.18.75-3.75 3.66.89 5.16L10 14.33l-4.64 2.44.89-5.16L2.5 7.95l5.18-.75L10 2.5z" />
          </svg>
          <span>{isStarred ? "Starred" : "Star"}</span>
        </button>
      </div>

      <p className="text-xs leading-relaxed text-[#444746]">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-[#F0F4F9] px-2 py-0.5 text-[11px] text-[#444746]"
          >
            {tech}
          </span>
        ))}
      </div>

      <dl className="border-t border-[#E6EAF0] pt-3 space-y-2.5 text-xs">
        <div className="flex justify-between gap-2">
          <dt className="text-[#5F6368]">Language</dt>
          <dd className="font-medium text-[#1F1F1F]">{project.language}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#5F6368]">Repository</dt>
          <dd className="font-mono text-[11px] text-[#1F1F1F] truncate">
            {project.repoName}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#5F6368]">Last Updated</dt>
          <dd className="text-[#1F1F1F]">{project.updatedLabel}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#5F6368]">Size</dt>
          <dd className="text-[#1F1F1F]">{formatRepoSize(project.sizeKb)}</dd>
        </div>
      </dl>

      <div className="pt-1 flex flex-col gap-2">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B57D0] hover:bg-[#0842A0] text-white px-4 py-2 text-xs font-medium transition-colors"
        >
          <span>Open on GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] text-[#001D35] px-4 py-2 text-xs font-medium transition-colors"
          >
            <span>Live Demo</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </aside>
  );
}
